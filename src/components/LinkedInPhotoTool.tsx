import React, { useEffect, useRef, useState } from 'react';

type TabMode = 'profile' | 'banner';
type ProfileSize = 400 | 800 | 1000;
type OutFmt = 'image/jpeg' | 'image/png';

const BANNER_W = 1584;
const BANNER_H = 396;

function fmtKb(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const LinkedInPhotoTool: React.FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement>(null);

  const [tab, setTab] = useState<TabMode>('profile');
  const [profileSize, setProfileSize] = useState<ProfileSize>(800);
  const [format, setFormat] = useState<OutFmt>('image/jpeg');
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [fileName, setFileName] = useState('linkedin-photo');
  const [zoom, setZoom] = useState(1);
  const [panX, setPanX] = useState(0); // -1..1
  const [panY, setPanY] = useState(0); // -1..1
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef<{ x: number; y: number; px: number; py: number }>({ x: 0, y: 0, px: 0, py: 0 });
  const [showGuides, setShowGuides] = useState(true);
  const [blob, setBlob] = useState<Blob | null>(null);
  const [error, setError] = useState('');

  const targetW = tab === 'profile' ? profileSize : BANNER_W;
  const targetH = tab === 'profile' ? profileSize : BANNER_H;

  const handleFile = async (file: File) => {
    setError('');
    if (/\.heic$|\.heif$/i.test(file.name) || file.type === 'image/heic' || file.type === 'image/heif') {
      setError('HEIC/HEIF photos are not supported directly. Convert your iPhone photo to JPG first (Photos → Share → Save as JPEG, or screenshot), then upload.');
      return;
    }
    if (file.type === 'image/gif') {
      setError('LinkedIn does not support GIF profile photos. Please upload a JPG or PNG image.');
      return;
    }
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setError('Please choose a JPG, PNG, or WebP image.');
      return;
    }
    const url = URL.createObjectURL(file);
    try {
      const loaded = new Image();
      loaded.src = url;
      await loaded.decode();
      setImg(loaded);
      setFileName(file.name.replace(/\.[^.]+$/, '') || 'linkedin-photo');
      setZoom(1);
      setPanX(0);
      setPanY(0);
    } catch {
      setError('Could not decode that image. If it is HEIC from an iPhone, convert it to JPG first.');
    } finally {
      URL.revokeObjectURL(url);
    }
  };

  // Draw cropped image onto exact output canvas + generate download blob
  useEffect(() => {
    if (!img) return;
    let cancelled = false;

    const c = previewCanvasRef.current;
    if (!c) return;
    c.width = targetW;
    c.height = targetH;
    const ctx = c.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#f3f4f6';
    ctx.fillRect(0, 0, targetW, targetH);

    const coverScale = Math.max(targetW / img.naturalWidth, targetH / img.naturalHeight);
    const drawW = img.naturalWidth * coverScale * zoom;
    const drawH = img.naturalHeight * coverScale * zoom;
    const maxOffsetX = Math.max(0, (drawW - targetW) / 2);
    const maxOffsetY = Math.max(0, (drawH - targetH) / 2);
    const dx = (targetW - drawW) / 2 - panX * maxOffsetX;
    const dy = (targetH - drawH) / 2 - panY * maxOffsetY;

    ctx.drawImage(img, dx, dy, drawW, drawH);

    // Export clean canvas (guides are CSS overlay only, never baked into file!)
    c.toBlob(
      (b) => {
        if (!cancelled) setBlob(b);
      },
      format,
      0.92
    );

    return () => {
      cancelled = true;
    };
  }, [img, tab, targetW, targetH, zoom, panX, panY, format]);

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
    if (!blob) return;
    const ext = format === 'image/png' ? 'png' : 'jpg';
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${fileName}-linkedin-${tab}-${targetW}x${targetH}.${ext}`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <div className="bg-card border border-border rounded-2xl p-4 sm:p-6 space-y-5 shadow-xs">
      {/* Mode tabs */}
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => { setTab('profile'); setPanX(0); setPanY(0); setZoom(1); }}
          className={`px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
            tab === 'profile' ? 'bg-primary text-primary-foreground border-primary' : 'bg-muted/20 text-foreground border-border hover:border-primary/40'
          }`}
        >
          Profile Photo (Square + Circle Preview)
        </button>
        <button
          type="button"
          onClick={() => { setTab('banner'); setPanX(0); setPanY(0); setZoom(1); }}
          className={`px-4 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
            tab === 'banner' ? 'bg-primary text-primary-foreground border-primary' : 'bg-muted/20 text-foreground border-border hover:border-primary/40'
          }`}
        >
          Background Banner (1584×396 px)
        </button>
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
          {img ? 'Replace Image' : 'Upload Photo (JPG, PNG, WebP)'}
        </button>
        <p className="text-[11px] text-muted-foreground">
          HEIC note: iPhone HEIC files must be converted to JPG before uploading. No GIFs supported by LinkedIn. 100% browser-local.
        </p>
        {error && <p className="text-xs font-medium text-red-600 dark:text-red-400">{error}</p>}
      </div>

      {img && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Controls */}
          <div className="lg:col-span-4 space-y-4 bg-muted/20 border border-border rounded-xl p-4">
            {tab === 'profile' && (
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-foreground block">Export Dimensions</span>
                <div className="grid grid-cols-3 gap-1.5">
                  {([400, 800, 1000] as ProfileSize[]).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setProfileSize(s)}
                      className={`py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                        profileSize === s ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border text-foreground'
                      }`}
                    >
                      {s}×{s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <span className="text-xs font-bold text-foreground block">Format</span>
              <div className="grid grid-cols-2 gap-1.5">
                {([['image/jpeg', 'JPG (Default)'], ['image/png', 'PNG']] as [OutFmt, string][]).map(([f, label]) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFormat(f)}
                    className={`py-1.5 rounded-lg text-xs font-bold border cursor-pointer ${
                      format === f ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border text-foreground'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <label htmlFor="li-zoom">Zoom</label>
                <span className="font-mono text-primary">{zoom.toFixed(2)}×</span>
              </div>
              <input id="li-zoom" type="range" min={1} max={3} step={0.05} value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="w-full accent-primary" />
              <p className="text-[11px] text-muted-foreground">Drag the image preview to centre your face inside the circle.</p>
            </div>

            <label className="flex items-center gap-2 text-xs font-semibold text-foreground cursor-pointer">
              <input type="checkbox" checked={showGuides} onChange={(e) => setShowGuides(e.target.checked)} className="accent-primary" />
              {tab === 'profile' ? 'Show circle-safe face framing guide' : 'Show profile avatar safe zone'}
            </label>

            <button
              type="button"
              onClick={download}
              disabled={!blob}
              className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 disabled:opacity-50 cursor-pointer"
            >
              Download {targetW}×{targetH} {format === 'image/png' ? 'PNG' : 'JPG'} {blob ? `(${fmtKb(blob.size)})` : ''}
            </button>
            {blob && blob.size > 8 * 1024 * 1024 && (
              <p className="text-xs text-red-600 dark:text-red-400 font-medium">
                Warning: exceeds LinkedIn's 8 MB max. Switch to JPG.
              </p>
            )}
          </div>

          {/* Preview */}
          <div className="lg:col-span-8 space-y-4">
            <div className="text-xs font-semibold text-muted-foreground">
              Drag to reposition ({targetW} × {targetH} px exact export):
            </div>

            <div
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerLeave={onUp}
              className={`relative overflow-hidden border border-border rounded-xl bg-muted select-none cursor-grab active:cursor-grabbing ${
                tab === 'profile' ? 'w-full max-w-[360px] aspect-square mx-auto' : 'w-full aspect-[4/1]'
              }`}
            >
              <canvas ref={previewCanvasRef} className="w-full h-full block pointer-events-none" />

              {showGuides && tab === 'profile' && (
                <>
                  {/* Outer corner shade showing what LinkedIn masks into a circle */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background: 'radial-gradient(circle closest-side at 50% 50%, transparent 98.5%, rgba(15,23,42,0.52) 99.5%)',
                    }}
                  />
                  {/* Circle ring + face safe box */}
                  <div className="absolute inset-0 rounded-full border-2 border-dashed border-white/90 pointer-events-none" />
                  <div
                    className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-[56%] h-[62%] rounded-full border border-emerald-300/90 pointer-events-none"
                    title="Face safe zone"
                  />
                </>
              )}

              {showGuides && tab === 'banner' && (
                <div
                  className="absolute bottom-0 left-[4%] w-[14%] aspect-square rounded-full border-2 border-dashed border-amber-300 bg-slate-900/45 flex items-center justify-center text-[9px] font-bold text-white pointer-events-none"
                >
                  Avatar
                </div>
              )}
            </div>

            {tab === 'profile' && (
              <div className="flex items-center justify-center gap-3 text-xs text-muted-foreground">
                <span>LinkedIn circle crop check:</span>
                <span className="font-mono text-foreground font-semibold">{targetW}×{targetH} px</span>
                <span>{blob ? `· ${fmtKb(blob.size)}` : ''}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
