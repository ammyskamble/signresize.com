import { useMemo, useRef, useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import type { ExamPreset, ProcessedImageResult, ToolTargetMode } from '../../types';
import { inspectBackground, inspectRuledPaper, inspectTripleSignature, inspectSource, inspectExport, type FileFacts, type ExportRule, type UploadIssue } from '../../utils/uploadValidation';
import { ComplianceRejectionAudit } from './ComplianceRejectionAudit';

export function ImageRuleChecks({
  source,
  preset,
}: {
  image?: HTMLImageElement;
  source: FileFacts;
  preset: ExamPreset | null;
  mode?: ToolTargetMode;
  rule?: ExportRule;
  processedResult?: ProcessedImageResult | null;
  onClean?: () => void;
  onRemoveBackground?: () => void;
}) {
  const sourceIssues = preset ? inspectSource(source, preset) : [];
  const lowRes = sourceIssues.find((i) => i.code === 'resolution');

  if (!lowRes) return null;

  return (
    <div role="alert" className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-2.5 text-xs flex items-center gap-2 text-amber-900 dark:text-amber-200 shadow-2xs">
      <span className="text-base leading-none">⚠️</span>
      <span className="leading-snug text-[11px] font-medium">{lowRes.message} {lowRes.fix}</span>
    </div>
  );
}

export function ExportChecksDialog({
  open,
  result,
  preset,
  rule,
  backgroundIssues,
  busy,
  mode = 'signature',
  lang = 'en',
  onClose,
  onDownload,
  onRestore,
  onRemoveBackground,
  onClean,
  slateConfirmed,
  onConfirmSlate,
  upssscConfirmed,
  onConfirmUpsssc,
  tnpscPhotoConfirmed,
  onConfirmTnpscPhoto,
  tnpscSignConfirmed,
  onConfirmTnpscSign,
}: {
  open: boolean;
  result: ProcessedImageResult | null;
  preset: ExamPreset | null;
  rule: ExportRule;
  backgroundIssues?: UploadIssue[] | null;
  busy: boolean;
  mode?: ToolTargetMode;
  lang?: 'en' | 'hi' | 'mr';
  onClose: () => void;
  onDownload: () => void;
  onRestore: () => void;
  onRemoveBackground?: () => void;
  onClean?: () => void;
  slateConfirmed?: boolean;
  onConfirmSlate?: (confirmed: boolean) => void;
  upssscConfirmed?: boolean;
  onConfirmUpsssc?: (confirmed: boolean) => void;
  tnpscPhotoConfirmed?: boolean;
  onConfirmTnpscPhoto?: (confirmed: boolean) => void;
  tnpscSignConfirmed?: boolean;
  onConfirmTnpscSign?: (confirmed: boolean) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [localBackgroundIssues, setLocalBackgroundIssues] = useState<UploadIssue[]>([]);
  const [analysisError, setAnalysisError] = useState('');

  useEffect(() => {
    setLocalBackgroundIssues([]);
    setAnalysisError('');
    if (!open || !result || !preset || backgroundIssues !== undefined) return;
    let cancelled = false;
    const image = new Image();
    image.onload = () => {
      if (cancelled) return;
      try {
        const size = 240;
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = size;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, size, size);
        const scale = Math.min(size / (image.naturalWidth || size), size / (image.naturalHeight || size));
        const dw = Math.round((image.naturalWidth || size) * scale);
        const dh = Math.round((image.naturalHeight || size) * scale);
        const dx = Math.round((size - dw) / 2);
        const dy = Math.round((size - dh) / 2);
        ctx.drawImage(image, dx, dy, dw, dh);
        const imgData = ctx.getImageData(0, 0, size, size).data;
        const bgIssues = inspectBackground(imgData, size, size, preset.notes);
        const ruledIssues = mode === 'signature' ? inspectRuledPaper(imgData, size, size) : [];
        const tripleIssues = mode === 'signature' ? inspectTripleSignature(imgData, size, size, preset.notes) : [];
        setLocalBackgroundIssues([...bgIssues, ...ruledIssues, ...tripleIssues]);
      } catch {
        setAnalysisError('Background analysis unavailable. Inspect the processed preview yourself.');
      }
    };
    image.onerror = () => {
      if (!cancelled) setAnalysisError('Background analysis unavailable. Inspect the processed preview yourself.');
    };
    image.src = result.dataUrl;
    return () => {
      cancelled = true;
    };
  }, [open, result, preset, mode, backgroundIssues]);

  const resolvedBackgroundIssues = backgroundIssues ?? localBackgroundIssues;

  useEffect(() => {
    const dialog = ref.current;
    if (open && dialog && !dialog.open) dialog.showModal();
    if (!open && dialog?.open) dialog.close();
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, [open]);

  const issues = result ? inspectExport(result, rule) : [];
  const presetIssues = result && preset ? inspectExport(result, preset) : [];
  const complianceRule = preset ?? rule;
  const complianceIssues = result ? inspectExport(result, complianceRule) : [];

  const requiresPhysicalSlate = mode === 'photo' && preset?.requiresPhysicalSlate === true;

  const isUpssscSignature = Boolean(
    mode === 'signature' &&
    (preset?.id.includes('upsssc') ||
     preset?.name.toLowerCase().includes('upsssc') ||
     preset?.authority.toLowerCase().includes('upsssc') ||
     preset?.id.includes('pet'))
  );

  const isTnpscPhoto = Boolean(
    mode === 'photo' &&
    (preset?.id.includes('tnpsc') ||
     preset?.name.toLowerCase().includes('tnpsc') ||
     preset?.authority.toLowerCase().includes('tnpsc'))
  );

  const isTnpscSignature = Boolean(
    mode === 'signature' &&
    (preset?.id.includes('tnpsc') ||
     preset?.name.toLowerCase().includes('tnpsc') ||
     preset?.authority.toLowerCase().includes('tnpsc'))
  );

  const isSlatePending = Boolean(requiresPhysicalSlate && !slateConfirmed);
  const isUpssscPending = Boolean(isUpssscSignature && !upssscConfirmed);
  const isTnpscPhotoPending = Boolean(isTnpscPhoto && !tnpscPhotoConfirmed);
  const isTnpscSignPending = Boolean(isTnpscSignature && !tnpscSignConfirmed);
  const blocked = busy || !result || !result.withinTargetBounds || issues.length > 0 || presetIssues.length > 0 || isSlatePending || isUpssscPending || isTnpscPhotoPending || isTnpscSignPending;

  const labels = {
    title: lang === 'hi' ? '🛡️ निर्यात अनुपालन जांच' : lang === 'mr' ? '🛡️ निर्यात नियम तपासणी' : '🛡️ Export Compliance Checks',
    subtitle: lang === 'hi' ? 'चयनित परीक्षा प्रारूप के अनुसार डाउनलोड से पहले सत्यापन' : lang === 'mr' ? 'निवडलेल्या परीक्षा फॉरमॅटनुसार डाउनलोडपूर्वी तपासणी' : 'Pre-download verification against the selected preset',
    back: lang === 'hi' ? 'छवि संपादन पर वापस जाएं' : lang === 'mr' ? 'इमेज संपादनाकडे परत जा' : 'Back to Edit Image',
    restore: lang === 'hi' ? 'प्रारूप नियम पुनर्स्थापित करें' : lang === 'mr' ? 'फॉरमॅट नियम पूर्ववत करा' : 'Restore Preset Settings',
    download: lang === 'hi' ? 'सत्यापित फ़ाइल डाउनलोड करें' : lang === 'mr' ? 'पडताळलेली फाइल डाउनलोड करा' : 'Download Verified File',
  };

  return (
    <dialog
      ref={ref}
      onCancel={onClose}
      onClose={onClose}
      aria-labelledby="export-checks-title"
      className="m-auto w-[min(94vw,560px)] max-h-[88vh] overflow-y-auto overscroll-contain rounded-2xl border-2 border-border bg-card text-foreground p-5 sm:p-6 backdrop:bg-black/65 shadow-2xl space-y-4"
    >
      {/* Dialog Header */}
      <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
        <div>
          <h2 id="export-checks-title" className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
            <span>{labels.title}</span>
            {preset && <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary font-mono">{preset.shortCode}</span>}
          </h2>
          <p className="text-[11px] text-muted-foreground mt-0.5">{labels.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close export checks"
          className="p-1.5 rounded-lg border border-border hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer transition"
        >
          ✕
        </button>
      </div>

      {/* Resized Image Thumbnail Review */}
      {result && (
        <div className="flex flex-col sm:flex-row items-center gap-4 p-3 rounded-xl bg-muted/30 border border-border">
          <img
            className="max-h-[140px] sm:max-h-[110px] max-w-[200px] sm:max-w-[140px] object-contain rounded-lg border border-border/80 shadow-xs bg-card transition"
            src={result.dataUrl}
            alt="Your resized image preview"
          />
          <div className="space-y-1 text-xs text-center sm:text-left flex-1">
            <div className="font-mono font-bold text-sm text-foreground">
              {result.width} × {result.height} px · {(result.sizeBytes / 1024).toFixed(2)} KB · {result.format}
            </div>
            <p className="text-muted-foreground text-[11px]">
              Selected preset bounds: {complianceRule.minKb} KB – {complianceRule.maxKb} KB ({complianceRule.widthPx} × {complianceRule.heightPx} px)
            </p>
            <div className="pt-1">
              {blocked ? (
                <span className="inline-flex items-center gap-1 font-bold text-rose-600 dark:text-rose-400 text-xs bg-rose-500/10 px-2 py-0.5 rounded">
                  ⚠️ {isSlatePending ? 'Coast Guard slate confirmation required' : isUpssscPending ? 'UPSSSC Clause 9.3 check required' : 'File needs attention before download'}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400 text-xs bg-emerald-500/10 px-2 py-0.5 rounded">
                  ✅ Pixels, size &amp; format checks passed
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Coast Guard Pending Slate Warning */}
      {isSlatePending && (
        <div role="alert" className="p-3 rounded-xl bg-amber-500/15 border-2 border-amber-500/50 text-amber-950 dark:text-amber-100 text-xs space-y-1">
          <div className="font-extrabold flex items-center gap-1.5 text-amber-900 dark:text-amber-200">
            <span>⚠️ Indian Coast Guard (CGEPT) Mandatory Slate Required</span>
          </div>
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            Candidates must hold a physical black chalkboard/slate in front of chest with Name &amp; Date written in white chalk. Normal photos or digital overlays are disqualified at Stage-I. Confirm the requirement in the audit below to enable download.
          </p>
        </div>
      )}

      {/* UPSSSC Pending Clause 9.3 Warning */}
      {isUpssscPending && (
        <div role="alert" className="p-3 rounded-xl bg-amber-500/15 border-2 border-amber-500/50 text-amber-950 dark:text-amber-100 text-xs space-y-1">
          <div className="font-extrabold flex items-center gap-1.5 text-amber-900 dark:text-amber-200">
            <span>⚠️ UPSSSC PET Clause 9.3 Confirmation Required</span>
          </div>
          <p className="text-[11px] leading-relaxed text-muted-foreground">
            Signatures must be signed in English with candidate full Name written in Hindi directly below on plain unruled white paper. Confirm the requirement in the audit below to enable download.
          </p>
        </div>
      )}

      {/* Specific Issue List */}
      {issues.length > 0 && (
        <div role="alert" className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/40 text-rose-700 dark:text-rose-300 text-xs space-y-1.5">
          <div className="font-bold">Required File Adjustments:</div>
          <ul className="space-y-1 pl-4 list-disc text-[11px]">
            {issues.map((issue) => (
              <li key={issue.code}>
                <strong>{issue.message}</strong> {issue.fix}
              </li>
            ))}
          </ul>
        </div>
      )}

      {presetIssues.length > 0 && !issues.length && (
        <div role="alert" className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/40 text-rose-700 dark:text-rose-300 text-xs space-y-1.5">
          <div className="font-bold">Selected Preset Requirements Not Met:</div>
          <ul className="space-y-1 pl-4 list-disc text-[11px]">
            {complianceIssues.map((issue) => <li key={issue.code}><strong>{issue.message}</strong> {issue.fix}</li>)}
          </ul>
        </div>
      )}

      {/* Custom Divergence Notice */}
      {!!presetIssues.length && (
        <div role="alert" className="text-xs rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 space-y-1">
          <strong className="text-amber-800 dark:text-amber-300">Custom export differs from {preset?.shortCode} requirements</strong>
          <p className="text-[11px] text-muted-foreground">The file matches your manual settings, but does not match the selected preset settings.</p>
          <button type="button" onClick={onRestore} className="text-xs font-bold text-primary underline cursor-pointer mt-1 block">
            Restore preset settings →
          </button>
        </div>
      )}

      {/* Pixel & Background Warnings */}
      {analysisError && (
        <p role="alert" className="text-xs rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-amber-800 dark:text-amber-200">
          ⚠️ {analysisError}
        </p>
      )}
      {resolvedBackgroundIssues.map((issue) => (
        <p key={issue.code} role="alert" className={`text-xs rounded-xl border p-3 ${issue.code === 'triple_signature' || issue.code === 'ruled_paper' ? 'border-rose-500/40 bg-rose-500/10 text-rose-800 dark:text-rose-200' : 'border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-200'}`}>
          ⚠️ {issue.message}
        </p>
      ))}

      {/* 🚨 Full Compliance Rejection Audit Inside Dialog Modal for ALL presets */}
      <div className="border-t border-border pt-3">
        <ComplianceRejectionAudit
          preset={preset}
          mode={mode}
          rule={rule}
          processedResult={result}
          backgroundIssues={resolvedBackgroundIssues.length > 0 ? resolvedBackgroundIssues : null}
          onRemoveBackground={onRemoveBackground}
          onClean={onClean}
          slateConfirmed={slateConfirmed}
          onConfirmSlate={onConfirmSlate}
          upssscConfirmed={upssscConfirmed}
          onConfirmUpsssc={onConfirmUpsssc}
          tnpscPhotoConfirmed={tnpscPhotoConfirmed}
          onConfirmTnpscPhoto={onConfirmTnpscPhoto}
          tnpscSignConfirmed={tnpscSignConfirmed}
          onConfirmTnpscSign={onConfirmTnpscSign}
          variant="modalAudit"
        />
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-2 pt-3 border-t border-border">
        <button
          type="button"
          onClick={onClose}
          className="w-full sm:w-auto border border-border hover:bg-muted text-foreground rounded-xl px-4 py-2.5 text-xs font-semibold cursor-pointer transition text-center flex items-center justify-center min-h-[44px]"
        >
          {labels.back}
        </button>
        {!!issues.length && preset && (
          <button
            type="button"
            onClick={onRestore}
            className="w-full sm:w-auto border border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 rounded-xl px-4 py-2.5 text-xs font-bold cursor-pointer transition text-center flex items-center justify-center min-h-[44px]"
          >
            {labels.restore}
          </button>
        )}
        <button
          type="button"
          disabled={blocked}
          onClick={onDownload}
          className="w-full sm:w-auto bg-primary text-primary-foreground font-bold rounded-xl px-5 py-2.5 text-xs shadow-md shadow-primary/25 hover:opacity-95 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer text-center flex items-center justify-center gap-2 min-h-[44px]"
        >
          <Download className="w-4 h-4 shrink-0" />
          <span>{labels.download} {result ? `(${(result.sizeBytes / 1024).toFixed(1)} KB)` : ''}</span>
        </button>
      </div>
    </dialog>
  );
}
