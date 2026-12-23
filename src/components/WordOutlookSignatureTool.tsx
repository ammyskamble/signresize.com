import React, { useEffect, useRef, useState } from 'react';

type SigSourceMode = 'upload' | 'draw' | 'type';
type PresetKey = 'word' | 'outlook' | 'gmail' | 'custom';

interface PresetDef {
  label: string;
  w: number;
  h: number;
  note: string;
}

const PRESETS: Record<Exclude<PresetKey, 'custom'>, PresetDef> = {
  word: { label: 'Word Document (600×180 px)', w: 600, h: 180, note: 'High-DPI transparent PNG for .docx letters & contracts' },
  outlook: { label: 'Outlook Signature (320×100 px)', w: 320, h: 100, note: 'Compact email-safe transparent PNG for Outlook desktop/web' },
  gmail: { label: 'Gmail Signature (300×90 px)', w: 300, h: 90, note: 'Clean footer-safe transparent PNG for Gmail signatures' },
};

const CHECKER_STYLE: React.CSSProperties = {
  backgroundImage:
    'linear-gradient(45deg, #d1d5db 25%, transparent 25%), linear-gradient(-45deg, #d1d5db 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #d1d5db 75%), linear-gradient(-45deg, transparent 75%, #d1d5db 75%)',
  backgroundSize: '14px 14px',
  backgroundPosition: '0 0, 0 7px, 7px -7px, -7px 0px',
  backgroundColor: '#f3f4f6',
};

export const WordOutlookSignatureTool: React.FC = () => {
  const fileRef = useRef<HTMLInputElement>(null);
  const drawCanvasRef = useRef<HTMLCanvasElement>(null);
  const outCanvasRef = useRef<HTMLCanvasElement>(null);

  const [mode, setMode] = useState<SigSourceMode>('type');
  const [preset, setPreset] = useState<PresetKey>('outlook');
  const [customW, setCustomW] = useState(400);
  const [customH, setCustomH] = useState(120);
  const [typedName, setTypedName] = useState('Aarav Sharma');
  const [inkColor, setInkColor] = useState('#111827');
  const [removeBg, setRemoveBg] = useState(true);
  const [threshold, setThreshold] = useState(200);
  const [uploadedImg, setUploadedImg] = useState<HTMLImageElement | null>(null);
  const [drawing, setDrawing] = useState(false);
  const [drawVersion, setDrawVersion] = useState(0);
  const [previewBg, setPreviewBg] = useState<'checker' | 'white' | 'grey'>('checker');
  const [outBlob, setOutBlob] = useState<Blob | null>(null);

  const targetW = preset === 'custom' ? Math.max(80, Math.min(1600, customW)) : PRESETS[preset].w;
  const targetH = preset === 'custom' ? Math.max(40, Math.min(800, customH)) : PRESETS[preset].h;

  const clearDraw = () => {
    const c = drawCanvasRef.current;
    if (!c) return;
    const ctx = c.getContext('2d');
    ctx?.clearRect(0, 0, c.width, c.height);
    setDrawVersion((v) => v + 1);
  };

  const getPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * e.currentTarget.width,
      y: ((e.clientY - rect.top) / rect.height) * e.currentTarget.height,
    };
  };

  const startDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = drawCanvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrawing(true);
  };

  const moveDraw = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing) return;
    const ctx = drawCanvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const endDraw = () => {
    if (!drawing) return;
    setDrawing(false);
    setDrawVersion((v) => v + 1);
  };

  const handleUpload = async (file: File) => {
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) return;
    const url = URL.createObjectURL(file);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      setUploadedImg(img);
      setMode('upload');
    } finally {
      URL.revokeObjectURL(url);
    }
  };

  useEffect(() => {
    let cancelled = false;
    const canvas = outCanvasRef.current;
    if (!canvas) return;
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, targetW, targetH);

    if (mode === 'type') {
      const text = typedName.trim() || 'Your Name';
      let fontSize = Math.round(targetH * 0.62);
      ctx.font = `italic 600 ${fontSize}px "Brush Script MT", "Segoe Script", "Lucida Handwriting", Georgia, serif`;
      while (ctx.measureText(text).width > targetW * 0.88 && fontSize > 16) {
        fontSize -= 2;
        ctx.font = `italic 600 ${fontSize}px "Brush Script MT", "Segoe Script", "Lucida Handwriting", Georgia, serif`;
      }
      ctx.fillStyle = inkColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(text, targetW / 2, targetH / 2);
    } else if (mode === 'draw' && drawCanvasRef.current) {
      const src = drawCanvasRef.current;
      const ratio = Math.min((targetW * 0.92) / src.width, (targetH * 0.92) / src.height);
      const dw = src.width * ratio;
      const dh = src.height * ratio;
      ctx.drawImage(src, (targetW - dw) / 2, (targetH - dh) / 2, dw, dh);
    } else if (mode === 'upload' && uploadedImg) {
      const ratio = Math.min((targetW * 0.94) / uploadedImg.naturalWidth, (targetH * 0.94) / uploadedImg.naturalHeight);
      const dw = Math.round(uploadedImg.naturalWidth * ratio);
      const dh = Math.round(uploadedImg.naturalHeight * ratio);
      const dx = Math.round((targetW - dw) / 2);
      const dy = Math.round((targetH - dh) / 2);
      ctx.drawImage(uploadedImg, dx, dy, dw, dh);

      if (removeBg) {
        const data = ctx.getImageData(0, 0, targetW, targetH);
        const px = data.data;
        for (let i = 0; i < px.length; i += 4) {
          if (px[i + 3] === 0) continue;
          const lum = 0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2];
          if (lum >= threshold) {
            px[i + 3] = 0;
          } else if (lum > threshold - 35) {
            px[i + 3] = Math.round(((threshold - lum) / 35) * px[i + 3]);
          }
        }
        ctx.putImageData(data, 0, 0);
      }
    }

    canvas.toBlob((blob) => {
      if (!cancelled) setOutBlob(blob);
    }, 'image/png');

    return () => {
      cancelled = true;
    };
  }, [mode, preset, targetW, targetH, typedName, inkColor, removeBg, threshold, uploadedImg, drawVersion]);

  const downloadPng = () => {
    if (!outBlob) return;
    const url = URL.createObjectURL(outBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `signature-${preset}-${targetW}x${targetH}.png`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="bg-card border border-border rounded-2xl p-4 sm:p-6 space-y-5 shadow-xs">
      {/* Preset selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {(Object.keys(PRESETS) as Exclude<PresetKey, 'custom'>[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setPreset(k)}
            className={`text-left p-3 rounded-xl border transition cursor-pointer ${
              preset === k
                ? 'border-primary bg-primary/10 text-foreground'
                : 'border-border bg-muted/20 text-muted-foreground hover:border-primary/40'
            }`}
          >
            <div className="text-xs font-bold text-foreground">{PRESETS[k].label}</div>
            <div className="text-[11px] mt-0.5 leading-snug">{PRESETS[k].note}</div>
          </button>
        ))}
        <button
          type="button"
          onClick={() => setPreset('custom')}
          className={`text-left p-3 rounded-xl border transition cursor-pointer ${
            preset === 'custom'
              ? 'border-primary bg-primary/10 text-foreground'
              : 'border-border bg-muted/20 text-muted-foreground hover:border-primary/40'
          }`}
        >
          <div className="text-xs font-bold text-foreground">Custom Size</div>
          <div className="text-[11px] mt-0.5 leading-snug">Set exact width &amp; height (px)</div>
        </button>
      </div>

      {preset === 'custom' && (
        <div className="flex flex-wrap gap-3 items-center text-xs">
          <label className="flex items-center gap-1.5 font-semibold text-foreground">
            Width (px):
            <input type="number" min={80} max={1600} value={customW} onChange={(e) => setCustomW(Number(e.target.value))} className="w-24 px-2 py-1 rounded-lg border border-border bg-background" />
          </label>
          <label className="flex items-center gap-1.5 font-semibold text-foreground">
            Height (px):
            <input type="number" min={40} max={800} value={customH} onChange={(e) => setCustomH(Number(e.target.value))} className="w-24 px-2 py-1 rounded-lg border border-border bg-background" />
          </label>
        </div>
      )}

      {/* Input mode tabs */}
      <div className="flex flex-wrap gap-2 items-center border-b border-border pb-3">
        {([
          ['type', 'Type Signature'],
          ['draw', 'Draw Signature'],
          ['upload', 'Upload Photo / Scan'],
        ] as [SigSourceMode, string][]).map(([m, label]) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
              mode === m
                ? 'bg-primary text-primary-foreground border-primary'
                : 'bg-card text-foreground border-border hover:border-primary/40'
            }`}
          >
            {label}
          </button>
        ))}

        <div className="flex items-center gap-1.5 ml-auto text-xs">
          <span className="text-muted-foreground">Ink:</span>
          {['#111827', '#1d4ed8', '#0f766e'].map((c) => (
            <button
              key={c}
              type="button"
              aria-label={`Ink colour ${c}`}
              onClick={() => setInkColor(c)}
              className={`w-5 h-5 rounded-full border-2 cursor-pointer ${inkColor === c ? 'border-primary scale-110' : 'border-border'}`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-5 space-y-3">
          {mode === 'type' && (
            <div className="space-y-2">
              <label htmlFor="wo-name" className="text-xs font-semibold text-foreground block">Full Name</label>
              <input
                id="wo-name"
                type="text"
                value={typedName}
                onChange={(e) => setTypedName(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-border bg-background text-sm text-foreground"
                placeholder="Enter your name"
              />
            </div>
          )}

          {mode === 'draw' && (
            <div className="space-y-2">
              <canvas
                ref={drawCanvasRef}
                width={600}
                height={200}
                onPointerDown={startDraw}
                onPointerMove={moveDraw}
                onPointerUp={endDraw}
                onPointerLeave={endDraw}
                className="w-full border border-border rounded-xl bg-white touch-none cursor-crosshair"
              />
              <button type="button" onClick={clearDraw} className="text-xs font-semibold text-primary underline cursor-pointer">
                Clear drawing
              </button>
            </div>
          )}

          {mode === 'upload' && (
            <div className="space-y-3">
              <input ref={fileRef} type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) void handleUpload(f); }} />
              <button type="button" onClick={() => fileRef.current?.click()} className="w-full py-2.5 rounded-xl border-2 border-dashed border-border hover:border-primary/50 text-xs font-bold text-foreground cursor-pointer">
                {uploadedImg ? 'Replace Uploaded Signature' : 'Upload Signature Image (JPG/PNG)'}
              </button>
              <label className="flex items-center gap-2 text-xs font-semibold text-foreground cursor-pointer">
                <input type="checkbox" checked={removeBg} onChange={(e) => setRemoveBg(e.target.checked)} className="accent-primary" />
                Remove white/light background automatically
              </label>
              {removeBg && (
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-semibold">
                    <span>Threshold</span>
                    <span className="font-mono text-primary">{threshold}</span>
                  </div>
                  <input type="range" min={100} max={245} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} className="w-full accent-primary" />
                </div>
              )}
            </div>
          )}

          <button
            type="button"
            onClick={downloadPng}
            className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 transition cursor-pointer"
          >
            Download Transparent PNG ({targetW}×{targetH} px{outBlob ? ` · ${(outBlob.size / 1024).toFixed(1)} KB` : ''})
          </button>
          <p className="text-[11px] text-muted-foreground">
            Processed 100% locally in your browser — no signature is uploaded to any server.
          </p>
        </div>

        <div className="lg:col-span-7 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-foreground">Exact Export Preview ({targetW}×{targetH} px):</span>
            <div className="flex gap-1">
              {(['checker', 'white', 'grey'] as const).map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setPreviewBg(b)}
                  className={`px-2 py-0.5 rounded text-[11px] border cursor-pointer ${
                    previewBg === b ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border text-muted-foreground'
                  }`}
                >
                  {b === 'checker' ? 'Checker' : b === 'white' ? 'White' : 'Grey'}
                </button>
              ))}
            </div>
          </div>
          <div
            className="rounded-xl border border-border p-4 flex items-center justify-center min-h-[180px] overflow-auto"
            style={previewBg === 'checker' ? CHECKER_STYLE : { backgroundColor: previewBg === 'grey' ? '#e5e7eb' : '#ffffff' }}
          >
            <canvas ref={outCanvasRef} className="max-w-full h-auto border border-dashed border-slate-400/50" />
          </div>
        </div>
      </div>
    </div>
  );
};
