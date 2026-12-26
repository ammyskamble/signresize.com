import { useCallback, useEffect, useRef, useState } from 'react';
import { coverCrop } from '../utils/examDayTools';
import { createPdfFromJpegBlob } from '../utils/pdfGenerator';
import FeedbackPrompt from './FeedbackPrompt';

/**
 * 1x1 ID Picture Maker (Philippines)
 * - Single tile: 300 x 300 px @ 300 DPI (exact 1 x 1 inch)
 * - Background option: Plain White (#ffffff) or ID Blue (#1d4ed8)
 * - Print sheet: 4R (6 x 4 in) 1800 x 1200 px @ 300 DPI — exact true-size 8 / 12 / 15 copies
 */
const TILE_SIZE = 300; // 1 inch @ 300 DPI
const SHEET_W = 1800; // 6 inches @ 300 DPI
const SHEET_H = 1200; // 4 inches @ 300 DPI

type BgChoice = 'white' | 'blue';
type SheetCount = 8 | 12 | 15;

const BG_MAP: Record<BgChoice, { hex: string; label: string }> = {
  white: { hex: '#ffffff', label: 'White Background (Pag-IBIG / TESDA)' },
  blue: { hex: '#1d4ed8', label: 'Blue Background (School / Company ID)' },
};

const GRID_MAP: Record<SheetCount, { cols: number; rows: number; label: string }> = {
  8: { cols: 4, rows: 2, label: '8 copies (4×2)' },
  12: { cols: 4, rows: 3, label: '12 copies (4×3)' },
  15: { cols: 5, rows: 3, label: '15 copies (5×3)' },
};

export function Ph1x1IdPictureTool() {
  const sheetCanvas = useRef<HTMLCanvasElement>(null);
  const tileCanvas = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const loadId = useRef(0);

  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [filename, setFilename] = useState('');
  const [zoom, setZoom] = useState(1);
  const [x, setX] = useState(50);
  const [y, setY] = useState(35);
  const [bg, setBg] = useState<BgChoice>('white');
  const [sheetCount, setSheetCount] = useState<SheetCount>(12);

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [hasDownloaded, setHasDownloaded] = useState(false);

  useEffect(() => () => { loadId.current++; }, []);

  async function load(source: string, name: string, revoke = false) {
    const req = ++loadId.current;
    setError('');
    setLoading(true);
    try {
      const img = new Image();
      img.src = source;
      await img.decode();
      if (req !== loadId.current) return;
      setImage(img);
      setFilename(name);
      setZoom(1);
      setX(50);
      setY(35);
    } catch {
      if (req === loadId.current) setError('Could not open this image. Please choose a JPG, PNG, or WebP photo.');
    } finally {
      if (revoke) URL.revokeObjectURL(source);
      if (req === loadId.current) setLoading(false);
    }
  }

  function handleFile(file?: File) {
    if (!file || busy || loading) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Please choose a JPG, PNG, or WebP photo.');
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      setError('Please choose an image smaller than 20 MB.');
      return;
    }
    void load(URL.createObjectURL(file), file.name, true);
  }

  const drawTile = useCallback(() => {
    const el = tileCanvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;

    ctx.fillStyle = BG_MAP[bg].hex;
    ctx.fillRect(0, 0, TILE_SIZE, TILE_SIZE);

    if (image) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      const crop = coverCrop(image.naturalWidth, image.naturalHeight, 1, zoom, x, y);
      ctx.drawImage(image, crop.x, crop.y, crop.width, crop.height, 0, 0, TILE_SIZE, TILE_SIZE);
    } else {
      ctx.fillStyle = bg === 'blue' ? 'rgba(255,255,255,0.9)' : '#475569';
      ctx.font = '600 22px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('1×1 ID Photo', TILE_SIZE / 2, TILE_SIZE / 2 - 8);
      ctx.font = '500 16px sans-serif';
      ctx.fillText('300 × 300 px', TILE_SIZE / 2, TILE_SIZE / 2 + 18);
    }
  }, [image, zoom, x, y, bg]);

  const drawSheet = useCallback(() => {
    drawTile();
    const el = sheetCanvas.current;
    const tile = tileCanvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !tile || !ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, SHEET_W, SHEET_H);

    ctx.fillStyle = '#475569';
    ctx.font = '600 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      `1×1 ID Print Sheet — ${sheetCount} copies (300×300 px @ 300 DPI) — Print on 4R (6×4") at 100% Actual Size`,
      SHEET_W / 2,
      46
    );

    const { cols, rows } = GRID_MAP[sheetCount];
    const gapX = Math.round((SHEET_W - cols * TILE_SIZE) / (cols + 1));
    const usableH = SHEET_H - 96;
    const gapY = Math.round((usableH - rows * TILE_SIZE) / (rows + 1));
    const topOffset = 68;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const px = gapX + c * (TILE_SIZE + gapX);
        const py = topOffset + gapY + r * (TILE_SIZE + gapY);
        ctx.drawImage(tile, px, py);
        ctx.save();
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([8, 6]);
        ctx.strokeRect(px - 1, py - 1, TILE_SIZE + 2, TILE_SIZE + 2);
        ctx.restore();
      }
    }
  }, [drawTile, sheetCount]);

  useEffect(() => {
    const id = requestAnimationFrame(drawSheet);
    return () => cancelAnimationFrame(id);
  }, [drawSheet]);

  async function downloadSingle() {
    if (!tileCanvas.current || !image || busy) return;
    setBusy(true);
    try {
      drawTile();
      const blob = await new Promise<Blob>((resolve, reject) =>
        tileCanvas.current!.toBlob((b) => (b ? resolve(b) : reject(new Error('Export failed'))), 'image/jpeg', 0.95)
      );
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `1x1-id-300x300-${bg}.jpg`;
      a.click();
      setHasDownloaded(true);
      window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
    } catch {
      setError('Could not export the single 1×1 photo.');
    } finally {
      setBusy(false);
    }
  }

  async function downloadSheet(asPdf: boolean) {
    if (!sheetCanvas.current || !image || busy) return;
    setBusy(true);
    try {
      drawSheet();
      let blob = await new Promise<Blob>((resolve, reject) =>
        sheetCanvas.current!.toBlob((b) => (b ? resolve(b) : reject(new Error('Export failed'))), 'image/jpeg', 0.95)
      );
      if (asPdf) {
        blob = await createPdfFromJpegBlob(blob, SHEET_W, SHEET_H, { pageSize: '4x6' });
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `1x1-id-sheet-${sheetCount}up-4R-${bg}.${asPdf ? 'pdf' : 'jpg'}`;
      a.click();
      setHasDownloaded(true);
      window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
    } catch {
      setError('Could not export the print sheet.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="grid lg:grid-cols-[360px_1fr] gap-5 items-start">
      <div className="rounded-2xl border border-border bg-card p-4 sm:p-5 space-y-4">
        <div
          className={`rounded-xl border-2 border-dashed p-4 text-center transition-colors ${
            dragging ? 'border-primary bg-primary/10' : 'border-primary/30 bg-primary/5'
          }`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files[0]); }}
        >
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label="Upload photo for 1x1 ID picture"
            className="hidden"
            onChange={(e) => { handleFile(e.target.files?.[0]); e.target.value = ''; }}
          />
          <button
            type="button"
            disabled={loading || busy}
            onClick={() => inputRef.current?.click()}
            className="w-full min-h-12 px-4 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-sm shadow-sm disabled:opacity-50"
          >
            {loading ? 'Opening photo…' : image ? 'Replace Photo' : 'Upload Photo (JPG / PNG / WebP)'}
          </button>
          <p className="text-xs text-muted-foreground mt-2">300 × 300 px @ 300 DPI · 100% browser-side</p>
          {filename && <p className="text-xs font-medium mt-1.5 break-all">{filename}</p>}
        </div>

        {error && <p role="alert" className="text-xs text-rose-600 dark:text-rose-400 font-medium">{error}</p>}

        {/* Background color option */}
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Background Option</div>
          <div className="grid grid-cols-2 gap-2">
            {(['white', 'blue'] as BgChoice[]).map((choice) => (
              <button
                key={choice}
                type="button"
                aria-pressed={bg === choice}
                onClick={() => setBg(choice)}
                className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-bold transition ${
                  bg === choice
                    ? 'border-primary bg-primary/10 text-primary ring-1 ring-primary'
                    : 'border-border bg-background text-foreground hover:border-primary/40'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full border border-slate-400 shrink-0 ${
                    choice === 'white' ? 'bg-white' : 'bg-blue-700'
                  }`}
                />
                {choice === 'white' ? 'White BG' : 'Blue BG'}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Applies behind transparent PNG/WebP cutouts. For opaque photos, use our <a href="/background-remover/" className="text-primary underline underline-offset-2">Background Remover</a> first, then upload the cutout here.
          </p>
        </div>

        {/* Framing */}
        {image && (
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Crop &amp; Position</p>
            {[
              { label: 'Zoom', value: zoom, min: 1, max: 2.5, step: 0.01, set: setZoom },
              { label: 'Horizontal', value: x, min: 0, max: 100, step: 1, set: setX },
              { label: 'Vertical', value: y, min: 0, max: 100, step: 1, set: setY },
            ].map((ctrl) => (
              <label key={ctrl.label} className="block text-xs font-semibold text-foreground">
                {ctrl.label}
                <input
                  type="range"
                  min={ctrl.min}
                  max={ctrl.max}
                  step={ctrl.step}
                  value={ctrl.value}
                  onChange={(e) => ctrl.set(Number(e.target.value))}
                  className="block w-full h-7 accent-indigo-600"
                />
              </label>
            ))}
          </div>
        )}

        {/* Print sheet count */}
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">4R Print Sheet Copies</div>
          <div className="grid grid-cols-3 gap-2">
            {([8, 12, 15] as SheetCount[]).map((count) => (
              <button
                key={count}
                type="button"
                aria-pressed={sheetCount === count}
                onClick={() => setSheetCount(count)}
                className={`py-2 px-2 rounded-xl border text-xs font-bold transition ${
                  sheetCount === count
                    ? 'border-primary bg-primary/10 text-primary ring-1 ring-primary'
                    : 'border-border bg-background text-foreground hover:border-primary/40'
                }`}
              >
                {count} copies
              </button>
            ))}
          </div>
        </div>

        {/* Downloads */}
        <div className="space-y-2 pt-1">
          <button
            type="button"
            disabled={!image || busy}
            onClick={() => void downloadSheet(true)}
            className="w-full min-h-11 rounded-xl bg-primary text-primary-foreground text-sm font-bold disabled:opacity-40"
          >
            {busy ? 'Preparing…' : `Download ${sheetCount}-Copy 4R Print PDF`}
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={!image || busy}
              onClick={() => void downloadSheet(false)}
              className="min-h-10 rounded-xl border border-border text-xs font-bold text-foreground disabled:opacity-40"
            >
              Sheet JPG
            </button>
            <button
              type="button"
              disabled={!image || busy}
              onClick={() => void downloadSingle()}
              className="min-h-10 rounded-xl border border-border text-xs font-bold text-foreground disabled:opacity-40"
            >
              Single 1×1 JPG
            </button>
          </div>
          <FeedbackPrompt downloaded={hasDownloaded} tool="PH 1x1 ID Picture Maker" />
        </div>
      </div>

      {/* Previews */}
      <div className="space-y-4">
        <div className="rounded-2xl border border-border bg-muted/40 p-4 flex flex-col items-center gap-2">
          <div className="w-full flex justify-between text-xs font-semibold text-muted-foreground">
            <span>SINGLE 1×1 PREVIEW ({bg.toUpperCase()} BG)</span>
            <span>300 × 300 px @ 300 DPI</span>
          </div>
          <canvas
            ref={tileCanvas}
            width={TILE_SIZE}
            height={TILE_SIZE}
            className="w-full max-w-[200px] h-auto bg-white shadow-md rounded-md border border-border"
            aria-label="Preview of single 1 by 1 inch ID picture"
          />
        </div>

        <div className="rounded-2xl border border-border bg-muted/40 p-4 flex flex-col items-center gap-2">
          <div className="w-full flex justify-between text-xs font-semibold text-muted-foreground">
            <span>4R PRINT SHEET — {GRID_MAP[sheetCount].label.toUpperCase()}</span>
            <span>1800 × 1200 px (6×4 in)</span>
          </div>
          <canvas
            ref={sheetCanvas}
            width={SHEET_W}
            height={SHEET_H}
            className="w-full h-auto bg-white shadow-md rounded-md border border-border"
            aria-label={`Preview of 4R print sheet with ${sheetCount} copies of 1 by 1 inch ID photo`}
          />
          <p className="text-xs text-muted-foreground text-center max-w-lg">
            Print on <strong>4R (6 × 4 in) glossy or matte photo paper</strong> at <strong>Actual Size / 100%</strong> (turn off “Fit to page”) and cut along the dashed guides.
          </p>
        </div>
      </div>
    </section>
  );
}
