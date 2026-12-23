import React, { useRef, useState } from 'react';

interface ImageItem {
  id: string;
  name: string;
  url: string;
  img: HTMLImageElement;
}

type PageSize = 'a4' | 'letter' | 'original';
type MarginPreset = 0 | 18 | 36;
type CapTab = 100 | 200 | 300 | 500 | 'custom';

const CAP_TABS: CapTab[] = [100, 200, 300, 500, 'custom'];

// Exact PDF points (1 inch = 72 pt, 1 mm = 72 / 25.4 pt)
const PAGE_DIMS: Record<'a4' | 'letter', { w: number; h: number }> = {
  a4: { w: 595.28, h: 841.89 },
  letter: { w: 612, h: 792 },
};

function fmtKb(bytes: number): string {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

async function encodeImageAsJpeg(
  img: HTMLImageElement,
  maxSide: number,
  quality: number
): Promise<{ bytes: Uint8Array; w: number; h: number }> {
  const natW = img.naturalWidth || 1;
  const natH = img.naturalHeight || 1;
  const scale = Math.min(1, maxSide / Math.max(natW, natH));
  const w = Math.max(120, Math.round(natW * scale));
  const h = Math.max(120, Math.round(natH * scale));
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, w, h);
  ctx.drawImage(img, 0, 0, w, h);
  const blob = await new Promise<Blob>((resolve, reject) =>
    c.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('JPEG encode failed'))),
      'image/jpeg',
      quality
    )
  );
  return { bytes: new Uint8Array(await blob.arrayBuffer()), w, h };
}

export const JpgToPdfTool: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [items, setItems] = useState<ImageItem[]>([]);
  const [capTab, setCapTab] = useState<CapTab>(100);
  const [customCapKb, setCustomCapKb] = useState(150);
  const [pageSize, setPageSize] = useState<PageSize>('a4');
  const [marginPt, setMarginPt] = useState<MarginPreset>(18);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<{
    bytes: Uint8Array;
    sizeBytes: number;
    targetBytes: number;
    reached: boolean;
    quality: number;
    maxSide: number;
    pages: number;
  } | null>(null);

  const targetKb = capTab === 'custom' ? Math.max(20, Math.min(5000, customCapKb || 100)) : capTab;

  const addFiles = async (files: FileList | File[]) => {
    setError('');
    setResult(null);
    const added: ImageItem[] = [];
    for (const file of Array.from(files)) {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
        setError(`Skipped "${file.name}" — only JPG, PNG, or WebP images are supported.`);
        continue;
      }
      const url = URL.createObjectURL(file);
      try {
        const img = new Image();
        img.src = url;
        await img.decode();
        added.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          name: file.name,
          url,
          img,
        });
      } catch {
        URL.revokeObjectURL(url);
        setError(`Could not open "${file.name}".`);
      }
    }
    if (added.length) setItems((prev) => [...prev, ...added]);
  };

  const moveItem = (idx: number, dir: -1 | 1) => {
    setResult(null);
    setItems((prev) => {
      const next = [...prev];
      const target = idx + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  };

  const removeItem = (id: string) => {
    setResult(null);
    setItems((prev) => {
      const found = prev.find((x) => x.id === id);
      if (found) URL.revokeObjectURL(found.url);
      return prev.filter((x) => x.id !== id);
    });
  };

  const clearAll = () => {
    items.forEach((x) => URL.revokeObjectURL(x.url));
    setItems([]);
    setResult(null);
    setError('');
  };

  const buildPdfBytes = async (maxSide: number, quality: number): Promise<Uint8Array> => {
    const { PDFDocument } = await import('pdf-lib');
    const doc = await PDFDocument.create();
    for (const item of items) {
      const { bytes, w, h } = await encodeImageAsJpeg(item.img, maxSide, quality);
      const embedded = await doc.embedJpg(bytes);
      let pw = w;
      let ph = h;
      if (pageSize !== 'original') {
        const std = PAGE_DIMS[pageSize];
        // Match landscape image to landscape page if needed
        if (w > h) {
          pw = std.h;
          ph = std.w;
        } else {
          pw = std.w;
          ph = std.h;
        }
      }
      const page = doc.addPage([pw, ph]);
      const availW = Math.max(10, pw - marginPt * 2);
      const availH = Math.max(10, ph - marginPt * 2);
      const scale = Math.min(availW / w, availH / h);
      const drawW = w * scale;
      const drawH = h * scale;
      page.drawImage(embedded, {
        x: (pw - drawW) / 2,
        y: (ph - drawH) / 2,
        width: drawW,
        height: drawH,
      });
    }
    return await doc.save();
  };

  const generatePdf = async () => {
    if (!items.length) {
      setError('Upload at least one JPG, PNG, or WebP image first.');
      return;
    }
    setBusy(true);
    setError('');
    setResult(null);
    try {
      const targetBytes = Math.floor(targetKb * 1024);
      // Readable floor: 700px max side @ 0.42 JPEG quality
      const ladder: Array<{ maxSide: number; quality: number }> = [
        { maxSide: 1800, quality: 0.85 },
        { maxSide: 1600, quality: 0.78 },
        { maxSide: 1400, quality: 0.72 },
        { maxSide: 1200, quality: 0.65 },
        { maxSide: 1100, quality: 0.58 },
        { maxSide: 1000, quality: 0.52 },
        { maxSide: 900, quality: 0.48 },
        { maxSide: 800, quality: 0.44 },
        { maxSide: 700, quality: 0.42 },
      ];

      let best: { bytes: Uint8Array; maxSide: number; quality: number } | null = null;
      for (const step of ladder) {
        const bytes = await buildPdfBytes(step.maxSide, step.quality);
        best = { bytes, maxSide: step.maxSide, quality: step.quality };
        if (bytes.byteLength <= targetBytes) {
          setResult({
            bytes,
            sizeBytes: bytes.byteLength,
            targetBytes,
            reached: true,
            quality: step.quality,
            maxSide: step.maxSide,
            pages: items.length,
          });
          setBusy(false);
          return;
        }
      }

      if (best) {
        setResult({
          bytes: best.bytes,
          sizeBytes: best.bytes.byteLength,
          targetBytes,
          reached: false,
          quality: best.quality,
          maxSide: best.maxSide,
          pages: items.length,
        });
      }
    } catch {
      setError('Could not generate the PDF in this browser. Try fewer or smaller images.');
    } finally {
      setBusy(false);
    }
  };

  const downloadPdf = () => {
    if (!result) return;
    const blob = new Blob(
      [result.bytes.buffer.slice(result.bytes.byteOffset, result.bytes.byteOffset + result.bytes.byteLength)],
      { type: 'application/pdf' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `documents-${targetKb}kb.pdf`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="bg-card border border-border rounded-2xl p-4 sm:p-6 space-y-5 shadow-xs">
      {/* Cap preset tabs */}
      <div className="space-y-2">
        <span className="text-xs font-bold text-foreground block">1. Select Target PDF Size Cap</span>
        <div className="flex flex-wrap gap-2">
          {CAP_TABS.map((tab) => (
            <button
              key={String(tab)}
              type="button"
              onClick={() => {
                setCapTab(tab);
                setResult(null);
              }}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                capTab === tab
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-muted/20 text-foreground border-border hover:border-primary/40'
              }`}
            >
              {tab === 'custom' ? 'Custom KB' : `Under ${tab} KB`}
            </button>
          ))}
          {capTab === 'custom' && (
            <label className="flex items-center gap-1.5 text-xs font-semibold text-foreground ml-1">
              Max KB:
              <input
                type="number"
                min={20}
                max={5000}
                value={customCapKb}
                onChange={(e) => {
                  setCustomCapKb(Number(e.target.value));
                  setResult(null);
                }}
                className="w-24 px-2.5 py-1.5 rounded-lg border border-border bg-background text-xs"
              />
            </label>
          )}
        </div>
      </div>

      {/* Upload box */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          if (e.dataTransfer.files?.length) void addFiles(e.dataTransfer.files);
        }}
        className="border-2 border-dashed border-border hover:border-primary/60 rounded-xl p-5 text-center space-y-2.5 bg-muted/20"
      >
        <input
          ref={inputRef}
          type="file"
          multiple
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => {
            if (e.target.files?.length) void addFiles(e.target.files);
            e.target.value = '';
          }}
        />
        <p className="text-sm font-semibold text-foreground">
          Drop one or more JPG / PNG / WebP images here
        </p>
        <div className="flex justify-center gap-2">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 cursor-pointer"
          >
            Choose Images
          </button>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearAll}
              className="px-3 py-2 rounded-xl border border-border bg-card text-foreground text-xs font-semibold hover:border-primary/50 cursor-pointer"
            >
              Clear All
            </button>
          )}
        </div>
        <p className="text-[11px] text-muted-foreground">
          100% browser-local via pdf-lib — no document or scan is ever uploaded.
        </p>
      </div>

      {/* Page layout options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="text-xs font-semibold text-foreground space-y-1 block">
          Page Size
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(e.target.value as PageSize);
              setResult(null);
            }}
            className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs font-normal"
          >
            <option value="a4">A4 (210 × 297 mm)</option>
            <option value="letter">US Letter (8.5 × 11 in)</option>
            <option value="original">Original image size</option>
          </select>
        </label>

        <label className="text-xs font-semibold text-foreground space-y-1 block">
          Margins
          <select
            value={marginPt}
            onChange={(e) => {
              setMarginPt(Number(e.target.value) as MarginPreset);
              setResult(null);
            }}
            className="w-full px-3 py-2 rounded-xl border border-border bg-background text-xs font-normal"
          >
            <option value={0}>None (0 pt)</option>
            <option value={18}>Small (18 pt / ~6 mm)</option>
            <option value={36}>Normal (36 pt / ~12.7 mm)</option>
          </select>
        </label>
      </div>

      {/* Ordered image list */}
      {items.length > 0 && (
        <div className="space-y-2">
          <div className="text-xs font-bold text-foreground">
            Page Order ({items.length} page{items.length === 1 ? '' : 's'})
          </div>
          <ul className="space-y-2">
            {items.map((item, idx) => (
              <li key={item.id} className="flex items-center gap-3 p-2.5 rounded-xl border border-border bg-muted/10">
                <img src={item.url} alt={item.name} className="w-12 h-14 object-cover rounded-lg border border-border bg-white shrink-0" />
                <div className="min-w-0 flex-1">
                  <div className="text-xs font-bold text-foreground truncate">Page {idx + 1}: {item.name}</div>
                  <div className="text-[11px] text-muted-foreground">{item.img.naturalWidth} × {item.img.naturalHeight} px</div>
                </div>
                <div className="flex gap-1 shrink-0">
                  <button type="button" disabled={idx === 0} onClick={() => moveItem(idx, -1)} className="px-2 py-1 rounded border border-border text-xs disabled:opacity-40 cursor-pointer" aria-label="Move up">↑</button>
                  <button type="button" disabled={idx === items.length - 1} onClick={() => moveItem(idx, 1)} className="px-2 py-1 rounded border border-border text-xs disabled:opacity-40 cursor-pointer" aria-label="Move down">↓</button>
                  <button type="button" onClick={() => removeItem(item.id)} className="px-2 py-1 rounded border border-border text-xs text-red-600 dark:text-red-400 cursor-pointer" aria-label="Remove">✕</button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}

      {error && <p className="text-xs font-medium text-red-600 dark:text-red-400">{error}</p>}

      <button
        type="button"
        disabled={busy || !items.length}
        onClick={() => void generatePdf()}
        className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 disabled:opacity-50 transition cursor-pointer"
      >
        {busy ? `Compressing PDF under ${targetKb} KB…` : `Create PDF Under ${targetKb} KB`}
      </button>

      {/* Achieved size readout BEFORE download */}
      {result && (
        <div
          className={`p-4 rounded-xl border space-y-3 ${
            result.reached
              ? 'border-emerald-500/40 bg-emerald-500/10'
              : 'border-amber-500/50 bg-amber-500/10'
          }`}
        >
          {result.reached ? (
            <div className="text-xs sm:text-sm text-foreground">
              <strong>Ready:</strong> Achieved PDF size is <strong>{fmtKb(result.sizeBytes)}</strong> (inside your <strong>{targetKb} KB</strong> cap) across {result.pages} page{result.pages === 1 ? '' : 's'}.
              <span className="block text-[11px] text-muted-foreground mt-0.5">
                Encoded at max {result.maxSide} px / JPEG quality {Math.round(result.quality * 100)}%.
              </span>
            </div>
          ) : (
            <div className="text-xs sm:text-sm text-foreground">
              <strong>Could not reach {targetKb} KB at readable quality.</strong> Smallest achieved size is <strong>{fmtKb(result.sizeBytes)}</strong> ({result.pages} page{result.pages === 1 ? '' : 's'}, max {result.maxSide} px / quality {Math.round(result.quality * 100)}%). Try fewer pages, a higher cap tab (e.g. 200 KB or 300 KB), or crop excess background before uploading.
            </div>
          )}

          <button
            type="button"
            onClick={downloadPdf}
            className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 cursor-pointer"
          >
            Download PDF ({fmtKb(result.sizeBytes)})
          </button>
        </div>
      )}
    </div>
  );
};
