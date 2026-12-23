import React, { useEffect, useRef, useState } from 'react';

type PreviewBg = 'checker' | 'white' | 'doc-grey';
type InkMode = 'original' | 'black' | 'blue';

const CHECKER_STYLE: React.CSSProperties = {
  backgroundImage:
    'linear-gradient(45deg, #d1d5db 25%, transparent 25%), linear-gradient(-45deg, #d1d5db 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #d1d5db 75%), linear-gradient(-45deg, transparent 75%, #d1d5db 75%)',
  backgroundSize: '16px 16px',
  backgroundPosition: '0 0, 0 8px, 8px -8px, -8px 0px',
  backgroundColor: '#f3f4f6',
};

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

export const TransparentSignatureTool: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);
  const [sourceImg, setSourceImg] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState('signature');
  const [threshold, setThreshold] = useState(195);
  const [contrast, setContrast] = useState(40);
  const [autoTrim, setAutoTrim] = useState(true);
  const [inkMode, setInkMode] = useState<InkMode>('original');
  const [previewBg, setPreviewBg] = useState<PreviewBg>('checker');
  const [outputDims, setOutputDims] = useState<{ w: number; h: number } | null>(null);
  const [pngBlob, setPngBlob] = useState<Blob | null>(null);
  const [jpgBlob, setJpgBlob] = useState<Blob | null>(null);
  const [hasAlpha, setHasAlpha] = useState(false);
  const [error, setError] = useState('');

  const handleFile = async (file: File) => {
    setError('');
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Please choose a JPG, PNG, or WebP image of your signature.');
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      setError('Please choose an image smaller than 20 MB.');
      return;
    }
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      setFileName(file.name.replace(/\.[^.]+$/, '') || 'signature');
      setSourceImg(img);
    } catch {
      setError('Could not read that image file. Please try another JPG or PNG.');
    } finally {
      URL.revokeObjectURL(url);
    }
  };

  const loadSample = () => {
    const c = document.createElement('canvas');
    c.width = 760;
    c.height = 280;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    const grad = ctx.createLinearGradient(0, 0, 760, 280);
    grad.addColorStop(0, '#dbd6cb');
    grad.addColorStop(0.5, '#edeae2');
    grad.addColorStop(1, '#f4f2ec');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 760, 280);
    ctx.strokeStyle = '#1b3c74';
    ctx.lineWidth = 4.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(110, 195);
    ctx.bezierCurveTo(175, 45, 220, 220, 255, 130);
    ctx.bezierCurveTo(285, 65, 315, 215, 365, 145);
    ctx.bezierCurveTo(405, 95, 435, 195, 495, 130);
    ctx.bezierCurveTo(545, 80, 585, 185, 655, 135);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(155, 215);
    ctx.quadraticCurveTo(410, 185, 645, 198);
    ctx.stroke();
    const img = new Image();
    img.onload = () => {
      setFileName('sample-signature');
      setSourceImg(img);
    };
    img.src = c.toDataURL('image/png');
  };

  useEffect(() => {
    if (!sourceImg) return;
    let cancelled = false;

    // Limit working canvas to max 1800px wide for instant slider responsiveness
    const scale = sourceImg.naturalWidth > 1800 ? 1800 / sourceImg.naturalWidth : 1;
    const w = Math.max(1, Math.round(sourceImg.naturalWidth * scale));
    const h = Math.max(1, Math.round(sourceImg.naturalHeight * scale));

    const work = document.createElement('canvas');
    work.width = w;
    work.height = h;
    const wctx = work.getContext('2d', { willReadFrequently: true });
    if (!wctx) return;
    wctx.drawImage(sourceImg, 0, 0, w, h);

    const imgData = wctx.getImageData(0, 0, w, h);
    const d = imgData.data;
    const softBand = 38;
    const darkenFactor = 1 + contrast / 45; // 1.0 to ~3.2
    let minX = w, minY = h, maxX = -1, maxY = -1;
    let transparentPixels = 0;

    for (let i = 0; i < d.length; i += 4) {
      const r = d[i];
      const g = d[i + 1];
      const b = d[i + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;

      let alpha = 0;
      if (lum <= threshold - softBand) {
        alpha = 255;
      } else if (lum < threshold) {
        const t = (threshold - lum) / softBand;
        alpha = Math.round(Math.min(1, Math.max(0, t)) * 255);
      }

      if (alpha > 8) {
        alpha = Math.min(255, Math.round(alpha * Math.min(1.6, 1 + contrast / 180)));
      } else {
        alpha = 0;
        transparentPixels++;
      }

      if (alpha > 0) {
        const px = (i / 4) % w;
        const py = Math.floor(i / 4 / w);
        if (px < minX) minX = px;
        if (px > maxX) maxX = px;
        if (py < minY) minY = py;
        if (py > maxY) maxY = py;

        if (inkMode === 'black') {
          d[i] = 15;
          d[i + 1] = 15;
          d[i + 2] = 18;
        } else if (inkMode === 'blue') {
          d[i] = 15;
          d[i + 1] = 48;
          d[i + 2] = 128;
        } else {
          d[i] = Math.max(0, Math.min(255, Math.round(r / darkenFactor)));
          d[i + 1] = Math.max(0, Math.min(255, Math.round(g / darkenFactor)));
          d[i + 2] = Math.max(0, Math.min(255, Math.round(b / darkenFactor)));
        }
      }
      d[i + 3] = alpha;
    }

    wctx.putImageData(imgData, 0, 0);

    let outX = 0, outY = 0, outW = w, outH = h;
    if (autoTrim && maxX >= minX && maxY >= minY) {
      const pad = Math.max(12, Math.round(Math.min(w, h) * 0.04));
      outX = Math.max(0, minX - pad);
      outY = Math.max(0, minY - pad);
      outW = Math.min(w - outX, maxX - minX + 1 + pad * 2);
      outH = Math.min(h - outY, maxY - minY + 1 + pad * 2);
    }

    const outCanvas = document.createElement('canvas');
    outCanvas.width = outW;
    outCanvas.height = outH;
    const octx = outCanvas.getContext('2d');
    if (!octx) return;
    octx.clearRect(0, 0, outW, outH);
    octx.drawImage(work, outX, outY, outW, outH, 0, 0, outW, outH);

    // Draw onto visible preview canvas
    const pCanvas = previewCanvasRef.current;
    if (pCanvas) {
      pCanvas.width = outW;
      pCanvas.height = outH;
      const pctx = pCanvas.getContext('2d');
      if (pctx) {
        pctx.clearRect(0, 0, outW, outH);
        pctx.drawImage(outCanvas, 0, 0);
      }
    }

    setOutputDims({ w: outW, h: outH });
    setHasAlpha(transparentPixels > 0);

    outCanvas.toBlob((blob) => {
      if (!cancelled) setPngBlob(blob);
    }, 'image/png');

    // Prepare white-background JPG copy
    const jpgCanvas = document.createElement('canvas');
    jpgCanvas.width = outW;
    jpgCanvas.height = outH;
    const jctx = jpgCanvas.getContext('2d');
    if (jctx) {
      jctx.fillStyle = '#ffffff';
      jctx.fillRect(0, 0, outW, outH);
      jctx.drawImage(outCanvas, 0, 0);
      jpgCanvas.toBlob((blob) => {
        if (!cancelled) setJpgBlob(blob);
      }, 'image/jpeg', 0.94);
    }

    return () => {
      cancelled = true;
    };
  }, [sourceImg, threshold, contrast, autoTrim, inkMode]);

  const downloadBlob = (blob: Blob | null, ext: string) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fileName}-transparent.${ext}`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="bg-card border border-border rounded-2xl p-4 sm:p-6 space-y-5 shadow-xs">
      {/* Upload Bar */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const f = e.dataTransfer.files?.[0];
          if (f) void handleFile(f);
        }}
        className="border-2 border-dashed border-border hover:border-primary/60 rounded-xl p-5 text-center space-y-3 bg-muted/30 transition"
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void handleFile(f);
          }}
        />
        <p className="text-sm font-semibold text-foreground">
          Drop your signature photo or scan here (JPG, PNG, WebP)
        </p>
        <div className="flex flex-wrap justify-center gap-2.5">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 transition cursor-pointer"
          >
            Choose Signature Image
          </button>
          <button
            type="button"
            onClick={loadSample}
            className="px-4 py-2 rounded-xl border border-border bg-card text-foreground text-xs font-semibold hover:border-primary/50 transition cursor-pointer"
          >
            Try Sample Signature
          </button>
        </div>
        <p className="text-[11px] text-muted-foreground">
          100% client-side HTML5 Canvas processing — no image is ever uploaded to any server.
        </p>
        {error && <p className="text-xs text-red-600 dark:text-red-400 font-medium">{error}</p>}
      </div>

      {/* Controls + Live Preview */}
      {sourceImg && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-5 space-y-4 bg-muted/20 border border-border rounded-xl p-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-foreground">
                <label htmlFor="ts-threshold">Background Removal Threshold</label>
                <span className="font-mono text-primary">{threshold}</span>
              </div>
              <input
                id="ts-threshold"
                type="range"
                min={80}
                max={248}
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="w-full accent-primary"
              />
              <p className="text-[11px] text-muted-foreground">
                Lower to keep faint ink strokes; raise to erase paper shadows or off-white tint.
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-foreground">
                <label htmlFor="ts-contrast">Ink Darken / Contrast</label>
                <span className="font-mono text-primary">{contrast}%</span>
              </div>
              <input
                id="ts-contrast"
                type="range"
                min={0}
                max={100}
                value={contrast}
                onChange={(e) => setContrast(Number(e.target.value))}
                className="w-full accent-primary"
              />
            </div>

            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-foreground block">Ink Colour</span>
              <div className="grid grid-cols-3 gap-1.5">
                {([
                  ['original', 'Original'],
                  ['black', 'Crisp Black'],
                  ['blue', 'Navy Blue'],
                ] as [InkMode, string][]).map(([val, label]) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setInkMode(val)}
                    className={`px-2 py-1.5 rounded-lg text-xs font-semibold border transition cursor-pointer ${
                      inkMode === val
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-card text-foreground border-border hover:border-primary/40'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs font-semibold text-foreground cursor-pointer select-none">
              <input
                type="checkbox"
                checked={autoTrim}
                onChange={(e) => setAutoTrim(e.target.checked)}
                className="rounded accent-primary"
              />
              Auto-trim blank margins around signature
            </label>

            <div className="pt-2 border-t border-border space-y-2">
              <button
                type="button"
                onClick={() => downloadBlob(pngBlob, 'png')}
                className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 transition cursor-pointer"
              >
                Download Transparent PNG {pngBlob ? `(${formatBytes(pngBlob.size)})` : ''}
              </button>
              <button
                type="button"
                onClick={() => downloadBlob(jpgBlob, 'jpg')}
                className="w-full py-2 rounded-xl border border-border bg-card text-foreground text-xs font-semibold hover:border-primary/50 transition cursor-pointer"
              >
                Download White-Background JPG {jpgBlob ? `(${formatBytes(jpgBlob.size)})` : ''}
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-foreground">Preview Backdrop:</span>
              <div className="flex gap-1.5">
                {([
                  ['checker', 'Checkerboard'],
                  ['white', 'White'],
                  ['doc-grey', 'Document Grey'],
                ] as [PreviewBg, string][]).map(([bg, label]) => (
                  <button
                    key={bg}
                    type="button"
                    onClick={() => setPreviewBg(bg)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition cursor-pointer ${
                      previewBg === bg
                        ? 'bg-primary text-primary-foreground border-primary'
                        : 'bg-card text-muted-foreground border-border hover:border-primary/40'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div
              className="rounded-xl border border-border p-4 flex items-center justify-center min-h-[220px] overflow-auto"
              style={
                previewBg === 'checker'
                  ? CHECKER_STYLE
                  : { backgroundColor: previewBg === 'doc-grey' ? '#e5e7eb' : '#ffffff' }
              }
            >
              <canvas ref={previewCanvasRef} className="max-w-full max-h-[320px] h-auto" />
            </div>

            {outputDims && (
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground px-1">
                <span>Output: <strong className="text-foreground">{outputDims.w} × {outputDims.h} px</strong></span>
                <span>
                  Alpha channel:{' '}
                  <strong className={hasAlpha ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600'}>
                    {hasAlpha ? 'Transparent background detected' : 'Raise threshold to remove background'}
                  </strong>
                </span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
