import React, { useEffect, useRef, useState } from 'react';

type SigMode = 'upload' | 'draw' | 'type';
type ApplyMode = 'current' | 'all' | 'custom';

function parsePageSelection(input: string, total: number): number[] {
  const out = new Set<number>();
  for (const part of input.split(',')) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    const range = trimmed.match(/^(\d+)\s*-\s*(\d+)$/);
    if (range) {
      const a = Math.max(1, Number(range[1]));
      const b = Math.min(total, Number(range[2]));
      for (let p = Math.min(a, b); p <= Math.max(a, b); p++) out.add(p);
    } else if (/^\d+$/.test(trimmed)) {
      const p = Number(trimmed);
      if (p >= 1 && p <= total) out.add(p);
    }
  }
  return [...out].sort((a, b) => a - b);
}

export const AddSignatureToPdfTool: React.FC = () => {
  const pdfInputRef = useRef<HTMLInputElement>(null);
  const sigInputRef = useRef<HTMLInputElement>(null);
  const pdfCanvasRef = useRef<HTMLCanvasElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const drawCanvasRef = useRef<HTMLCanvasElement>(null);

  const [pdfBytes, setPdfBytes] = useState<Uint8Array | null>(null);
  const [pdfName, setPdfName] = useState('document');
  const [numPages, setNumPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSizePt, setPageSizePt] = useState<{ w: number; h: number }>({ w: 595, h: 842 });
  const [pdfDocObj, setPdfDocObj] = useState<any>(null);

  const [sigMode, setSigMode] = useState<SigMode>('draw');
  const [typedName, setTypedName] = useState('Aarav Sharma');
  const [inkColor, setInkColor] = useState('#111827');
  const [sigDataUrl, setSigDataUrl] = useState<string | null>(null);
  const [sigAspect, setSigAspect] = useState(3);
  const [drawing, setDrawing] = useState(false);

  // Placement in normalized [0..1] fraction of rendered page
  const [posX, setPosX] = useState(0.55);
  const [posY, setPosY] = useState(0.76);
  const [widthPct, setWidthPct] = useState(28);
  const [dragging, setDragging] = useState(false);
  const dragOffset = useRef<{ dx: number; dy: number }>({ dx: 0, dy: 0 });

  const [applyMode, setApplyMode] = useState<ApplyMode>('current');
  const [customPages, setCustomPages] = useState('1');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('');

  // Render typed signature whenever name/ink changes in 'type' mode
  useEffect(() => {
    if (sigMode !== 'type') return;
    const c = document.createElement('canvas');
    c.width = 600;
    c.height = 180;
    const ctx = c.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, c.width, c.height);
    const text = typedName.trim() || 'Your Name';
    let fontSize = 96;
    ctx.font = `italic 600 ${fontSize}px "Brush Script MT", "Segoe Script", "Lucida Handwriting", Georgia, serif`;
    while (ctx.measureText(text).width > c.width * 0.88 && fontSize > 20) {
      fontSize -= 2;
      ctx.font = `italic 600 ${fontSize}px "Brush Script MT", "Segoe Script", "Lucida Handwriting", Georgia, serif`;
    }
    ctx.fillStyle = inkColor;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, c.width / 2, c.height / 2);
    setSigAspect(c.width / c.height);
    setSigDataUrl(c.toDataURL('image/png'));
  }, [sigMode, typedName, inkColor]);

  // Draw signature canvas helpers
  const getDrawPos = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * e.currentTarget.width, y: ((e.clientY - r.top) / r.height) * e.currentTarget.height };
  };
  const onDrawDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const ctx = drawCanvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getDrawPos(e);
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    e.currentTarget.setPointerCapture(e.pointerId);
    setDrawing(true);
  };
  const onDrawMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing) return;
    const ctx = drawCanvasRef.current?.getContext('2d');
    if (!ctx) return;
    const { x, y } = getDrawPos(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };
  const onDrawUp = () => {
    if (!drawing) return;
    setDrawing(false);
    const c = drawCanvasRef.current;
    if (c) {
      setSigAspect(c.width / c.height);
      setSigDataUrl(c.toDataURL('image/png'));
    }
  };
  const clearDraw = () => {
    const c = drawCanvasRef.current;
    c?.getContext('2d')?.clearRect(0, 0, c.width, c.height);
    if (sigMode === 'draw') setSigDataUrl(null);
  };

  const handleSigUpload = async (file: File) => {
    setError('');
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setError('Upload a PNG, JPG, or WebP signature image.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const img = new Image();
      img.onload = () => {
        // Convert to PNG data URL if WebP
        const c = document.createElement('canvas');
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        c.getContext('2d')?.drawImage(img, 0, 0);
        setSigAspect(img.naturalWidth / Math.max(1, img.naturalHeight));
        setSigDataUrl(c.toDataURL('image/png'));
        setSigMode('upload');
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const handlePdfUpload = async (file: File) => {
    setError('');
    setStatus('Loading PDF locally in your browser...');
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setError('Please select a valid PDF file.');
      setStatus('');
      return;
    }
    try {
      const buf = new Uint8Array(await file.arrayBuffer());
      const pdfjs = await import('pdfjs-dist');
      pdfjs.GlobalWorkerOptions.workerSrc = new URL(
        'pdfjs-dist/build/pdf.worker.min.mjs',
        import.meta.url
      ).toString();
      const loadingTask = pdfjs.getDocument({ data: buf.slice() });
      const doc = await loadingTask.promise;
      setPdfBytes(buf);
      setPdfName(file.name.replace(/\.pdf$/i, '') || 'document');
      setPdfDocObj(doc);
      setNumPages(doc.numPages);
      setCurrentPage(1);
      setCustomPages('1');
      setStatus(`Loaded ${doc.numPages} page${doc.numPages === 1 ? '' : 's'} locally.`);
    } catch (err) {
      setError('Could not open this PDF. Encrypted or password-protected PDFs are not supported.');
      setStatus('');
    }
  };

  // Render active page preview via pdf.js
  useEffect(() => {
    if (!pdfDocObj || !pdfCanvasRef.current) return;
    let cancelled = false;
    void (async () => {
      const page = await pdfDocObj.getPage(currentPage);
      if (cancelled) return;
      const baseVp = page.getViewport({ scale: 1 });
      setPageSizePt({ w: baseVp.width, h: baseVp.height });
      const scale = Math.min(1.5, 760 / baseVp.width);
      const vp = page.getViewport({ scale });
      const canvas = pdfCanvasRef.current!;
      canvas.width = vp.width;
      canvas.height = vp.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      await page.render({ canvasContext: ctx, viewport: vp }).promise;
    })();
    return () => {
      cancelled = true;
    };
  }, [pdfDocObj, currentPage]);

  // Dragging signature overlay inside preview container
  const onSigPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const parent = overlayRef.current?.getBoundingClientRect();
    if (!parent) return;
    dragOffset.current = {
      dx: (e.clientX - parent.left) / parent.width - posX,
      dy: (e.clientY - parent.top) / parent.height - posY,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  };
  const onSigPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const parent = overlayRef.current?.getBoundingClientRect();
    if (!parent) return;
    const nx = (e.clientX - parent.left) / parent.width - dragOffset.current.dx;
    const ny = (e.clientY - parent.top) / parent.height - dragOffset.current.dy;
    setPosX(Math.max(0, Math.min(1 - widthPct / 100, nx)));
    setPosY(Math.max(0, Math.min(0.95, ny)));
  };
  const onSigPointerUp = () => setDragging(false);

  const exportSignedPdf = async () => {
    if (!pdfBytes || !sigDataUrl) {
      setError('Upload a PDF and create or upload a signature first.');
      return;
    }
    setBusy(true);
    setError('');
    setStatus('Embedding signature locally into PDF...');
    try {
      const { PDFDocument } = await import('pdf-lib');
      const doc = await PDFDocument.load(pdfBytes);
      const total = doc.getPageCount();
      const targetPages =
        applyMode === 'all'
          ? Array.from({ length: total }, (_, i) => i + 1)
          : applyMode === 'custom'
          ? parsePageSelection(customPages, total)
          : [Math.min(Math.max(1, currentPage), total)];

      if (!targetPages.length) {
        setError(`Enter valid page numbers between 1 and ${total}.`);
        setBusy(false);
        return;
      }

      const sigBytes = await (await fetch(sigDataUrl)).arrayBuffer();
      const embeddedSig = await doc.embedPng(sigBytes);

      for (const pageNum of targetPages) {
        const page = doc.getPage(pageNum - 1);
        const { width, height } = page.getSize();
        const drawW = (widthPct / 100) * width;
        const drawH = drawW / Math.max(0.2, sigAspect);
        const x = posX * width;
        // PDF origin is bottom-left; preview origin is top-left
        const y = height - posY * height - drawH;
        page.drawImage(embeddedSig, {
          x: Math.max(0, Math.min(width - drawW, x)),
          y: Math.max(0, Math.min(height - drawH, y)),
          width: drawW,
          height: drawH,
        });
      }

      const outBytes = await doc.save();
      const blob = new Blob([outBytes.buffer.slice(outBytes.byteOffset, outBytes.byteOffset + outBytes.byteLength)], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${pdfName}-signed.pdf`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setStatus(`Signed PDF downloaded (${targetPages.length} page${targetPages.length === 1 ? '' : 's'} updated, ${(blob.size / 1024).toFixed(1)} KB).`);
    } catch {
      setError('Could not export the signed PDF. Please verify the PDF is not password-protected.');
      setStatus('');
    } finally {
      setBusy(false);
    }
  };

  const overlaySigHeightPct = (widthPct / Math.max(0.2, sigAspect)) * (pageSizePt.w / Math.max(1, pageSizePt.h));

  return (
    <div className="bg-card border border-border rounded-2xl p-4 sm:p-6 space-y-5 shadow-xs">
      {/* Top Upload Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="border-2 border-dashed border-border hover:border-primary/50 rounded-xl p-4 text-center space-y-2 bg-muted/20">
          <input ref={pdfInputRef} type="file" accept="application/pdf" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) void handlePdfUpload(f); }} />
          <p className="text-xs font-bold text-foreground">1. Upload PDF Document</p>
          <button type="button" onClick={() => pdfInputRef.current?.click()} className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 cursor-pointer">
            {pdfBytes ? `Replace PDF (${numPages} pages)` : 'Choose PDF File'}
          </button>
          <p className="text-[11px] text-muted-foreground">Runs locally in browser via pdf-lib &amp; pdf.js</p>
        </div>

        <div className="border border-border rounded-xl p-4 space-y-3 bg-muted/10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold text-foreground">2. Choose Signature</span>
            <div className="flex gap-1">
              {(['draw', 'type', 'upload'] as SigMode[]).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setSigMode(m)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                    sigMode === m ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border text-foreground'
                  }`}
                >
                  {m === 'draw' ? 'Draw' : m === 'type' ? 'Type' : 'Upload'}
                </button>
              ))}
            </div>
          </div>

          {sigMode === 'draw' && (
            <div className="space-y-1.5">
              <canvas
                ref={drawCanvasRef}
                width={480}
                height={140}
                onPointerDown={onDrawDown}
                onPointerMove={onDrawMove}
                onPointerUp={onDrawUp}
                onPointerLeave={onDrawUp}
                className="w-full h-[96px] border border-border rounded-lg bg-white touch-none cursor-crosshair"
              />
              <div className="flex items-center justify-between text-[11px]">
                <button type="button" onClick={clearDraw} className="text-primary underline font-semibold cursor-pointer">Clear</button>
                <div className="flex gap-1.5">
                  {['#111827', '#1d4ed8'].map((c) => (
                    <button key={c} type="button" onClick={() => setInkColor(c)} className={`w-4 h-4 rounded-full border cursor-pointer ${inkColor === c ? 'ring-2 ring-primary' : ''}`} style={{ backgroundColor: c }} aria-label={`Ink ${c}`} />
                  ))}
                </div>
              </div>
            </div>
          )}

          {sigMode === 'type' && (
            <input type="text" value={typedName} onChange={(e) => setTypedName(e.target.value)} className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm" placeholder="Type your full name" />
          )}

          {sigMode === 'upload' && (
            <div>
              <input ref={sigInputRef} type="file" accept="image/png,image/jpeg,image/webp" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) void handleSigUpload(f); }} />
              <button type="button" onClick={() => sigInputRef.current?.click()} className="w-full py-2 rounded-lg border border-dashed border-border hover:border-primary text-xs font-semibold cursor-pointer">
                Upload Signature PNG / JPG
              </button>
            </div>
          )}
        </div>
      </div>

      {error && <p className="text-xs font-medium text-red-600 dark:text-red-400">{error}</p>}
      {status && <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">{status}</p>}

      {/* Interactive Placement Workspace */}
      {pdfBytes && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-4 space-y-4 bg-muted/20 border border-border rounded-xl p-4">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold">
                <label htmlFor="pdf-sig-width">Signature Width</label>
                <span className="font-mono text-primary">{widthPct}%</span>
              </div>
              <input id="pdf-sig-width" type="range" min={10} max={60} value={widthPct} onChange={(e) => setWidthPct(Number(e.target.value))} className="w-full accent-primary" />
            </div>

            {numPages > 1 && (
              <div className="flex items-center justify-between text-xs font-semibold border-t border-border pt-3">
                <button type="button" disabled={currentPage <= 1} onClick={() => setCurrentPage((p) => Math.max(1, p - 1))} className="px-2.5 py-1 rounded border border-border disabled:opacity-40 cursor-pointer">← Prev</button>
                <span>Page {currentPage} / {numPages}</span>
                <button type="button" disabled={currentPage >= numPages} onClick={() => setCurrentPage((p) => Math.min(numPages, p + 1))} className="px-2.5 py-1 rounded border border-border disabled:opacity-40 cursor-pointer">Next →</button>
              </div>
            )}

            <div className="space-y-2 border-t border-border pt-3 text-xs">
              <span className="font-bold text-foreground block">Apply Signature To:</span>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="applyMode" checked={applyMode === 'current'} onChange={() => setApplyMode('current')} className="accent-primary" />
                Current page only (Page {currentPage})
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="applyMode" checked={applyMode === 'all'} onChange={() => setApplyMode('all')} className="accent-primary" />
                All pages (1–{numPages})
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="applyMode" checked={applyMode === 'custom'} onChange={() => setApplyMode('custom')} className="accent-primary" />
                Selected pages:
              </label>
              {applyMode === 'custom' && (
                <input type="text" value={customPages} onChange={(e) => setCustomPages(e.target.value)} placeholder="e.g. 1, 3-4" className="w-full px-2.5 py-1.5 rounded-lg border border-border bg-background text-xs" />
              )}
            </div>

            <button
              type="button"
              disabled={busy || !sigDataUrl}
              onClick={() => void exportSignedPdf()}
              className="w-full py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:opacity-90 disabled:opacity-50 transition cursor-pointer"
            >
              {busy ? 'Generating Signed PDF…' : 'Download Signed PDF'}
            </button>
          </div>

          <div className="lg:col-span-8 space-y-2">
            <p className="text-xs text-muted-foreground">
              Drag your signature onto the desired spot on <strong>Page {currentPage}</strong>:
            </p>
            <div ref={overlayRef} className="relative inline-block max-w-full border border-border rounded-xl overflow-hidden shadow-md bg-white select-none">
              <canvas ref={pdfCanvasRef} className="block max-w-full h-auto" />
              {sigDataUrl && (
                <div
                  onPointerDown={onSigPointerDown}
                  onPointerMove={onSigPointerMove}
                  onPointerUp={onSigPointerUp}
                  onPointerLeave={onSigPointerUp}
                  style={{
                    left: `${posX * 100}%`,
                    top: `${posY * 100}%`,
                    width: `${widthPct}%`,
                    height: `${Math.min(40, overlaySigHeightPct)}%`,
                  }}
                  className="absolute border-2 border-dashed border-primary/80 bg-primary/5 rounded cursor-move touch-none flex items-center justify-center"
                >
                  <img src={sigDataUrl} alt="Placed signature" draggable={false} className="w-full h-full object-contain pointer-events-none" />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
