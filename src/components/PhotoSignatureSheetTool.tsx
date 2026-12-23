import React, { useRef, useState } from 'react';

const MM_TO_PT = 72 / 25.4;
const A4_W_MM = 210;
const A4_H_MM = 297;
const A4_W_PX_300 = 2480; // 210 mm @ 300 DPI
const A4_H_PX_300 = 3508; // 297 mm @ 300 DPI

interface UploadedAsset {
  url: string;
  img: HTMLImageElement;
}

export const PhotoSignatureSheetTool: React.FC = () => {
  const photoRef = useRef<HTMLInputElement>(null);
  const sigRef = useRef<HTMLInputElement>(null);
  const thumbRef = useRef<HTMLInputElement>(null);

  const [photo, setPhoto] = useState<UploadedAsset | null>(null);
  const [sig, setSig] = useState<UploadedAsset | null>(null);
  const [thumb, setThumb] = useState<UploadedAsset | null>(null);

  const [photoWmm, setPhotoWmm] = useState(35);
  const [photoHmm, setPhotoHmm] = useState(45);
  const [photoCount, setPhotoCount] = useState(4);

  const [sigWmm, setSigWmm] = useState(35);
  const [sigHmm, setSigHmm] = useState(15);
  const [sigCount, setSigCount] = useState(2);

  const [includeThumb, setIncludeThumb] = useState(false);
  const [thumbWmm, setThumbWmm] = useState(35);
  const [thumbHmm, setThumbHmm] = useState(15);
  const [thumbCount, setThumbCount] = useState(2);

  const [cutGuides, setCutGuides] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const loadAsset = async (
    file: File,
    setter: React.Dispatch<React.SetStateAction<UploadedAsset | null>>,
    prev: UploadedAsset | null
  ) => {
    setError('');
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Upload JPG, PNG, or WebP images only.');
      return;
    }
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      if (prev) URL.revokeObjectURL(prev.url);
      setter({ url, img });
    } catch {
      URL.revokeObjectURL(url);
      setError('Could not read that image.');
    }
  };

  // Compute exact A4 layout in mm so HTML print, PDF, and 300 DPI JPG match 1:1
  const marginMm = 12;
  const gapMm = 6;

  interface Cell {
    kind: 'photo' | 'sig' | 'thumb';
    label: string;
    xMm: number;
    yMm: number;
    wMm: number;
    hMm: number;
    asset: UploadedAsset | null;
  }

  const buildLayout = (): Cell[] => {
    const cells: Cell[] = [];
    let cursorY = marginMm + 12; // room for header line

    const pushRowGroup = (
      kind: Cell['kind'],
      label: string,
      count: number,
      wMm: number,
      hMm: number,
      asset: UploadedAsset | null
    ) => {
      if (count <= 0) return;
      let cursorX = marginMm;
      for (let i = 0; i < count; i++) {
        if (cursorX + wMm > A4_W_MM - marginMm) {
          cursorX = marginMm;
          cursorY += hMm + gapMm;
        }
        cells.push({ kind, label, xMm: cursorX, yMm: cursorY, wMm, hMm, asset });
        cursorX += wMm + gapMm;
      }
      cursorY += hMm + 10;
    };

    pushRowGroup('photo', `Photo ${photoWmm}×${photoHmm}mm`, photoCount, photoWmm, photoHmm, photo);
    pushRowGroup('sig', `Signature ${sigWmm}×${sigHmm}mm`, sigCount, sigWmm, sigHmm, sig);
    if (includeThumb) {
      pushRowGroup('thumb', `Thumb ${thumbWmm}×${thumbHmm}mm`, thumbCount, thumbWmm, thumbHmm, thumb);
    }
    return cells;
  };

  const layout = buildLayout();

  const imgToJpegBytes = async (asset: UploadedAsset): Promise<Uint8Array> => {
    const c = document.createElement('canvas');
    c.width = asset.img.naturalWidth || 1;
    c.height = asset.img.naturalHeight || 1;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(asset.img, 0, 0);
    const blob = await new Promise<Blob>((resolve) =>
      c.toBlob((b) => resolve(b!), 'image/jpeg', 0.94)
    );
    return new Uint8Array(await blob.arrayBuffer());
  };

  const downloadPdf = async () => {
    setBusy(true);
    setError('');
    try {
      const { PDFDocument, rgb } = await import('pdf-lib');
      const doc = await PDFDocument.create();
      const page = doc.addPage([A4_W_MM * MM_TO_PT, A4_H_MM * MM_TO_PT]);

      // Cache embedded images
      const cache = new Map<string, any>();
      const getEmbedded = async (asset: UploadedAsset) => {
        if (!cache.has(asset.url)) {
          const bytes = await imgToJpegBytes(asset);
          cache.set(asset.url, await doc.embedJpg(bytes));
        }
        return cache.get(asset.url);
      };

      const pageHpt = A4_H_MM * MM_TO_PT;
      for (const cell of layout) {
        const x = cell.xMm * MM_TO_PT;
        const w = cell.wMm * MM_TO_PT;
        const h = cell.hMm * MM_TO_PT;
        const y = pageHpt - cell.yMm * MM_TO_PT - h;

        if (cutGuides) {
          page.drawRectangle({
            x,
            y,
            width: w,
            height: h,
            borderColor: rgb(0.45, 0.48, 0.54),
            borderWidth: 0.7,
            borderDashArray: [3, 2],
          });
        }

        if (cell.asset) {
          const embedded = await getEmbedded(cell.asset);
          page.drawImage(embedded, { x, y, width: w, height: h });
        }
      }

      const outBytes = await doc.save();
      const blob = new Blob(
        [outBytes.buffer.slice(outBytes.byteOffset, outBytes.byteOffset + outBytes.byteLength)],
        { type: 'application/pdf' }
      );
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `photo-signature-sheet-A4-${photoWmm}x${photoHmm}mm.pdf`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setError('Could not generate the A4 PDF sheet.');
    } finally {
      setBusy(false);
    }
  };

  const downloadJpg = async () => {
    setBusy(true);
    setError('');
    try {
      const c = document.createElement('canvas');
      c.width = A4_W_PX_300;
      c.height = A4_H_PX_300;
      const ctx = c.getContext('2d')!;
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, c.width, c.height);

      const pxPerMm = A4_W_PX_300 / A4_W_MM;
      for (const cell of layout) {
        const x = cell.xMm * pxPerMm;
        const y = cell.yMm * pxPerMm;
        const w = cell.wMm * pxPerMm;
        const h = cell.hMm * pxPerMm;
        if (cell.asset) {
          ctx.drawImage(cell.asset.img, x, y, w, h);
        }
        if (cutGuides) {
          ctx.save();
          ctx.setLineDash([12, 8]);
          ctx.strokeStyle = '#6b7280';
          ctx.lineWidth = 2.5;
          ctx.strokeRect(x, y, w, h);
          ctx.restore();
        }
      }

      const blob = await new Promise<Blob>((resolve) =>
        c.toBlob((b) => resolve(b!), 'image/jpeg', 0.94)
      );
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `photo-signature-sheet-A4-300dpi.jpg`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      setError('Could not export the 300 DPI JPG sheet.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Controls (hidden when printing) */}
      <div className="print:hidden bg-card border border-border rounded-2xl p-4 sm:p-6 space-y-5 shadow-xs">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Photo */}
          <div className="p-4 rounded-xl border border-border bg-muted/10 space-y-2.5">
            <div className="text-xs font-bold text-foreground">1. Passport Photo</div>
            <input ref={photoRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) void loadAsset(f, setPhoto, photo); }} />
            <button type="button" onClick={() => photoRef.current?.click()} className="w-full py-2 rounded-lg bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 cursor-pointer">
              {photo ? 'Replace Photo' : 'Upload Photo'}
            </button>
            <div className="grid grid-cols-3 gap-1.5 text-[11px]">
              <label>W (mm)<input type="number" min={15} max={80} value={photoWmm} onChange={(e) => setPhotoWmm(Number(e.target.value))} className="w-full px-1.5 py-1 rounded border border-border bg-background" /></label>
              <label>H (mm)<input type="number" min={15} max={90} value={photoHmm} onChange={(e) => setPhotoHmm(Number(e.target.value))} className="w-full px-1.5 py-1 rounded border border-border bg-background" /></label>
              <label>Copies<input type="number" min={1} max={12} value={photoCount} onChange={(e) => setPhotoCount(Number(e.target.value))} className="w-full px-1.5 py-1 rounded border border-border bg-background" /></label>
            </div>
          </div>

          {/* Signature */}
          <div className="p-4 rounded-xl border border-border bg-muted/10 space-y-2.5">
            <div className="text-xs font-bold text-foreground">2. Signature</div>
            <input ref={sigRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) void loadAsset(f, setSig, sig); }} />
            <button type="button" onClick={() => sigRef.current?.click()} className="w-full py-2 rounded-lg border border-border bg-card text-foreground text-xs font-bold hover:border-primary/50 cursor-pointer">
              {sig ? 'Replace Signature' : 'Upload Signature'}
            </button>
            <div className="grid grid-cols-3 gap-1.5 text-[11px]">
              <label>W (mm)<input type="number" min={15} max={100} value={sigWmm} onChange={(e) => setSigWmm(Number(e.target.value))} className="w-full px-1.5 py-1 rounded border border-border bg-background" /></label>
              <label>H (mm)<input type="number" min={8} max={50} value={sigHmm} onChange={(e) => setSigHmm(Number(e.target.value))} className="w-full px-1.5 py-1 rounded border border-border bg-background" /></label>
              <label>Copies<input type="number" min={1} max={10} value={sigCount} onChange={(e) => setSigCount(Number(e.target.value))} className="w-full px-1.5 py-1 rounded border border-border bg-background" /></label>
            </div>
          </div>

          {/* Optional Thumb */}
          <div className="p-4 rounded-xl border border-border bg-muted/10 space-y-2.5">
            <label className="flex items-center gap-2 text-xs font-bold text-foreground cursor-pointer">
              <input type="checkbox" checked={includeThumb} onChange={(e) => setIncludeThumb(e.target.checked)} className="accent-primary" />
              3. Include Thumb (Optional)
            </label>
            <input ref={thumbRef} type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) void loadAsset(f, setThumb, thumb); }} />
            <button type="button" disabled={!includeThumb} onClick={() => thumbRef.current?.click()} className="w-full py-2 rounded-lg border border-border bg-card text-foreground text-xs font-bold hover:border-primary/50 disabled:opacity-40 cursor-pointer">
              {thumb ? 'Replace Thumb' : 'Upload Thumb'}
            </button>
            <div className="grid grid-cols-3 gap-1.5 text-[11px]">
              <label>W (mm)<input disabled={!includeThumb} type="number" min={15} max={80} value={thumbWmm} onChange={(e) => setThumbWmm(Number(e.target.value))} className="w-full px-1.5 py-1 rounded border border-border bg-background disabled:opacity-40" /></label>
              <label>H (mm)<input disabled={!includeThumb} type="number" min={10} max={60} value={thumbHmm} onChange={(e) => setThumbHmm(Number(e.target.value))} className="w-full px-1.5 py-1 rounded border border-border bg-background disabled:opacity-40" /></label>
              <label>Copies<input disabled={!includeThumb} type="number" min={1} max={10} value={thumbCount} onChange={(e) => setThumbCount(Number(e.target.value))} className="w-full px-1.5 py-1 rounded border border-border bg-background disabled:opacity-40" /></label>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border">
          <label className="flex items-center gap-2 text-xs font-semibold text-foreground cursor-pointer">
            <input type="checkbox" checked={cutGuides} onChange={(e) => setCutGuides(e.target.checked)} className="accent-primary" />
            Show dashed cut guides
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => window.print()} className="px-4 py-2 rounded-xl border border-border bg-card text-foreground text-xs font-bold hover:border-primary/50 cursor-pointer">
              🖨️ Print A4 Sheet (100% Scale)
            </button>
            <button type="button" disabled={busy} onClick={() => void downloadPdf()} className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 disabled:opacity-50 cursor-pointer">
              Download A4 PDF
            </button>
            <button type="button" disabled={busy} onClick={() => void downloadJpg()} className="px-4 py-2 rounded-xl border border-border bg-card text-foreground text-xs font-bold hover:border-primary/50 disabled:opacity-50 cursor-pointer">
              Download 300 DPI JPG
            </button>
          </div>
        </div>

        {error && <p className="text-xs font-medium text-red-600 dark:text-red-400">{error}</p>}
      </div>

      {/* Exact CSS mm A4 Sheet Preview (also used directly for @media print!) */}
      <div className="overflow-auto flex justify-center">
        <div
          id="a4-print-sheet"
          style={{ width: `${A4_W_MM}mm`, minHeight: `${A4_H_MM}mm` }}
          className="relative bg-white text-slate-900 border border-slate-300 shadow-lg shrink-0 print:border-0 print:shadow-none"
        >
          <div style={{ position: 'absolute', left: `${marginMm}mm`, top: `${marginMm}mm`, fontSize: '3mm' }} className="text-slate-500 font-medium print:hidden">
            A4 Sheet (210 × 297 mm) — Print at 100% / Actual Size (disable Fit-to-Page)
          </div>
          {layout.map((cell, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${cell.xMm}mm`,
                top: `${cell.yMm}mm`,
                width: `${cell.wMm}mm`,
                height: `${cell.hMm}mm`,
              }}
              className={`flex items-center justify-center overflow-hidden ${cutGuides ? 'border border-dashed border-slate-500' : ''}`}
            >
              {cell.asset ? (
                <img src={cell.asset.url} alt={cell.label} className="w-full h-full object-fill" />
              ) : (
                <span style={{ fontSize: '2.6mm' }} className="text-slate-400 text-center px-1 leading-tight">
                  {cell.label}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
