import { useCallback, useEffect, useRef, useState } from 'react';
import { coverCrop } from '../utils/examDayTools';
import { createPdfFromJpegBlob } from '../utils/pdfGenerator';
import FeedbackPrompt from './FeedbackPrompt';

/**
 * CSC CSE-PPT 4-Copy Print Sheet (4.5 x 3.5 cm = 413 x 531 px @ 300 DPI)
 * Output canvas: 1800 x 1200 px (6 x 4 inch photo paper at 300 DPI, 4 copies in 2x2 or 4x1 row).
 * Using 4x1 row? 4 * 413 = 1652 px <= 1800 px! GapX = (1800 - 1652) / 5 = 29.6 px.
 * Vertically centered: (1200 - 531) / 2 = 334.5 px — plenty of room for cut lines & footer note!
 * Strictly crop & print-sheet ONLY: NEVER generates or overlays a digital name tag.
 */
const CSC_SHEET = {
  width: 1800,
  height: 1200,
  photoWidth: 413, // 3.5 cm @ 300 DPI
  photoHeight: 531, // 4.5 cm @ 300 DPI
  copies: 4,
  dpi: 300,
};

function cscSheetPositions() {
  const gapX = (CSC_SHEET.width - CSC_SHEET.copies * CSC_SHEET.photoWidth) / (CSC_SHEET.copies + 1);
  const y = Math.round((CSC_SHEET.height - CSC_SHEET.photoHeight) / 2);
  return Array.from({ length: CSC_SHEET.copies }, (_, i) => ({
    x: Math.round(gapX + i * (CSC_SHEET.photoWidth + gapX)),
    y,
    width: CSC_SHEET.photoWidth,
    height: CSC_SHEET.photoHeight,
  }));
}

export function CscPhotoPrintSheet() {
  const [hasDownloaded, setHasDownloaded] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const tile = useRef<HTMLCanvasElement | null>(null);
  const loadId = useRef(0);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [filename, setFilename] = useState('');
  const [zoom, setZoom] = useState(1);
  const [x, setX] = useState(50);
  const [y, setY] = useState(50);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [confirmed, setConfirmed] = useState(false);

  useEffect(() => () => { loadId.current++; }, []);

  async function load(source: string, name: string, revoke = false) {
    const request = ++loadId.current;
    setError('');
    setLoading(true);
    try {
      const img = new Image();
      img.src = source;
      await img.decode();
      if (request !== loadId.current) return;
      setImage(img);
      setFilename(name);
      setZoom(1);
      setX(50);
      setY(50);
      setConfirmed(false);
    } catch {
      if (request === loadId.current) {
        setError('This image could not be opened. Please use a JPG, PNG, or WebP photo.');
      }
    } finally {
      if (revoke) URL.revokeObjectURL(source);
      if (request === loadId.current) setLoading(false);
    }
  }

  function upload(file?: File) {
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

  const renderSheet = useCallback(() => {
    const el = canvas.current;
    const ctx = el?.getContext('2d');
    if (!el || !ctx) return;

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, el.width, el.height);

    // Subtle header guide text on the print margin (outside photo cut boxes)
    ctx.fillStyle = '#64748b';
    ctx.font = '600 22px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      'CSC CSE-PPT 2027 Print Sheet — 4 × (4.5 × 3.5 cm / 413 × 531 px @ 300 DPI) — Print on 6×4" paper at 100% Actual Size',
      el.width / 2,
      140
    );

    if (image) {
      const photo = tile.current ?? (tile.current = document.createElement('canvas'));
      photo.width = CSC_SHEET.photoWidth;
      photo.height = CSC_SHEET.photoHeight;
      const photoCtx = photo.getContext('2d');
      if (!photoCtx) return;
      photoCtx.fillStyle = '#ffffff';
      photoCtx.fillRect(0, 0, photo.width, photo.height);
      photoCtx.imageSmoothingEnabled = true;
      photoCtx.imageSmoothingQuality = 'high';
      const crop = coverCrop(image.naturalWidth, image.naturalHeight, 35 / 45, zoom, x, y);
      photoCtx.drawImage(image, crop.x, crop.y, crop.width, crop.height, 0, 0, photo.width, photo.height);
    }

    for (const [idx, pos] of cscSheetPositions().entries()) {
      if (image && tile.current) {
        ctx.drawImage(tile.current, pos.x, pos.y);
      } else {
        ctx.fillStyle = '#f1f5f9';
        ctx.fillRect(pos.x, pos.y, pos.width, pos.height);
        ctx.fillStyle = '#475569';
        ctx.font = '600 26px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`Copy ${idx + 1} of 4`, pos.x + pos.width / 2, pos.y + pos.height / 2 - 18);
        ctx.font = '500 21px sans-serif';
        ctx.fillText('4.5 × 3.5 cm', pos.x + pos.width / 2, pos.y + pos.height / 2 + 16);
        ctx.fillText('413 × 531 px', pos.x + pos.width / 2, pos.y + pos.height / 2 + 46);
      }
      // Dashed trim border
      ctx.save();
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 1.5;
      ctx.setLineDash([8, 6]);
      ctx.strokeRect(pos.x, pos.y, pos.width, pos.height);
      ctx.restore();
    }

    // Reminder note in bottom margin
    ctx.fillStyle = '#991b1b';
    ctx.font = '600 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      'REMINDER: Your photo MUST show you holding a HANDWRITTEN name tag (~1 in below chin). Digital tags are NOT accepted by CSC.',
      el.width / 2,
      el.height - 130
    );
  }, [image, zoom, x, y]);

  useEffect(() => {
    const frame = requestAnimationFrame(renderSheet);
    return () => cancelAnimationFrame(frame);
  }, [renderSheet]);

  async function download(pdf: boolean) {
    if (!canvas.current || !image || !confirmed || busy || loading) return;
    setBusy(true);
    setError('');
    try {
      renderSheet();
      let blob = await new Promise<Blob>((resolve, reject) =>
        canvas.current!.toBlob(
          (b) => (b ? resolve(b) : reject(new Error('Image export failed'))),
          'image/jpeg',
          0.96
        )
      );
      if (pdf) {
        blob = await createPdfFromJpegBlob(blob, CSC_SHEET.width, CSC_SHEET.height, { pageSize: '4x6' });
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `csc-cse-ppt-4-photos-4.5x3.5cm-6x4.${pdf ? 'pdf' : 'jpg'}`;
      a.click();
      setHasDownloaded(true);
      window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
    } catch {
      setError('Could not export the print sheet. Try another photo or browser.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="grid lg:grid-cols-[360px_1fr] lg:grid-rows-[auto_1fr] gap-4 items-start">
      <div className="order-1 lg:col-start-1 rounded-2xl border border-border bg-card p-4 sm:p-5 space-y-4 min-w-0">
        <div>
          <h3 className="text-lg font-bold text-foreground">4-Copy CSC Print Sheet</h3>
          <p className="text-xs text-muted-foreground mt-1">
            4 identical copies · 4.5 × 3.5 cm (413 × 531 px @ 300 DPI) · 6 × 4 in (4R) photo paper
          </p>
        </div>

        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-900 dark:text-rose-200 leading-relaxed">
          <strong>No digital name tag generator:</strong> Upload a photo already taken with your <strong>hand-held, handwritten</strong> name tag (~1 inch below chin). This tool only crops and arranges 4 copies for printing.
        </div>

        <div
          className={`rounded-xl border-2 border-dashed p-4 text-center transition-colors ${
            dragging ? 'border-primary bg-primary/10' : 'border-primary/30 bg-primary/5'
          }`}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={(e) => { e.preventDefault(); setDragging(false); upload(e.dataTransfer.files[0]); }}
        >
          <input
            ref={input}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            aria-label="Choose CSC photo with hand-held name tag"
            className="hidden"
            onChange={(e) => { upload(e.target.files?.[0]); e.target.value = ''; }}
          />
          <button
            type="button"
            disabled={loading || busy}
            onClick={() => input.current?.click()}
            className="inline-flex items-center justify-center gap-2 w-full min-h-12 px-4 py-3 bg-primary text-primary-foreground rounded-xl text-sm font-bold shadow-sm disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M12 16V3m-5 5 5-5 5 5M4 15v5a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-5" />
            </svg>
            {loading ? 'Opening photo…' : image ? 'Replace photo' : 'Upload CSC photo'}
          </button>
          <p className="text-xs text-muted-foreground mt-2">Choose from device or drop here · JPG, PNG, WebP (≤20 MB)</p>
          {filename && <p className="text-xs font-medium mt-2 break-all" role="status">{filename}</p>}
        </div>

        {error && <p role="alert" className="text-sm text-rose-600 dark:text-rose-400">{error}</p>}
      </div>

      {image && (
        <div className="order-3 lg:col-start-1 rounded-2xl border border-border bg-card p-4 sm:p-5 space-y-4 min-w-0">
          <p className="text-sm font-semibold text-foreground">Adjust framing (keep face ≥80% &amp; tag visible)</p>
          {[
            { name: 'Zoom', value: zoom, min: 1, max: 2.5, step: 0.01, set: setZoom },
            { name: 'Horizontal position', value: x, min: 0, max: 100, step: 1, set: setX },
            { name: 'Vertical position', value: y, min: 0, max: 100, step: 1, set: setY },
          ].map((control) => (
            <label key={control.name} className="block text-xs font-semibold text-foreground">
              {control.name}
              <input
                aria-label={control.name}
                type="range"
                min={control.min}
                max={control.max}
                step={control.step}
                value={control.value}
                onChange={(e) => { control.set(Number(e.target.value)); setConfirmed(false); }}
                disabled={loading || busy}
                className="block w-full h-8 accent-indigo-600"
              />
            </label>
          ))}

          <label className="flex items-start gap-2 text-xs leading-relaxed text-foreground">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => setConfirmed(e.target.checked)}
              disabled={loading || busy}
              className="mt-0.5 w-4 h-4 shrink-0"
            />
            <span>
              I confirm my photo includes a real <strong>hand-held, handwritten</strong> name tag (~1 in below chin), white background, and matches CSC Announcement No. 06, s. 2026 (C.2).
            </span>
          </label>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={!confirmed || busy || loading}
              onClick={() => void download(true)}
              className="bg-primary text-primary-foreground px-4 min-h-11 rounded-xl font-bold text-sm disabled:opacity-40"
            >
              {busy ? 'Preparing…' : 'Download 4R Print PDF'}
            </button>
            <button
              type="button"
              disabled={!confirmed || busy || loading}
              onClick={() => void download(false)}
              className="border border-border px-4 min-h-11 rounded-xl font-bold text-sm text-foreground disabled:opacity-40"
            >
              Download JPG
            </button>
          </div>
          <FeedbackPrompt downloaded={hasDownloaded} tool="CSC 4-copy print sheet" />
        </div>
      )}

      <div className="order-2 lg:col-start-2 lg:row-start-1 lg:row-span-2 rounded-2xl border border-border bg-muted/50 p-3 sm:p-5 flex flex-col items-center gap-3 min-w-0">
        <div className="w-full flex justify-between text-xs font-semibold text-muted-foreground">
          <span>4-COPY PRINT SHEET PREVIEW (4R / 6×4 IN)</span>
          <span>1800 × 1200 px @ 300 DPI</span>
        </div>
        <canvas
          ref={canvas}
          width={CSC_SHEET.width}
          height={CSC_SHEET.height}
          className="w-full h-auto shadow-lg bg-white rounded-lg border border-border"
          aria-label="Preview of four identical 4.5 by 3.5 cm CSC Civil Service Exam photographs"
        />
        <p className="text-xs text-muted-foreground leading-relaxed text-center max-w-2xl">
          Print the PDF on <strong>4R (6 × 4 inch) glossy or matte photo paper</strong> at <strong>Actual Size / 100%</strong> (turn off “Fit to page”), then cut cleanly along the dashed borders to get exactly <strong>4 identical 4.5 × 3.5 cm photos</strong>.
        </p>
      </div>
    </section>
  );
}
