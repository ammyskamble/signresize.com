import { useCallback, useEffect, useRef, useState } from 'react';
import { coverCrop } from '../utils/examDayTools';
import { createPdfFromJpegBlob } from '../utils/pdfGenerator';
import FeedbackPrompt from './FeedbackPrompt';

/**
 * Pas Foto Online Indonesia (3x4 cm & 4x6 cm @ 300 DPI)
 * - 3x4 cm = 354 x 472 px @ 300 DPI
 * - 4x6 cm = 472 x 709 px @ 300 DPI
 * - Background options: Merah (#dc2626), Biru (#1d4ed8), Putih (#ffffff)
 * - Print sheet: 4R (6x4 in) 1800 x 1200 px @ 300 DPI (4 or 6/8 copies)
 */
type PhotoSize = '3x4' | '4x6';
type BgChoice = 'red' | 'blue' | 'white';

const SIZE_MAP: Record<PhotoSize, { w: number; h: number; label: string; cm: string; sheetCopies: number; cols: number; rows: number }> = {
  '3x4': { w: 354, h: 472, label: '3×4 cm (CPNS / Kerja / SKCK)', cm: '3×4 cm', sheetCopies: 8, cols: 4, rows: 2 },
  '4x6': { w: 472, h: 709, label: '4×6 cm (UTBK / Ijazah / Buku Nikah)', cm: '4×6 cm', sheetCopies: 3, cols: 3, rows: 1 },
};

const BG_MAP: Record<BgChoice, { hex: string; label: string; swatch: string }> = {
  red: { hex: '#dc2626', label: 'Merah', swatch: 'bg-red-600' },
  blue: { hex: '#1d4ed8', label: 'Biru', swatch: 'bg-blue-700' },
  white: { hex: '#ffffff', label: 'Putih', swatch: 'bg-white' },
};

const SHEET_W = 1800; // 6 in @ 300 DPI
const SHEET_H = 1200; // 4 in @ 300 DPI

export function IdPasFotoTool() {
  const tileCanvas = useRef<HTMLCanvasElement>(null);
  const sheetCanvas = useRef<HTMLCanvasElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const loadId = useRef(0);

  const [size, setSize] = useState<PhotoSize>('3x4');
  const [bg, setBg] = useState<BgChoice>('red');
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [filename, setFilename] = useState('');
  const [zoom, setZoom] = useState(1);
  const [x, setX] = useState(50);
  const [y, setY] = useState(35);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [hasDownloaded, setHasDownloaded] = useState(false);

  const spec = SIZE_MAP[size];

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
      if (req === loadId.current) setError('Gagal membuka gambar. Gunakan file JPG, PNG, atau WebP.');
    } finally {
      if (revoke) URL.revokeObjectURL(source);
      if (req === loadId.current) setLoading(false);
    }
  }

  function handleFile(file?: File) {
    if (!file || busy || loading) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Pilih file foto JPG, PNG, atau WebP.');
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      setError('Ukuran file maksimal 20 MB.');
      return;
    }
    void load(URL.createObjectURL(file), file.name, true);
  }

  const drawAll = useCallback(() => {
    const tile = tileCanvas.current;
    const tCtx = tile?.getContext('2d');
    if (!tile || !tCtx) return;

    tile.width = spec.w;
    tile.height = spec.h;
    tCtx.fillStyle = BG_MAP[bg].hex;
    tCtx.fillRect(0, 0, spec.w, spec.h);

    if (image) {
      tCtx.imageSmoothingEnabled = true;
      tCtx.imageSmoothingQuality = 'high';
      const crop = coverCrop(image.naturalWidth, image.naturalHeight, spec.w / spec.h, zoom, x, y);
      tCtx.drawImage(image, crop.x, crop.y, crop.width, crop.height, 0, 0, spec.w, spec.h);
    } else {
      tCtx.fillStyle = bg === 'white' ? '#475569' : 'rgba(255,255,255,0.92)';
      tCtx.font = '700 28px sans-serif';
      tCtx.textAlign = 'center';
      tCtx.fillText(`Pas Foto ${spec.cm}`, spec.w / 2, spec.h / 2 - 12);
      tCtx.font = '500 20px sans-serif';
      tCtx.fillText(`${spec.w} × ${spec.h} px`, spec.w / 2, spec.h / 2 + 22);
    }

    const sheet = sheetCanvas.current;
    const sCtx = sheet?.getContext('2d');
    if (!sheet || !sCtx) return;

    sCtx.fillStyle = '#ffffff';
    sCtx.fillRect(0, 0, SHEET_W, SHEET_H);
    sCtx.fillStyle = '#475569';
    sCtx.font = '600 22px sans-serif';
    sCtx.textAlign = 'center';
    sCtx.fillText(
      `Lembar Cetak 4R (${spec.sheetCopies}× Pas Foto ${spec.cm} · 300 DPI) — Cetak 100% / Ukuran Asli`,
      SHEET_W / 2,
      54
    );

    const usableH = SHEET_H - 100;
    const gapX = Math.round((SHEET_W - spec.cols * spec.w) / (spec.cols + 1));
    const gapY = Math.round((usableH - spec.rows * spec.h) / (spec.rows + 1));
    const topY = 76;

    for (let r = 0; r < spec.rows; r++) {
      for (let c = 0; c < spec.cols; c++) {
        const px = gapX + c * (spec.w + gapX);
        const py = topY + gapY + r * (spec.h + gapY);
        sCtx.drawImage(tile, px, py);
        sCtx.save();
        sCtx.strokeStyle = '#64748b';
        sCtx.lineWidth = 1.5;
        sCtx.setLineDash([8, 6]);
        sCtx.strokeRect(px - 1, py - 1, spec.w + 2, spec.h + 2);
        sCtx.restore();
      }
    }
  }, [spec, bg, image, zoom, x, y]);

  useEffect(() => {
    const id = requestAnimationFrame(drawAll);
    return () => cancelAnimationFrame(id);
  }, [drawAll]);

  async function downloadSingle() {
    if (!tileCanvas.current || !image || busy) return;
    setBusy(true);
    try {
      drawAll();
      const blob = await new Promise<Blob>((resolve, reject) =>
        tileCanvas.current!.toBlob((b) => (b ? resolve(b) : reject(new Error('Gagal ekspor'))), 'image/jpeg', 0.96)
      );
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `pas-foto-${size}-${bg}-${spec.w}x${spec.h}.jpg`;
      a.click();
      setHasDownloaded(true);
      window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
    } catch {
      setError('Gagal mengunduh file JPG.');
    } finally {
      setBusy(false);
    }
  }

  async function downloadSheet(asPdf: boolean) {
    if (!sheetCanvas.current || !image || busy) return;
    setBusy(true);
    try {
      drawAll();
      let blob = await new Promise<Blob>((resolve, reject) =>
        sheetCanvas.current!.toBlob((b) => (b ? resolve(b) : reject(new Error('Gagal ekspor'))), 'image/jpeg', 0.96)
      );
      if (asPdf) {
        blob = await createPdfFromJpegBlob(blob, SHEET_W, SHEET_H, { pageSize: '4x6' });
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `cetak-pas-foto-${size}-${spec.sheetCopies}pcs-4R.${asPdf ? 'pdf' : 'jpg'}`;
      a.click();
      setHasDownloaded(true);
      window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
    } catch {
      setError('Gagal mengekspor lembar cetak.');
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
            aria-label="Unggah foto untuk pas foto online"
            className="hidden"
            onChange={(e) => { handleFile(e.target.files?.[0]); e.target.value = ''; }}
          />
          <button
            type="button"
            disabled={loading || busy}
            onClick={() => inputRef.current?.click()}
            className="w-full min-h-12 px-4 py-3 rounded-xl bg-primary text-primary-foreground font-bold text-sm shadow-sm disabled:opacity-50"
          >
            {loading ? 'Membuka foto…' : image ? 'Ganti Foto' : 'Unggah Foto (JPG / PNG / WebP)'}
          </button>
          <p className="text-xs text-muted-foreground mt-2">100% di browser · foto tidak diunggah ke server</p>
          {filename && <p className="text-xs font-medium mt-1.5 break-all">{filename}</p>}
        </div>

        {error && <p role="alert" className="text-xs text-rose-600 dark:text-rose-400 font-medium">{error}</p>}

        {/* Size switch */}
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Ukuran Pas Foto</div>
          <div className="grid grid-cols-2 gap-2">
            {(['3x4', '4x6'] as PhotoSize[]).map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={size === s}
                onClick={() => setSize(s)}
                className={`py-2.5 px-2 rounded-xl border text-xs font-bold transition ${
                  size === s
                    ? 'border-primary bg-primary/10 text-primary ring-1 ring-primary'
                    : 'border-border bg-background text-foreground hover:border-primary/40'
                }`}
              >
                {s === '3x4' ? '3×4 cm' : '4×6 cm'}
                <div className="text-[10px] font-normal text-muted-foreground">
                  {SIZE_MAP[s].w}×{SIZE_MAP[s].h} px
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Background color */}
        <div className="space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Warna Latar Belakang</div>
          <div className="grid grid-cols-3 gap-2">
            {(['red', 'blue', 'white'] as BgChoice[]).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={bg === c}
                onClick={() => setBg(c)}
                className={`flex items-center justify-center gap-1.5 py-2 rounded-xl border text-xs font-bold transition ${
                  bg === c
                    ? 'border-primary bg-primary/10 text-primary ring-1 ring-primary'
                    : 'border-border bg-background text-foreground hover:border-primary/40'
                }`}
              >
                <span className={`w-3.5 h-3.5 rounded-full border border-slate-400 shrink-0 ${BG_MAP[c].swatch}`} />
                {BG_MAP[c].label}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Untuk foto berlatar dinding/ramai, hapus latar dulu dengan <a href="/background-remover/" className="text-primary underline underline-offset-2">Penghapus Background Gratis</a>, lalu unggah file PNG transparan di sini.
          </p>
        </div>

        {/* Crop */}
        {image && (
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Atur Crop &amp; Posisi</p>
            {[
              { label: 'Zoom', value: zoom, min: 1, max: 2.5, step: 0.01, set: setZoom },
              { label: 'Horizontal', value: x, min: 0, max: 100, step: 1, set: setX },
              { label: 'Vertikal', value: y, min: 0, max: 100, step: 1, set: setY },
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

        {/* Downloads */}
        <div className="space-y-2 pt-1">
          <button
            type="button"
            disabled={!image || busy}
            onClick={() => void downloadSingle()}
            className="w-full min-h-11 rounded-xl bg-primary text-primary-foreground text-sm font-bold disabled:opacity-40"
          >
            {busy ? 'Menyiapkan…' : `Unduh Pas Foto ${spec.cm} (JPG)`}
          </button>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={!image || busy}
              onClick={() => void downloadSheet(true)}
              className="min-h-10 rounded-xl border border-border text-xs font-bold text-foreground disabled:opacity-40"
            >
              PDF Cetak 4R ({spec.sheetCopies}×)
            </button>
            <button
              type="button"
              disabled={!image || busy}
              onClick={() => void downloadSheet(false)}
              className="min-h-10 rounded-xl border border-border text-xs font-bold text-foreground disabled:opacity-40"
            >
              JPG Cetak 4R
            </button>
          </div>
          <FeedbackPrompt downloaded={hasDownloaded} tool="ID Pas Foto 3x4 & 4x6" />
        </div>
      </div>

      {/* Live Previews */}
      <div className="space-y-4">
        <div className="rounded-2xl border border-border bg-muted/40 p-4 flex flex-col items-center gap-2">
          <div className="w-full flex justify-between text-xs font-semibold text-muted-foreground">
            <span>PRATINJAU {spec.cm.toUpperCase()} ({BG_MAP[bg].label.toUpperCase()})</span>
            <span>{spec.w} × {spec.h} px @ 300 DPI</span>
          </div>
          <canvas
            ref={tileCanvas}
            width={spec.w}
            height={spec.h}
            className="w-full max-w-[240px] h-auto bg-white shadow-md rounded-md border border-border"
            aria-label={`Pratinjau pas foto ${spec.cm}`}
          />
        </div>

        <div className="rounded-2xl border border-border bg-muted/40 p-4 flex flex-col items-center gap-2">
          <div className="w-full flex justify-between text-xs font-semibold text-muted-foreground">
            <span>LEMBAR CETAK 4R ({spec.sheetCopies} SALINAN)</span>
            <span>1800 × 1200 px (6×4 inci)</span>
          </div>
          <canvas
            ref={sheetCanvas}
            width={SHEET_W}
            height={SHEET_H}
            className="w-full h-auto bg-white shadow-md rounded-md border border-border"
            aria-label={`Pratinjau lembar cetak 4R ${spec.sheetCopies} salinan pas foto ${spec.cm}`}
          />
          <p className="text-xs text-muted-foreground text-center max-w-lg">
            Cetak PDF pada kertas foto <strong>4R (6×4 inci)</strong> dengan skala <strong>100% / Ukuran Asli</strong> (matikan “Fit to page”), lalu potong mengikuti garis putus-putus.
          </p>
        </div>
      </div>
    </section>
  );
}
