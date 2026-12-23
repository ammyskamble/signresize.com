import React, { useEffect, useRef, useState } from 'react';
import { compressCanvasToTargetSize } from '../utils/imageProcessor';

const OUT_W = 413; // 35 mm @ 300 DPI
const OUT_H = 531; // 45 mm @ 300 DPI
const CAP_OPTIONS = [20, 50, 100] as const;

export const ResumePhotoTool: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const previewRef = useRef<HTMLCanvasElement>(null);

  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState('resume-photo');
  const [capKb, setCapKb] = useState<number>(50);
  const [zoom, setZoom] = useState(1);
  const [panX, setPanX] = useState(0);
  const [panY, setPanY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef<{ x: number; y: number; px: number; py: number }>({ x: 0, y: 0, px: 0, py: 0 });
  const [result, setResult] = useState<{ blob: Blob; url: string; sizeKb: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (file: File) => {
    setError('');
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Please choose a JPG, PNG, or WebP photo.');
      return;
    }
    const url = URL.createObjectURL(file);
    try {
      const loaded = new Image();
      loaded.src = url;
      await loaded.decode();
      setImg(loaded);
      setFileName(file.name.replace(/\.[^.]+$/, '') || 'resume-photo');
      setZoom(1);
      setPanX(0);
      setPanY(0);
    } catch {
      setError('Could not read that image file.');
    } finally {
      URL.revokeObjectURL(url);
    }
  };

  useEffect(() => {
    if (!img) return;
    let cancelled = false;
    setBusy(true);

    const run = async () => {
      const c = previewRef.current || document.createElement('canvas');
      c.width = OUT_W;
      c.height = OUT_H;
      const ctx = c.getContext('2d');
      if (!ctx) return;

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, OUT_W, OUT_H);

      const coverScale = Math.max(OUT_W / img.naturalWidth, OUT_H / img.naturalHeight);
      const drawW = img.naturalWidth * coverScale * zoom;
      const drawH = img.naturalHeight * coverScale * zoom;
      const maxOffsetX = Math.max(0, (drawW - OUT_W) / 2);
      const maxOffsetY = Math.max(0, (drawH - OUT_H) / 2);
      const dx = (OUT_W - drawW) / 2 - panX * maxOffsetX;
      const dy = (OUT_H - drawH) / 2 - panY * maxOffsetY;
      ctx.drawImage(img, dx, dy, drawW, drawH);

      const minKb = Math.max(5, Math.round(capKb * 0.5));
      const res = await compressCanvasToTargetSize(c, 'image/jpeg', minKb, capKb, capKb, false);
      if (!cancelled) {
        setResult((prev) => {
          if (prev?.url) URL.revokeObjectURL(prev.url);
          return { blob: res.blob, url: res.dataUrl, sizeKb: res.sizeKb };
        });
        setBusy(false);
      }
    };

    void run();
    return () => {
      cancelled = true;
    };
  }, [img, capKb, zoom, panX, panY]);

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!img) return;
    dragStart.current = { x: e.clientX, y: e.clientY, px: panX, py: panY };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !img) return;
    const r = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - dragStart.current.x) / Math.max(1, r.width * 0.5);
    const dy = (e.clientY - dragStart.current.y) / Math.max(1, r.height * 0.5);
    setPanX(Math.max(-1, Math.min(1, dragStart.current.px - dx)));
    setPanY(Math.max(-1, Math.min(1, dragStart.current.py - dy)));
  };
  const onUp = () => setDragging(false);

  const download = () => {
    if (!result) return;
    const a = document.createElement('a');
    a.href = result.url;
    a.download = `${fileName}-resume-413x531-${capKb}kb.jpg`;
    a.click();
  };

  return (
    <div className="bg-card border border-border rounded-2xl p-4 sm:p-6 space-y-5 shadow-xs">
      {/* Cap preset selector */}
      <div className="space-y-2">
        <span className="text-xs font-bold text-foreground block">Target File-Size Cap (Tool Default Presets)</span>
        <div className="flex flex-wrap gap-2">
          {CAP_OPTIONS.map((kb) => (
            <button
              key={kb}
              type="button"
              onClick={() => setCapKb(kb)}
              className={`px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                capKb === kb ? 'bg-primary text-primary-foreground border-primary' : 'bg-muted/20 text-foreground border-border hover:border-primary/40'
              }`}
            >
              Under {kb} KB
            </button>
          ))}
        </div>
      </div>

      {/* Upload box */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const f = e.dataTransfer.files?.[0];
          if (f) void handleFile(f);
        }}
        className="border-2 border-dashed border-border hover:border-primary/60 rounded-xl p-4 text-center space-y-2 bg-muted/20"
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void handleFile(f);
            e.target.value = '';
          }}
        />
        <button type="button" onClick={() => inputRef.current?.click()} className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 cursor-pointer">
          {img ? 'Replace Photo' : 'Upload Resume Photo (JPG, PNG, WebP)'}
        </button>
        <p className="text-[11px] text-muted-foreground">
          Locks output to 35×45 mm (413×531 px @ 300 DPI) JPEG. 100% browser-local processing.
        </p>
        {error && <p className="text-xs font-medium text-red-600 dark:text-red-400">{error}</p>}
      </div>

      {img && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          <div className="md:col-span-5 space-y-4 bg-muted/20 border border-border rounded-xl p-4">
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <label htmlFor="res-zoom">Zoom</label>
                <span className="font-mono text-primary">{zoom.toFixed(2)}×</span>
              </div>
              <input id="res-zoom" type="range" min={1} max={3} step={0.05} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="w-full accent-primary" />
              <p className="text-[11px] text-muted-foreground">Drag preview to centre head &amp; shoulders.</p>
            </div>

            <div className="text-xs text-muted-foreground space-y-1 border-t border-border pt-3">
              <div>Output dimensions: <strong className="text-foreground">413 × 531 px (35×45 mm)</strong></div>
              <div>
                Achieved size:{' '}
                <strong className={result && result.sizeKb <= capKb ? 'text-emerald-600 dark:text-emerald-400' : 'text-foreground'}>
                  {busy ? 'Compressing…' : result ? `${result.sizeKb} KB (cap ${capKb} KB)` : '—'}
                </strong>
              </div>
            </div>

            <button
              type="button"
              onClick={download}
              disabled={!result || busy}
              className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 disabled:opacity-50 cursor-pointer"
            >
              Download JPG (413×531 px{result ? ` · ${result.sizeKb} KB` : ''})
            </button>
          </div>

          <div className="md:col-span-7 flex flex-col items-center gap-2">
            <div
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerLeave={onUp}
              className="relative w-full max-w-[260px] aspect-[35/45] border border-border rounded-xl overflow-hidden bg-white shadow-sm select-none cursor-grab active:cursor-grabbing"
            >
              <canvas ref={previewRef} className="w-full h-full block pointer-events-none" />
              <div className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 w-[58%] h-[50%] rounded-full border border-dashed border-emerald-400/90 pointer-events-none" />
            </div>
            <span className="text-[11px] text-muted-foreground">Drag to adjust framing inside 35×45 mm crop</span>
          </div>
        </div>
      )}
    </div>
  );
};
