import { useCallback, useEffect, useRef, useState } from 'react';
import { coverCrop } from '../utils/examDayTools';
import { createPdfFromJpegBlob } from '../utils/pdfGenerator';
import FeedbackPrompt from './FeedbackPrompt';

/**
 * 2x2 Picture With Name Tag Maker (Philippines)
 * - Single tile: 600 x 600 px @ 300 DPI (exact 2 x 2 inches)
 * - Optional bottom name strip: "SURNAME, FIRST NAME M.I.", >= 6 pt text (25 px @ 300 DPI), below chin
 * - Print sheet: A4 portrait 2480 x 3508 px @ 300 DPI — exact true-size 4 / 6 / 8 copies
 */
const TILE_SIZE = 600; // 2 inches @ 300 DPI
const A4_WIDTH = 2480;
const A4_HEIGHT = 3508;

type SheetCount = 4 | 6 | 8;

const GRID_MAP: Record<SheetCount, { cols: number; rows: number; label: string }> = {
  4: { cols: 2, rows: 2, label: '4 copies (2×2 grid)' },
  6: { cols: 3, rows: 2, label: '6 copies (3×2 grid)' },
  8: { cols: 2, rows: 4, label: '8 copies (2×4 grid)' },
};

export function Ph2x2NameTagTool() {
  const sheetCanvas = useRef<HTMLCanvasElement>(null);
  const tileCanvas = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const loadId = useRef(0);

  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [filename, setFilename] = useState('');
  const [zoom, setZoom] = useState(1);
  const [x, setX] = useState(50);
  const [y, setY] = useState(35);

  const [includeNameTag, setIncludeNameTag] = useState(true);
  const [nameText, setNameText] = useState('DELA CRUZ, JUAN M.');
  const [fontPt, setFontPt] = useState(8); // >= 6 pt enforced
  const [sheetCount, setSheetCount] = useState<SheetCount>(4);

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
      if (req === loadId.current) setError('Could not open this image. Please upload a JPG, PNG, or WebP photo.');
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

    // White background base
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, TILE_SIZE, TILE_SIZE);

    const safePt = Math.max(6, Math.min(12, fontPt));
    // 1 pt = 1/72 in; at 300 DPI, 1 pt = 300 / 72 = 4.1667 px
    const fontPx = Math.round(safePt * (300 / 72));
    const trimmedName = nameText.trim().toUpperCase();
    const stripHeight = includeNameTag && trimmedName ? Math.max(78, Math.round(fontPx * 2.1)) : 0;
    const photoAreaHeight = TILE_SIZE - stripHeight;

    if (image) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, TILE_SIZE, photoAreaHeight);
      ctx.clip();
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      const crop = coverCrop(image.naturalWidth, image.naturalHeight, TILE_SIZE / photoAreaHeight, zoom, x, y);
      ctx.drawImage(image, crop.x, crop.y, crop.width, crop.height, 0, 0, TILE_SIZE, photoAreaHeight);
      ctx.restore();
    } else {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, TILE_SIZE, photoAreaHeight);
      ctx.fillStyle = '#64748b';
      ctx.font = '600 26px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('Upload 2×2 Photo', TILE_SIZE / 2, photoAreaHeight / 2 - 12);
      ctx.font = '500 20px sans-serif';
      ctx.fillText('600 × 600 px @ 300 DPI', TILE_SIZE / 2, photoAreaHeight / 2 + 22);
    }

    if (stripHeight > 0) {
      // Bottom white name tag strip (below chin, never over face)
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, photoAreaHeight, TILE_SIZE, stripHeight);
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, photoAreaHeight);
      ctx.lineTo(TILE_SIZE, photoAreaHeight);
      ctx.stroke();

      // Shrink text slightly only if needed to fit within padding while keeping >= 6 pt floor
      let fittedPx = fontPx;
      ctx.font = `700 ${fittedPx}px Arial, Helvetica, sans-serif`;
      const maxWidth = TILE_SIZE - 32;
      while (ctx.measureText(trimmedName).width > maxWidth && fittedPx > 25) {
        fittedPx -= 1;
        ctx.font = `700 ${fittedPx}px Arial, Helvetica, sans-serif`;
      }
      ctx.fillStyle = '#0f172a';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(trimmedName, TILE_SIZE / 2, photoAreaHeight + stripHeight / 2);
    }

    // Crisp outer border
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, TILE_SIZE - 2, TILE_SIZE - 2);
  }, [image, zoom, x, y, includeNameTag, nameText, fontPt]);

  const drawSheet = useCallback(() => {
    drawTile();
    const el = sheetCanvas.current;
    const tile = tileCanvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !tile || !ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, A4_WIDTH, A4_HEIGHT);

    // Header guide
    ctx.fillStyle = '#475569';
    ctx.font = '600 32px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      `Philippines 2×2 Photo Sheet (${sheetCount} copies · A4 @ 300 DPI) — Print at Actual Size / 100%`,
      A4_WIDTH / 2,
      150
    );

    const { cols, rows } = GRID_MAP[sheetCount];
    const gap = 80;
    const totalW = cols * TILE_SIZE + (cols - 1) * gap;
    const totalH = rows * TILE_SIZE + (rows - 1) * gap;
    const startX = Math.round((A4_WIDTH - totalW) / 2);
    const startY = Math.round((A4_HEIGHT - totalH) / 2);

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const px = startX + c * (TILE_SIZE + gap);
        const py = startY + r * (TILE_SIZE + gap);
        ctx.drawImage(tile, px, py);
        ctx.save();
        ctx.strokeStyle = '#64748b';
        ctx.lineWidth = 2;
        ctx.setLineDash([12, 10]);
        ctx.strokeRect(px - 2, py - 2, TILE_SIZE + 4, TILE_SIZE + 4);
        ctx.restore();
      }
    }

    // Bottom disclaimer
    ctx.fillStyle = '#991b1b';
    ctx.font = '600 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      'NOT valid for CSC Civil Service Exam (hand-held tag only) or PRC LERIS online upload (no name tag online).',
      A4_WIDTH / 2,
      A4_HEIGHT - 120
    );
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
      a.download = includeNameTag ? '2x2-with-name-tag-600x600.jpg' : '2x2-plain-white-600x600.jpg';
      a.click();
      setHasDownloaded(true);
      window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
    } catch {
      setError('Could not export the single 2×2 photo.');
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
        blob = await createPdfFromJpegBlob(blob, A4_WIDTH, A4_HEIGHT, { pageSize: 'A4' });
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `2x2-name-tag-sheet-${sheetCount}up-A4.${asPdf ? 'pdf' : 'jpg'}`;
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
    <section className="grid lg:grid-cols-[380px_1fr] gap-5 items-start">
      {/* Controls */}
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
            aria-label="Upload portrait photo for 2x2 maker"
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
          <p className="text-xs text-muted-foreground mt-2">100% browser-side · white-background 2×2 crop</p>
          {filename && <p className="text-xs font-medium mt-1.5 break-all">{filename}</p>}
        </div>

        {error && <p role="alert" className="text-xs text-rose-600 dark:text-rose-400 font-medium">{error}</p>}

        {/* Optional name strip */}
        <div className="space-y-3 rounded-xl border border-border bg-muted/20 p-3.5">
          <label className="flex items-center justify-between gap-2 text-sm font-bold text-foreground cursor-pointer">
            <span>Include Bottom Name Strip</span>
            <input
              type="checkbox"
              checked={includeNameTag}
              onChange={(e) => setIncludeNameTag(e.target.checked)}
              className="w-4 h-4 accent-indigo-600"
            />
          </label>
          {includeNameTag && (
            <div className="space-y-2.5">
              <label className="block text-xs font-semibold text-foreground">
                Name Format: SURNAME, FIRST NAME M.I.
                <input
                  type="text"
                  value={nameText}
                  onChange={(e) => setNameText(e.target.value)}
                  placeholder="DELA CRUZ, JUAN M."
                  maxLength={48}
                  className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm font-semibold uppercase tracking-wide text-foreground"
                />
              </label>
              <label className="block text-xs font-semibold text-foreground">
                Text Size: <strong>{fontPt} pt</strong> (minimum 6 pt enforced)
                <input
                  type="range"
                  min={6}
                  max={12}
                  step={0.5}
                  value={fontPt}
                  onChange={(e) => setFontPt(Number(e.target.value))}
                  className="block w-full h-7 accent-indigo-600 mt-1"
                />
              </label>
            </div>
          )}
        </div>

        {/* Framing controls */}
        {image && (
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Crop &amp; Position (Keep strip below chin)</p>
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

        {/* Sheet copies */}
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Print Sheet Layout (A4 @ 300 DPI)</div>
          <div className="grid grid-cols-3 gap-2">
            {([4, 6, 8] as SheetCount[]).map((count) => (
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
            {busy ? 'Preparing…' : `Download ${sheetCount}-Copy A4 Print PDF`}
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
              Single 2×2 JPG
            </button>
          </div>
          <FeedbackPrompt downloaded={hasDownloaded} tool="PH 2x2 Name Tag Maker" />
        </div>
      </div>

      {/* Live Previews */}
      <div className="space-y-4">
        <div className="rounded-2xl border border-border bg-muted/40 p-4 flex flex-col items-center gap-2">
          <div className="w-full flex justify-between text-xs font-semibold text-muted-foreground">
            <span>SINGLE 2×2 PREVIEW</span>
            <span>600 × 600 px @ 300 DPI</span>
          </div>
          <canvas
            ref={tileCanvas}
            width={TILE_SIZE}
            height={TILE_SIZE}
            className="w-full max-w-[260px] h-auto bg-white shadow-md rounded-md"
            aria-label="Preview of single 2 by 2 inch photo with optional name tag strip"
          />
        </div>

        <div className="rounded-2xl border border-border bg-muted/40 p-4 flex flex-col items-center gap-2">
          <div className="w-full flex justify-between text-xs font-semibold text-muted-foreground">
            <span>PRINT SHEET PREVIEW — {GRID_MAP[sheetCount].label.toUpperCase()}</span>
            <span>A4 · 2480 × 3508 px</span>
          </div>
          <canvas
            ref={sheetCanvas}
            width={A4_WIDTH}
            height={A4_HEIGHT}
            className="w-full max-w-[380px] h-auto bg-white shadow-md rounded-md border border-border"
            aria-label={`Preview of A4 print sheet with ${sheetCount} copies of 2 by 2 inch photo`}
          />
          <p className="text-xs text-muted-foreground text-center max-w-md">
            Print the PDF on <strong>A4 glossy/matte photo paper</strong> at <strong>Actual Size / 100%</strong> (turn off “Fit to page”) and cut along the dashed borders.
          </p>
        </div>
      </div>
    </section>
  );
}
