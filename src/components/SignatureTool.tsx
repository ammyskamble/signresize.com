import React, { useState, useRef, useEffect, useCallback, useMemo, lazy, Suspense } from 'react';
import '../styles/resizer-layout.css';
import '../styles/control-polish.css';
import '../styles/mobile-conversion.css';
import { presetMode } from '../utils/presetMode';
import FeedbackPrompt from './FeedbackPrompt';
import {
  Upload,
  RotateCw,
  RotateCcw,
  FlipHorizontal,
  FlipVertical,
  Maximize,
  Sparkles,
  Download,
  Copy,
  Check,
  RefreshCw,
  ShieldCheck,
  Zap,
  Lock,
  Unlock,
  Eye,
  FileImage,
  AlertCircle,
  PenTool,
  Layers,
  Archive,
  Trash2,
  Plus,
  CheckCircle2,
  Clock,
  SlidersHorizontal,
  FolderArchive,
  Scaling,
  XCircle,
  ZoomIn,
  ZoomOut,
  Search,
  Wand2,
  Maximize2,
  X,
  Move,
  ChevronDown,
  ChevronUp,
  Camera,
  FileText,
  User,
  Calendar,
  ExternalLink,
  HelpCircle
} from 'lucide-react';
import { TRANSLATIONS, type SupportedLang } from '../data/i18n/translations';
import {
  SIGNATURE_PRESETS,
  PHOTO_PRESETS,
  DOCUMENT_PRESETS,
  ALL_COMBINED_PRESETS
} from '../data/examPresets';
import type {
  ExamPreset,
  UnitType,
  OutputFormat,
  CropArea,
  FilterOptions,
  ProcessedImageResult,
  BatchSignatureItem,
  ToolTargetMode
} from '../types';
import {
  convertUnits,
  formatFileSize,
  renderProcessedCanvas,
  compressCanvasToTargetSize,
  detectSignatureBoundingBox,
  applyNameAndDateStamp,
  applyDocumentFilters
} from '../utils/imageProcessor';
import { createPdfFromJpegBlob } from '../utils/pdfGenerator';
import { canProcessImagesOffThread, processImageOffThread } from '../utils/imageProcessorWorker';
import { createPdfOffThread } from '../utils/pdfGeneratorWorker';
import { ToastNotification, type ToastItem } from './tool/ToastNotification';
import { StepIndicator } from './tool/StepIndicator';
import { PresetBanner } from './tool/PresetBanner';
import { WorkspacePresetPicker } from './tool/WorkspacePresetPicker';
import { MobileConversionBar } from './tool/MobileConversionBar';
import { MobileOptions } from './tool/MobileOptions';
import { UploadChecks } from './tool/UploadChecks';
import { PortraitBackgroundFix } from './tool/PortraitBackgroundFix';
import { ImageRuleChecks, ExportChecksDialog } from './tool/ImageRuleChecks';
import { ComplianceRejectionAudit } from './tool/ComplianceRejectionAudit';
import { fileIntakeError, inspectExport, inspectBackground, inspectRuledPaper, inspectTripleSignature, type UploadIssue } from '../utils/uploadValidation';
import { takeBackgroundTransfer, TRANSFER_HASH, type BackgroundTransfer, type BackgroundMode } from '../utils/backgroundTransfer';
import { trackBackgroundEvent } from '../utils/backgroundEvents';

const SignaturePadModal = lazy(() => import('./SignaturePadModal').then((module) => ({ default: module.SignaturePadModal })));

export const MODE_CONFIG: Record<ToolTargetMode, {
  noun: string;
  shortNoun: string;
  plural: string;
  dropzoneTitle: string;
  dropzoneSub: string;
  uploadBtn: string;
  sampleBtn: string;
  batchSampleBtn: string;
  batchEmptyTitle: string;
  batchEmptyDesc: string;
  batchSelectBtn: string;
  autoFitBtn: string;
  autoFitTitle: string;
  previewAlt: string;
  previewSubtitle: string;
  previewSimulatedLabel: string;
  awaitingText: string;
  downloadReady: (size: number, ext: string) => string;
  downloadEmpty: string;
  filePrefix: string;
  downloadToast: string;
  copyToast: string;
  studioCanvasTitle: string;
  filtersSubtitle: string;
  cleanFilterTitle: string;
  cleanFilterSub: string;
  bwFilterTitle: string;
  bwFilterSub: string;
  inspectorTitle: string;
  inspectorDesc: string;
  ratios: Array<{ ratio: number | 'free'; label: string; title: string }>;
  pinnedTitle: string;
  searchPlaceholder: string;
  morePresetsLabel: string;
}> = {
  signature: {
    noun: 'Signature',
    shortNoun: 'Sign',
    plural: 'signatures',
    dropzoneTitle: 'Drop your signature image here',
    dropzoneSub: 'Auto-configured for official signature slot',
    uploadBtn: 'Upload Signature',
    sampleBtn: 'Test Sample',
    batchSampleBtn: 'Sample Signs',
    batchEmptyTitle: 'No signatures in batch queue',
    batchEmptyDesc: 'Upload up to 10 image files simultaneously, or test immediately with 3 sample signatures.',
    batchSelectBtn: 'Select up to 10 Signatures',
    autoFitBtn: 'Auto-Fit Signature',
    autoFitTitle: 'Automatically locate signature strokes and wrap crop tightly',
    previewAlt: 'Processed Signature Preview',
    previewSubtitle: 'Simulated paper output view with high-contrast ink sync.',
    previewSimulatedLabel: 'Sample Signature',
    awaitingText: 'Awaiting signature upload...',
    downloadReady: (size: number, ext: string) => `Download Resized Signature (${size} KB ${ext.toUpperCase()})`,
    downloadEmpty: 'Upload Signature to Download',
    filePrefix: 'signature_',
    downloadToast: 'Signature Downloaded',
    copyToast: 'Signature copied to clipboard',
    studioCanvasTitle: 'Interactive Studio Canvas (Signature):',
    filtersSubtitle: 'Real-time Paper Cleanup',
    cleanFilterTitle: 'Clean White Paper',
    cleanFilterSub: 'Blows out yellow/gray photo shadows',
    bwFilterTitle: 'Pure Black & White Mode',
    bwFilterSub: 'High-contrast dense ink lines',
    inspectorTitle: 'Signature Quality & Pixel Inspector',
    inspectorDesc: 'Inspect ink edge definition, stroke contrast, and portal compliance at magnified zoom.',
    ratios: [
      { ratio: 140 / 60, label: '7:3', title: '7:3 crop ratio (use your selected exam preset when required)' },
      { ratio: 1, label: '1:1', title: 'Square 1:1 (UPSC / Thumb Impression)' },
      { ratio: 'free', label: 'Freeform', title: 'Freeform Crop' }
    ],
    pinnedTitle: 'Top Signature Specs:',
    searchPlaceholder: 'Search 30+ signature exams (e.g. SSC, UPSC, GATE, PAN)...',
    morePresetsLabel: 'More Exams (30+)',
  },
  photo: {
    noun: 'Passport Photo',
    shortNoun: 'Photo',
    plural: 'photos',
    dropzoneTitle: 'Drop your passport photo here',
    dropzoneSub: 'Auto-configured for passport photo slot',
    uploadBtn: 'Upload Photo',
    sampleBtn: 'Test Sample Photo',
    batchSampleBtn: 'Sample Photos',
    batchEmptyTitle: 'No photos in batch queue',
    batchEmptyDesc: 'Upload up to 10 photo headshots simultaneously, or test immediately with 3 sample photos.',
    batchSelectBtn: 'Select up to 10 Photos',
    autoFitBtn: 'Center Face Crop',
    autoFitTitle: 'Center and align candidate portrait to passport aspect ratio',
    previewAlt: 'Processed Passport Photo Preview',
    previewSubtitle: 'Simulated passport print preview with facial centering.',
    previewSimulatedLabel: 'Passport Photo',
    awaitingText: 'Awaiting passport photo upload...',
    downloadReady: (size: number, ext: string) => `Download Resized Photo (${size} KB ${ext.toUpperCase()})`,
    downloadEmpty: 'Upload Photo to Download',
    filePrefix: 'photo_',
    downloadToast: 'Passport Photo Downloaded',
    copyToast: 'Photo copied to clipboard',
    studioCanvasTitle: 'Interactive Studio Canvas (Passport Photo):',
    filtersSubtitle: 'Studio Tone & Lighting Adjustment',
    cleanFilterTitle: 'Clean Background Lighting',
    cleanFilterSub: 'Even lighting across face & background',
    bwFilterTitle: 'Monochrome Grayscale',
    bwFilterSub: 'Black & white passport format (if required)',
    inspectorTitle: 'Photo Quality & Face Alignment Inspector',
    inspectorDesc: 'Inspect face clarity, eye level, lighting, and passport border margins at magnified zoom.',
    ratios: [
      { ratio: 3.5 / 4.5, label: '3.5:4.5', title: '3.5 × 4.5 cm Passport Standard (SSC / IBPS / RRB / NEET)' },
      { ratio: 1, label: '1:1', title: 'Square 1:1 (UPSC Photo / PAN Card Photo)' },
      { ratio: 'free', label: 'Freeform', title: 'Freeform Crop' }
    ],
    pinnedTitle: 'Top Photo Formats:',
    searchPlaceholder: 'Search photo formats (e.g. SSC, UPSC, NEET, IBPS)...',
    morePresetsLabel: 'More Photo Presets (20+)',
  },
  document: {
    noun: 'Document / Certificate',
    shortNoun: 'Document',
    plural: 'documents',
    dropzoneTitle: 'Drop your marksheet, certificate or document here',
    dropzoneSub: 'Auto-configured for certificate / document upload',
    uploadBtn: 'Upload Document',
    sampleBtn: 'Test Sample Document',
    batchSampleBtn: 'Sample Documents',
    batchEmptyTitle: 'No documents in batch queue',
    batchEmptyDesc: 'Upload up to 10 document scans or certificates simultaneously, or test immediately with 3 sample docs.',
    batchSelectBtn: 'Select up to 10 Documents',
    autoFitBtn: 'Auto-Fit Document',
    autoFitTitle: 'Fit document edges and remove border margins',
    previewAlt: 'Processed Document Preview',
    previewSubtitle: 'Simulated certificate scan view with crystal clear text & stamps.',
    previewSimulatedLabel: 'Marksheet / Certificate',
    awaitingText: 'Awaiting document upload...',
    downloadReady: (size: number, ext: string) => `Download Resized Document (${size} KB ${ext.toUpperCase()})`,
    downloadEmpty: 'Upload Document to Download',
    filePrefix: 'document_',
    downloadToast: 'Document Downloaded',
    copyToast: 'Document copied to clipboard',
    studioCanvasTitle: 'Interactive Studio Canvas (Document / Marksheet):',
    filtersSubtitle: 'Scanned Document & Ink Clarity',
    cleanFilterTitle: 'Remove Scanner Shadows',
    cleanFilterSub: 'Flattens scanned page lighting & creases',
    bwFilterTitle: 'Document High-Contrast B&W',
    bwFilterSub: 'Sharp black text for OCR portal verification',
    inspectorTitle: 'Document Legibility & Seal Inspector',
    inspectorDesc: 'Inspect text legibility, stamp seals, roll numbers, and official signatures at magnified zoom.',
    ratios: [
      { ratio: 700 / 990, label: 'A4', title: 'A4 Portrait Standard (Marksheet / Certificate / Degree)' },
      { ratio: 3 / 4, label: '3:4', title: '3:4 Standard Certificate Ratio' },
      { ratio: 1, label: '1:1', title: 'Square 1:1 (ID Proof / Card Scan)' },
      { ratio: 'free', label: 'Freeform', title: 'Freeform Crop' }
    ],
    pinnedTitle: 'Top Document Types:',
    searchPlaceholder: 'Search document types (e.g. Marksheet, Caste, Aadhaar)...',
    morePresetsLabel: 'More Document Formats (15+)',
  }
};

const PRESET_ALIASES: Record<string, string> = {
  ssc: 'ssc-cgl',
  'ssc-cgl': 'ssc-cgl',
  'ssc_cgl': 'ssc-cgl',
  cgl: 'ssc-cgl',
  'ssc-cgl-signature': 'ssc-cgl',
  'ssc-cgl-sign': 'ssc-cgl',
  'ssc-cgl-sig': 'ssc-cgl',
  'ssc-cgl-photo': 'ssc-cgl-photo',
  'ssc-photo': 'ssc-cgl-photo',
  'ssc-photo-resize': 'ssc-cgl-photo',
  'ssc-general': 'ssc-general',
  ibps: 'ibps-sbi',
  'ibps-photo': 'ibps-photo',
  'ibps-sign': 'ibps-sbi',
  'ibps-signature': 'ibps-sbi',
  'ibps-photo-signature': 'ibps-sbi',
  'ibps-photo-signature-resize': 'ibps-sbi',
  'ibps-thumb': 'ibps-thumb-impression',
  'ibps-declaration': 'ibps-handwritten-declaration',
  'ibps-po': 'ibps-sbi',
  'ibps-clerk': 'ibps-sbi',
  'ibps-rrb': 'ibps-sbi',
  'ibps-so': 'ibps-sbi',
  'sbi-photo': 'sbi-clerk-photo',
  upsc: 'upsc-civil-services',
  rrb: 'rrb-railway',
  neet: 'nta-neet-jee',
  jee: 'jee-main-signature',
  'jee-main': 'jee-main-signature',
  'jee-main-sign': 'jee-main-signature',
  'jee-main-signature': 'jee-main-signature',
  'jee-photo': 'jee-main-photo',
  'jee-main-photo': 'jee-main-photo',
  pan: 'pan-card-nsdl',
  'pan-card-photo': 'pan-card-photo-nsdl',
  'pan-card-photo-nsdl-preset': 'pan-card-photo-nsdl',
  'pan-photo': 'pan-card-photo-nsdl',
  uti: 'uti-photo-crop',
  'uti-photo': 'uti-photo-crop',
  'uti-crop': 'uti-photo-crop',
  'uti-crop-tool': 'uti-photo-crop',
  'uti-photo-crop': 'uti-photo-crop',
  'uti-photo-crop-tool': 'uti-photo-crop',
  'uti-signature': 'uti-signature-crop',
  'uti-signature-crop': 'uti-signature-crop',
  sarathi: 'sarathi-dl',
  'sarathi-dl': 'sarathi-dl',
  'sarathi-photo': 'sarathi-photo',
  parivahan: 'sarathi-dl',
  'parivahan-photo': 'sarathi-photo',
  ib: 'ib-acio',
  'ib-acio': 'ib-acio',
  'ib-acio-photo': 'ib-acio-photo',
  gds: 'india-post-gds-signature',
  'india-post': 'india-post-gds-signature',
  'india-post-gds': 'india-post-gds-signature',
  'india-post-gds-photo': 'india-post-gds-photo',
  'dsssb': 'dsssb-preset',
  'dsssb-preset': 'dsssb-preset',
  'dsssb-photo': 'dsssb-photo',
  'kerala-psc': 'kerala-psc-signature',
  'kerala-psc-sign': 'kerala-psc-signature',
  'kerala-psc-signature': 'kerala-psc-signature',
  'kerala-psc-photo': 'kerala-psc-photo',
  gate: 'gate-jam',
  'gate-signature': 'gate-jam',
  'gate-photo': 'gate-photo',
  sbi: 'sbi-signature',
  jam: 'iit-jam',
  'iit-jam': 'iit-jam',
  'iit-jam-photo': 'iit-jam-photo',
  'cuet': 'cuet-ug',
  'cuet-ug': 'cuet-ug',
  'cuet-photo': 'cuet-ug-photo',
  'cuet-ug-photo': 'cuet-ug-photo',
  'upsssc': 'upsssc-pet',
  'upsssc-pet': 'upsssc-pet',
  'upsssc-photo': 'upsssc-pet-photo',
  'upsssc-pet-photo': 'upsssc-pet-photo',
  'bssc': 'bssc-inter-level',
  'bssc-inter-level': 'bssc-inter-level',
  'bssc-photo': 'bssc-photo',
  'ctet': 'ctet-exam',
  'ctet-exam': 'ctet-exam',
  'ctet-signature': 'ctet-exam',
  'ctet-photo': 'ctet-photo',
  'ssc-mts': 'ssc-mts',
  thumb: 'thumb-impression-general',
  afcat: 'afcat-iaf',
  nda: 'nda-signature',
  'nda-sign': 'nda-signature',
  'nda-signature': 'nda-signature',
  'nda-photo': 'nda-photo',
  cds: 'cds-signature',
  'cds-sign': 'cds-signature',
  'cds-signature': 'cds-signature',
  'cds-photo': 'cds-photo',
  'upsc-direct-recruitment': 'upsc-direct-recruitment-photo',
  'upsc-dr': 'upsc-direct-recruitment-photo',
  'upsc-direct-recruitment-photo': 'upsc-direct-recruitment-photo',
  'upsc-direct-recruitment-signature': 'upsc-direct-recruitment-signature',
  agniveer: 'agniveer-recruitment',
  coastguard: 'indian-coast-guard',
  wbpsc: 'wbpsc-west-bengal',
  'wbpsc-west-bengal': 'wbpsc-west-bengal',
  'wbpsc-signature': 'wbpsc-west-bengal',
  'wbpsc-sign': 'wbpsc-west-bengal',
  'wbpsc-photo-signature': 'wbpsc-west-bengal',
  'wbpsc-photo-signature-resize': 'wbpsc-west-bengal',
  wbcs: 'wbpsc-west-bengal',
  'wbcs-signature': 'wbpsc-west-bengal',
  'wbpsc-photo': 'wbpsc-photo',
  'wbcs-photo': 'wbpsc-photo',
  'wbpsc-doc': 'wbpsc-document',
  'wbpsc-document': 'wbpsc-document',
  'wbpsc-138x59': 'wbpsc-signature-138x59',
  'wbpsc-signature-138x59': 'wbpsc-signature-138x59',
  cat: 'cat-iim',
  clat: 'clat-law',
  uppsc: 'uppsc',
  'uppsc-ro-aro': 'uppsc-ro-aro-signature',
  'ro-aro': 'uppsc-ro-aro-signature',
  'samiksha-adhikari': 'uppsc-ro-aro-signature',
  'uppsc-ro-aro-photo': 'uppsc-ro-aro-photo',
  'uppsc-ro-aro-thumb': 'uppsc-ro-aro-thumb',
  'uppsc-pcs-j': 'uppsc-pcs-j-photo',
  'pcs-j': 'uppsc-pcs-j-photo',
  'uppsc-pcs-j-photo': 'uppsc-pcs-j-photo',
  'uppsc-pcs-j-signature': 'uppsc-pcs-j-signature',
  bpsc: 'bpsc',
  'bpsc-aedo': 'bpsc-aedo',
  aedo: 'bpsc-aedo',
  mpsc: 'mpsc',
  appsc: 'appsc-preset',
  'appsc-signature': 'appsc-preset',
  'appsc-photo': 'appsc-photo',
  'appsc-document': 'appsc-document',
  tnpsc: 'tnpsc',
  'tnpsc-signature': 'tnpsc',
  'tnpsc-sign': 'tnpsc',
  'tnpsc-photo': 'tnpsc-photo',
  'tnpsc-doc': 'tnpsc-document',
  'tnpsc-document': 'tnpsc-document',
  'tnpsc-certificate': 'tnpsc-document',
  'tnpsc-pstm': 'tnpsc-document',
  rbi: 'rbi-grade-b',
  police: 'maharashtra-police',
  mahapolice: 'maharashtra-police',
  'maharashtra-police': 'maharashtra-police',
  'up-police': 'up-police',
  uppolice: 'up-police',
  'up-police-si': 'up-police-si',
  'up-police-si-2026': 'up-police-si',
  uksssc: 'uksssc',
  'uksssc-signature': 'uksssc',
  'uksssc-photo': 'uksssc-photo',
  'uksssc-si': 'uksssc-si',
  'uksssc-si-photo': 'uksssc-si-photo',
  // Bangladesh aliases
  teletalk: 'teletalk-bd',
  'teletalk-bd': 'teletalk-bd',
  'teletalk-photo': 'teletalk-bd',
  'teletalk-photo-bd': 'teletalk-bd',
  'teletalk-sign': 'teletalk-sign-bd',
  'teletalk-sign-bd': 'teletalk-sign-bd',
  'bangladesh-bank': 'bangladesh-bank-photo-bd',
  'bangladesh-bank-photo': 'bangladesh-bank-photo-bd',
  'bangladesh-bank-sign': 'bangladesh-bank-sign-bd',
  'bb-photo': 'bangladesh-bank-photo-bd',
  'bb-sign': 'bangladesh-bank-sign-bd',
  bcs: 'bpsc-bd',
  'bcs-photo': 'bpsc-bd',
  'bcs-sign': 'bpsc-sign-bd',
  'bpsc-bd': 'bpsc-bd',
  'bpsc-sign-bd': 'bpsc-sign-bd',
  'dpe-primary': 'dpe-primary-teacher-bd',
  'dpe-primary-photo': 'dpe-primary-teacher-bd',
  'dpe-primary-sign': 'dpe-primary-sign-bd',
  ntrca: 'ntrca-teacher-bd',
  'ntrca-photo': 'ntrca-teacher-bd',
  'ntrca-sign': 'ntrca-sign-bd',
  'bd-police': 'police-bd-photo',
  'bd-police-photo': 'police-bd-photo',
  'bd-police-sign': 'police-bd-sign',
  'dgme-medical': 'dgme-medical-photo-bd',
  'dgme-photo': 'dgme-medical-photo-bd',
  'dgme-sign': 'dgme-medical-sign-bd',
  du: 'du-admission-photo-bd',
  'du-admission': 'du-admission-photo-bd',
  'du-photo': 'du-admission-photo-bd',
  ru: 'ru-admission-photo-bd',
  'ru-admission': 'ru-admission-photo-bd',
  'ru-photo': 'ru-admission-photo-bd',
  'gst-cluster': 'gst-cluster-photo-bd',
  'gst-photo': 'gst-cluster-photo-bd',
  'gst-sign': 'gst-cluster-sign-bd',
  buet: 'buet-admission-photo-bd',
  'buet-admission': 'buet-admission-photo-bd',
  'buet-photo': 'buet-admission-photo-bd',
  'buet-sign': 'buet-admission-sign-bd',
  kuet: 'kuet-admission-photo-bd',
  'kuet-admission': 'kuet-admission-photo-bd',
  'kuet-photo': 'kuet-admission-photo-bd',
  'kuet-sign': 'kuet-admission-sign-bd',
  ju: 'ju-admission-photo-bd',
  'ju-admission': 'ju-admission-photo-bd',
  'ju-photo': 'ju-admission-photo-bd',
  'ju-sign': 'ju-admission-sign-bd',
  ruet: 'ruet-admission-photo-bd',
  'ruet-admission': 'ruet-admission-photo-bd',
  'ruet-photo': 'ruet-admission-photo-bd',
  agri: 'agri-cluster-photo-bd',
  'agri-cluster': 'agri-cluster-photo-bd',
  'agri-photo': 'agri-cluster-photo-bd',
  'agri-sign': 'agri-cluster-sign-bd',
  'acas-photo': 'agri-cluster-photo-bd',
  'acas-sign': 'agri-cluster-sign-bd',
  // Pakistan aliases
  ppsc: 'ppsc-pk',
  'ppsc-pk': 'ppsc-pk',
  'ppsc-photo': 'ppsc-pk',
  'ppsc-sign': 'ppsc-sign-pk',
  fpsc: 'fpsc-pk',
  'fpsc-pk': 'fpsc-pk',
  'fpsc-photo': 'fpsc-pk',
  'fpsc-sign': 'fpsc-sign-pk',
  css: 'css-pk',
  'css-pk': 'css-pk',
  'css-exam': 'css-pk',
  'css-sign': 'css-sign-pk',
  nts: 'nts-pk',
  'nts-pk': 'nts-pk',
  'nts-sign': 'nts-sign-pk',
  nadra: 'nadra-pk',
  'nadra-pk': 'nadra-pk',
  'nadra-passport': 'nadra-pk',
  'nadra-cnic': 'nadra-pk',
  cnic: 'nadra-pk',
  pakistan: 'nadra-pk',
  prc: 'prc-ph',
  loksewa: 'loksewa-np',
  'loksewa-doc': 'loksewa-doc-np',
  nrb: 'nrb-photo-np',
  'nrb-photo': 'nrb-photo-np',
  'nrb-photo-np': 'nrb-photo-np',
  'nrb-sign': 'nrb-sign-np',
  'nrb-sign-np': 'nrb-sign-np',
  'nrb-doc': 'nrb-doc-np',
  'nrb-doc-np': 'nrb-doc-np',
  'pradesh-loksewa': 'pradesh-loksewa-photo-np',
  'pradesh-loksewa-photo': 'pradesh-loksewa-photo-np',
  'pradesh-loksewa-sign': 'pradesh-loksewa-sign-np',
  'pradesh-loksewa-doc': 'pradesh-loksewa-doc-np',
  ntc: 'ntc-photo-np',
  'ntc-photo': 'ntc-photo-np',
  'ntc-sign': 'ntc-sign-np',
  'ntc-doc': 'ntc-doc-np',
  nea: 'nea-photo-np',
  'nea-photo': 'nea-photo-np',
  'nea-sign': 'nea-sign-np',
  'nea-doc': 'nea-doc-np',
  'ku-entrance': 'ku-entrance-photo-np',
  'pu-entrance': 'pu-entrance-photo-np',
  'university-entrance-sign': 'university-entrance-sign-np',
  'university-entrance-doc': 'university-entrance-doc-np',
  'driving-license-np': 'driving-license-np',
  'driving-license-sign-np': 'driving-license-sign-np',
  'driving-license-doc-np': 'driving-license-doc-np',
  // Indonesia aliases
  cpns: 'id-cpns',
  sscasn: 'id-cpns',
  bkn: 'id-cpns',
  swafoto: 'id-cpns',
  pasfoto: 'id-cpns',
  utbk: 'id-utbk',
  snbt: 'id-utbk',
  snpmb: 'id-utbk',
  paspor: 'id-passport',
  'id-cpns': 'id-cpns',
  'id-utbk': 'id-utbk',
  'id-passport': 'id-passport',
  // NICL AO & Insurance aliases
  nicl: 'nicl-ao',
  'nicl-ao': 'nicl-ao',
  'nicl-assistant': 'nicl-ao',
  'nicl-photo': 'nicl-ao-photo',
  'nicl-thumb': 'nicl-left-thumb',
  declaration: 'handwritten-declaration'
};

const GENERIC_DOC_PRESET_IDS = new Set<string>([
  'marksheet-10th',
  'marksheet-12th',
  'caste-certificate',
  'domicile-certificate',
  'id-proof-card',
  'thumb-impression-doc',
  'pwd-certificate',
  'degree-certificate'
]);

// Neutral starting sizes for a mode the selected country has no official preset for.
// They are applied as "Custom" (no preset selected), never presented as a portal rule.
const COUNTRY_CUSTOM_BASE = {
  authority: 'Custom size', category: 'General', notes: '', inkRequirement: 'Any Ink', format: 'JPG',
} as const;
const COUNTRY_CUSTOM_PRESETS: Record<ToolTargetMode, ExamPreset> = {
  signature: { ...COUNTRY_CUSTOM_BASE, id: 'custom-signature', name: 'Custom Signature', shortCode: 'Custom', widthPx: 350, heightPx: 150, minKb: 5, maxKb: 100, recommendedKb: 30, dpi: 200, aspectRatio: 350 / 150, targetType: 'signature' },
  photo: { ...COUNTRY_CUSTOM_BASE, id: 'custom-photo', name: 'Custom Photo', shortCode: 'Custom', widthPx: 413, heightPx: 531, minKb: 20, maxKb: 500, recommendedKb: 150, dpi: 300, aspectRatio: 413 / 531, targetType: 'photo' },
  document: { ...COUNTRY_CUSTOM_BASE, id: 'custom-document', name: 'Custom Document', shortCode: 'Custom', widthPx: 1240, heightPx: 1754, minKb: 50, maxKb: 500, recommendedKb: 250, dpi: 150, aspectRatio: 1240 / 1754, targetType: 'document' },
};

// Pick the closest preset from the anchor's own country: same exam family first, then same authority, then popular.
const PRESET_MODE_WORDS = new Set(['photo', 'sign', 'signature', 'doc', 'document', 'thumb', 'preset']);
const presetFamilyTokens = (id: string, country: string) =>
  id.toLowerCase().split('-').filter(token => token && token !== country.toLowerCase() && !PRESET_MODE_WORDS.has(token));
const pickCountryPreset = (presets: ExamPreset[], anchor: ExamPreset, anchorId: string): ExamPreset | undefined => {
  const country = anchor.country!;
  const candidates = presets.filter(p => p.country === country);
  if (!candidates.length) return undefined;
  const exact = candidates.find(p => p.id.toLowerCase() === anchorId);
  if (exact) return exact;
  const anchorTokens = new Set(presetFamilyTokens(anchorId, country));
  let best: ExamPreset | undefined;
  let bestScore = 0;
  for (const p of candidates) {
    const score = presetFamilyTokens(p.id, country).filter(token => anchorTokens.has(token)).length;
    if (score > bestScore) { best = p; bestScore = score; }
  }
  return best ||
    candidates.find(p => p.authority && p.authority === anchor.authority) ||
    candidates.find(p => p.isPopular) ||
    candidates[0];
};

const findPresetByKey = (key: string): ExamPreset | undefined => {
  const norm = key.toLowerCase().trim();
  const aliasId = PRESET_ALIASES[norm] || norm;
  return (
    ALL_COMBINED_PRESETS.find((p) => p.id.toLowerCase() === aliasId) ||
    ALL_COMBINED_PRESETS.find((p) => p.shortCode.toLowerCase() === norm) ||
    ALL_COMBINED_PRESETS.find((p) => p.id.toLowerCase().includes(norm))
  );
};

export interface SignatureToolProps {
  initialPresetId?: string;
  defaultPresetId?: string;
  initialMode?: ToolTargetMode;
  initialLang?: SupportedLang;
  initialNameDateStamp?: boolean;
  compactStudio?: boolean;
  studioModeTabs?: boolean;
  focusedWorkspace?: boolean;
  canvasFirst?: boolean;
  quickPresets?: Array<{ label: string; presetId: string }>;
}

export const SignatureTool: React.FC<SignatureToolProps> = ({ initialPresetId, defaultPresetId, initialMode = 'signature', initialLang, initialNameDateStamp = false, compactStudio = false, studioModeTabs = !compactStudio, focusedWorkspace = false, canvasFirst = false, quickPresets }) => {
  const effectivePresetPropId = initialPresetId || defaultPresetId;
  // Multilingual Support ('en' | 'hi' | 'mr')
  const [lang, setLang] = useState<SupportedLang>(() => {
    if (initialLang) return initialLang;
    if (typeof window !== 'undefined') {
      const path = window.location.pathname;
      if (path.startsWith('/hi/') || path === '/hi') return 'hi';
      if (path.startsWith('/mr/') || path === '/mr') return 'mr';
      const saved = localStorage.getItem('signresize_lang');
      if (saved === 'hi' || saved === 'mr' || saved === 'en') return saved as SupportedLang;
    }
    return 'en';
  });

  useEffect(() => {
    const handleLangChange = (e: Event) => {
      const customEvent = e as CustomEvent<{ lang: SupportedLang }>;
      if (customEvent.detail && customEvent.detail.lang) {
        setLang(customEvent.detail.lang);
      }
    };
    window.addEventListener('signresize-lang-change', handleLangChange);
    return () => window.removeEventListener('signresize-lang-change', handleLangChange);
  }, []);

  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  // Determine initial preset from prop or URL query parameter (?preset=id) if provided
  const getPresetFromUrl = () => {
    if (typeof window === 'undefined') return null;
    const urlParams = new URLSearchParams(window.location.search);
    const pId = urlParams.get('preset');
    if (!pId) return null;
    return findPresetByKey(pId) || ALL_COMBINED_PRESETS.find(p => p.id === pId || p.shortCode.toLowerCase() === pId.toLowerCase()) || null;
  };
  const getModeFromUrl = (): ToolTargetMode | null => {
    if (typeof window === 'undefined') return null;
    const urlParams = new URLSearchParams(window.location.search);
    const m = urlParams.get('mode');
    if (m === 'photo' || m === 'signature' || m === 'document') return m;
    return null;
  };
  const resolvedPreset = useMemo(() => {
    const urlPreset = getPresetFromUrl();
    if (urlPreset) return urlPreset;
    return effectivePresetPropId ? findPresetByKey(effectivePresetPropId) : null;
  }, [effectivePresetPropId]);
  const effectiveInitialMode = resolvedPreset?.targetType || (resolvedPreset ? presetMode(resolvedPreset) : (getModeFromUrl() || initialMode));

  // Determine target tool mode: 'signature' | 'photo' | 'document'
  const [targetType, setTargetType] = useState<ToolTargetMode>(effectiveInitialMode);
  const modeConfig = MODE_CONFIG[targetType];

  const defaultList = effectiveInitialMode === 'photo' ? PHOTO_PRESETS : effectiveInitialMode === 'document' ? DOCUMENT_PRESETS : SIGNATURE_PRESETS;
  const isUSInitial = Boolean(
    (typeof window !== 'undefined' && window.location.pathname.startsWith('/us')) ||
    resolvedPreset?.country === 'US' ||
    resolvedPreset?.id?.startsWith('us-') ||
    initialPresetId?.startsWith('us-') ||
    effectivePresetPropId?.startsWith('us-')
  );
  const initialPreset = resolvedPreset || (isUSInitial
    ? (effectiveInitialMode === 'photo'
        ? PHOTO_PRESETS.find(p => p.id === 'us-ds160')
        : effectiveInitialMode === 'document'
        ? DOCUMENT_PRESETS.find(p => p.id === 'us-usajobs')
        : SIGNATURE_PRESETS.find(p => p.id === 'us-digital-signature'))
    : null) || defaultList[0];

  // Photo-specific configuration
  const [showFaceGuide, setShowFaceGuide] = useState<boolean>(true);
  const [addNameDateStamp, setAddNameDateStamp] = useState<boolean>(() => initialNameDateStamp || Boolean(initialPreset?.requiresNameDate));
  const [candidateName, setCandidateName] = useState<string>('');
  const [dateOfPhoto, setDateOfPhoto] = useState<string>(() => {
    const d = new Date();
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  });

  // Collapsible tool card visibility state
  const [showComplianceTools, setShowComplianceTools] = useState<boolean>(true);
  const [showEnhancementFilters, setShowEnhancementFilters] = useState<boolean>(true);
  const [showDocScannerTools, setShowDocScannerTools] = useState<boolean>(true);

  // Document-specific configuration
  const [documentHighContrast, setDocumentHighContrast] = useState<boolean>(true);

  // Mode state: 'single' or 'batch'
  const [toolMode, setToolMode] = useState<'single' | 'batch'>('single');
  const [studioAdvanced, setStudioAdvanced] = useState(false);
  const [slateConfirmed, setSlateConfirmed] = useState(false);
  const [upssscConfirmed, setUpssscConfirmed] = useState(false);
  const [tnpscPhotoConfirmed, setTnpscPhotoConfirmed] = useState(false);
  const [tnpscSignConfirmed, setTnpscSignConfirmed] = useState(false);
  const [backgroundIssues, setBackgroundIssues] = useState<UploadIssue[] | null>(null);


  // Helper to reliably detect image files (including HEIC, JFIF, and cases where OS mime type is empty)
  const isSupportedImageFile = useCallback((file: File): boolean => {
    if (file.type && file.type.startsWith('image/')) return true;
    const ext = file.name.toLowerCase().split('.').pop() || '';
    return ['jpg', 'jpeg', 'png', 'webp', 'jfif', 'bmp', 'gif', 'svg', 'heic', 'heif', 'tiff', 'tif'].includes(ext);
  }, []);

  // Single Image state
  const [sourceImage, setSourceImage] = useState<HTMLImageElement | null>(null);
  const [sourceFileName, setSourceFileName] = useState<string>('signature');
  const [sourceOriginalSize, setSourceOriginalSize] = useState<number>(0);
  const [sourceFileType, setSourceFileType] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [backgroundTransferNotice, setBackgroundTransferNotice] = useState('');
  const backgroundTransferMode = useRef<BackgroundMode | null>(null);
  const backgroundTransferRequest = useRef<Promise<BackgroundTransfer> | null>(null);
  const [showExportChecks, setShowExportChecks] = useState(false);
  const [sourceDimensions, setSourceDimensions] = useState<{ width: number; height: number }>({ width: 0, height: 0 });
  const [isSampleImage, setIsSampleImage] = useState<boolean>(false);

  // Batch Mode state (Up to 10 signatures)
  const [batchItems, setBatchItems] = useState<BatchSignatureItem[]>([]);
  const [isBatchProcessing, setIsBatchProcessing] = useState<boolean>(false);
  const [batchProgress, setBatchProgress] = useState<{ current: number; total: number }>({ current: 0, total: 0 });
  const [isZipCreating, setIsZipCreating] = useState<boolean>(false);

  // Toast notifications state
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const addToast = useCallback((message: string, title?: string, type: 'success' | 'info' | 'warning' = 'success') => {
    const id = Date.now().toString() + Math.random().toString(36).substring(2, 6);
    setToasts((prev) => [...prev.slice(-3), { id, message, title, type }]);
  }, []);
  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const loadSampleGenerators = useCallback(async () => {
    try {
      return await import('../utils/sampleImages');
    } catch {
      addToast('Could not load sample images. Please try again.', 'Sample images', 'warning');
      return null;
    }
  }, [addToast]);

  // Preset state
  const [selectedPreset, setSelectedPreset] = useState<ExamPreset | null>(initialPreset);
  const activeExamFamilyRef = useRef<string>(
    (effectivePresetPropId || resolvedPreset?.id || initialPresetId || initialPreset?.id || (isUSInitial ? 'us-ds160' : 'ssc-cgl')).toLowerCase()
  );

  // Unit and dimension settings
  const [unit, setUnit] = useState<UnitType>('px');
  const [width, setWidth] = useState<number>(initialPreset.widthPx);
  const [height, setHeight] = useState<number>(initialPreset.heightPx);
  const [widthInput, setWidthInput] = useState<string>(String(initialPreset.widthPx));
  const [heightInput, setHeightInput] = useState<string>(String(initialPreset.heightPx));
  const [dpi, setDpi] = useState<number>(initialPreset.dpi);
  const [lockAspect, setLockAspect] = useState<boolean>(true);

  // File size & format settings
  const [minKb, setMinKb] = useState<number>(initialPreset.minKb);
  const [maxKb, setMaxKb] = useState<number>(initialPreset.maxKb);
  const [minKbInput, setMinKbInput] = useState<string>(String(initialPreset.minKb));
  const [maxKbInput, setMaxKbInput] = useState<string>(String(initialPreset.maxKb));
  const [targetFormat, setTargetFormat] = useState<OutputFormat>('image/jpeg');
  const [isGeneratingPdf, setIsGeneratingPdf] = useState<boolean>(false);

  // Global Transformation settings (Applies in Batch & Single mode)
  const [rotation, setRotation] = useState<number>(0);
  const [flipH, setFlipH] = useState<boolean>(false);
  const [flipV, setFlipV] = useState<boolean>(false);

  // Global Filters & Paper Cleaning
  const [filters, setFilters] = useState<FilterOptions>({
    cleanPaper: effectiveInitialMode === 'signature',
    brightness: 0,
    contrast: effectiveInitialMode === 'document' ? 20 : effectiveInitialMode === 'photo' ? 10 : 15,
    blackAndWhite: false,
    threshold: 160
  });

  // Interactive Cropper State (Single Mode)
  const [crop, setCrop] = useState<CropArea>({ x: 0, y: 0, width: 140, height: 60 });
  const [isDraggingCrop, setIsDraggingCrop] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [cropStart, setCropStart] = useState<CropArea>({ x: 0, y: 0, width: 0, height: 0 });
  const [activeHandle, setActiveHandle] = useState<string | null>(null);

  // Canvas and results
  const studioRootRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imageWrapperRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const dragRafRef = useRef<number | null>(null);
  const dragBoundsRef = useRef<DOMRect | null>(null);
  const sourceObjectUrlRef = useRef<string | null>(null);
  const uploadSequenceRef = useRef(0);
  const processingSequenceRef = useRef(0);
  const latestCompletedSequenceRef = useRef(0);
  const lastPreviewUrlRef = useRef<string | null>(null);

  const [processedResult, setProcessedResult] = useState<ProcessedImageResult | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [isDrawingPadOpen, setIsDrawingPadOpen] = useState<boolean>(false);
  const [isDragOver, setIsDragOver] = useState<boolean>(false);

  // New: Advanced Preview & Cropper UX States
  const [cropperZoom, setCropperZoom] = useState<number>(1);
  const [previewBg, setPreviewBg] = useState<'white' | 'checker'>('white');
  const [previewScale, setPreviewScale] = useState<number>(1);
  const [isInspectModalOpen, setIsInspectModalOpen] = useState<boolean>(false);
  const [isInspectFullscreen, setIsInspectFullscreen] = useState<boolean>(false);
  const [inspectZoom, setInspectZoom] = useState<number>(2);
  const [isMiniPreviewCollapsed, setIsMiniPreviewCollapsed] = useState<boolean>(false);
  const [inspectTab, setInspectTab] = useState<'processed' | 'original' | 'split'>('processed');

  // Inline preset browser stays open until explicitly closed.
  const [isExamDropdownOpen, setIsExamDropdownOpen] = useState<boolean>(false);
  const [comboboxSearch, setComboboxSearch] = useState<string>('');
  const [hasDownloaded, setHasDownloaded] = useState<boolean>(false);
  const [downloadedFileName, setDownloadedFileName] = useState('');
  const [showCtetStrategyTip, setShowCtetStrategyTip] = useState<boolean>(true);
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    'International & Passports': true,
    'Management & MBA': true,
    'Banking & Financial': true,
    'Civil Services / UPSC': true,
    'Engineering & Medical': true,
    'Staff Selection (SSC) & Railways': true
  });
  const comboboxRef = useRef<HTMLDivElement | null>(null);
  const initializedPresetSourceRef = useRef<string | null>(null);

  // Non-blocking batch sync timer ref
  const batchSyncTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Target dimensions in PX
  const targetWidthPx = Math.max(10, convertUnits(width, unit, 'px', dpi));
  const targetHeightPx = Math.max(10, convertUnits(height, unit, 'px', dpi));
  const exportRule = { widthPx: targetWidthPx, heightPx: targetHeightPx, minKb, maxKb, format: targetFormat.split('/')[1].toUpperCase() };

  const focusBackgroundFix = useCallback(() => {
    const scope = studioRootRef.current ?? document;
    const fix = scope.querySelector('[data-background-fix]') as HTMLDetailsElement | null;
    if (fix) {
      fix.open = true;
      fix.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const btn = fix.querySelector('[data-remove-background-btn]') as HTMLElement | null;
      btn?.focus({ preventScroll: true });
    }
  }, []);

  useEffect(() => {
    if (compactStudio || (!sourceImage && !uploadError)) return;
    const frame = requestAnimationFrame(() => (studioRootRef.current?.querySelector('[data-upload-feedback]') ?? document.getElementById('upload-feedback'))?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
    return () => cancelAnimationFrame(frame);
  }, [sourceImage, uploadError, compactStudio]);

  // Retain last preview URL so mobile mini-preview chip doesn't flicker during re-processing
  useEffect(() => {
    if (processedResult?.dataUrl) {
      lastPreviewUrlRef.current = processedResult.dataUrl;
    }
  }, [processedResult?.dataUrl]);

  // Sync modal state with document.body to manage overflow and hide conflicting floating UI (e.g. ScrollToTop button)
  useEffect(() => {
    if (isInspectModalOpen) {
      document.body.setAttribute('data-modal-active', 'true');
      document.body.classList.add('modal-open');
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.removeAttribute('data-modal-active');
        document.body.classList.remove('modal-open');
        document.body.style.overflow = prevOverflow;
      };
    }
  }, [isInspectModalOpen]);

  // Apply an exam preset
  const applyPreset = useCallback((preset: ExamPreset, preserveExamContext = false, suppressToast = false) => {
    setSelectedPreset(preset);
    if (!preserveExamContext && !GENERIC_DOC_PRESET_IDS.has(preset.id)) {
      activeExamFamilyRef.current = preset.id.toLowerCase();
    }
    setWidth(preset.widthPx);
    setHeight(preset.heightPx);
    setWidthInput(String(preset.widthPx));
    setHeightInput(String(preset.heightPx));
    setUnit('px');
    setDpi(preset.dpi);
    setMinKb(preset.minKb);
    setMaxKb(preset.maxKb);
    setMinKbInput(String(preset.minKb));
    setMaxKbInput(String(preset.maxKb));
    setLockAspect(true);
    setTargetFormat('image/jpeg');
    setSlateConfirmed(false);
    setUpssscConfirmed(false);
    setTnpscPhotoConfirmed(false);
    setTnpscSignConfirmed(false);
    setBackgroundIssues(null);

    const effectiveMode = preset.targetType || presetMode(preset);
    setTargetType(effectiveMode);
    if (backgroundTransferMode.current) {
      setFilters({ cleanPaper: false, brightness: 0, contrast: 0, blackAndWhite: false, threshold: 160 });
    } else if (effectiveMode === 'photo') {
      setFilters(prev => ({ ...prev, cleanPaper: false, contrast: 10 }));
    } else if (effectiveMode === 'document') {
      setFilters(prev => ({ ...prev, cleanPaper: false, contrast: 20 }));
    } else {
      setFilters(prev => ({ ...prev, cleanPaper: true, contrast: 15 }));
    }

    if (!preset.requiresNameDate && !initialNameDateStamp) setAddNameDateStamp(false); else {
      setAddNameDateStamp(true);
    }

    if (sourceImage) {
      initCropBox(sourceImage, preset.aspectRatio);
    }

    // Automatically close the preset selection pop-up upon picking any preset
    setIsExamDropdownOpen(false);
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('signresize-preset-applied', { detail: { presetId: preset.id } }));
      if (document.querySelectorAll('[data-signature-tool]').length <= 1) {
        const url = new URL(window.location.href);
        if (url.searchParams.get('preset') !== preset.id) {
          url.searchParams.set('preset', preset.id);
          window.history.replaceState({}, '', url.toString());
        }
      }
    }

    if (!focusedWorkspace && !suppressToast) addToast(
      `Applied ${preset.name} (${preset.widthPx}×${preset.heightPx} px, ${preset.minKb}–${preset.maxKb} KB)`,
      'Preset Applied',
      'success'
    );
  }, [sourceImage, addToast, focusedWorkspace]);

  useEffect(() => {
    const onExternalPreset = (event: Event) => {
      const detail = (event as CustomEvent<{ presetId?: string }>).detail;
      const targetId = detail?.presetId;
      if (!targetId) return;
      const targetPreset = findPresetByKey(targetId) || ALL_COMBINED_PRESETS.find((p) => p.id === targetId);
      if (targetPreset) applyPreset(targetPreset);
    };
    window.addEventListener('signresize-apply-preset', onExternalPreset);
    return () => window.removeEventListener('signresize-apply-preset', onExternalPreset);
  }, [applyPreset]);

  // Switch Tool Target Mode (Signature / Photo / Document)
  const switchTargetType = useCallback(async (newType: ToolTargetMode) => {
    setTargetType(newType);
    const presets = newType === 'photo' ? PHOTO_PRESETS : newType === 'document' ? DOCUMENT_PRESETS : SIGNATURE_PRESETS;
    
    // Auto-map to current exam family (e.g. IIT JAM, GATE, NICL AO, Coast Guard, SSC, UPSC, RRB, Banking)
    // Keep the user's selected exam when a mode uses a generic supporting preset.
    const examAnchor = activeExamFamilyRef.current || (effectivePresetPropId || resolvedPreset?.id || initialPresetId || '').toLowerCase();
    const contextPreset = ALL_COMBINED_PRESETS.find(preset => preset.id.toLowerCase() === examAnchor);
    const rawCurId = examAnchor;
    const curName = (contextPreset?.name || '').toLowerCase();
    const curAuth = (contextPreset?.authority || '').toLowerCase();

    const matchesExam = (...tokens: string[]) => {
      return tokens.some(token => {
        const t = token.toLowerCase();
        return examAnchor.includes(t) || rawCurId.includes(t) || curName.includes(t) || curAuth.includes(t);
      });
    };

    let targetPreset: ExamPreset | undefined;

    if (quickPresets && quickPresets.length > 0) {
      for (const item of quickPresets) {
        const candidate = findPresetByKey(item.presetId) || ALL_COMBINED_PRESETS.find((p) => p.id === item.presetId);
        if (candidate && (candidate.targetType || presetMode(candidate)) === newType) {
          targetPreset = candidate;
          break;
        }
      }
    }

    const isOtherCountryAnchor = Boolean(contextPreset?.country && contextPreset.country !== 'US' && contextPreset.country !== 'IN' && contextPreset.country !== 'GLOBAL');
    const isUSContext = !isOtherCountryAnchor && Boolean(
      (typeof window !== 'undefined' && window.location.pathname.startsWith('/us')) ||
      contextPreset?.country === 'US' ||
      examAnchor.startsWith('us-') ||
      rawCurId.startsWith('us-') ||
      matchesExam('us-', 'usajobs', 'ds-160', 'ds160', 'ecfmg', 'usmle', 'lsat', 'lsac', 'sat', 'act', 'commonapp', 'greencard', 'nclex', 'bar', 'cpa', 'realid', 'real-id')
    );

    // 0. United States (Federal Jobs, Immigration & Standardized Exams)
    if (targetPreset) {
      // Locked to the page's explicit quickPresets for this mode.
    } else if (isUSContext) {
      if (newType === 'signature') {
        if (examAnchor.includes('passport')) {
          targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'us-passport-signature') || SIGNATURE_PRESETS.find(p => p.id === 'us-digital-signature');
        } else {
          targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'us-digital-signature') || SIGNATURE_PRESETS.find(p => p.country === 'US');
        }
      } else if (newType === 'photo') {
        if (examAnchor.includes('sat')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'us-sat-photo');
        else if (examAnchor.includes('act')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'us-act-photo');
        else if (examAnchor.includes('lsat') || examAnchor.includes('lsac')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'us-lsat-photo');
        else if (examAnchor.includes('usmle') || examAnchor.includes('ecfmg')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'us-usmle-ecfmg');
        else if (examAnchor.includes('nclex') || examAnchor.includes('nursing')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'us-nclex-photo');
        else if (examAnchor.includes('bar')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'us-bar-exam-photo');
        else if (examAnchor.includes('cpa') || examAnchor.includes('nasba')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'us-cpa-exam-photo');
        else if (examAnchor.includes('opt') || examAnchor.includes('ead')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'us-opt-ead');
        else if (examAnchor.includes('green') || examAnchor.includes('dv')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'us-greencard');
        else if (examAnchor.includes('common')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'us-commonapp');
        else if (examAnchor.includes('passport')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'us-passport');
        else targetPreset = PHOTO_PRESETS.find(p => p.id === 'us-ds160') || PHOTO_PRESETS.find(p => p.id === 'us-passport');
      } else if (newType === 'document') {
        if (examAnchor.includes('real') || examAnchor.includes('dmv')) targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'us-realid-document');
        else targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'us-usajobs') || DOCUMENT_PRESETS.find(p => p.id === 'us-realid-document') || DOCUMENT_PRESETS.find(p => p.country === 'US');
      }
    }

    const isNPContext = !isUSContext && Boolean(
      (typeof window !== 'undefined' && window.location.pathname.startsWith('/np')) ||
      contextPreset?.country === 'NP' ||
      examAnchor.endsWith('-np') ||
      rawCurId.endsWith('-np')
    );

    const isGate = !isUSContext && !isNPContext && (examAnchor.includes('gate') || rawCurId.includes('gate') || curName.includes('gate') || curAuth.includes('gate'));
    const isJam = !isGate && !isUSContext && !isNPContext && (
      examAnchor.includes('iit-jam') ||
      examAnchor.startsWith('jam') ||
      rawCurId.includes('iit-jam') ||
      curName.includes('jam') ||
      curAuth.includes('jam') ||
      curAuth.includes('kharagpur')
    );

    let useCountryCustom = false;

    // 0b. Nepal (PPSC Pradesh, NTC, NEA, Federal Lok Sewa, University Entrance, Driving License eDLVRS)
    // Evaluated BEFORE India blocks so rules like 'driving license' or 'psc' never hijack Nepal exams.
    if (isNPContext) {
      if (examAnchor.startsWith('pradesh-loksewa')) {
        if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'pradesh-loksewa-sign-np');
        else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'pradesh-loksewa-photo-np');
        else targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'pradesh-loksewa-doc-np');
      } else if (examAnchor.startsWith('ntc-')) {
        if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'ntc-sign-np');
        else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'ntc-photo-np');
        else targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'ntc-doc-np');
      } else if (examAnchor.startsWith('nea-')) {
        if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'nea-sign-np');
        else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'nea-photo-np');
        else targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'nea-doc-np');
      } else if (examAnchor.startsWith('nrb-') || examAnchor.includes('nrb')) {
        if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'nrb-sign-np');
        else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'nrb-photo-np');
        else targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'nrb-doc-np');
      } else if (examAnchor.includes('ku-entrance') || examAnchor.includes('pu-entrance') || examAnchor.includes('university-entrance')) {
        if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'university-entrance-sign-np');
        else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === (examAnchor.includes('pu-entrance') ? 'pu-entrance-photo-np' : 'ku-entrance-photo-np'));
        else targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'university-entrance-doc-np');
      } else if (examAnchor.includes('nepal-army')) {
        if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'nepal-army-sainya-sign-np');
        else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === (examAnchor.includes('2x2') ? 'nepal-army-sainya-2x2-np' : 'nepal-army-sainya-photo-np'));
        else useCountryCustom = true;
      } else if (examAnchor.includes('nepal-police')) {
        if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'nepal-police-sign-np');
        else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'nepal-police-photo-np');
        else targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'nepal-police-doc-np');
      } else if (examAnchor.includes('tsc-license')) {
        if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'tsc-license-sign-np');
        else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'tsc-license-photo-np');
        else useCountryCustom = true;
      } else if (examAnchor.startsWith('driving-license')) {
        if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'driving-license-sign-np');
        else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'driving-license-np');
        else targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'driving-license-doc-np');
      } else {
        if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'loksewa-sign-np');
        else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'loksewa-np');
        else targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'loksewa-doc-np');
      }
    }
    // 0c. Bangladesh Recruitment & Admission Portals (Teletalk, BPSC BCS, Bangladesh Bank, DPE, NTRCA, GST, Universities)
    // Evaluated BEFORE India blocks so rules like 'police' or 'bpsc' never hijack Bangladesh exams.
    else if (contextPreset?.country === 'BD' || matchesExam('teletalk', 'bpsc-bd', 'bangladesh', 'alljobs', 'erecruitment.bb.org.bd') || examAnchor.includes('-bd')) {
      if (newType === 'signature') {
        if (examAnchor.includes('bank')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'bangladesh-bank-sign-bd');
        else if (examAnchor.includes('dpe') || examAnchor.includes('primary')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'dpe-primary-sign-bd');
        else if (examAnchor.includes('ntrca')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'ntrca-sign-bd');
        else if (examAnchor.includes('police')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'police-bd-sign');
        else if (examAnchor.includes('gst-cluster') || examAnchor.includes('gst')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'gst-cluster-sign-bd');
        else if (examAnchor.includes('cu-admission')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'cu-admission-sign-bd');
        else if (examAnchor.includes('cou-admission')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'cou-admission-sign-bd');
        else if (examAnchor.includes('buet')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'buet-admission-sign-bd');
        else if (examAnchor.includes('kuet')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'kuet-admission-sign-bd');
        else if (examAnchor.includes('ruet')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'ruet-admission-sign-bd');
        else if (examAnchor.includes('butex')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'butex-admission-sign-bd');
        else if (examAnchor.includes('mist')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'mist-admission-sign-bd');
        else if (examAnchor.includes('agri-cluster')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'agri-cluster-sign-bd');
        else if (examAnchor.includes('ju-admission')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'ju-admission-sign-bd');
        else if (examAnchor.includes('bmu-admission')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'bmu-admission-sign-bd');
        else if (examAnchor.includes('bup-admission')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'bup-admission-sign-bd');
        else if (examAnchor.includes('nsi')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'nsi-bd-sign');
        else if (examAnchor.includes('lged')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'lged-bd-sign');
        else if (examAnchor.includes('minland')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'minland-surveyor-sign-bd');
        else if (examAnchor.includes('bwdb')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'bwdb-sign-bd');
        else if (examAnchor.includes('medical') || examAnchor.includes('dgme')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'dgme-medical-sign-bd');
        else if (examAnchor.includes('bpsc') || examAnchor.includes('bcs')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'bpsc-sign-bd');
        else if (examAnchor.includes('du-admission') || examAnchor.includes('ru-admission')) useCountryCustom = true;
        else targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'teletalk-sign-bd');
      } else if (newType === 'photo') {
        if (examAnchor.includes('bank')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'bangladesh-bank-photo-bd');
        else if (examAnchor.includes('dpe') || examAnchor.includes('primary')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'dpe-primary-teacher-bd' || p.id === 'dpe-primary-teacher-photo-bd');
        else if (examAnchor.includes('ntrca')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'ntrca-teacher-bd' || p.id === 'ntrca-teacher-photo-bd');
        else if (examAnchor.includes('police')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'police-bd-photo');
        else if (examAnchor.includes('gst-cluster') || examAnchor.includes('gst')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'gst-cluster-photo-bd');
        else if (examAnchor.includes('cu-admission')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'cu-admission-photo-bd');
        else if (examAnchor.includes('cou-admission')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'cou-admission-photo-bd');
        else if (examAnchor.includes('du') || examAnchor.includes('dhaka')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'du-admission-photo-bd');
        else if (examAnchor.includes('ru-admission') || examAnchor.includes('rajshahi')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'ru-admission-photo-bd');
        else if (examAnchor.includes('buet')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'buet-admission-photo-bd');
        else if (examAnchor.includes('kuet')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'kuet-admission-photo-bd');
        else if (examAnchor.includes('ruet')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'ruet-admission-photo-bd');
        else if (examAnchor.includes('butex')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'butex-admission-photo-bd');
        else if (examAnchor.includes('mist')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'mist-admission-photo-bd');
        else if (examAnchor.includes('agri-cluster')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'agri-cluster-photo-bd');
        else if (examAnchor.includes('ju-admission')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'ju-admission-photo-bd');
        else if (examAnchor.includes('bmu-admission')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'bmu-admission-photo-bd');
        else if (examAnchor.includes('bup-admission')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'bup-admission-photo-bd');
        else if (examAnchor.includes('nsi')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'nsi-bd-photo');
        else if (examAnchor.includes('lged')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'lged-bd-photo');
        else if (examAnchor.includes('minland')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'minland-surveyor-photo-bd');
        else if (examAnchor.includes('bwdb')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'bwdb-photo-bd');
        else if (examAnchor.includes('medical') || examAnchor.includes('dgme')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'dgme-medical-photo-bd');
        else if (examAnchor.includes('bpsc') || examAnchor.includes('bcs')) targetPreset = PHOTO_PRESETS.find(p => p.id === 'bpsc-bd' || p.id === 'bpsc-photo-bd');
        else targetPreset = PHOTO_PRESETS.find(p => p.id === 'teletalk-bd' || p.id === 'teletalk-photo-bd');
      } else if (newType === 'document') {
        // No Bangladesh document preset exists; use neutral custom settings, not an Indian marksheet.
        useCountryCustom = true;
      }
    }
    // 0d. Other countries (UK, CA, AU, PK, PH, SA, SG, QA, BR, TH, KE, ...): stay within the
    // country's own presets; when it has none for this mode, use neutral custom settings
    // instead of falling back to an Indian exam such as SSC.
    else if (isOtherCountryAnchor) {
      targetPreset = pickCountryPreset(presets, contextPreset!, examAnchor);
      if (!targetPreset) useCountryCustom = true;
    }
    // 1. IIT JAM (JOAPS)
    else if (isJam) {
      if (newType === 'signature') {
        targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'iit-jam') || SIGNATURE_PRESETS.find(p => p.id === 'iit-jam-2026');
      } else if (newType === 'photo') {
        targetPreset = PHOTO_PRESETS.find(p => p.id === 'iit-jam-photo');
      } else if (newType === 'document') {
        targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'caste-certificate') || DOCUMENT_PRESETS.find(p => p.id === 'degree-certificate');
      }
    }
    // 2. GATE (GOAPS)
    else if (isGate) {
      if (newType === 'signature') {
        targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'gate-jam');
      } else if (newType === 'photo') {
        targetPreset = PHOTO_PRESETS.find(p => p.id === 'gate-photo');
      } else if (newType === 'document') {
        targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'degree-certificate') || DOCUMENT_PRESETS.find(p => p.id === 'caste-certificate');
      }
    }
    // 3. Indian Coast Guard
    else if (matchesExam('coast-guard', 'coast guard')) {
      if (newType === 'signature') {
        targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'indian-coast-guard');
      } else if (newType === 'photo') {
        targetPreset = PHOTO_PRESETS.find(p => p.id === 'indian-coast-guard-photo');
      } else if (newType === 'document') {
        targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'indian-coast-guard-document');
      }
    }
    // 4. NICL AO & Insurance
    else if (matchesExam('nicl') || examAnchor === 'handwritten-declaration' || examAnchor === 'nicl-left-thumb') {
      if (newType === 'signature') {
        targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'nicl-ao') || SIGNATURE_PRESETS.find(p => p.id === 'ibps-sbi');
      } else if (newType === 'photo') {
        targetPreset = PHOTO_PRESETS.find(p => p.id === 'nicl-ao-photo') || PHOTO_PRESETS.find(p => p.id === 'ibps-photo');
      } else if (newType === 'document') {
        targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'handwritten-declaration') || DOCUMENT_PRESETS.find(p => p.id === 'nicl-left-thumb');
      }
    }
    // 5a. IBPS (CRP PO / MT, Clerk, SO, RRB) - Strictly isolated from SBI
    else if (
      (typeof window !== 'undefined' && window.location.pathname.includes('ibps')) ||
      matchesExam('ibps', 'banking personnel') ||
      examAnchor.startsWith('ibps') ||
      examAnchor === 'ibps-sbi' ||
      rawCurId.startsWith('ibps') ||
      rawCurId === 'ibps-sbi' ||
      curName.includes('ibps') ||
      curAuth.includes('banking personnel')
    ) {
      if (newType === 'signature') {
        targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'ibps-sbi') || SIGNATURE_PRESETS.find(p => p.id === 'ibps-clerk');
      } else if (newType === 'photo') {
        targetPreset = PHOTO_PRESETS.find(p => p.id === 'ibps-photo') || PHOTO_PRESETS.find(p => p.id === 'ibps-sbi-photo');
      } else if (newType === 'document') {
        if (examAnchor.includes('thumb')) {
          targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'ibps-thumb-impression');
        } else {
          targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'ibps-handwritten-declaration') || DOCUMENT_PRESETS.find(p => p.id === 'ibps-thumb-impression');
        }
      }
    }
    // 5b. SBI (State Bank of India - PO, Clerk, SO)
    else if (
      !examAnchor.startsWith('ibps') &&
      rawCurId !== 'ibps-sbi' &&
      !curName.includes('ibps') &&
      ((typeof window !== 'undefined' && window.location.pathname.includes('sbi')) || matchesExam('sbi', 'state bank of india'))
    ) {
      if (newType === 'signature') {
        if (examAnchor.includes('po')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'sbi-po') || SIGNATURE_PRESETS.find(p => p.id === 'sbi-signature');
        else if (examAnchor.includes('clerk')) targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'sbi-clerk') || SIGNATURE_PRESETS.find(p => p.id === 'sbi-signature');
        else targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'sbi-signature');
      } else if (newType === 'photo') {
        targetPreset = PHOTO_PRESETS.find(p => p.id === 'sbi-clerk-photo') || PHOTO_PRESETS.find(p => p.id === 'ibps-photo');
      } else if (newType === 'document') {
        targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'ibps-handwritten-declaration') || DOCUMENT_PRESETS.find(p => p.id === 'handwritten-declaration');
      }
    }
    // 5a. UPSC Direct Recruitment (URN + CAF): photo + triple signature pair
    else if (examAnchor.startsWith('upsc-direct-recruitment')) {
      if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'upsc-direct-recruitment-signature');
      else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'upsc-direct-recruitment-photo');
      else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'id-proof-card' || p.id === 'degree-certificate');
    }
    // 5b. UPSC NDA & NA
    else if (examAnchor.includes('nda') || matchesExam('nda', 'national defence academy')) {
      if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'nda-signature');
      else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'nda-photo');
      else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'id-proof-card' || p.id === 'marksheet-12th');
    }
    // 5c. UPSC CDS
    else if (examAnchor.includes('cds') || matchesExam('cds', 'combined defence services')) {
      if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'cds-signature');
      else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'cds-photo');
      else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'id-proof-card' || p.id === 'degree-certificate');
    }
    // 6. UPSC (Civil Services & IFoS)
    else if (matchesExam('upsc', 'union public service')) {
      if (newType === 'signature') {
        targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'upsc-civil-services');
      } else if (newType === 'photo') {
        targetPreset = PHOTO_PRESETS.find(p => p.id === 'upsc-photo');
      } else if (newType === 'document') {
        targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'id-proof-card' || p.id === 'degree-certificate');
      }
    }
    // 7. BSSC (Bihar Staff Selection Commission)
    else if (matchesExam('bssc')) {
      if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'bssc-inter-level' || p.id.includes('bssc'));
      else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'bssc-photo');
      else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'marksheet-10th');
    }
    // 8. UPSSSC (PET / Lekhpal / VDO)
    else if (matchesExam('upsssc')) {
      if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'upsssc-pet');
      else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'upsssc-pet-photo');
      else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'marksheet-10th');
    }
    // 9. DSSSB (Delhi Subordinate Services)
    else if (matchesExam('dsssb')) {
      if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'dsssb-preset' || p.id.includes('dsssb'));
      else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'dsssb-photo');
      else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'degree-certificate' || p.id === 'marksheet-10th');
    }
    // 10. Kerala PSC (Thulasi OTR)
    else if (matchesExam('kerala-psc', 'kerala psc', 'thulasi')) {
      if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'kerala-psc-signature');
      else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'kerala-psc-photo');
      else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'marksheet-10th' || p.id === 'caste-certificate');
    }
    // 11. CUET (Common University Entrance Test - NTA)
    else if (matchesExam('cuet')) {
      if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'cuet-ug' || p.id.includes('cuet'));
      else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'cuet-ug-photo' || p.id.includes('cuet'));
      else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'marksheet-10th' || p.id === 'caste-certificate');
    }
    // 12. CTET / Teacher Eligibility Test
    else if (matchesExam('ctet', 'tet')) {
      if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'ctet-exam' || p.id === 'ctet-signature' || p.id === 'ctet');
      else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'ctet-photo');
      else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'marksheet-10th' || p.id === 'degree-certificate');
    }
    // 13. Sarathi Parivahan (Driving Licence & Learner Licence)
    else if (matchesExam('sarathi', 'parivahan', 'driving licence', 'learner licence', 'driving license')) {
      if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'sarathi-dl');
      else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'sarathi-photo');
      else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'id-proof-card' || p.id === 'domicile-certificate');
    }
    // 14. Intelligence Bureau (IB ACIO / Security Assistant)
    else if (matchesExam('ib-acio', 'intelligence bureau', 'mha ib', 'acio')) {
      if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'ib-acio');
      else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'ib-acio-photo');
      else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'caste-certificate' || p.id === 'degree-certificate');
    }
    // 15. India Post GDS (Gramin Dak Sevak)
    else if (matchesExam('india-post', 'indiapost', 'gds', 'gramin dak')) {
      if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'india-post-gds-signature' || p.id.includes('gds'));
      else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'india-post-gds-photo' || p.id.includes('gds'));
      else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'marksheet-10th');
    }
    // 16. PAN Card & UTI
    else if (matchesExam('pan-card', 'pan card', 'utiitsl', 'nsdl', 'uti')) {
      const isUtiSpecific = matchesExam('uti', 'utiitsl');
      if (newType === 'signature') {
        targetPreset = isUtiSpecific
          ? (SIGNATURE_PRESETS.find(p => p.id === 'uti-signature-crop') || SIGNATURE_PRESETS.find(p => p.id === 'pan-card-nsdl'))
          : (SIGNATURE_PRESETS.find(p => p.id === 'pan-card-nsdl') || SIGNATURE_PRESETS.find(p => p.id === 'uti-signature-crop'));
      } else if (newType === 'photo') {
        targetPreset = isUtiSpecific
          ? (PHOTO_PRESETS.find(p => p.id === 'uti-photo-crop') || PHOTO_PRESETS.find(p => p.id === 'pan-card-photo-nsdl'))
          : (PHOTO_PRESETS.find(p => p.id === 'pan-card-photo-nsdl') || PHOTO_PRESETS.find(p => p.id === 'uti-photo-crop'));
      } else if (newType === 'document') {
        targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'id-proof-card');
      }
    }
    // 17. Staff Selection Commission (Central SSC)
    else if (!matchesExam('bssc', 'upsssc', 'osssc', 'hssc', 'jssc') && (matchesExam('staff selection commission') || examAnchor.startsWith('ssc') || rawCurId.startsWith('ssc') || curName.toLowerCase().startsWith('ssc'))) {
      if (newType === 'signature') {
        targetPreset = (examAnchor.startsWith('ssc') ? SIGNATURE_PRESETS.find(p => p.id === examAnchor) : undefined) || SIGNATURE_PRESETS.find(p => p.id === 'ssc-cgl') || SIGNATURE_PRESETS.find(p => p.id === 'ssc-general');
      } else if (newType === 'photo') {
        targetPreset = (examAnchor.includes('photo') && examAnchor.startsWith('ssc') ? PHOTO_PRESETS.find(p => p.id === examAnchor) : undefined) || PHOTO_PRESETS.find(p => p.id === 'ssc-cgl-photo') || PHOTO_PRESETS.find(p => p.id === 'ssc-photo');
      } else if (newType === 'document') {
        targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'marksheet-10th' || p.id === 'thumb-impression-doc');
      }
    }
    // 18. Railway Recruitment Boards (RRB)
    else if (matchesExam('rrb', 'railway recruitment', 'railway')) {
      if (newType === 'signature') {
        targetPreset = (examAnchor.includes('station-master') ? SIGNATURE_PRESETS.find(p => p.id === 'rrb-station-master') : undefined) || (examAnchor.includes('ntpc') ? SIGNATURE_PRESETS.find(p => p.id === 'rrb-ntpc') : undefined) || (examAnchor.includes('alp') ? SIGNATURE_PRESETS.find(p => p.id === 'rrb-alp-technician') : undefined) || SIGNATURE_PRESETS.find(p => p.id === 'rrb-railway');
      } else if (newType === 'photo') {
        targetPreset = (examAnchor.includes('group-d') ? PHOTO_PRESETS.find(p => p.id === 'rrb-group-d-photo') : undefined) || PHOTO_PRESETS.find(p => p.id === 'rrb-photo');
      } else if (newType === 'document') {
        targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'caste-certificate' || p.id === 'thumb-impression-doc');
      }
    }
    // 19. AFCAT & Defence (IAF, Agniveer, CAPF)
    else if (matchesExam('afcat', 'agniveer', 'capf', 'air force')) {
      if (newType === 'signature') {
        targetPreset = SIGNATURE_PRESETS.find(p => p.id === examAnchor) || SIGNATURE_PRESETS.find(p => p.id === 'afcat-iaf' || p.id === 'agniveer-recruitment');
      } else if (newType === 'photo') {
        targetPreset = PHOTO_PRESETS.find(p => p.id === 'defence-photo');
      } else if (newType === 'document') {
        targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'thumb-impression-doc' || p.id === 'marksheet-10th');
      }
    }
    // 20. State Police Bharti (Maharashtra, UP, Rajasthan, Bihar, MP, Gujarat)
    else if (matchesExam('police')) {
      if (examAnchor.includes('gujarat')) {
        if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'gujarat-police-sig');
        else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'gujarat-police-photo');
      } else if (examAnchor.includes('maharashtra') || examAnchor.includes('mahapolice')) {
        if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'maharashtra-police');
        else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'maharashtra-police-photo');
        else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'domicile-certificate');
      } else if (examAnchor.includes('up-police-si')) {
        if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'up-police-si');
        else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'marksheet-10th');
      } else if (examAnchor.includes('up-police') || examAnchor.includes('uppolice')) {
        if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'up-police');
        else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'up-police-photo');
        else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'marksheet-10th');
      } else if (examAnchor.includes('rajasthan')) {
        if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'rajasthan-police-sig');
        else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'rajasthan-police-photo');
        else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'domicile-certificate');
      } else if (examAnchor.includes('bihar')) {
        if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'bihar-police-sig');
        else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'bihar-police-photo');
        else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'marksheet-10th');
      } else if (examAnchor.includes('wb-police') || examAnchor.includes('west bengal police')) {
        if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'wb-police-signature');
        else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'wb-police-photo');
        else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'marksheet-10th');
      } else if (examAnchor.includes('mp-police')) {
        if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'mp-police-sig');
        else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'mp-police-photo');
        else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'marksheet-10th');
      }
    }
    // 20.1 RSSB / RSMSSB (Rajasthan Staff Selection Board - JEN 2026)
    else if (matchesExam('rssb', 'rsmssb') || examAnchor.includes('rssb') || examAnchor.includes('rsmssb')) {
      if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'rssb-je-signature');
      else if (newType === 'document' || newType === 'thumb') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'rssb-je-thumb');
    }
    // 20.2 UKSSSC Advt 84/2026 & 85/2026 (SI)
    else if (examAnchor.includes('uksssc-si')) {
      if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'uksssc-si');
      else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'uksssc-si-photo');
      else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'marksheet-10th');
    }
    else if (examAnchor.includes('uksssc')) {
      if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'uksssc');
      else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'uksssc-photo');
      else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'marksheet-10th');
    }
    // 21. NTA (NEET & JEE Main)
    else if (examAnchor.includes('jee-main') || matchesExam('jee main', 'jee (main)')) {
      if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'jee-main-signature');
      else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'jee-main-photo');
      else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'marksheet-10th' || p.id === 'caste-certificate');
    }
    // 21.1 NTA (NEET & General)
    else if (matchesExam('neet', 'jee', 'nta')) {
      if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'nta-neet-jee');
      else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'neet-photo' || p.id === 'neet-ug-photo');
      else if (newType === 'document') targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'thumb-impression-doc' || p.id === 'caste-certificate');
    }
    // 22. WBPSC (West Bengal Public Service Commission - WBCS, Clerkship, Miscellaneous)
    else if (matchesExam('wbpsc', 'wbcs', 'west bengal public service') || examAnchor.includes('wbpsc') || examAnchor.includes('wbcs')) {
      if (newType === 'signature') {
        targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'wbpsc-west-bengal') || SIGNATURE_PRESETS.find(p => p.id === 'wbpsc-signature-138x59');
      } else if (newType === 'photo') {
        targetPreset = PHOTO_PRESETS.find(p => p.id === 'wbpsc-photo');
      } else if (newType === 'document') {
        targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'wbpsc-document') || DOCUMENT_PRESETS.find(p => p.id === 'marksheet-10th');
      }
    }
    // 22.1 TNPSC (Tamil Nadu Public Service Commission - Group 1, 2, 4, VAO & OTR)
    else if (matchesExam('tnpsc', 'tamil nadu public service') || examAnchor.includes('tnpsc')) {
      if (newType === 'signature') {
        targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'tnpsc');
      } else if (newType === 'photo') {
        targetPreset = PHOTO_PRESETS.find(p => p.id === 'tnpsc-photo');
      } else if (newType === 'document') {
        targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'tnpsc-document');
      }
    }
    // Andhra Pradesh APPSC: keep the same exam family across all three modes.
    else if (examAnchor === 'appsc-preset' || examAnchor === 'appsc-photo' || examAnchor === 'appsc-document') {
      if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'appsc-preset');
      else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'appsc-photo');
      else targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'appsc-document');
    }
    // 24. State Public Service Commissions (UPPSC, BPSC, MPSC, RPSC, KPSC, OPSC, GPSC, etc.)
    else if (examAnchor.startsWith('uppsc-pcs-j')) {
      // PCS-J 2026 is OTR-based: photo and signature only, no combined or document mode.
      if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === 'uppsc-pcs-j-signature');
      else targetPreset = PHOTO_PRESETS.find(p => p.id === 'uppsc-pcs-j-photo');
    }
    else if (examAnchor === 'uppsc' || examAnchor.startsWith('uppsc-ro-aro')) {
      if (newType === 'signature') targetPreset = SIGNATURE_PRESETS.find(p => p.id === (examAnchor === 'uppsc' ? 'uppsc' : 'uppsc-ro-aro-signature'));
      else if (newType === 'photo') targetPreset = PHOTO_PRESETS.find(p => p.id === 'uppsc-ro-aro-photo');
      else targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'uppsc-ro-aro-thumb');
    }
    else if (matchesExam('state-psc', 'uppsc', 'bpsc', 'mpsc', 'kpsc', 'rpsc', 'gpsc', 'opsc', 'hpsc', 'appsc', 'tspsc', 'apsc', 'mppsc')) {
      if (newType === 'signature') {
        targetPreset = SIGNATURE_PRESETS.find(p => p.id === examAnchor || p.id.includes(examAnchor.replace(/-photo|-sign/g, ''))) ||
          SIGNATURE_PRESETS.find(p => p.id === 'uppsc' || p.id === 'bpsc' || p.id === 'mpsc');
      } else if (newType === 'photo') {
        targetPreset = PHOTO_PRESETS.find(p => p.id === 'state-psc-photo') || PHOTO_PRESETS.find(p => p.id === 'bssc-photo');
      } else if (newType === 'document') {
        targetPreset = DOCUMENT_PRESETS.find(p => p.id === 'degree-certificate' || p.id === 'domicile-certificate');
      }
    }
    // Fallback: general baseKey and authority matching across active exam context
    else if (examAnchor) {
      const baseKey = examAnchor.replace(/-photo|-sign|-signature|-thumb|-doc|-general|-recruitment|-preset|-dl/g, '');
      targetPreset = presets.find(p => p.id.includes(baseKey) || baseKey.includes(p.id.replace(/-photo|-sign|-signature|-thumb|-doc|-general|-recruitment|-preset|-dl/g, ''))) ||
        (curAuth ? presets.find(p => p.authority && p.authority.toLowerCase() === curAuth) : undefined);
    }

    // Default fallback: Never fall back to Indian presets for US users!
    const defaultPreset = useCountryCustom ? COUNTRY_CUSTOM_PRESETS[newType] :
      targetPreset || 
      presets.find(p => p.id === examAnchor) ||
      (isUSContext ? (newType === 'photo' ? (PHOTO_PRESETS.find(p => p.id === 'us-passport') || PHOTO_PRESETS.find(p => p.id === 'us-ds160')) : newType === 'document' ? DOCUMENT_PRESETS.find(p => p.id === 'us-usajobs') : (SIGNATURE_PRESETS.find(p => p.id === 'us-digital-signature') || SIGNATURE_PRESETS.find(p => p.country === 'US'))) : undefined) ||
      (isNPContext ? (newType === 'photo' ? PHOTO_PRESETS.find(p => p.id === 'loksewa-np') : newType === 'document' ? DOCUMENT_PRESETS.find(p => p.id === 'loksewa-doc-np') : SIGNATURE_PRESETS.find(p => p.id === 'loksewa-sign-np')) : undefined) ||
      (isSriLanka ? (newType === 'photo' ? PHOTO_PRESETS.find(p => p.country === 'LK') : newType === 'document' ? DOCUMENT_PRESETS.find(p => p.country === 'LK') : SIGNATURE_PRESETS.find(p => p.country === 'LK')) : undefined) ||
      (isBdActive ? (newType === 'signature' ? SIGNATURE_PRESETS.find(p => p.id === 'teletalk-sign-bd') : PHOTO_PRESETS.find(p => p.id === 'teletalk-bd' || p.id === 'teletalk-photo-bd')) : undefined) ||
      presets.find(p => (!p.country || p.country === 'IN') && p.isPopular) ||
      presets.find(p => !p.country || p.country === 'IN') || 
      presets[0];

    const presetParamBefore = typeof window !== 'undefined' ? new URL(window.location.href).searchParams.get('preset') : null;
    applyPreset(defaultPreset, true, useCountryCustom || ((examAnchor === 'rrb-ntpc' || examAnchor === 'rrb-station-master') && newType === 'photo'));
    if (useCountryCustom) {
      // Neutral starting size only, not an official rule: show it as Custom.
      setSelectedPreset(null);
      // Restore ?preset= exactly as it was: a changed value would make the page-default effect re-apply the page's own preset.
      if (typeof window !== 'undefined') {
        const url = new URL(window.location.href);
        if (presetParamBefore) url.searchParams.set('preset', presetParamBefore); else url.searchParams.delete('preset');
        window.history.replaceState({}, '', url.toString());
      }
    }
    // NTPC uses live photo capture; do not present a different exam's photo preset as its rule.
    if ((examAnchor === 'rrb-ntpc' || examAnchor === 'rrb-station-master') && newType === 'photo') setSelectedPreset(null);
    if (newType === 'photo') {
      setLockAspect(true);
      setShowFaceGuide(true);
      setFilters(prev => ({ ...prev, cleanPaper: false, contrast: 10 }));
    } else if (newType === 'document') {
      setLockAspect(true);
      setShowFaceGuide(false);
      setAddNameDateStamp(false);
      setFilters(prev => ({ ...prev, cleanPaper: false, contrast: 20 }));
    } else {
      setLockAspect(true);
      setShowFaceGuide(false);
      setAddNameDateStamp(false);
      setFilters(prev => ({ ...prev, cleanPaper: true, contrast: 15 }));
    }

    // Automatically update active image if it was an artificial sample
    if (sourceImage && isSampleImage) {
      const generators = await loadSampleGenerators();
      if (!generators) return;
      const { createSampleDataForMode } = generators;
      const sample = createSampleDataForMode(newType);
      const img = new Image();
      img.onload = () => {
        if (sourceObjectUrlRef.current) {
          URL.revokeObjectURL(sourceObjectUrlRef.current);
          sourceObjectUrlRef.current = null;
        }
        setIsSampleImage(true);
        setSourceImage(img);
        setSourceFileName(sample.filename);
        setSourceOriginalSize(sample.size);
        setSourceDimensions({ width: sample.width, height: sample.height });
        initCropBox(img, defaultPreset.aspectRatio);
      };
      img.src = sample.dataUrl;
    } else if (sourceImage && !isSampleImage) {
      // Retain real user uploaded photo/signature, just adjust crop to the new mode preset ratio
      initCropBox(sourceImage, defaultPreset.aspectRatio);
    }
  }, [applyPreset, isSampleImage, sourceImage, loadSampleGenerators, focusedWorkspace, selectedPreset, resolvedPreset, initialPresetId, effectivePresetPropId, quickPresets]);

  const isJam2027Active = selectedPreset?.id === 'iit-jam' || selectedPreset?.id === 'iit-jam-photo';
  const isUppscPcsJActive = selectedPreset?.id?.startsWith('uppsc-pcs-j') ?? false;
  const twoModeTabsOnly = isJam2027Active || isUppscPcsJActive;
  const isNtpcActive = selectedPreset?.id === 'rrb-ntpc';
  const isStationMasterActive = selectedPreset?.id === 'rrb-station-master';
  const isIbpsActive = Boolean(
    (typeof window !== 'undefined' && window.location.pathname.includes('ibps')) ||
    selectedPreset?.id === 'ibps-sbi' ||
    selectedPreset?.id?.startsWith('ibps-') ||
    selectedPreset?.name?.toLowerCase().includes('ibps') ||
    selectedPreset?.authority?.toLowerCase().includes('banking personnel') ||
    resolvedPreset?.id === 'ibps-sbi' ||
    resolvedPreset?.id?.startsWith('ibps-') ||
    initialPresetId === 'ibps-sbi' ||
    initialPresetId?.startsWith('ibps-') ||
    effectivePresetPropId === 'ibps-sbi' ||
    effectivePresetPropId?.startsWith('ibps-') ||
    activeExamFamilyRef.current === 'ibps-sbi' ||
    activeExamFamilyRef.current?.startsWith('ibps-')
  );

  const isSbiActive = !isIbpsActive && Boolean(
    (typeof window !== 'undefined' && window.location.pathname.includes('sbi')) ||
    selectedPreset?.id === 'sbi-signature' ||
    selectedPreset?.id === 'sbi-po' ||
    selectedPreset?.id === 'sbi-clerk' ||
    selectedPreset?.id === 'sbi-clerk-photo' ||
    selectedPreset?.authority?.toLowerCase().includes('state bank of india') ||
    resolvedPreset?.id?.startsWith('sbi-') ||
    initialPresetId?.startsWith('sbi-') ||
    effectivePresetPropId?.startsWith('sbi-') ||
    activeExamFamilyRef.current?.startsWith('sbi-')
  );

  const isCoastGuardActive = Boolean(
    selectedPreset?.id?.includes('coast-guard') ||
    selectedPreset?.name?.toLowerCase().includes('coast guard') ||
    selectedPreset?.authority?.toLowerCase().includes('coast guard') ||
    (!selectedPreset && (resolvedPreset?.id?.includes('coast-guard') || initialPresetId?.includes('coast-guard')))
  );

  const isWbpscActive = Boolean(
    selectedPreset?.id?.includes('wbpsc') ||
    selectedPreset?.name?.toLowerCase().includes('wbpsc') ||
    selectedPreset?.authority?.toLowerCase().includes('wbpsc') ||
    selectedPreset?.name?.toLowerCase().includes('wbcs') ||
    resolvedPreset?.id?.includes('wbpsc') ||
    initialPresetId?.includes('wbpsc') ||
    initialPresetId?.includes('wbcs')
  );

  const isBpscActive = ['bpsc', 'bpsc-aedo', 'bpsc-tre-hindi-sign', 'bpsc-tre-english-sign'].includes(
    selectedPreset?.id ?? resolvedPreset?.id ?? initialPresetId ?? ''
  );
  const requiresNoticeCheck = selectedPreset?.portalExactSpecsVerified === false;

  const isUpssscActive = Boolean(
    selectedPreset?.id?.includes('upsssc') ||
    selectedPreset?.name?.toLowerCase().includes('upsssc') ||
    selectedPreset?.authority?.toLowerCase().includes('upsssc') ||
    resolvedPreset?.id?.includes('upsssc') ||
    initialPresetId?.includes('upsssc') ||
    selectedPreset?.id?.includes('pet')
  );

  const isTnpscActive = Boolean(
    selectedPreset?.id?.includes('tnpsc') ||
    selectedPreset?.name?.toLowerCase().includes('tnpsc') ||
    selectedPreset?.authority?.toLowerCase().includes('tnpsc') ||
    resolvedPreset?.id?.includes('tnpsc') ||
    initialPresetId?.includes('tnpsc')
  );

  const isUSActive = Boolean(
    (typeof window !== 'undefined' && window.location.pathname.startsWith('/us')) ||
    selectedPreset?.country === 'US' ||
    selectedPreset?.id?.startsWith('us-') ||
    resolvedPreset?.country === 'US' ||
    resolvedPreset?.id?.startsWith('us-') ||
    initialPresetId?.startsWith('us-') ||
    effectivePresetPropId?.startsWith('us-')
  );

  const isBdActive = Boolean(
    (typeof window !== 'undefined' && window.location.pathname.includes('/bd')) ||
    selectedPreset?.country === 'BD' ||
    selectedPreset?.id?.includes('-bd') ||
    selectedPreset?.name?.toLowerCase().includes('bangladesh') ||
    selectedPreset?.name?.toLowerCase().includes('teletalk') ||
    selectedPreset?.authority?.toLowerCase().includes('teletalk') ||
    resolvedPreset?.country === 'BD' ||
    resolvedPreset?.id?.includes('-bd') ||
    initialPresetId?.includes('-bd') ||
    initialPresetId?.includes('teletalk')
  );

  const isNpActive = !isUSActive && !isBdActive && Boolean(
    (typeof window !== 'undefined' && window.location.pathname.startsWith('/np')) ||
    selectedPreset?.country === 'NP' ||
    selectedPreset?.id?.endsWith('-np') ||
    resolvedPreset?.country === 'NP' ||
    initialPresetId?.endsWith('-np')
  );

  const isCscPhPage = Boolean(
    initialPresetId === 'csc-ph' ||
    initialPresetId === 'prc-ph' ||
    initialPresetId === 'pds-ph' ||
    initialPresetId === 'pupcet-ph' ||
    initialPresetId === 'upcat-ph' ||
    initialPresetId === 'nmat-ph' ||
    (typeof window !== 'undefined' && (
      window.location.pathname.startsWith('/ph/csc-civil-service-exam-photo') ||
      window.location.pathname.startsWith('/ph/prc-photo-signature-resize-philippines') ||
      window.location.pathname.startsWith('/ph/pds-photo-cs-form-212') ||
      window.location.pathname.startsWith('/ph/pupcet-photo-requirements') ||
      window.location.pathname.startsWith('/ph/upcat-photo-requirements') ||
      window.location.pathname.startsWith('/ph/nmat-photo-requirements')
    ))
  );

  const isCanadaActive = Boolean(
    (typeof window !== 'undefined' && window.location.pathname.startsWith('/ca')) ||
    selectedPreset?.country === 'CA' ||
    selectedPreset?.id?.startsWith('ca-') ||
    resolvedPreset?.country === 'CA' ||
    initialPresetId?.startsWith('ca-')
  );

  const isAustraliaActive = Boolean(
    (typeof window !== 'undefined' && window.location.pathname.startsWith('/au')) ||
    selectedPreset?.country === 'AU' ||
    selectedPreset?.id?.startsWith('au-') ||
    resolvedPreset?.country === 'AU' ||
    initialPresetId?.startsWith('au-')
  );

  const isUkActive = Boolean(
    (typeof window !== 'undefined' && window.location.pathname.startsWith('/uk')) ||
    selectedPreset?.country === 'UK' ||
    selectedPreset?.id?.startsWith('uk-') ||
    resolvedPreset?.country === 'UK' ||
    initialPresetId?.startsWith('uk-')
  );

  const isGujaratPoliceActive = Boolean(
    selectedPreset?.id?.includes('gujarat-police') ||
    selectedPreset?.name?.toLowerCase().includes('gujarat police') ||
    resolvedPreset?.id?.includes('gujarat-police') ||
    initialPresetId?.includes('gujarat-police') ||
    (typeof window !== 'undefined' && window.location.pathname.includes('gujarat-police'))
  );

  const isRssbActive = Boolean(
    selectedPreset?.id?.includes('rssb') ||
    selectedPreset?.name?.toLowerCase().includes('rssb') ||
    resolvedPreset?.id?.includes('rssb') ||
    initialPresetId?.includes('rssb') ||
    (typeof window !== 'undefined' && window.location.pathname.includes('rssb'))
  );

  const isNdaActive = Boolean(
    selectedPreset?.id?.includes('nda') ||
    selectedPreset?.name?.toLowerCase().includes('nda') ||
    resolvedPreset?.id?.includes('nda') ||
    initialPresetId?.includes('nda') ||
    (typeof window !== 'undefined' && window.location.pathname.includes('nda'))
  );

  const isCdsActive = Boolean(
    selectedPreset?.id?.includes('cds') ||
    selectedPreset?.name?.toLowerCase().includes('cds') ||
    resolvedPreset?.id?.includes('cds') ||
    initialPresetId?.includes('cds') ||
    (typeof window !== 'undefined' && window.location.pathname.includes('cds'))
  );

  const isNrbActive = Boolean(
    selectedPreset?.id?.includes('nrb') ||
    selectedPreset?.name?.toLowerCase().includes('nrb') ||
    selectedPreset?.name?.toLowerCase().includes('nepal rastra bank') ||
    resolvedPreset?.id?.includes('nrb') ||
    initialPresetId?.includes('nrb') ||
    (typeof window !== 'undefined' && window.location.pathname.includes('nrb'))
  );

  const selectCoastGuardSection = useCallback((section: 'signature' | 'photo' | 'thumb' | 'document') => {
    if (section === 'signature') {
      const p = SIGNATURE_PRESETS.find(x => x.id === 'indian-coast-guard');
      setTargetType('signature');
      if (p) applyPreset(p);
    } else if (section === 'photo') {
      const p = PHOTO_PRESETS.find(x => x.id === 'indian-coast-guard-photo');
      setTargetType('photo');
      if (p) applyPreset(p);
    } else if (section === 'thumb') {
      const p = DOCUMENT_PRESETS.find(x => x.id === 'indian-coast-guard-thumb-doc') || SIGNATURE_PRESETS.find(x => x.id === 'indian-coast-guard-thumb');
      setTargetType('document');
      if (p) applyPreset(p);
    } else if (section === 'document') {
      const p = DOCUMENT_PRESETS.find(x => x.id === 'indian-coast-guard-document');
      setTargetType('document');
      if (p) applyPreset(p);
    }
  }, [applyPreset]);

  const selectWbpscSection = useCallback((section: 'signature' | 'photo' | 'document' | 'variant') => {
    if (section === 'signature') {
      const p = SIGNATURE_PRESETS.find(x => x.id === 'wbpsc-west-bengal');
      setTargetType('signature');
      if (p) applyPreset(p);
    } else if (section === 'photo') {
      const p = PHOTO_PRESETS.find(x => x.id === 'wbpsc-photo');
      setTargetType('photo');
      if (p) applyPreset(p);
    } else if (section === 'document') {
      const p = DOCUMENT_PRESETS.find(x => x.id === 'wbpsc-document') || DOCUMENT_PRESETS.find(x => x.id === 'marksheet-10th');
      setTargetType('document');
      if (p) applyPreset(p);
    } else if (section === 'variant') {
      const p = SIGNATURE_PRESETS.find(x => x.id === 'wbpsc-signature-138x59');
      setTargetType('signature');
      if (p) applyPreset(p);
    }
  }, [applyPreset]);

  const selectTnpscSection = useCallback((section: 'signature' | 'photo' | 'document') => {
    if (section === 'signature') {
      const p = SIGNATURE_PRESETS.find(x => x.id === 'tnpsc');
      setTargetType('signature');
      if (p) applyPreset(p);
    } else if (section === 'photo') {
      const p = PHOTO_PRESETS.find(x => x.id === 'tnpsc-photo');
      setTargetType('photo');
      if (p) applyPreset(p);
    } else if (section === 'document') {
      const p = DOCUMENT_PRESETS.find(x => x.id === 'tnpsc-document');
      setTargetType('document');
      if (p) applyPreset(p);
    }
  }, [applyPreset]);

  const selectUppscSection = useCallback((section: 'signature' | 'photo' | 'thumb' | 'document') => {
    if (section === 'signature') {
      const p = SIGNATURE_PRESETS.find(x => x.id === 'uppsc-ro-aro-signature') || SIGNATURE_PRESETS.find(x => x.id === 'uppsc');
      setTargetType('signature');
      if (p) applyPreset(p);
    } else if (section === 'photo') {
      const p = PHOTO_PRESETS.find(x => x.id === 'uppsc-ro-aro-photo');
      setTargetType('photo');
      if (p) applyPreset(p);
    } else if (section === 'thumb' || section === 'document') {
      const p = DOCUMENT_PRESETS.find(x => x.id === 'uppsc-ro-aro-thumb');
      setTargetType('document');
      if (p) applyPreset(p);
    }
  }, [applyPreset]);

  const selectIbpsSection = useCallback((section: 'signature' | 'photo' | 'thumb' | 'declaration') => {
    if (section === 'signature') {
      const p = SIGNATURE_PRESETS.find(x => x.id === 'ibps-sbi');
      setTargetType('signature');
      if (p) applyPreset(p);
    } else if (section === 'photo') {
      const p = PHOTO_PRESETS.find(x => x.id === 'ibps-photo') || PHOTO_PRESETS.find(x => x.id === 'ibps-sbi-photo');
      setTargetType('photo');
      if (p) applyPreset(p);
    } else if (section === 'thumb') {
      const p = DOCUMENT_PRESETS.find(x => x.id === 'ibps-thumb-impression');
      setTargetType('document');
      if (p) applyPreset(p);
    } else if (section === 'declaration') {
      const p = DOCUMENT_PRESETS.find(x => x.id === 'ibps-handwritten-declaration');
      setTargetType('document');
      if (p) applyPreset(p);
    }
  }, [applyPreset]);

  // Apply page/URL defaults once per source, so later selections are retained.
  useEffect(() => {
    const urlParams = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
    const urlPreset = urlParams?.get('preset');
    const targetId = urlPreset || effectivePresetPropId;
    const sourceKey = targetId || '';
    if (initializedPresetSourceRef.current === sourceKey) return;
    initializedPresetSourceRef.current = sourceKey;

    if (targetId) {
      const matched = findPresetByKey(targetId);
      if (matched && matched.id !== selectedPreset?.id) {
        applyPreset(matched, false, Boolean(urlPreset));
      }
    }

    if (urlParams) {
      const filterParam = urlParams.get('filter');
      if (filterParam === 'clean' || filterParam === 'white') {
        setFilters((prev) => ({ ...prev, cleanPaper: true }));
      }
      const formatParam = urlParams.get('format');
      if (formatParam === 'jpg' || formatParam === 'jpeg') {
        setTargetFormat('image/jpeg');
      }
    }

  }, [effectivePresetPropId, applyPreset, selectedPreset?.id]);

  useEffect(() => {
    const pendingWindow = window as Window & { __signresizePendingPreset?: string };
    const selectPresetById = (presetId: string | undefined) => {
      // Consume any queued choice so a later re-run of this effect cannot re-apply it.
      pendingWindow.__signresizePendingPreset = undefined;
      if (presetId) {
        const matched = findPresetByKey(presetId);
        if (matched) {
          applyPreset({ ...matched, targetType: presetMode(matched) });
        }
      }
    };
    const handleCustomPresetSelect = (e: Event) => {
      selectPresetById((e as CustomEvent<string>).detail);
    };

    window.addEventListener('select-exam-preset', handleCustomPresetSelect);
    // Page preset buttons queue their choice here when clicked before this tool finished loading.
    if (pendingWindow.__signresizePendingPreset) {
      selectPresetById(pendingWindow.__signresizePendingPreset);
    }

    const handleCoastGuardSection = (e: Event) => {
      const event = e as CustomEvent<'signature' | 'photo' | 'thumb' | 'document'>;
      if (event.detail) {
        selectCoastGuardSection(event.detail);
      }
    };
    window.addEventListener('select-coast-guard-section', handleCoastGuardSection);

    const handleWbpscSection = (e: Event) => {
      const event = e as CustomEvent<'signature' | 'photo' | 'document' | 'variant'>;
      if (event.detail) {
        selectWbpscSection(event.detail);
      }
    };
    window.addEventListener('select-wbpsc-section', handleWbpscSection);

    const handleTnpscSection = (e: Event) => {
      const event = e as CustomEvent<'signature' | 'photo' | 'document'>;
      if (event.detail) {
        selectTnpscSection(event.detail);
      }
    };
    window.addEventListener('select-tnpsc-section', handleTnpscSection);

    const handleUppscSection = (e: Event) => {
      const event = e as CustomEvent<'signature' | 'photo' | 'thumb' | 'document'>;
      if (event.detail) {
        selectUppscSection(event.detail);
      }
    };
    window.addEventListener('select-uppsc-section', handleUppscSection);

    const handleIbpsSection = (e: Event) => {
      const event = e as CustomEvent<'signature' | 'photo' | 'thumb' | 'declaration'>;
      if (event.detail) {
        selectIbpsSection(event.detail);
      }
    };
    window.addEventListener('select-ibps-section', handleIbpsSection);

    return () => {
      window.removeEventListener('select-exam-preset', handleCustomPresetSelect);
      window.removeEventListener('select-coast-guard-section', handleCoastGuardSection);
      window.removeEventListener('select-wbpsc-section', handleWbpscSection);
      window.removeEventListener('select-tnpsc-section', handleTnpscSection);
      window.removeEventListener('select-uppsc-section', handleUppscSection);
      window.removeEventListener('select-ibps-section', handleIbpsSection);
    };
  }, [applyPreset, selectCoastGuardSection, selectWbpscSection, selectTnpscSection, selectUppscSection, selectIbpsSection]);

  // Initialize crop box to centered aspect ratio
  const initCropBox = (img: HTMLImageElement, targetAspect: number) => {
    const is90or270 = rotation === 90 || rotation === 270;
    const imgW = is90or270 ? img.naturalHeight : img.naturalWidth;
    const imgH = is90or270 ? img.naturalWidth : img.naturalHeight;

    if (targetType === 'signature') {
      const detected = detectSignatureBoundingBox(
        img,
        img.naturalWidth,
        img.naturalHeight,
        rotation,
        flipH,
        flipV,
        0.2
      );
      let cropW = detected.width;
      let cropH = lockAspect ? cropW / targetAspect : detected.height;

      if (lockAspect && cropH < detected.height) {
        cropH = detected.height;
        cropW = cropH * targetAspect;
      }

      if (cropW > imgW) {
        cropW = imgW;
        if (lockAspect) cropH = cropW / targetAspect;
      }
      if (cropH > imgH) {
        cropH = imgH;
        if (lockAspect) cropW = cropH * targetAspect;
      }

      const centerX = detected.x + detected.width / 2;
      const centerY = detected.y + detected.height / 2;

      setCrop({
        x: Math.round(Math.max(0, Math.min(imgW - cropW, centerX - cropW / 2))),
        y: Math.round(Math.max(0, Math.min(imgH - cropH, centerY - cropH / 2))),
        width: Math.round(Math.max(30, cropW)),
        height: Math.round(Math.max(20, cropH))
      });
      return;
    }

    let cropW = imgW * 0.9;
    let cropH = cropW / targetAspect;

    if (cropH > imgH * 0.9) {
      cropH = imgH * 0.9;
      cropW = cropH * targetAspect;
    }

    const cropX = Math.max(0, (imgW - cropW) / 2);
    const cropY = Math.max(0, (imgH - cropH) / 2);

    setCrop({
      x: Math.round(cropX),
      y: Math.round(cropY),
      width: Math.round(cropW),
      height: Math.round(cropH)
    });
  };

  // Helper to load a single file instantly using zero-copy Object URL
  const loadSingleImageFile = (file: File, transferredMode?: BackgroundMode) => {
    const sequence = ++uploadSequenceRef.current;
    const error = fileIntakeError(file);
    setUploadError(error || '');
    if (error) {
      return;
    }
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      if (sequence !== uploadSequenceRef.current) { URL.revokeObjectURL(objectUrl); return; }
      setIsSampleImage(false);
      setSourceFileName(file.name);
      setSourceOriginalSize(file.size);
      setSourceFileType(file.type);
      latestCompletedSequenceRef.current = 0;
      setProcessedResult(prev => { if (prev?.dataUrl) URL.revokeObjectURL(prev.dataUrl); return null; });
      if (sourceObjectUrlRef.current) {
        URL.revokeObjectURL(sourceObjectUrlRef.current);
      }
      sourceObjectUrlRef.current = objectUrl;
      setSourceImage(img);
      setSlateConfirmed(false);
      setUpssscConfirmed(false);
      setTnpscPhotoConfirmed(false);
      setTnpscSignConfirmed(false);
      setBackgroundIssues(null);
      setSourceDimensions({ width: img.naturalWidth, height: img.naturalHeight });
      backgroundTransferMode.current = transferredMode || null;
      setBackgroundTransferNotice('');
      if (transferredMode) {
        // A transfer starts at source dimensions. Let the visitor choose the form.
        setTargetType(transferredMode); setSelectedPreset(null); setToolMode('single');
        setWidth(img.naturalWidth); setHeight(img.naturalHeight);
        setWidthInput(String(img.naturalWidth)); setHeightInput(String(img.naturalHeight));
        setUnit('px'); setTargetFormat('image/jpeg'); setRotation(0); setFlipH(false); setFlipV(false);
        setLockAspect(true); setAddNameDateStamp(false); setDocumentHighContrast(false);
        setFilters({ cleanPaper: false, brightness: 0, contrast: 0, blackAndWhite: false, threshold: 160 });
        setCrop({ x: 0, y: 0, width: img.naturalWidth, height: img.naturalHeight });
        const limit = Math.max(100, Math.ceil(file.size / 1024) + 16);
        setMinKb(0); setMaxKb(limit); setMinKbInput('0'); setMaxKbInput(String(limit));
        setBackgroundTransferNotice('Your cleaned image is ready on a white background. Choose an exam preset or set dimensions and KB limits below. Check the crop before downloading.');
        trackBackgroundEvent('resizer_open', transferredMode);
        requestAnimationFrame(() => document.getElementById('tool-workspace')?.scrollIntoView({ block: 'start' }));
      } else {
        const targetAspect = selectedPreset ? selectedPreset.aspectRatio : targetWidthPx / targetHeightPx;
        initCropBox(img, targetAspect);
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      if (sequence === uploadSequenceRef.current) setUploadError('This image could not be decoded. It may be damaged or use an unsupported camera format. Open the original and export it as JPG or PNG, then try again.');
    };
    img.src = objectUrl;
  };

  useEffect(() => {
    if (!location.hash.startsWith(TRANSFER_HASH)) return;
    const id = location.hash.slice(TRANSFER_HASH.length);
    const sequence = uploadSequenceRef.current;
    let active = true;
    backgroundTransferRequest.current ||= takeBackgroundTransfer(id);
    void backgroundTransferRequest.current.then(transfer => {
      if (!active) return;
      history.replaceState(history.state, '', `${location.pathname}${location.search}#tool-workspace`);
      if (sequence !== uploadSequenceRef.current) return; // A newer upload takes priority.
      loadSingleImageFile(new File([transfer.blob], `cleaned-${transfer.mode}.png`, { type: 'image/png' }), transfer.mode);
    }).catch(error => {
      if (!active || sequence !== uploadSequenceRef.current) return;
      history.replaceState(history.state, '', `${location.pathname}${location.search}#tool-workspace`);
      setUploadError(error instanceof Error ? error.message : 'Could not open the transferred image. Return to the background remover and try again.');
    });
    return () => { active = false; };
  }, []);

  // Process incoming files (Handles 1 up to 10 signatures)
  const handleMultipleFiles = (files: FileList | File[]) => {
    backgroundTransferMode.current = null;
    setBackgroundTransferNotice('');
    const incoming = Array.from(files);
    const invalid = incoming.map(file => ({ file, error: fileIntakeError(file) })).filter(item => item.error);
    setUploadError(invalid.map(item => `${item.file.name}: ${item.error}`).join(' '));
    const fileArray = incoming.filter(file => !fileIntakeError(file));

    if (fileArray.length === 0) {
      return;
    }

    // If single file uploaded in single mode, always load directly into single editor
    if (incoming.length === 1 && fileArray.length === 1 && toolMode === 'single') {
      loadSingleImageFile(fileArray[0]);
      return;
    }

    // Batch mode: enforce maximum of 10 signatures
    const availableSlots = 10 - batchItems.length;
    if (availableSlots <= 0) {
      setUploadError('The batch already contains 10 images. Remove an image or clear the batch before adding more.');
      return;
    }

    const filesToLoad = fileArray.slice(0, availableSlots);
    if (fileArray.length > availableSlots) {
      setUploadError(`Only the first ${availableSlots} images were added. The batch limit is 10 images; remove an image before adding more.`);
    }

    // Switch to batch mode
    setToolMode('batch');
    setIsSampleImage(false);

    // Read and load all images into batch state via zero-copy Object URLs
    filesToLoad.forEach((file) => {
      const objectUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const newItem: BatchSignatureItem = {
          id: `${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
          file,
          fileName: file.name,
          originalSize: file.size,
          image: img,
          sourceUrl: objectUrl,
          status: 'pending',
          rotation: 0,
          flipH: false,
          flipV: false
        };

        setBatchItems((prev) => {
          if (prev.length >= 10) return prev;
          return [...prev, newItem];
        });

        // Also set as active single image if none currently selected
        if (!sourceImage) {
          if (sourceObjectUrlRef.current) {
            URL.revokeObjectURL(sourceObjectUrlRef.current);
          }
          sourceObjectUrlRef.current = objectUrl;
          setIsSampleImage(false);
          setSourceImage(img);
          setSourceFileName(file.name.replace(/\.[^/.]+$/, ''));
          setSourceOriginalSize(file.size);
          setSourceFileType(file.type);
          setSourceDimensions({ width: img.naturalWidth, height: img.naturalHeight });
          initCropBox(img, selectedPreset ? selectedPreset.aspectRatio : targetWidthPx / targetHeightPx);
        }
      };
      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        setUploadError(prev => `${prev} ${file.name} could not be decoded. Export it as JPG or PNG and try again.`.trim());
      };
      img.src = objectUrl;
    });
  };

  // Load single sample image (Signature, Passport Photo, or Document)
  const loadSingleSampleSignature = async () => {
    backgroundTransferMode.current = null;
    setBackgroundTransferNotice('');
    uploadSequenceRef.current++;
    setUploadError('');
    setSourceFileType('image/png');
    const generators = await loadSampleGenerators();
    if (!generators) return;
    const { createSampleDataForMode } = generators;
    setIsSampleImage(true);
    const sample = createSampleDataForMode(targetType);
    setSourceFileName(sample.filename);
    setSourceOriginalSize(sample.size);

    const img = new Image();
    img.onload = () => {
      if (sourceObjectUrlRef.current) {
        URL.revokeObjectURL(sourceObjectUrlRef.current);
        sourceObjectUrlRef.current = null;
      }
      setSourceImage(img);
      setSlateConfirmed(false);
      setUpssscConfirmed(false);
      setTnpscPhotoConfirmed(false);
      setTnpscSignConfirmed(false);
      setBackgroundIssues(null);
      setSourceDimensions({ width: sample.width, height: sample.height });
      const targetAspect = selectedPreset ? selectedPreset.aspectRatio : targetWidthPx / targetHeightPx;
      initCropBox(img, targetAspect);
    };
    img.src = sample.dataUrl;
  };

  // Load 3 sample images into Batch Mode for instant multi-edit test
  const loadSampleBatchSignatures = async () => {
    const generators = await loadSampleGenerators();
    if (!generators) return;
    const { createSamplePhotoData, createSampleDocumentData, createSampleSignatureData } = generators;
    setIsSampleImage(true);
    setToolMode('batch');
    const samples = targetType === 'photo'
      ? [
          { name: 'candidate_photo_ssc.jpg', label: 'Candidate 1', sub: 'SSC Passport', dataUrl: createSamplePhotoData('RAHUL SHARMA', '10/08/2026', 350, 450), w: 350, h: 450, size: 52000 },
          { name: 'candidate_photo_upsc.jpg', label: 'Candidate 2', sub: 'UPSC Headshot', dataUrl: createSamplePhotoData('PRIYA PATEL', '12/08/2026', 350, 450), w: 350, h: 450, size: 55000 },
          { name: 'candidate_photo_neet.jpg', label: 'Candidate 3', sub: 'NEET Photo', dataUrl: createSamplePhotoData('AMIT KUMAR', '15/08/2026', 350, 450), w: 350, h: 450, size: 58000 }
        ]
      : targetType === 'document'
      ? [
          { name: 'class_10th_marksheet.jpg', label: '10th Marksheet', sub: 'Secondary Board', dataUrl: createSampleDocumentData('CENTRAL BOARD OF SECONDARY EDUCATION', '10th Marksheet Certificate', 500, 700), w: 500, h: 700, size: 145000 },
          { name: 'caste_validity_proof.jpg', label: 'Caste Certificate', sub: 'Official Govt', dataUrl: createSampleDocumentData('GOVERNMENT OF MAHARASHTRA', 'Caste Validity Certificate', 500, 700), w: 500, h: 700, size: 138000 },
          { name: 'identity_aadhaar_card.jpg', label: 'Identity Proof', sub: 'Govt Photo ID', dataUrl: createSampleDocumentData('GOVERNMENT OF INDIA', 'National Identity Proof Card', 500, 700), w: 500, h: 700, size: 142000 }
        ]
      : [
          { name: 'candidate_sign_main.jpg', label: 'Candidate Sign 1', sub: 'SSC Form', dataUrl: createSampleSignatureData('Candidate Sign 1', 'SSC Form', 600, 250), w: 600, h: 250, size: 42000 },
          { name: 'thumb_impression_left.jpg', label: 'Thumb Impression', sub: 'Left Hand', dataUrl: createSampleSignatureData('Thumb Impression', 'Left Hand', 600, 250), w: 600, h: 250, size: 45000 },
          { name: 'candidate_sign_alt.jpg', label: 'Candidate Sign 2', sub: 'RRB / PAN', dataUrl: createSampleSignatureData('Candidate Sign 2', 'RRB / PAN', 600, 250), w: 600, h: 250, size: 48000 }
        ];

    const loadedItems: BatchSignatureItem[] = [];

    samples.forEach((sample, idx) => {
      const img = new Image();
      img.onload = () => {
        const item: BatchSignatureItem = {
          id: `sample_${idx}_${Date.now()}`,
          fileName: sample.name,
          originalSize: sample.size,
          image: img,
          status: 'pending',
          rotation: 0,
          flipH: false,
          flipV: false
        };
        loadedItems.push(item);

        if (loadedItems.length === samples.length) {
          if (sourceObjectUrlRef.current) {
            URL.revokeObjectURL(sourceObjectUrlRef.current);
            sourceObjectUrlRef.current = null;
          }
          setBatchItems(loadedItems);
          setSourceImage(loadedItems[0].image);
          setSourceFileName(loadedItems[0].fileName.replace(/\.[^/.]+$/, ''));
          setSourceOriginalSize(loadedItems[0].originalSize);
          setSourceDimensions({ width: sample.w, height: sample.h });
          initCropBox(loadedItems[0].image, selectedPreset ? selectedPreset.aspectRatio : targetWidthPx / targetHeightPx);
        }
      };
      img.src = sample.dataUrl;
    });
  };

  // Drag & drop handlers
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleMultipleFiles(e.dataTransfer.files);
    }
  };

  useEffect(() => {
    if (!focusedWorkspace) return;
    const dragOver = (event: DragEvent) => {
      if (Array.from(event.dataTransfer?.types || []).includes('Files')) event.preventDefault();
    };
    const drop = (event: DragEvent) => {
      if (event.defaultPrevented || !event.dataTransfer?.files.length) return;
      event.preventDefault();
      setIsDragOver(false);
      handleMultipleFiles(event.dataTransfer.files);
    };
    window.addEventListener('dragover', dragOver);
    window.addEventListener('drop', drop);
    return () => { window.removeEventListener('dragover', dragOver); window.removeEventListener('drop', drop); };
  }, [focusedWorkspace, handleMultipleFiles]);

  // Clipboard paste listener
  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      if (e.clipboardData && e.clipboardData.files.length > 0) {
        handleMultipleFiles(e.clipboardData.files);
      }
    };
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [toolMode, batchItems.length]);

  // Update target dimensions when unit changes
  const handleUnitChange = (newUnit: UnitType) => {
    if (newUnit === unit) return;
    const newWidth = convertUnits(width, unit, newUnit, dpi);
    const newHeight = convertUnits(height, unit, newUnit, dpi);
    setWidth(newWidth);
    setHeight(newHeight);
    setWidthInput(String(newWidth));
    setHeightInput(String(newHeight));
    setUnit(newUnit);
  };

  // Keyboard typing handlers for Width and Height
  const handleWidthChange = (valStr: string) => {
    setWidthInput(valStr);
    const val = parseFloat(valStr);
    if (!isNaN(val) && val > 0) {
      setWidth(val);
      if (lockAspect && height > 0) {
        const ratio = targetWidthPx / targetHeightPx;
        const newH = Number((val / ratio).toFixed(unit === 'px' ? 0 : 2));
        setHeight(newH);
        setHeightInput(String(newH));
      }
    }
  };

  const handleHeightChange = (valStr: string) => {
    setHeightInput(valStr);
    const val = parseFloat(valStr);
    if (!isNaN(val) && val > 0) {
      setHeight(val);
      if (lockAspect && width > 0) {
        const ratio = targetWidthPx / targetHeightPx;
        const newW = Number((val * ratio).toFixed(unit === 'px' ? 0 : 2));
        setWidth(newW);
        setWidthInput(String(newW));
      }
    }
  };

  const adjustWidth = (delta: number) => {
    const step = unit === 'px' ? 1 : 0.1;
    const current = parseFloat(widthInput) || width || 10;
    const nextVal = Math.max(step, Number((current + delta * step).toFixed(unit === 'px' ? 0 : 2)));
    handleWidthChange(String(nextVal));
  };

  const adjustHeight = (delta: number) => {
    const step = unit === 'px' ? 1 : 0.1;
    const current = parseFloat(heightInput) || height || 10;
    const nextVal = Math.max(step, Number((current + delta * step).toFixed(unit === 'px' ? 0 : 2)));
    handleHeightChange(String(nextVal));
  };

  const handleMinKbChange = (valStr: string) => {
    setMinKbInput(valStr);
    const val = parseInt(valStr, 10);
    if (!isNaN(val) && val >= 0) {
      setMinKb(val);
    }
  };

  const handleMaxKbChange = (valStr: string) => {
    setMaxKbInput(valStr);
    const val = parseInt(valStr, 10);
    if (!isNaN(val) && val >= 1) {
      setMaxKb(val);
    }
  };

  const adjustMinKb = (delta: number) => {
    const parsed = parseInt(minKbInput, 10);
    const current = Number.isNaN(parsed) ? minKb : parsed;
    const nextVal = Math.max(0, current + delta);
    handleMinKbChange(String(nextVal));
  };

  const adjustMaxKb = (delta: number) => {
    const current = parseInt(maxKbInput, 10) || maxKb || 20;
    const nextVal = Math.max(minKb + 1, current + delta);
    handleMaxKbChange(String(nextVal));
  };

  // Process single active signature / photo / document
  const processImage = useCallback(async () => {
    if (!sourceImage) return;
    const sequence = ++processingSequenceRef.current;
    setIsProcessing(true);
    try {
      // Let React commit the pending state before starting a transform. Prefer
      // the browser scheduler when available, then fall back for older clients.
      const scheduler = (window as Window & { scheduler?: { yield?: () => Promise<void> } }).scheduler;
      if (scheduler?.yield) await scheduler.yield();
      else await new Promise<void>((resolve) => setTimeout(resolve, 0));
      // On modern browsers, the full canvas pipeline then runs in a dedicated worker.
      if (canProcessImagesOffThread()) {
        try {
          const offThread = await processImageOffThread(sourceImage, {
            crop, targetWidth: targetWidthPx, targetHeight: targetHeightPx, rotation, flipH, flipV, filters,
            format: targetFormat, minKb, maxKb, targetKb: selectedPreset?.recommendedKb || (minKb + maxKb) / 2,
            targetType, candidateName, dateOfPhoto, addNameDateStamp, documentHighContrast, presetNotes: selectedPreset?.notes,
            dpi: selectedPreset?.dpi || 200,
          });
          if (sequence < latestCompletedSequenceRef.current) { URL.revokeObjectURL(offThread.result.dataUrl); return; }
          latestCompletedSequenceRef.current = sequence;
          setBackgroundIssues(offThread.issues);
          setProcessedResult((prev) => {
            if (prev?.dataUrl && prev.dataUrl !== offThread.result.dataUrl) URL.revokeObjectURL(prev.dataUrl);
            return offThread.result;
          });
          return;
        } catch (workerError) {
          // Safari and older Android WebViews can expose part of the worker API
          // without supporting all canvas operations. Keep the compatible path.
          console.warn('Off-thread image processing unavailable; using compatible canvas path.', workerError);
        }
      }
      const renderedCanvas = renderProcessedCanvas(
        sourceImage,
        sourceImage.naturalWidth,
        sourceImage.naturalHeight,
        crop,
        targetWidthPx,
        targetHeightPx,
        rotation,
        flipH,
        flipV,
        filters,
        targetType === 'signature'
      );

      // Apply Photo Name & Date (DoP) stamp if enabled
      if (targetType === 'photo' && addNameDateStamp && (candidateName.trim() || dateOfPhoto.trim())) {
        applyNameAndDateStamp(renderedCanvas, candidateName, dateOfPhoto);
      }

      // Apply Document text clarity enhancement if enabled
      if (targetType === 'document' && documentHighContrast) {
        const dCtx = renderedCanvas.getContext('2d');
        if (dCtx) {
          applyDocumentFilters(dCtx, targetWidthPx, targetHeightPx, 20);
        }
      }

      // Inspect background and notebook ruled lines directly on the processed canvas
      let detectedBgIssues: UploadIssue[] = [];
      try {
        const rCtx = renderedCanvas.getContext('2d', { willReadFrequently: true });
        if (rCtx && selectedPreset) {
          const imgData = rCtx.getImageData(0, 0, targetWidthPx, targetHeightPx);
          const bgCheck = inspectBackground(imgData.data, targetWidthPx, targetHeightPx, selectedPreset.notes);
          detectedBgIssues.push(...bgCheck);
          if (targetType === 'signature') {
            const ruledCheck = inspectRuledPaper(imgData.data, targetWidthPx, targetHeightPx);
            detectedBgIssues.push(...ruledCheck);
            const tripleCheck = inspectTripleSignature(imgData.data, targetWidthPx, targetHeightPx, selectedPreset.notes);
            detectedBgIssues.push(...tripleCheck);
          }
        }
      } catch (e) {
        console.warn('Canvas pixel inspection error:', e);
      }

      const sweetspotKb = selectedPreset?.recommendedKb || (minKb + maxKb) / 2;
      const result = await compressCanvasToTargetSize(
        renderedCanvas,
        targetFormat,
        minKb,
        maxKb,
        sweetspotKb,
        true,
        selectedPreset?.dpi || 200
      );

      if (sequence < latestCompletedSequenceRef.current) { URL.revokeObjectURL(result.dataUrl); return; }
      latestCompletedSequenceRef.current = sequence;
      setBackgroundIssues(detectedBgIssues);
      setProcessedResult((prev) => {
        if (prev?.dataUrl && prev.dataUrl !== result.dataUrl) {
          URL.revokeObjectURL(prev.dataUrl);
        }
        return result;
      });
    } catch (err) {
      console.error('Error processing image:', err);
      if (sequence >= latestCompletedSequenceRef.current) setUploadError('The image could not be processed. Choose a smaller JPG or PNG and upload again.');
    } finally {
      if (sequence >= latestCompletedSequenceRef.current) setIsProcessing(false);
    }
  }, [
    sourceImage,
    crop,
    targetWidthPx,
    targetHeightPx,
    rotation,
    flipH,
    flipV,
    filters,
    targetFormat,
    minKb,
    maxKb,
    targetType,
    addNameDateStamp,
    candidateName,
    dateOfPhoto,
    documentHighContrast,
    selectedPreset
  ]);

  // Trigger processing on settings change in single mode (debounced, skips while actively dragging)
  useEffect(() => {
    if (sourceImage && toolMode === 'single' && !isDraggingCrop) {
      setHasDownloaded(false);
      setDownloadedFileName('');
      setIsProcessing(true);
      const timer = setTimeout(() => {
        processImage();
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [processImage, sourceImage, toolMode, isDraggingCrop]);


  // =========================================================================
  // ⚡ FAST NON-BLOCKING BATCH RENDERING ENGINE (Prevents browser freeze)
  // =========================================================================
  const renderBatchItemFastPreview = (item: BatchSignatureItem): BatchSignatureItem => {
    try {
      const totalRot = (rotation + item.rotation) % 360;
      const effectiveFlipH = flipH !== item.flipH;
      const effectiveFlipV = flipV !== item.flipV;

      const is90or270 = totalRot === 90 || totalRot === 270;
      const imgW = is90or270 ? item.image.naturalHeight : item.image.naturalWidth;
      const imgH = is90or270 ? item.image.naturalWidth : item.image.naturalHeight;
      const targetAspect = targetWidthPx / targetHeightPx;

      let cropBox = item.customCrop;
      if (!cropBox) {
        let cropW = imgW * 0.95;
        let cropH = cropW / targetAspect;
        if (cropH > imgH * 0.95) {
          cropH = imgH * 0.95;
          cropW = cropH * targetAspect;
        }
        const cropX = Math.max(0, (imgW - cropW) / 2);
        const cropY = Math.max(0, (imgH - cropH) / 2);
        cropBox = {
          x: Math.round(cropX),
          y: Math.round(cropY),
          width: Math.round(cropW),
          height: Math.round(cropH)
        };
      }

      // Fast single-pass canvas render (Takes < 1ms)
      const canvas = renderProcessedCanvas(
        item.image,
        item.image.naturalWidth,
        item.image.naturalHeight,
        cropBox,
        targetWidthPx,
        targetHeightPx,
        totalRot,
        effectiveFlipH,
        effectiveFlipV,
        filters
      );

      // Fast preview data URL without heavy binary search
      const dataUrl = canvas.toDataURL(targetFormat, 0.85);

      // Calculate estimated size from base64 string
      const estimatedBytes = Math.round((dataUrl.length - dataUrl.indexOf(',') - 1) * 0.75);
      const estimatedKb = Number((estimatedBytes / 1024).toFixed(1));

      return {
        ...item,
        status: 'done',
        resultDataUrl: dataUrl,
        resultSizeKb: estimatedKb,
        resultWidth: targetWidthPx,
        resultHeight: targetHeightPx,
        withinBounds: estimatedKb >= minKb && estimatedKb <= maxKb
      };
    } catch (err: any) {
      return {
        ...item,
        status: 'error',
        errorMessage: err?.message || 'Preview error'
      };
    }
  };

  // Full High-Precision Compression Helper for Export/Processing (Sequential non-blocking)
  const compressBatchItemPrecise = async (item: BatchSignatureItem): Promise<BatchSignatureItem> => {
    try {
      const totalRot = (rotation + item.rotation) % 360;
      const effectiveFlipH = flipH !== item.flipH;
      const effectiveFlipV = flipV !== item.flipV;

      const is90or270 = totalRot === 90 || totalRot === 270;
      const imgW = is90or270 ? item.image.naturalHeight : item.image.naturalWidth;
      const imgH = is90or270 ? item.image.naturalWidth : item.image.naturalHeight;
      const targetAspect = targetWidthPx / targetHeightPx;

      let cropBox = item.customCrop;
      if (!cropBox) {
        let cropW = imgW * 0.95;
        let cropH = cropW / targetAspect;
        if (cropH > imgH * 0.95) {
          cropH = imgH * 0.95;
          cropW = cropH * targetAspect;
        }
        const cropX = Math.max(0, (imgW - cropW) / 2);
        const cropY = Math.max(0, (imgH - cropH) / 2);
        cropBox = {
          x: Math.round(cropX),
          y: Math.round(cropY),
          width: Math.round(cropW),
          height: Math.round(cropH)
        };
      }

      const canvas = renderProcessedCanvas(
        item.image,
        item.image.naturalWidth,
        item.image.naturalHeight,
        cropBox,
        targetWidthPx,
        targetHeightPx,
        totalRot,
        effectiveFlipH,
        effectiveFlipV,
        filters
      );

      const sweetspotKb = selectedPreset?.recommendedKb || (minKb + maxKb) / 2;
      const result = await compressCanvasToTargetSize(
        canvas,
        targetFormat,
        minKb,
        maxKb,
        sweetspotKb,
        true,
        selectedPreset?.dpi || 200
      );

      return {
        ...item,
        status: 'done',
        resultBlob: result.blob,
        resultDataUrl: result.dataUrl,
        resultSizeKb: result.sizeKb,
        resultWidth: result.width,
        resultHeight: result.height,
        withinBounds: result.withinTargetBounds
      };
    } catch (err: any) {
      return {
        ...item,
        status: 'error',
        errorMessage: err?.message || 'Processing error'
      };
    }
  };

  // Process ALL queued batch items sequentially (Yielding to event loop to never freeze)
  const processAllBatchSignatures = async () => {
    if (batchItems.length === 0) return;

    setIsBatchProcessing(true);
    setBatchProgress({ current: 0, total: batchItems.length });

    for (let i = 0; i < batchItems.length; i++) {
      setBatchProgress({ current: i + 1, total: batchItems.length });

      // Non-blocking yield
      await new Promise((resolve) => setTimeout(resolve, 15));

      const processed = await compressBatchItemPrecise(batchItems[i]);
      setBatchItems((prev) => prev.map((item, idx) => (idx === i ? processed : item)));
    }

    setIsBatchProcessing(false);
  };

  // Instant lightweight auto-sync for batch preview with debouncing (Zero UI Freeze)
  useEffect(() => {
    if (toolMode === 'batch' && batchItems.length > 0 && !isBatchProcessing) {
      if (batchSyncTimeoutRef.current) {
        clearTimeout(batchSyncTimeoutRef.current);
      }

      batchSyncTimeoutRef.current = setTimeout(() => {
        const updated = batchItems.map((item) => renderBatchItemFastPreview(item));
        setBatchItems(updated);
      }, 120);

      return () => {
        if (batchSyncTimeoutRef.current) {
          clearTimeout(batchSyncTimeoutRef.current);
        }
      };
    }
  }, [
    toolMode,
    targetWidthPx,
    targetHeightPx,
    minKb,
    maxKb,
    rotation,
    flipH,
    flipV,
    filters.cleanPaper,
    filters.blackAndWhite,
    filters.brightness,
    filters.contrast,
    targetFormat
  ]);

  // Master Global Batch Edit Actions (Edit All 10 Simultaneously)
  const handleBatchRotateAll = (delta: number) => {
    setRotation((prev) => (prev + delta + 360) % 360);
  };

  const handleBatchFlipHAll = () => {
    setFlipH((prev) => !prev);
  };

  const handleBatchFlipVAll = () => {
    setFlipV((prev) => !prev);
  };

  const handleBatchResetAllEdits = () => {
    setRotation(0);
    setFlipH(false);
    setFlipV(false);
    setFilters({
      cleanPaper: true,
      brightness: 0,
      contrast: 15,
      blackAndWhite: false,
      threshold: 160
    });
    setBatchItems((prev) =>
      prev.map((item) => ({
        ...item,
        rotation: 0,
        flipH: false,
        flipV: false,
        customCrop: undefined
      }))
    );
  };

  // Individual override for a single item inside the batch
  const handleRotateSingleBatchItem = (id: string, delta: number) => {
    setBatchItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const newRot = (item.rotation + delta + 360) % 360;
        const updatedItem = { ...item, rotation: newRot };
        return renderBatchItemFastPreview(updatedItem);
      })
    );
  };

  const handleFlipSingleBatchItem = (id: string, type: 'h' | 'v') => {
    setBatchItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const updatedItem = {
          ...item,
          flipH: type === 'h' ? !item.flipH : item.flipH,
          flipV: type === 'v' ? !item.flipV : item.flipV
        };
        return renderBatchItemFastPreview(updatedItem);
      })
    );
  };

  // Download All as ZIP archive
  const downloadAllBatchZip = async () => {
    if (batchItems.length === 0) return;

    setIsZipCreating(true);
    try {
      const { default: JSZip } = await import('jszip');
      const zip = new JSZip();
      const ext = targetFormat === 'image/jpeg' ? 'jpg' : targetFormat === 'image/png' ? 'png' : 'webp';
      const cleanExamTag = selectedPreset ? `${selectedPreset.shortCode.toLowerCase()}_` : '';

      for (let index = 0; index < batchItems.length; index++) {
        const item = batchItems[index];
        let blob = item.resultBlob;

        if (!blob) {
          const precise = await compressBatchItemPrecise(item);
          blob = precise.resultBlob;
        }

        if (blob) {
          const cleanName = item.fileName.replace(/\.[^/.]+$/, '').replace(/[^a-zA-Z0-9_-]/g, '_');
          const filename = `${index + 1}_${cleanExamTag}${cleanName}_${targetWidthPx}x${targetHeightPx}_${Math.round(item.resultSizeKb || 0)}kb.${ext}`;
          zip.file(filename, blob);
        }
      }

      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      const link = document.createElement('a');
      link.href = url;
      link.download = `signresize_batch_${batchItems.length}_${modeConfig.plural}.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      setHasDownloaded(true);
    } catch (err) {
      console.error('Failed to create ZIP:', err);
      alert(`Failed to generate ZIP file. You can still download ${modeConfig.plural} individually.`);
    } finally {
      setIsZipCreating(false);
    }
  };

  // Download individual batch item
  const downloadSingleBatchItem = async (item: BatchSignatureItem) => {
    let downloadUrl = item.resultDataUrl;
    let sizeKb = item.resultSizeKb || 0;

    if (!item.resultBlob) {
      const precise = await compressBatchItemPrecise(item);
      downloadUrl = precise.resultDataUrl;
      sizeKb = precise.resultSizeKb || sizeKb;
    }

    if (!downloadUrl) return;

    const ext = targetFormat === 'image/jpeg' ? 'jpg' : targetFormat === 'image/png' ? 'png' : 'webp';
    const cleanExamTag = selectedPreset ? `${selectedPreset.shortCode.toLowerCase()}_` : '';
    const cleanName = item.fileName.replace(/\.[^/.]+$/, '').replace(/[^a-zA-Z0-9_-]/g, '_');
    const filename = `${cleanExamTag}${modeConfig.filePrefix}${cleanName}_${targetWidthPx}x${targetHeightPx}_${Math.round(sizeKb)}kb.${ext}`;

    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setHasDownloaded(true);

    if (backgroundTransferMode.current) trackBackgroundEvent('resizer_export', backgroundTransferMode.current, ext);
  };

  // Load a batch item into single mode for manual cropping
  const loadBatchItemToSingleEditor = (item: BatchSignatureItem) => {
    setIsSampleImage(false);
    if (sourceObjectUrlRef.current && sourceObjectUrlRef.current !== item.sourceUrl) {
      URL.revokeObjectURL(sourceObjectUrlRef.current);
    }
    sourceObjectUrlRef.current = item.sourceUrl || null;
    setSourceImage(item.image);
    setSourceFileName(item.fileName.replace(/\.[^/.]+$/, ''));
    setSourceOriginalSize(item.originalSize);
    setSourceDimensions({ width: item.image.naturalWidth, height: item.image.naturalHeight });
    initCropBox(item.image, selectedPreset ? selectedPreset.aspectRatio : targetWidthPx / targetHeightPx);
    setToolMode('single');
  };

  // Remove single item from batch queue
  const removeBatchItem = (id: string) => {
    setBatchItems((prev) => {
      const removed = prev.find((item) => item.id === id);
      if (removed?.sourceUrl) {
        URL.revokeObjectURL(removed.sourceUrl);
      }
      return prev.filter((item) => item.id !== id);
    });
  };
  // Clear ALL selected files (Batch and Single)
  const clearAllSelectedFiles = () => {
    uploadSequenceRef.current++;
    setUploadError('');
    setSourceFileType('');
    setIsSampleImage(false);
    batchItems.forEach((item) => {
      if (item.sourceUrl) {
        URL.revokeObjectURL(item.sourceUrl);
      }
    });
    setBatchItems([]);
    if (sourceObjectUrlRef.current) {
      URL.revokeObjectURL(sourceObjectUrlRef.current);
      sourceObjectUrlRef.current = null;
    }
    setSourceImage(null);
    setProcessedResult(null);
    setSourceFileName(modeConfig.filePrefix.replace('_', ''));
    setSourceOriginalSize(0);
    setSourceDimensions({ width: 0, height: 0 });
    setHasDownloaded(false);
    setDownloadedFileName('');
    setSlateConfirmed(false);
    setUpssscConfirmed(false);
    setTnpscPhotoConfirmed(false);
    setTnpscSignConfirmed(false);
    setBackgroundIssues(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Diagnostic Auto-Fix for Error: File size below minimum limit (<10KB or <20KB)
  const autoFixMinKb = async () => {
    if (!processedResult || targetFormat !== 'image/jpeg') {
      addToast('Choose JPG to meet a minimum file size.', 'File size', 'warning');
      return;
    }
    try {
      const image = new Image();
      image.src = processedResult.dataUrl;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = processedResult.width;
      canvas.height = processedResult.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(image, 0, 0);
      const result = await compressCanvasToTargetSize(canvas, 'image/jpeg', minKb, maxKb, (minKb + maxKb) / 2, true, selectedPreset?.dpi || 200);
      setProcessedResult(result);
      URL.revokeObjectURL(processedResult.dataUrl);
    } catch {
      addToast('Could not update the file. Upload the image again and retry.', 'File size', 'warning');
    }
  };

  // Handle Single Download
  const handleDownload = () => {
    if (!processedResult) return;
    if (isProcessing || !processedResult.withinTargetBounds || inspectExport(processedResult, exportRule).length || (selectedPreset && inspectExport(processedResult, selectedPreset).length)) {
      addToast('Fix the export checks before downloading. Restore the preset settings and inspect the crop.', 'Export needs attention', 'warning');
      return;
    }
    if (selectedPreset?.requiresPhysicalSlate === true && targetType === 'photo' && !slateConfirmed) {
      setShowExportChecks(true);
      addToast('Indian Coast Guard requires physical slate with Name & Date. Confirm slate requirement before downloading.', 'Slate Confirmation Required', 'warning');
      return;
    }
    if (isUpssscActive && targetType === 'signature' && !upssscConfirmed) {
      setShowExportChecks(true);
      addToast('UPSSSC PET Clause 9.3 requires candidate Hindi name below signature. Confirm requirement before downloading.', 'Clause 9.3 Check Required', 'warning');
      return;
    }
    if (isTnpscActive && targetType === 'photo' && !tnpscPhotoConfirmed) {
      setShowExportChecks(true);
      addToast('TNPSC Commission Instructions (Clause 3) require Candidate Name & Date of Photo printed at bottom. Confirm before downloading.', 'Name & Date Required', 'warning');
      return;
    }
    if (isTnpscActive && targetType === 'signature' && !tnpscSignConfirmed) {
      setShowExportChecks(true);
      addToast('TNPSC Instructions strictly disqualify capital/block letters. Confirm running cursive signature before downloading.', 'Cursive Signature Required', 'warning');
      return;
    }
    const ext = targetFormat === 'image/jpeg' ? 'jpg' : targetFormat === 'image/png' ? 'png' : 'webp';
    let filename =
      targetType === 'photo'
        ? `photo.${ext}`
        : targetType === 'signature'
        ? `signature.${ext}`
        : `${modeConfig.filePrefix}${processedResult.width}x${processedResult.height}_${Math.round(processedResult.sizeKb)}kb.${ext}`;

    // Join Indian Coast Guard (CGEPT) portal strict file naming enforcement
    if (selectedPreset?.id === 'afcat-photo') {
      filename = `Passport Photograph.${ext}`;
    } else if (selectedPreset?.id === 'afcat-iaf') {
      filename = `Signature.${ext}`;
    } else if (selectedPreset?.id === 'afcat-thumb') {
      filename = `Thumb Impression.${ext}`;
    } else if (selectedPreset?.id === 'indian-coast-guard-photo') {
      filename = `Passport_Photograph.${ext}`;
    } else if (selectedPreset?.id === 'indian-coast-guard') {
      filename = `Signature.${ext}`;
    } else if (selectedPreset?.id === 'indian-coast-guard-thumb' || selectedPreset?.id === 'indian-coast-guard-thumb-doc') {
      filename = `Thumb_Impression.${ext}`;
    } else if (selectedPreset?.id === 'indian-coast-guard-document') {
      filename = `Certificate.${ext}`;
    } else if (selectedPreset?.id === 'wbpsc-photo') {
      filename = `wbpsc_photo.${ext}`;
    } else if (selectedPreset?.id === 'wbpsc-west-bengal' || selectedPreset?.id === 'wbpsc-signature-138x59') {
      filename = `wbpsc_signature.${ext}`;
    } else if (selectedPreset?.id === 'wbpsc-document') {
      filename = `wbpsc_admit_doc.${ext}`;
    } else if (selectedPreset?.id === 'bpsc-tre-hindi-sign') {
      filename = `bpsc_hindi_signature.${ext}`;
    } else if (selectedPreset?.id === 'bpsc-tre-english-sign') {
      filename = `bpsc_english_signature.${ext}`;
    } else if (selectedPreset?.id === 'tnpsc-photo') {
      filename = `tnpsc_photo.${ext}`;
    } else if (selectedPreset?.id === 'tnpsc') {
      filename = `tnpsc_signature.${ext}`;
    } else if (selectedPreset?.id === 'tnpsc-document') {
      filename = `tnpsc_certificate.${ext}`;
    } else if (isBdActive) {
      if (targetType === 'photo') {
        filename = selectedPreset?.id?.includes('bank')
          ? `bangladesh_bank_photo.${ext}`
          : selectedPreset?.id?.includes('du')
          ? `du_admission_photo.${ext}`
          : selectedPreset?.id?.includes('ru')
          ? `ru_admission_photo.${ext}`
          : `teletalk_photo_300x300.${ext}`;
      } else if (targetType === 'signature') {
        filename = selectedPreset?.id?.includes('bank') ? `bangladesh_bank_signature.${ext}` : `teletalk_signature_300x80.${ext}`;
      }
    }

    const link = document.createElement('a');
    link.href = processedResult.dataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setHasDownloaded(true);
    setDownloadedFileName(filename);

    addToast(`Downloaded ${filename} (${Math.round(processedResult.sizeKb)} KB)`, modeConfig.downloadToast, 'success');
  };

  // Handle Single PDF Export (< 300 KB for UPSC OTR, GATE, State PSCs)
  const handleDownloadPdf = async () => {
    if (!processedResult) return;
    setIsGeneratingPdf(true);
    try {
      let jpegBlob = processedResult.blob;
      if (processedResult.blob.type !== 'image/jpeg') {
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = targetWidthPx;
        tempCanvas.height = targetHeightPx;
        const tempCtx = tempCanvas.getContext('2d');
        const img = new Image();
        await new Promise((resolve) => {
          img.onload = resolve;
          img.src = processedResult.dataUrl;
        });
        tempCtx?.drawImage(img, 0, 0);
        jpegBlob = await new Promise<Blob>((resolve) => {
          tempCanvas.toBlob((b) => resolve(b || processedResult.blob), 'image/jpeg', 0.90);
        });
      }

      const pdfOptions = { pageSize: targetType === 'document' ? 'A4' as const : 'fit' as const };
      const pdfBlob = await createPdfOffThread(jpegBlob, targetWidthPx, targetHeightPx, pdfOptions)
        .catch(() => createPdfFromJpegBlob(jpegBlob, targetWidthPx, targetHeightPx, pdfOptions));

      const cleanExamTag = selectedPreset ? `${selectedPreset.shortCode.toLowerCase()}_` : '';
      const filename = `${cleanExamTag}${modeConfig.filePrefix}${targetWidthPx}x${targetHeightPx}_${Math.round(pdfBlob.size / 1024)}kb.pdf`;

      const pdfUrl = URL.createObjectURL(pdfBlob);
      const link = document.createElement('a');
      link.href = pdfUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(pdfUrl), 10000);

      addToast(`Downloaded ${filename} (${Math.round(pdfBlob.size / 1024)} KB PDF)`, 'PDF Downloaded', 'success');
      setHasDownloaded(true);
    } catch (err) {
      console.error('Failed to generate PDF', err);
      addToast('Failed to generate PDF document', 'PDF Error', 'warning');
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  // Handle Copy to Clipboard
  const handleCopy = async () => {
    if (!processedResult) return;
    try {
      if (processedResult.blob.type === 'image/png') {
        await navigator.clipboard.write([
          new ClipboardItem({ 'image/png': processedResult.blob })
        ]);
      } else {
        await navigator.clipboard.writeText(processedResult.dataUrl);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      addToast(modeConfig.copyToast, 'Copied to Clipboard', 'success');
    } catch (err) {
      console.error('Failed to copy image to clipboard', err);
      addToast('Failed to copy to clipboard', 'Copy Error', 'warning');
    }
  };

  // Cropper calculation variables (Single Mode)
  const is90or270 = rotation === 90 || rotation === 270;
  const naturalW = sourceImage ? (is90or270 ? sourceImage.naturalHeight : sourceImage.naturalWidth) : 600;
  const naturalH = sourceImage ? (is90or270 ? sourceImage.naturalWidth : sourceImage.naturalHeight) : 250;

  // Cropper interaction handlers (Unified W3C Pointer Events for Touch, Mouse, Pen)
  const handleCropPointerDown = (e: React.PointerEvent, handle: string) => {
    e.stopPropagation();
    if (e.button !== 0 && e.pointerType === 'mouse') return;

    try {
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unavailable
    }

    // Measure against rendered image wrapper so coordinate scaling has exact 1:1 screen mapping
    const bounds = imageWrapperRef.current?.getBoundingClientRect() ?? containerRef.current?.getBoundingClientRect() ?? null;
    dragBoundsRef.current = bounds;
    setIsDraggingCrop(true);
    setActiveHandle(handle);
    setDragStart({ x: e.clientX, y: e.clientY });
    setCropStart({ ...crop });
  };

  const handleContainerPointerMove = (e: React.PointerEvent) => {
    if (!isDraggingCrop) return;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (dragRafRef.current) {
      cancelAnimationFrame(dragRafRef.current);
    }

    dragRafRef.current = requestAnimationFrame(() => {
      const rect = dragBoundsRef.current;
      if (!rect || !rect.width || !rect.height) return;
      const scaleX = naturalW / rect.width;
      const scaleY = naturalH / rect.height;

      const deltaX = (clientX - dragStart.x) * scaleX;
      const deltaY = (clientY - dragStart.y) * scaleY;
      const targetAspect = targetWidthPx / targetHeightPx;

      if (activeHandle === 'move') {
        let newX = cropStart.x + deltaX;
        let newY = cropStart.y + deltaY;
        newX = Math.max(0, Math.min(naturalW - crop.width, newX));
        newY = Math.max(0, Math.min(naturalH - crop.height, newY));
        setCrop((prev) => ({ ...prev, x: Math.round(newX), y: Math.round(newY) }));
      } else if (activeHandle === 'se') {
        let newW = Math.max(30, cropStart.width + deltaX);
        let newH = lockAspect ? newW / targetAspect : Math.max(20, cropStart.height + deltaY);

        if (cropStart.x + newW > naturalW) {
          newW = naturalW - cropStart.x;
          if (lockAspect) newH = newW / targetAspect;
        }
        if (cropStart.y + newH > naturalH) {
          newH = naturalH - cropStart.y;
          if (lockAspect) newW = newH * targetAspect;
        }

        setCrop((prev) => ({ ...prev, width: Math.round(newW), height: Math.round(newH) }));
      } else if (activeHandle === 'sw') {
        let newW = Math.max(30, cropStart.width - deltaX);
        let newH = lockAspect ? newW / targetAspect : Math.max(20, cropStart.height + deltaY);
        let newX = cropStart.x + (cropStart.width - newW);

        if (newX < 0) {
          newW = cropStart.x + cropStart.width;
          newX = 0;
          if (lockAspect) newH = newW / targetAspect;
        }
        if (cropStart.y + newH > naturalH) {
          newH = naturalH - cropStart.y;
          if (lockAspect) {
            newW = newH * targetAspect;
            newX = cropStart.x + (cropStart.width - newW);
          }
        }

        setCrop({
          x: Math.round(newX),
          y: Math.round(cropStart.y),
          width: Math.round(newW),
          height: Math.round(newH)
        });
      } else if (activeHandle === 'ne') {
        let newW = Math.max(30, cropStart.width + deltaX);
        let newH = lockAspect ? newW / targetAspect : Math.max(20, cropStart.height - deltaY);
        let newY = cropStart.y + (cropStart.height - newH);

        if (cropStart.x + newW > naturalW) {
          newW = naturalW - cropStart.x;
          if (lockAspect) {
            newH = newW / targetAspect;
            newY = cropStart.y + (cropStart.height - newH);
          }
        }
        if (newY < 0) {
          newH = cropStart.y + cropStart.height;
          newY = 0;
          if (lockAspect) newW = newH * targetAspect;
        }

        setCrop({
          x: Math.round(cropStart.x),
          y: Math.round(newY),
          width: Math.round(newW),
          height: Math.round(newH)
        });
      } else if (activeHandle === 'nw') {
        let newW = Math.max(30, cropStart.width - deltaX);
        let newH = lockAspect ? newW / targetAspect : Math.max(20, cropStart.height - deltaY);
        let newX = cropStart.x + (cropStart.width - newW);
        let newY = cropStart.y + (cropStart.height - newH);

        if (newX < 0) {
          newW = cropStart.x + cropStart.width;
          newX = 0;
          if (lockAspect) newH = newW / targetAspect;
        }
        if (newY < 0) {
          newH = cropStart.y + cropStart.height;
          newY = 0;
          if (lockAspect) newW = newH * targetAspect;
        }

        setCrop({
          x: Math.round(newX),
          y: Math.round(newY),
          width: Math.round(newW),
          height: Math.round(newH)
        });
      } else if (activeHandle === 'e') {
        let newW = Math.max(30, Math.min(naturalW - cropStart.x, cropStart.width + deltaX));
        let newH = lockAspect ? newW / targetAspect : cropStart.height;
        let newY = lockAspect ? cropStart.y - (newH - cropStart.height) / 2 : cropStart.y;
        newY = Math.max(0, Math.min(naturalH - newH, newY));
        setCrop((prev) => ({ ...prev, width: Math.round(newW), height: Math.round(newH), y: Math.round(newY) }));
      } else if (activeHandle === 'w') {
        let newW = Math.max(30, cropStart.width - deltaX);
        let newX = cropStart.x + (cropStart.width - newW);
        if (newX < 0) {
          newW = cropStart.x + cropStart.width;
          newX = 0;
        }
        let newH = lockAspect ? newW / targetAspect : cropStart.height;
        let newY = lockAspect ? cropStart.y - (newH - cropStart.height) / 2 : cropStart.y;
        newY = Math.max(0, Math.min(naturalH - newH, newY));
        setCrop({ x: Math.round(newX), y: Math.round(newY), width: Math.round(newW), height: Math.round(newH) });
      } else if (activeHandle === 's') {
        let newH = Math.max(20, Math.min(naturalH - cropStart.y, cropStart.height + deltaY));
        let newW = lockAspect ? newH * targetAspect : cropStart.width;
        let newX = lockAspect ? cropStart.x - (newW - cropStart.width) / 2 : cropStart.x;
        newX = Math.max(0, Math.min(naturalW - newW, newX));
        setCrop((prev) => ({ ...prev, height: Math.round(newH), width: Math.round(newW), x: Math.round(newX) }));
      } else if (activeHandle === 'n') {
        let newH = Math.max(20, cropStart.height - deltaY);
        let newY = cropStart.y + (cropStart.height - newH);
        if (newY < 0) {
          newH = cropStart.y + cropStart.height;
          newY = 0;
        }
        let newW = lockAspect ? newH * targetAspect : cropStart.width;
        let newX = lockAspect ? cropStart.x - (newW - cropStart.width) / 2 : cropStart.x;
        newX = Math.max(0, Math.min(naturalW - newW, newX));
        setCrop({ x: Math.round(newX), y: Math.round(newY), width: Math.round(newW), height: Math.round(newH) });
      }
    });
  };

  const handleContainerPointerUp = () => {
    if (dragRafRef.current) {
      cancelAnimationFrame(dragRafRef.current);
      dragRafRef.current = null;
    }
    dragBoundsRef.current = null;
    setIsDraggingCrop(false);
    setActiveHandle(null);
  };

  useEffect(() => {
    if (!isDraggingCrop) return;

    window.addEventListener('pointerup', handleContainerPointerUp);
    window.addEventListener('pointercancel', handleContainerPointerUp);
    window.addEventListener('mouseup', handleContainerPointerUp);
    window.addEventListener('touchend', handleContainerPointerUp);
    window.addEventListener('touchcancel', handleContainerPointerUp);

    return () => {
      window.removeEventListener('pointerup', handleContainerPointerUp);
      window.removeEventListener('pointercancel', handleContainerPointerUp);
      window.removeEventListener('mouseup', handleContainerPointerUp);
      window.removeEventListener('touchend', handleContainerPointerUp);
      window.removeEventListener('touchcancel', handleContainerPointerUp);
    };
  }, [isDraggingCrop]);

  // Smart Auto-Fit Signature Detection (One-click ink shrinkwrap)
  const handleAutoFitSignature = (padding: number = 0.12) => {
    if (!sourceImage) return;
    const detected = detectSignatureBoundingBox(
      sourceImage,
      sourceDimensions.width,
      sourceDimensions.height,
      rotation,
      flipH,
      flipV,
      padding
    );

    if (lockAspect) {
      const targetAspect = selectedPreset ? selectedPreset.aspectRatio : targetWidthPx / targetHeightPx;
      let w = detected.width;
      let h = w / targetAspect;

      if (h < detected.height) {
        h = detected.height;
        w = h * targetAspect;
      }

      const centerX = detected.x + detected.width / 2;
      const centerY = detected.y + detected.height / 2;

      let x = Math.max(0, centerX - w / 2);
      let y = Math.max(0, centerY - h / 2);

      if (x + w > naturalW) {
        x = Math.max(0, naturalW - w);
      }
      if (y + h > naturalH) {
        y = Math.max(0, naturalH - h);
      }

      setCrop({
        x: Math.round(x),
        y: Math.round(y),
        width: Math.round(Math.min(naturalW, w)),
        height: Math.round(Math.min(naturalH, h))
      });
    } else {
      setCrop(detected);
    }
  };

  // Universal Smart Auto-Fit (Signature, Center Face, Document)
  const handleAutoFit = () => {
    if (!sourceImage) return;
    if (targetType === 'photo') {
      const targetAspect = selectedPreset ? selectedPreset.aspectRatio : targetWidthPx / targetHeightPx;
      let cropH = naturalH * 0.85;
      let cropW = cropH * targetAspect;
      if (cropW > naturalW * 0.92) {
        cropW = naturalW * 0.92;
        cropH = cropW / targetAspect;
      }
      const cropX = Math.max(0, (naturalW - cropW) / 2);
      const cropY = Math.max(0, (naturalH - cropH) * 0.2);
      setCrop({
        x: Math.round(cropX),
        y: Math.round(cropY),
        width: Math.round(cropW),
        height: Math.round(cropH)
      });
      return;
    }
    if (targetType === 'document') {
      const targetAspect = selectedPreset ? selectedPreset.aspectRatio : targetWidthPx / targetHeightPx;
      let cropW = naturalW * 0.95;
      let cropH = cropW / targetAspect;
      if (cropH > naturalH * 0.95) {
        cropH = naturalH * 0.95;
        cropW = cropH * targetAspect;
      }
      const cropX = Math.max(0, (naturalW - cropW) / 2);
      const cropY = Math.max(0, (naturalH - cropH) / 2);
      setCrop({
        x: Math.round(cropX),
        y: Math.round(cropY),
        width: Math.round(cropW),
        height: Math.round(cropH)
      });
      return;
    }
    handleAutoFitSignature(0.12);
  };

  // Adjust margin padding around current selection
  const applyMarginPreset = (factor: number) => {
    const centerX = crop.x + crop.width / 2;
    const centerY = crop.y + crop.height / 2;
    const targetAspect = selectedPreset ? selectedPreset.aspectRatio : targetWidthPx / targetHeightPx;

    let newW = crop.width * factor;
    let newH = lockAspect ? newW / targetAspect : crop.height * factor;

    newW = Math.min(naturalW, Math.max(30, newW));
    newH = Math.min(naturalH, Math.max(20, newH));

    let newX = Math.max(0, Math.min(naturalW - newW, centerX - newW / 2));
    let newY = Math.max(0, Math.min(naturalH - newH, centerY - newH / 2));

    setCrop({
      x: Math.round(newX),
      y: Math.round(newY),
      width: Math.round(newW),
      height: Math.round(newH)
    });
  };

  // Quick Aspect Ratio Presets
  const applyAspectPreset = (ratio: number | 'free') => {
    if (ratio === 'free') {
      setLockAspect(false);
      return;
    }

    setLockAspect(true);
    let newH = crop.width / ratio;
    let newW = crop.width;

    if (newH > naturalH) {
      newH = naturalH * 0.9;
      newW = newH * ratio;
    }

    const centerX = crop.x + crop.width / 2;
    const centerY = crop.y + crop.height / 2;

    let newX = Math.max(0, Math.min(naturalW - newW, centerX - newW / 2));
    let newY = Math.max(0, Math.min(naturalH - newH, centerY - newH / 2));

    setCrop({
      x: Math.round(newX),
      y: Math.round(newY),
      width: Math.round(newW),
      height: Math.round(newH)
    });
  };

  // Keyboard Nudge Support (Arrow keys for 2px, Shift+Arrow for 10px)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!sourceImage || toolMode !== 'single') return;
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;

      const step = e.shiftKey ? 10 : 2;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCrop((prev) => ({ ...prev, x: Math.max(0, prev.x - step) }));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCrop((prev) => ({ ...prev, x: Math.min(naturalW - prev.width, prev.x + step) }));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setCrop((prev) => ({ ...prev, y: Math.max(0, prev.y - step) }));
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setCrop((prev) => ({ ...prev, y: Math.min(naturalH - prev.height, prev.y + step) }));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sourceImage, toolMode, naturalW, naturalH]);

  const totalLoadedCount = batchItems.length > 0 ? batchItems.length : sourceImage ? 1 : 0;

  // Group presets into intuitive Category Accordions for the Consolidated Combobox
  const CATEGORY_GROUPS = [
    { name: 'International & Passports', categories: ['International'], description: 'Indonesia (CPNS, UTBK, Paspor), US Visa DS-160, UK & Global' },
    { name: 'Management & MBA', categories: ['Management'], description: 'CAT (IIM), XAT, SNAP, NMAT & CMAT' },
    { name: 'Civil Services / UPSC', categories: ['UPSC'], description: 'UPSC CSE (IAS, IFoS), CMS, IES & CAPF (AC)' },
    { name: 'Banking & Financial', categories: ['Banking', 'PSU & Regulators'], description: 'IBPS, SBI, RBI Grade B, SEBI & LIC' },
    { name: 'Engineering & Medical', categories: ['Engineering'], description: 'GATE & IIT JAM, NEET / JEE (NTA)' },
    { name: 'Staff Selection (SSC) & Railways', categories: ['SSC', 'Railways'], description: 'SSC CGL, CHSL, MTS, GD & Railway RRB' },
    { name: 'State PSCs', categories: ['State PSC'], description: 'UPPSC, BPSC, MPSC, TNPSC, KPSC, RPSC, WBPSC & GPSC' },
    { name: 'Defense & Paramilitary', categories: ['Defense'], description: 'NDA I, CDS I, AFCAT, Agniveer (Army/Navy/AirForce) & Coast Guard' },
    { name: 'Law & Legal Entrances', categories: ['Law'], description: 'CLAT UG/PG, AILET & LSAT India' },
    { name: 'Teaching & Eligibility', categories: ['Teaching'], description: 'CTET, State TETs & CSIR UGC-NET' },
    { name: 'Identity & Portals', categories: ['Identity', 'General'], description: 'PAN Card (NSDL), Left Thumb, Sarathi DL & Passport' }
  ];

  const isPakistan = (typeof window !== 'undefined' && window.location.pathname.includes('/pk')) || initialPreset?.country === 'PK' || selectedPreset?.country === 'PK';
  const isIndonesian = (typeof window !== 'undefined' && window.location.pathname.includes('/id')) || initialPreset?.country === 'ID' || selectedPreset?.country === 'ID';
  const isSriLanka = (typeof window !== 'undefined' && window.location.pathname.startsWith('/lk')) || initialPreset?.country === 'LK' || selectedPreset?.country === 'LK';

  // Pinned Entrance Exams based on active mode
  const PINNED_TOP_EXAMS = isUSActive
    ? (targetType === 'photo'
        ? [
            { id: 'us-ds160', short: 'DS-160 Visa', label: 'Form DS-160 US Visa', specs: '600×600 • ≤240 KB' },
            { id: 'us-passport', short: 'US Passport', label: 'US Passport 2×2 Inch', specs: '600×600 • 2×2 In (54 KB–10 MB)' },
            { id: 'us-opt-ead', short: 'OPT / STEM EAD', label: 'USCIS OPT (Form I-765)', specs: '600×600 • ≤240 KB' },
            { id: 'us-sat-photo', short: 'Digital SAT', label: 'College Board SAT & AP', specs: '600×600 • ≤4 MB' },
            { id: 'us-usmle-ecfmg', short: 'USMLE / ECFMG', label: 'ECFMG Form 186 Photo', specs: '600×600 • ≤150 KB' },
            { id: 'us-lsat-photo', short: 'LSAC / LSAT', label: 'LSAT Candidate Photo', specs: '600×600 • ≤5 MB' }
          ]
        : targetType === 'document'
        ? [
            { id: 'us-usajobs', short: 'USAJOBS 5MB', label: 'USAJOBS Federal Doc (Letter)', specs: 'Letter • ≤5 MB' },
            { id: 'degree-certificate', short: 'Degree / Transcript', label: 'Official Transcript', specs: 'Letter • 300 DPI' },
            { id: 'id-proof-card', short: 'ID / Passport Scan', label: 'Passport Scan', specs: 'Letter • 300 DPI' }
          ]
        : [
            { id: 'us-digital-signature', short: 'US E-Signature', label: 'Electronic Signature (W-9/PDF)', specs: '600×200 • PNG/JPG' },
            { id: 'us-passport-signature', short: 'Passport Sign', label: 'US Passport Renewal Sign', specs: '420×140 • ≤240 KB' }
          ])
    : isBdActive && quickPresets && quickPresets.length > 0
    ? quickPresets
        .map((qp) => {
          const p = findPresetByKey(qp.presetId) || ALL_COMBINED_PRESETS.find((x) => x.id === qp.presetId);
          return p
            ? {
                id: p.id,
                short: p.shortCode,
                label: p.name,
                specs: `${p.widthPx}×${p.heightPx} • ${p.minKb}–${p.maxKb} KB`,
              }
            : null;
        })
        .filter((x): x is { id: string; short: string; label: string; specs: string } => Boolean(x))
    : isBdActive
    ? [
        { id: 'teletalk-bd', short: 'Teletalk Photo', label: 'Teletalk Photo 300×300', specs: '300×300 • ≤100 KB' },
        { id: 'teletalk-sign-bd', short: 'Teletalk Sign', label: 'Teletalk Signature 300×80', specs: '300×80 • ≤60 KB' },
        { id: 'agri-cluster-photo-bd', short: 'Agri Cluster', label: 'Agri Universities Photo 300×300', specs: '300×300 • ≤50 KB' },
        { id: 'buet-admission-photo-bd', short: 'BUET Admission', label: 'BUET Admission Photo 350×450', specs: '350×450 • ≤100 KB' },
        { id: 'du-admission-photo-bd', short: 'DU Admission', label: 'DU Admission Photo 450×550', specs: '450×550 • 30–200 KB' },
        { id: 'ru-admission-photo-bd', short: 'RU Admission', label: 'RU Admission Photo 300×400', specs: '300×400 • 50–100 KB' }
      ]
    : isPakistan
    ? (targetType === 'photo'
        ? [
            { id: 'nadra-pk', short: 'NADRA PK', label: 'NADRA CNIC & Passport', specs: '350×450 • 10–1000 KB' },
            { id: 'ppsc-pk', short: 'PPSC PK', label: 'PPSC Punjab PSC Photo', specs: '200×230 • 5–25 KB' },
            { id: 'fpsc-pk', short: 'FPSC PK', label: 'FPSC Federal PSC Photo', specs: '200×230 • 5–30 KB' },
            { id: 'css-pk', short: 'CSS Exam', label: 'CSS Competitive Exam Photo', specs: '200×230 • 5–30 KB' },
            { id: 'pak-navy-sailor-photo', short: 'Pak Navy Sailor', label: 'Pakistan Navy Sailor A-2026', specs: '350×450 • 10–50 KB' },
            { id: 'qau-admission-photo-pk', short: 'QAU Photo (PK)', label: 'QAU Spring 2027 Photo', specs: '350×450 • 10–200 KB' }
          ]
        : targetType === 'document'
        ? [
            { id: 'qau-challan-doc-pk', short: 'QAU Challan/Doc', label: 'QAU Fee Challan & Doc Scan', specs: '1200×800 • 50–500 KB' }
          ]
        : [
            { id: 'ppsc-sign-pk', short: 'PPSC Sign', label: 'PPSC Punjab PSC Sign', specs: '140×60 • 5–25 KB' },
            { id: 'fpsc-sign-pk', short: 'FPSC Sign', label: 'FPSC Federal Sign', specs: '140×60 • 5–30 KB' },
            { id: 'css-sign-pk', short: 'CSS Sign', label: 'CSS Competitive Sign', specs: '140×60 • 5–30 KB' },
            { id: 'nadra-pk', short: 'NADRA PK', label: 'NADRA CNIC & Passport Photo', specs: '350×450 • 10–1000 KB' }
          ])
    : isSriLanka
    ? (targetType === 'photo'
        ? [
            { id: 'lk-mso-provincial-photo', short: 'LK MSO Photo', label: 'Sri Lanka MSO Provincial Photo', specs: '350×450 • 10–50 KB' },
            { id: 'lk-common-exam-photo', short: 'LK Exam Photo', label: 'Sri Lanka Common Exam Photo', specs: '350×450 • 10–50 KB' },
            { id: 'lk-ugc-admission-photo', short: 'LK UGC Photo', label: 'Sri Lanka UGC Admission Photo', specs: '350×450 • 10–100 KB' }
          ]
        : targetType === 'document'
        ? [
            { id: 'lk-ugc-admission-nic', short: 'LK UGC NIC/Doc', label: 'Sri Lanka UGC NIC & Voucher Scan', specs: '1200×800 • 50–500 KB' }
          ]
        : [
            { id: 'lk-mso-provincial-sign', short: 'LK MSO Sign', label: 'Sri Lanka MSO Provincial Sign', specs: '140×60 • 1–20 KB' },
            { id: 'lk-common-exam-sign', short: 'LK Exam Sign', label: 'Sri Lanka Common Exam Sign', specs: '140×60 • 1–20 KB' },
            { id: 'lk-ugc-admission-sign', short: 'LK UGC Sign', label: 'Sri Lanka UGC Admission Sign', specs: '300×100 • 5–50 KB' }
          ])
    : isIndonesian && quickPresets && quickPresets.length > 0
    ? quickPresets
        .map((qp) => {
          const p = findPresetByKey(qp.presetId) || ALL_COMBINED_PRESETS.find((x) => x.id === qp.presetId);
          return p
            ? {
                id: p.id,
                short: p.shortCode,
                label: p.name,
                specs: `${p.widthPx}×${p.heightPx} • ${p.minKb}–${p.maxKb} KB`,
              }
            : null;
        })
        .filter((x): x is { id: string; short: string; label: string; specs: string } => Boolean(x))
    : isIndonesian
    ? (targetType === 'document'
        ? [
            { id: 'id-cpns-ktp', short: 'CPNS Scan KTP', label: 'CPNS Scan KTP (≤200 KB JPG)', specs: '1000×640 • 50–200 KB' }
          ]
        : [
            { id: 'id-cpns', short: 'CPNS Pasfoto', label: 'CPNS Pasfoto Formal (3:4)', specs: '3:4 (450×600) • 120–200 KB' },
            { id: 'id-utbk', short: 'UTBK-SNBT', label: 'UTBK-SNBT 4×6 (2:3)', specs: '400×600 • 40–100 KB' },
            { id: 'id-passport', short: 'Paspor RI', label: 'Paspor / eVisa Imigrasi', specs: '350×450 • 100–1000 KB' },
            { id: 'us-ds160', short: 'US DS-160', label: 'US Visa DS-160', specs: '600×600 • 20–240 KB' }
          ])
    : isNpActive && quickPresets && quickPresets.length > 0
    ? quickPresets
        .map((qp) => {
          const p = findPresetByKey(qp.presetId) || ALL_COMBINED_PRESETS.find((x) => x.id === qp.presetId);
          return p
            ? {
                id: p.id,
                short: p.shortCode,
                label: p.name,
                specs: `${p.widthPx}×${p.heightPx} • ${p.minKb}–${p.maxKb} KB`,
              }
            : null;
        })
        .filter((x): x is { id: string; short: string; label: string; specs: string } => Boolean(x))
    : isNpActive
    ? (targetType === 'photo'
        ? [
            { id: 'nrb-photo-np', short: 'NRB Photo', label: 'NRB Passport Photo', specs: '350×450 • ≤50 KB' },
            { id: 'pradesh-loksewa-photo-np', short: 'Pradesh PPSC Photo', label: 'Pradesh Lok Sewa Photo', specs: '350×450 • 20–200 KB' },
            { id: 'ntc-photo-np', short: 'NTC Photo ≤200KB', label: 'Nepal Telecom Photo', specs: '350×450 • 100–200 KB' },
            { id: 'nea-photo-np', short: 'NEA Photo', label: 'NEA Both-Ears Photo', specs: '350×450 • 20–200 KB' },
            { id: 'loksewa-np', short: 'Lok Sewa NP Photo', label: 'Federal Lok Sewa Photo', specs: '350×450 • ≤50 KB' },
            { id: 'ku-entrance-photo-np', short: 'KU ≤500KB', label: 'KU Entrance Photo', specs: '350×450 • ≤500 KB' },
            { id: 'pu-entrance-photo-np', short: 'PU 51×51mm', label: 'Purbanchal 51×51 mm Photo', specs: '510×510 • ≤500 KB' },
            { id: 'driving-license-np', short: 'eDLVRS Photo', label: 'Nepal Driving License Photo', specs: '350×450 • ≤500 KB' }
          ]
        : targetType === 'document'
        ? [
            { id: 'nrb-doc-np', short: 'NRB Doc', label: 'NRB Citizenship / Cert', specs: 'A4 • ≤500 KB' },
            { id: 'pradesh-loksewa-doc-np', short: 'Pradesh PPSC Doc', label: 'Pradesh Lok Sewa Doc', specs: 'A4 • ≤500 KB' },
            { id: 'ntc-doc-np', short: 'NTC Doc ≤200KB', label: 'Nepal Telecom Citizenship', specs: 'A4 • 100–200 KB' },
            { id: 'nea-doc-np', short: 'NEA Doc', label: 'NEA Citizenship JPG', specs: 'A4 • 20–300 KB' },
            { id: 'loksewa-doc-np', short: 'Lok Sewa NP Doc', label: 'Federal Lok Sewa Nagarikta', specs: 'A4 • ≤50 KB' },
            { id: 'university-entrance-doc-np', short: 'Univ NP Doc', label: 'Nepal University Document', specs: 'A4 • ≤500 KB' },
            { id: 'driving-license-doc-np', short: 'eDLVRS Doc', label: 'Nepal Driving License Doc', specs: 'A4 • ≤500 KB' }
          ]
        : [
            { id: 'nrb-sign-np', short: 'NRB Sign', label: 'NRB Signature', specs: '350×150 • ≤50 KB' },
            { id: 'pradesh-loksewa-sign-np', short: 'Pradesh PPSC Sign', label: 'Pradesh Lok Sewa Sign', specs: '350×150 • 10–100 KB' },
            { id: 'ntc-sign-np', short: 'NTC Sign ≤200KB', label: 'Nepal Telecom Sign', specs: '350×150 • 100–200 KB' },
            { id: 'nea-sign-np', short: 'NEA Sign', label: 'NEA Signature JPG', specs: '350×150 • 10–100 KB' },
            { id: 'loksewa-sign-np', short: 'Lok Sewa NP Sign', label: 'Federal Lok Sewa Sign', specs: '350×150 • ≤50 KB' },
            { id: 'university-entrance-sign-np', short: 'Univ NP Sign', label: 'University Entrance Sign', specs: '350×150 • 10–200 KB' },
            { id: 'driving-license-sign-np', short: 'eDLVRS Sign', label: 'Driving License Helper Sign', specs: '350×150 • 10–200 KB' }
          ])
    : isJam2027Active
    ? ALL_COMBINED_PRESETS.filter(preset => ['iit-jam', 'iit-jam-photo'].includes(preset.id))
        .map(preset => ({ id: preset.id, short: preset.id === 'iit-jam' ? 'JAM Signature' : 'JAM Photo', label: preset.name, specs: `${preset.widthPx}×${preset.heightPx} • ${preset.minKb}–${preset.maxKb} KB` }))
    : isBpscActive
    ? SIGNATURE_PRESETS.filter(preset => ['bpsc', 'bpsc-aedo', 'bpsc-tre-hindi-sign', 'bpsc-tre-english-sign'].includes(preset.id))
        .map(preset => ({ id: preset.id, short: preset.shortCode, label: preset.name, specs: `${preset.widthPx}×${preset.heightPx} • ${preset.minKb}–${preset.maxKb} KB` }))
    : isIbpsActive
    ? [
        { id: 'ibps-sbi', short: 'IBPS Sign', label: 'IBPS Signature (140×60)', specs: '140×60 • 10–20 KB' },
        { id: 'ibps-photo', short: 'IBPS Photo', label: 'IBPS Photo (200×230)', specs: '200×230 • 20–50 KB' },
        { id: 'ibps-thumb-impression', short: 'IBPS Thumb', label: 'IBPS Left Thumb (240×240)', specs: '240×240 • 20–50 KB' },
        { id: 'ibps-handwritten-declaration', short: 'IBPS Declaration', label: 'IBPS Declaration (800×400)', specs: '800×400 • 50–100 KB' },
      ]
    : isSbiActive
    ? [
        { id: 'sbi-signature', short: 'SBI Sign', label: 'SBI Signature (140×60)', specs: '140×60 • 10–20 KB' },
        { id: 'sbi-clerk-photo', short: 'SBI Photo', label: 'SBI Photo (200×230)', specs: '200×230 • 20–50 KB' },
        { id: 'sbi-po', short: 'SBI PO Sign', label: 'SBI PO Signature', specs: '140×60 • 10–20 KB' },
        { id: 'sbi-clerk', short: 'SBI Clerk Sign', label: 'SBI Clerk Signature', specs: '140×60 • 10–20 KB' },
      ]
    : isWbpscActive
    ? [
        { id: 'wbpsc-west-bengal', short: 'WBPSC Sign', label: 'WBPSC Sign (140×60)', specs: '140×60 • 10–20 KB' },
        { id: 'wbpsc-photo', short: 'WBPSC Photo', label: 'WBPSC Photo (138×177)', specs: '138×177 • 20–100 KB' },
      ]
    : isGujaratPoliceActive
    ? [
        { id: 'gujarat-police-photo', short: 'GPRB Photo', label: 'Gujarat Police Photo (OJAS)', specs: '425×591 • ≤15 KB' },
        { id: 'gujarat-police-sig', short: 'GPRB Sign', label: 'Gujarat Police Signature (OJAS)', specs: '886×295 • ≤15 KB' },
      ]
    : isRssbActive
    ? [
        { id: 'rssb-je-signature', short: 'RSSB Sign', label: 'RSSB Signature (Hindi & English)', specs: '560×160 • 20–50 KB' },
        { id: 'rssb-je-thumb', short: 'RSSB Thumb', label: 'RSSB Left Thumb Impression', specs: '560×160 • 20–50 KB' },
      ]
    : isNdaActive
    ? [
        { id: 'nda-photo', short: 'NDA Photo', label: 'UPSC NDA I 2027 Photo', specs: '400×400 • 20–200 KB' },
        { id: 'nda-signature', short: 'NDA Sign', label: 'UPSC NDA I 2027 Signature (Triple)', specs: '400×400 • 20–100 KB' },
      ]
    : isCdsActive
    ? [
        { id: 'cds-photo', short: 'CDS Photo', label: 'UPSC CDS I 2027 Photo', specs: '400×400 • 20–200 KB' },
        { id: 'cds-signature', short: 'CDS Sign', label: 'UPSC CDS I 2027 Signature (Triple)', specs: '400×400 • 20–100 KB' },
      ]
    : isNrbActive
    ? [
        { id: 'nrb-photo-np', short: 'NRB Photo', label: 'NRB Passport Photo', specs: '350×450 • ≤50 KB' },
        { id: 'nrb-sign-np', short: 'NRB Sign', label: 'NRB Signature', specs: '350×150 • ≤50 KB' },
        { id: 'nrb-doc-np', short: 'NRB Doc', label: 'NRB Citizenship / Cert', specs: 'A4 • ≤500 KB' },
      ]
    : isCscPhPage
    ? [
        { id: 'csc-ph', short: 'CSC PH', label: 'CSC CSE-PPT 4.5×3.5 cm', specs: '413×531 • 10–300 KB' },
        { id: 'pds-ph', short: 'PDS PH', label: 'PDS CS Form 212 (3.5×4.5)', specs: '413×531 • 10–300 KB' },
        { id: 'prc-ph', short: 'PRC PH 2x2', label: 'PRC LERIS 2×2 Photo', specs: '600×600 • 10–100 KB' },
        { id: 'pupcet-ph', short: 'PUPCET 2x2', label: 'PUPCET iApply 2×2 (≤300 KB)', specs: '600×600 • 10–300 KB' },
        { id: 'upcat-ph', short: 'UPCAT 2x2', label: 'UPCAT UP 2×2 (≤1 MB)', specs: '600×600 • 10–1000 KB' },
        { id: 'nmat-ph', short: 'NMAT 2x2', label: 'NMAT CEM 2×2 (≤2 MB)', specs: '600×600 • ≤2 MB' },
        { id: 'dfa-ph', short: 'DFA PH', label: 'DFA Passport 4.5×3.5 cm', specs: '413×531 • 10–100 KB' },
      ]
    : isCanadaActive
    ? [
        { id: 'ca-ircc-pr', short: 'IRCC PR Photo', label: 'IRCC PR & Express Entry', specs: '715×1000 • 420KB–4MB' },
        { id: 'ca-permit', short: 'Study/Work Permit', label: 'Canada Study & Work Permit', specs: '420×540 • 60–240 KB' },
        { id: 'ca-passport', short: 'CA Passport', label: 'Canadian Passport 50×70mm', specs: '600×840 • 100KB–5MB' },
      ]
    : isAustraliaActive
    ? [
        { id: 'au-immi', short: 'ImmiAccount Visa', label: 'ImmiAccount Australia Visa', specs: '600×750 • 50–500 KB' },
        { id: 'au-passport', short: 'AU Passport', label: 'Australian Passport Office', specs: '600×750 • 70KB–3.5MB' },
      ]
    : isUkActive
    ? [
        { id: 'uk-ukvi', short: 'UKVI Visa', label: 'UKVI Visa Digital Photo', specs: '600×750 • 50KB–10MB' },
        { id: 'uk-passport', short: 'HM Passport', label: 'UK HM Passport Office', specs: '600×750 • 50KB–10MB' },
        { id: 'uk-ucas', short: 'UCAS Photo', label: 'UCAS Student Upload', specs: '600×750 • ≤4 MB' },
      ]
    : targetType === 'photo'
    ? [
        { id: 'ssc-cgl-photo', short: 'SSC CGL Photo', label: 'SSC CGL Photo', specs: '240×320 • 20–50 KB' },
        { id: 'ssc-photo', short: 'SSC Photo', label: 'SSC Photo', specs: '240×320 • 20–50 KB' },
        { id: 'upsc-photo', short: 'UPSC Photo', label: 'UPSC Photo (CAF)', specs: '20–200 KB JPG' },
        { id: 'ibps-photo', short: 'IBPS Photo', label: 'IBPS Photo', specs: '200×230 • 20–50 KB' },
        { id: 'neet-photo', short: 'NEET Photo', label: 'NEET Photo', specs: '3.5×4.5 • 10–200 KB' }
      ]
    : targetType === 'document'
    ? [
        { id: 'marksheet-10th', short: '10th Marksheet', label: '10th Marksheet', specs: 'A4 • 100–300 KB' },
        { id: 'marksheet-12th', short: '12th Certificate', label: '12th Marksheet', specs: 'A4 • 100–300 KB' },
        { id: 'caste-certificate', short: 'Caste Certificate', label: 'Caste Cert', specs: 'A4 • 100–300 KB' },
        { id: 'id-proof-card', short: 'ID Card (Aadhaar)', label: 'ID Proof', specs: 'Card • 50–200 KB' }
      ]
    : [
        ...(isStationMasterActive ? [{ id: 'rrb-station-master', short: 'RRB Station Master', label: 'RRB Station Master Signature', specs: '350×140 • 30–49 KB' }] : []),
        ...(isNtpcActive ? [{ id: 'rrb-ntpc', short: 'RRB NTPC', label: 'RRB NTPC Signature', specs: '280×160 • 30–49 KB' }] : []),
        { id: 'ssc-cgl', short: 'SSC CGL', label: 'SSC CGL 2026', specs: '140×60 • 10–20 KB' },
        { id: 'ssc-general', short: 'SSC Guide', label: 'SSC preparation preset', specs: '600×200 • 10–20 KB' },
        { id: 'upsc-civil-services', short: 'UPSC CSE', label: 'UPSC Triple Signature (CAF)', specs: '400×400 • 20–100 KB' },
        { id: 'ibps-sbi', short: 'IBPS', label: 'IBPS (PO/Clerk)', specs: '140×60 • 10–20 KB' },
        { id: 'rrb-railway', short: 'RRB', label: 'RRB Railways', specs: '140×60 • 10–20 KB' }
      ];

  const currentPresetList = useMemo(() => {
    const presets = targetType === 'photo' ? PHOTO_PRESETS : targetType === 'document' ? DOCUMENT_PRESETS : SIGNATURE_PRESETS;
    const deduped = presets.filter((preset, index) => presets.findIndex(item => item.id === preset.id) === index);
    return isCscPhPage ? deduped.filter(p => p.country === 'PH') : deduped;
  }, [targetType, isCscPhPage]);

  // Filter presets for search inside combobox (token-based match across name, specs, and searchTerms)
  const comboboxFilteredPresets = useMemo(() => {
    if (!comboboxSearch.trim()) return currentPresetList;
    const tokens = comboboxSearch.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const matchesPreset = (p: ExamPreset) => {
      const haystack = [
        p.name,
        p.shortCode,
        p.authority,
        p.category,
        p.country,
        p.searchTerms,
        p.notes,
        `${p.minKb} to ${p.maxKb} kb`,
        `${p.minKb}-${p.maxKb} kb`,
        'resize resizer',
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return tokens.every((tok) => haystack.includes(tok));
    };
    const matchesCurrent = currentPresetList.filter(matchesPreset);
    if (matchesCurrent.length > 0) return matchesCurrent;
    return ALL_COMBINED_PRESETS.filter((preset, index) => ALL_COMBINED_PRESETS.findIndex(item => item.id === preset.id) === index).filter(matchesPreset);
  }, [comboboxSearch, currentPresetList]);


  // Toggle Category Accordion in Combobox
  const toggleCategoryAccordion = (catName: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [catName]: !prev[catName]
    }));
  };

  // Reusable Exam Selector Dropdown Combobox Popover (used in primary preset selector & dedicated suites like Coast Guard)
  const renderExamDropdownPopover = () => (
    <div id="exam-preset-options" role="region" aria-label="Exam preset search" className="mt-2 p-2.5 sm:p-3 rounded-xl bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 shadow-[0_16px_40px_rgba(0,0,0,0.22)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-2 sm:space-y-2.5 z-30 animate-in fade-in slide-in-from-top-2 duration-150 ring-1 ring-black/5 dark:ring-white/10">

      {/* Combobox Search Toolbar - Compact */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/80 pb-2">
        <div className="relative flex-1">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            placeholder={lang === 'hi' ? '40+ परीक्षा प्रारूप खोजें (UPSC, SSC, UPPSC, BPSC, PAN)...' : lang === 'mr' ? '40+ परीक्षा फॉरमॅट शोधा (MPSC, पोलीस भरती, तलाठी, SSC)...' : modeConfig.searchPlaceholder}
            aria-label="Search presets by exam or authority"
            value={comboboxSearch}
            onChange={(e) => setComboboxSearch(e.target.value)}
            className="w-full pl-8 pr-8 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30"
          />
          {comboboxSearch && (
            <button
              type="button"
              onClick={() => setComboboxSearch('')}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground w-6 h-6 flex items-center justify-center rounded hover:bg-muted/60 cursor-pointer"
              title="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-2 text-xs">
          <span className="text-muted-foreground font-mono text-[10px]">
            {comboboxFilteredPresets.length} {t.tool.presetsFound}
          </span>
          <button
            type="button"
            onClick={() => setIsExamDropdownOpen(false)}
            className="px-2.5 py-1 min-h-[30px] rounded-lg border border-border hover:bg-muted text-xs font-semibold text-muted-foreground hover:text-foreground transition cursor-pointer flex items-center gap-1"
          >
            {t.tool.close}
          </button>
        </div>
      </div>

      {/* When Searching: Flat Search Results Grid */}
      {comboboxSearch.trim() ? (
        <div className="space-y-1.5 max-h-[280px] sm:max-h-[320px] overflow-y-auto pr-1">
          {comboboxFilteredPresets.length === 0 ? (
            <div className="p-6 text-center text-xs text-muted-foreground">
              No matching presets found for &ldquo;{comboboxSearch}&rdquo;. Try another search term.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5">
              {comboboxFilteredPresets.map((preset) => {
                const isSelected = selectedPreset?.id === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      applyPreset(preset);
                      setIsExamDropdownOpen(false);
                    }}
                    aria-pressed={isSelected}
                    className={`text-left p-2 rounded-lg border transition text-xs flex flex-col justify-between cursor-pointer ${
                      isSelected
                        ? 'border-primary bg-primary/10 shadow-xs ring-1 ring-primary'
                        : 'border-border/70 bg-card hover:border-primary/40 hover:bg-muted/40'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-bold text-xs text-foreground truncate">{preset.shortCode}</span>
                        <span className="text-[10px] font-mono font-bold text-primary shrink-0">
                          {preset.minKb}–{preset.maxKb}KB
                        </span>
                      </div>
                      <div className="text-[11px] text-muted-foreground truncate mt-0.5">{preset.name}</div>
                    </div>
                    <div className="pt-1 flex items-center justify-between gap-1 text-[9px] font-mono border-t border-border/40 mt-1 text-muted-foreground">
                      <span>{preset.widthPx}×{preset.heightPx}px</span>
                      <span className="text-primary font-medium truncate">{preset.category}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* When Not Searching: Category Accordions */
        <div className="space-y-1.5 max-h-[280px] sm:max-h-[320px] overflow-y-auto pr-1">
          {(isCscPhPage
            ? [
                { name: 'Philippines (CSC, PDS, PRC & DFA)', match: (p: ExamPreset) => p.country === 'PH', description: 'CSE-PPT, CS Form 212 PDS, PRC LERIS & DFA Passport' }
              ]
            : isSriLanka
            ? [
                { name: 'Sri Lanka (DOENETS & UGC)', match: (p: ExamPreset) => p.country === 'LK', description: 'MSO Provincial, Common Competitive Exam & UGC Admissions' }
              ]
            : targetType === 'document'
            ? [
                { name: 'Education & Marksheets', match: (p: ExamPreset) => p.docCategory === 'Education' || p.category === 'General', description: '10th, 12th & Certificates' },
                { name: 'Identity & Address Proofs', match: (p: ExamPreset) => p.docCategory === 'Identity' || p.category === 'Identity', description: 'Aadhaar, PAN & Voter ID' },
                { name: 'Category & Reservation', match: (p: ExamPreset) => p.docCategory === 'Reservation', description: 'Caste, EWS, NCL' },
                { name: 'Biometric & Thumb Scans', match: (p: ExamPreset) => p.docCategory === 'Biometric', description: 'Left Thumb, Medical & PwD' }
              ]
            : CATEGORY_GROUPS.map(g => ({
                name: g.name,
                match: (p: ExamPreset) => g.categories.includes(p.category),
                description: g.description
              }))
          ).map((group) => {
            const groupPresets = currentPresetList.filter(group.match);
            if (groupPresets.length === 0) return null;

            const isExpanded = isCscPhPage || isSriLanka ? true : (expandedCategories[group.name] ?? false);

            return (
              <div key={group.name} className="border border-border/70 rounded-lg overflow-hidden bg-muted/15">
                <button
                  type="button"
                  onClick={() => toggleCategoryAccordion(group.name)}
                  aria-expanded={isExpanded}
                  className="w-full py-1.5 px-2.5 flex items-center justify-between text-left hover:bg-muted/40 transition select-none cursor-pointer"
                >
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-xs text-foreground">{group.name}</span>
                    <span className="text-[10px] text-muted-foreground hidden sm:inline">• {group.description}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="px-1.5 py-0.2 rounded-full text-[9px] font-mono font-bold bg-muted text-muted-foreground border border-border">
                      {groupPresets.length}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-3 h-3 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-3 h-3 text-muted-foreground" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="p-2 pt-1 border-t border-border/50 bg-card">
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-1.5">
                      {groupPresets.map((preset) => {
                        const isSelected = selectedPreset?.id === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => {
                              applyPreset(preset);
                              setIsExamDropdownOpen(false);
                            }}
                            aria-pressed={isSelected}
                            className={`text-left p-2 rounded-lg border transition text-xs flex flex-col justify-between cursor-pointer ${
                              isSelected
                                ? 'border-primary bg-primary/10 shadow-xs ring-1 ring-primary'
                                : 'border-border/70 bg-card hover:border-primary/40 hover:bg-muted/40'
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-1">
                                <span className="font-bold text-xs text-foreground truncate">{preset.shortCode}</span>
                                <span className="text-[10px] font-mono font-bold text-primary shrink-0">{preset.minKb}–{preset.maxKb}KB</span>
                              </div>
                              <div className="text-[11px] text-muted-foreground truncate mt-0.5">{preset.name}</div>
                            </div>
                            <div className="pt-1 flex items-center justify-between gap-1 text-[9px] font-mono text-muted-foreground border-t border-border/40 mt-1">
                              <span>{preset.widthPx}×{preset.heightPx}px</span>
                              <span className="text-primary font-medium truncate">
                                {targetType === 'photo' ? 'White BG' : targetType === 'document' ? 'Seal' : preset.inkRequirement}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Bottom Reference Link - Compact */}
      <div className="pt-1.5 border-t border-border/60 flex items-center justify-between text-[11px]">
        <span className="text-muted-foreground text-[10px]">Looking for official print size rules?</span>
        <a
          href="/#exam-specs"
          onClick={() => setIsExamDropdownOpen(false)}
          className="font-bold text-primary hover:underline flex items-center gap-1 text-[11px]"
        >
          <span>Browse Full Exam Dimensions Matrix (30+ Guidelines)</span>
          <span>↓</span>
        </a>
      </div>
    </div>
  );

  // Consolidated Exam Selector Dropdown & Search System
  const renderPresetSelector = () => {
    const isPinnedActive = PINNED_TOP_EXAMS.some((item) => item.id === selectedPreset?.id);
    const examContext = ALL_COMBINED_PRESETS.find(preset => preset.id.toLowerCase() === activeExamFamilyRef.current);

    return (
      <div id="exam-preset-selector" className="bg-card border border-border rounded-2xl p-4 sm:p-5 shadow-xs space-y-3 relative scroll-mt-24" ref={comboboxRef}>

        {/* Top Header: Title & Active Preset Badge */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            {examContext && selectedPreset?.id !== examContext.id && <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-primary/10 text-primary border border-primary/20">Exam: {examContext.shortCode}</span>}
            <div className="flex items-center gap-1.5 font-bold text-xs uppercase tracking-wider text-muted-foreground">
              <Zap className="w-4 h-4 text-primary" />
              <span>{targetType === 'photo' ? 'Govt Exam Photo Presets:' : targetType === 'document' ? 'Document & Certificate Presets:' : 'Govt Exam Presets:'}</span>
            </div>
            {selectedPreset && (
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-primary/10 text-primary border border-primary/20 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></span>
                <span>Active: {selectedPreset.shortCode}</span>
                <span className="text-muted-foreground font-normal">({targetWidthPx}×{targetHeightPx}px, {minKb}–{maxKb}KB)</span>
              </span>
            )}
            {selectedPreset?.sourceUrl && (
              <a
                href={selectedPreset.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25 hover:underline transition"
                title={selectedPreset.sourceLabel || 'Official Government / Examination Source'}
              >
                <span>Source: {selectedPreset.sourceLabel || new URL(selectedPreset.sourceUrl).hostname}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>

          <a
            href="/#exam-specs"
            className="text-[11px] font-medium text-primary hover:underline flex items-center gap-1"
          >
            <span>Full Specs Matrix Table</span>
            <span>→</span>
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href="#crop-workspace"
            className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground hover:opacity-90 transition shadow-2xs"
          >
            <span>Jump to Canvas</span>
            <span aria-hidden="true">↓</span>
          </a>
          {targetType === 'signature' && (
            <button
              type="button"
              onClick={() => setIsDrawingPadOpen(true)}
              className="inline-flex items-center gap-1 rounded-lg border border-border bg-muted/60 px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted transition cursor-pointer"
            >
              <span>Draw Signature Pad</span>
            </button>
          )}
        </div>

        {/* Pinned Top 4 Exams Bar + Combobox Trigger */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground shrink-0 flex items-center gap-1 mr-1">
            <Sparkles className="w-3.5 h-3.5 text-primary" /> {isUSActive ? 'Top US Formats:' : isCanadaActive ? 'Canada Formats:' : isAustraliaActive ? 'Australia Formats:' : isUkActive ? 'UK Formats:' : isBdActive ? 'Top Bangladesh Formats:' : isSriLanka ? 'Sri Lanka Formats:' : isPakistan ? 'Pakistan Formats:' : isNpActive ? 'Nepal Formats:' : isIndonesian ? 'Format Indonesia:' : modeConfig.pinnedTitle}
          </span>

          {/* 4 Pinned Chips */}
          <div className="flex flex-wrap items-center gap-2 max-w-full">
            {PINNED_TOP_EXAMS.map((item) => {
              const isSelected = selectedPreset?.id === item.id;
              const pinnedPreset = ALL_COMBINED_PRESETS.find(preset => preset.id === item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    const p = ALL_COMBINED_PRESETS.find((x) => x.id === item.id) || currentPresetList.find((x) => x.id === item.id);
                    if (p) applyPreset(p);
                  }}
                  aria-pressed={isSelected}
                  className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition flex items-center gap-1.5 shadow-2xs shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-primary-foreground font-bold shadow-sm'
                      : 'bg-muted/70 hover:bg-muted text-foreground border border-border/70 hover:border-primary/40'
                  }`}
                >
                  <span>{item.short}</span>
                  <span className={`text-[10px] font-mono font-normal opacity-80 ${isSelected ? 'text-primary-foreground' : 'text-muted-foreground'}`}>
                    {pinnedPreset ? `${pinnedPreset.widthPx}×${pinnedPreset.heightPx}` : item.specs.split('•')[0]}
                  </span>
                </button>
              );
            })}

            {/* Consolidated Dropdown Trigger Button */}
            <button
              type="button"
              onClick={() => setIsExamDropdownOpen((open) => !open)}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition flex items-center gap-1.5 border shadow-2xs shrink-0 cursor-pointer ${
                isExamDropdownOpen || (!isPinnedActive && selectedPreset)
                  ? 'bg-primary/15 text-primary border-primary/40 shadow-xs'
                  : 'bg-card hover:bg-muted text-foreground border-border hover:border-primary/40'
              }`}
              aria-expanded={isExamDropdownOpen}
              aria-controls="exam-preset-options"
            >
              <Search className="w-3.5 h-3.5 text-primary" />
              <span>
                {!isPinnedActive && selectedPreset
                  ? `Format: ${selectedPreset.shortCode}`
                  : (lang === 'hi'
                      ? 'सभी 40+ परीक्षा प्रारूप'
                      : lang === 'mr'
                      ? 'सर्व 40+ परीक्षा फॉरमॅट'
                      : modeConfig.morePresetsLabel)}
              </span>
              {isExamDropdownOpen ? (
                <ChevronUp className="w-3.5 h-3.5 text-primary" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 text-primary" />
              )}
            </button>
          </div>
        </div>

        {/* Consolidated Exam Selector Dropdown Combobox Popover (Compressed & Compact) */}
        {isExamDropdownOpen && renderExamDropdownPopover()}

        {/* Official Guidance Alert for Active Preset - High Contrast Theme-Safe */}
        {selectedPreset && (
          <div className="flex items-start gap-3 p-3.5 rounded-xl bg-amber-500/15 dark:bg-amber-950/50 border-2 border-amber-500/40 dark:border-amber-500/60 text-amber-950 dark:text-amber-100 shadow-xs">
            <div className="p-1.5 rounded-lg bg-amber-500 dark:bg-amber-400 text-slate-950 shrink-0 mt-0.5 font-bold shadow-2xs">
              <AlertCircle className="w-4 h-4" />
            </div>
            <div className="space-y-1 text-xs">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2 py-0.5 rounded bg-amber-500 dark:bg-amber-400 text-slate-950 font-extrabold text-[10px] uppercase tracking-wider shadow-2xs">
                  {selectedPreset.portalExactSpecsVerified === false ? 'Preset guidance' : 'Official Rule'}
                </span>
                <span className="font-bold text-amber-950 dark:text-amber-200">
                  {selectedPreset.name} Upload Guidelines
                </span>
              </div>
              <p className="leading-relaxed text-amber-900/90 dark:text-amber-100/90">
                {selectedPreset.notes}
                {selectedPreset.portalExactSpecsVerified !== false && (
                  targetType === 'photo' ? (
                    <> • <strong className="text-amber-950 dark:text-amber-50 font-semibold">Background:</strong> Plain White / Light Studio Background</>
                  ) : (
                    <> • <strong className="text-amber-950 dark:text-amber-50 font-semibold">Ink:</strong> {selectedPreset.inkRequirement}</>
                  )
                )}
              </p>
            </div>
          </div>
        )}

      </div>
    );
  };

  // Reuse the preset tree while crop, filters, processing status, and toasts update.
  const presetSelector = useMemo(renderPresetSelector, [
    targetType, selectedPreset, targetWidthPx, targetHeightPx, minKb, maxKb,
    isExamDropdownOpen, comboboxSearch, expandedCategories, lang, applyPreset,
    isPakistan, isIndonesian, isIbpsActive, isSbiActive, isCscPhPage, isCanadaActive, isAustraliaActive, isUkActive, quickPresets,
  ]);
  const SettingsPanel = focusedWorkspace ? 'details' : 'div';
  const workspacePresets = focusedWorkspace ? ALL_COMBINED_PRESETS.filter(p => presetMode(p) === targetType) : currentPresetList;

  return (
    <div ref={studioRootRef} data-signature-tool className={`w-full max-w-7xl mx-auto space-y-6 scroll-mt-24 min-h-[900px] sm:min-h-[800px] lg:min-h-[660px] ${compactStudio ? 'compact-studio' : ''}`} data-has-image={!!sourceImage} data-drag-over={isDragOver} id="tool-workspace" onDragOver={focusedWorkspace ? event => { if (Array.from(event.dataTransfer.types).includes('Files')) { event.preventDefault(); setIsDragOver(true); } } : undefined} onDragLeave={focusedWorkspace ? event => { if (!event.relatedTarget || !event.currentTarget.contains(event.relatedTarget as Node)) setIsDragOver(false); } : undefined} onDrop={focusedWorkspace ? handleDrop : undefined}>
      {compactStudio && <>
        <nav className="compact-rail" aria-label="Resizer mode">
          <span className="compact-label">TOOLS</span>
          {(['signature', 'photo', 'document'] as ToolTargetMode[]).map(mode => <button type="button" key={mode} aria-pressed={targetType === mode} onClick={() => switchTargetType(mode)}>{mode === 'signature' ? <PenTool size={16} /> : mode === 'photo' ? <Camera size={16} /> : <FileText size={16} />}<span>{mode === 'signature' ? 'Signature' : mode === 'photo' ? 'Photo' : 'Document'}</span></button>)}
          <a href="/#exam-day-toolkit">More tools</a>
        </nav>
        <div className="compact-preset" id="exam-preset-selector" ref={comboboxRef}>
          <label htmlFor="studio-preset">Preset</label>
          <select id="studio-preset" value={selectedPreset?.id || ''} onChange={e => { const preset = currentPresetList.find(p => p.id === e.target.value); if (preset) applyPreset(preset); }}>
            {!selectedPreset && <option value="">Custom dimensions</option>}
            {currentPresetList.map(preset => <option key={preset.id} value={preset.id}>{preset.name}</option>)}
          </select>
          <span>{targetWidthPx} × {targetHeightPx} px · {minKb}–{maxKb} KB</span>
          <button type="button" onClick={() => fileInputRef.current?.click()}><Upload size={15} />{sourceImage ? 'Replace image' : 'Upload image'}</button>
        </div>
      </>}
      {isBdActive && (
        <div className="teletalk-banner flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 dark:bg-emerald-950/40 p-3.5 shadow-2xs">
          <div className="flex items-center gap-2.5">
            <svg className="w-5 h-3.5 rounded-xs shadow-2xs shrink-0 inline-block" viewBox="0 0 20 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect width="20" height="12" fill="#006a4e" rx="1" />
              <circle cx="9" cy="6" r="4" fill="#f42a41" />
            </svg>
            <div>
              <p className="text-xs sm:text-sm font-bold text-foreground flex items-center gap-1.5">
                <span>
                  {selectedPreset?.id?.includes('bank')
                    ? 'Bangladesh Bank e-Recruitment Validator Active'
                    : selectedPreset?.id?.includes('gst-cluster')
                    ? 'GST Cluster Admission (gstadmission.ac.bd) Validator Active'
                    : selectedPreset?.id?.includes('cu-admission')
                    ? 'Chittagong University (CU) Admission Validator Active'
                    : selectedPreset?.id?.includes('cou-admission')
                    ? 'Comilla University (CoU) Admission Validator Active'
                    : selectedPreset?.id?.includes('buet')
                    ? 'BUET Admission Portal Validator Active'
                    : selectedPreset?.id?.includes('kuet')
                    ? 'KUET Admission Portal Validator Active'
                    : selectedPreset?.id?.includes('ruet')
                    ? 'RUET Admission Portal Validator Active'
                    : selectedPreset?.id?.includes('butex')
                    ? 'BUTEX Admission Portal Validator Active'
                    : selectedPreset?.id?.includes('mist')
                    ? 'MIST Admission Portal Validator Active'
                    : selectedPreset?.id?.includes('du-admission')
                    ? 'Dhaka University (DU EIS) Validator Active'
                    : selectedPreset?.id?.includes('ru-admission')
                    ? 'Rajshahi University Admission Validator Active'
                    : selectedPreset?.id?.includes('ju-admission')
                    ? 'Jahangirnagar University (JU) Validator Active'
                    : selectedPreset?.id?.includes('agri-cluster')
                    ? 'Agricultural Cluster (ACAS) Validator Active'
                    : selectedPreset?.id?.includes('nsi-bd')
                    ? 'NSI (ndr.teletalk.com.bd) Validator Active'
                    : selectedPreset?.id?.includes('police-bd')
                    ? 'Bangladesh Police (police.teletalk.com.bd) Validator Active'
                    : selectedPreset?.id?.includes('lged-bd')
                    ? 'LGED (lged.teletalk.com.bd) Validator Active'
                    : selectedPreset?.id?.includes('minland')
                    ? 'Ministry of Land (minlandir.teletalk.com.bd) Validator Active'
                    : selectedPreset?.id?.includes('bwdb')
                    ? 'BWDB Recruitment (jobs.bwdb.gov.bd) Validator Active'
                    : selectedPreset?.id?.includes('bmu-admission')
                    ? 'BMU Maritime University Validator Active'
                    : selectedPreset?.id?.includes('bup-admission')
                    ? 'BUP Admission Portal Validator Active'
                    : 'Teletalk Bangladesh 100% Pass Validator Active'}
                </span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                  <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                  {selectedPreset?.portalExactSpecsVerified === false ? 'Check the circular' : 'Exact Validation Pass'}
                </span>
              </p>
              <p className="text-xs text-muted-foreground">
                {selectedPreset?.id === 'gst-cluster-photo-bd'
                  ? '300×300 px white-background JPG (20–100 KB working default) · Matches gstadmission.ac.bd cropper (no public KB cap; both ears visible, NO uniform)'
                  : selectedPreset?.id === 'gst-cluster-sign-bd'
                  ? '300×80 px (≤ 60 KB) JPG signature · Optional post-exam fallback (gstadmission.ac.bd 2026–27 form uses Photo + Live Selfie only)'
                  : selectedPreset?.id === 'du-admission-photo-bd'
                  ? 'Locked to 450×550 px (30–200 KB, above the 20 KB minimum) on plain white background · Verified for DU admission.eis.du.ac.bd'
                  : selectedPreset?.id === 'ru-admission-photo-bd'
                  ? 'Locked to strictly 300×400 px (50–100 KB) on white background · Verified for RU admission.ru.ac.bd'
                  : selectedPreset?.id === 'buet-admission-photo-bd'
                  ? 'Locked to strictly 350×450 px (≤ 100 KB) JPG on white background · BUET 2026-27 guidelines (buet.ac.bd)'
                  : selectedPreset?.id === 'buet-admission-sign-bd'
                  ? 'Locked to strictly 300×80 px (≤ 20 KB) JPG on white background · BUET 2026-27 guidelines (buet.ac.bd)'
                  : selectedPreset?.id === 'kuet-admission-photo-bd'
                  ? 'Locked to 300×300 px (≤ 200 KB) JPG · KUET 2026-27 guidelines (admission.kuet.ac.bd)'
                  : selectedPreset?.id === 'kuet-admission-sign-bd'
                  ? 'Locked to 300×80 px (≤ 100 KB) JPG · KUET 2026-27 guidelines (admission.kuet.ac.bd)'
                  : selectedPreset?.id === 'ruet-admission-photo-bd'
                  ? 'Locked to strictly 300×350 px (≤ 75 KB) on light background · Verified for RUET admission.ruet.ac.bd'
                  : selectedPreset?.id === 'agri-cluster-photo-bd'
                  ? '300×300 px (≤ 50 KB) on plain white background · Tool setting: confirm pixels in the ACAS circular (acas.edu.bd)'
                  : selectedPreset?.id === 'agri-cluster-sign-bd'
                  ? '300×80 px (≤ 60 KB) on plain white paper · Tool setting: check the ACAS circular for a signature upload'
                  : selectedPreset?.id?.includes('bank')
                  ? targetType === 'signature'
                    ? 'Locked to strictly 300×80 px (≤ 60 KB) · Guaranteed to pass Bangladesh Bank'
                    : 'Locked to strictly 600×600 px (≤ 100 KB) · Guaranteed to pass Bangladesh Bank erecruitment.bb.org.bd'
                  : selectedPreset
                  ? `${selectedPreset.widthPx}×${selectedPreset.heightPx} px (${selectedPreset.minKb ? `${selectedPreset.minKb}–` : '≤'}${selectedPreset.maxKb} KB) ${selectedPreset.format} · ${selectedPreset.sourceLabel || selectedPreset.authority}`
                  : targetType === 'signature'
                  ? 'Locked to strictly 300×80 px (≤ 60 KB) on plain white paper · Guaranteed to pass Teletalk All Jobs & BPSC'
                  : 'Locked to strictly 300×300 px (≤ 100 KB) color photo · Guaranteed to pass alljobs.teletalk.com.bd'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-card border border-border text-foreground shadow-2xs">
              {targetWidthPx} × {targetHeightPx} px · {minKb ? `${minKb}–` : '≤'}{maxKb} KB
            </span>
          </div>
        </div>
      )}
      {!canvasFirst && !compactStudio && !isCoastGuardActive && !isTnpscActive && (
        <div className="quick-upload flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-primary/25 bg-primary/5 p-3">
          <div><p className="text-sm font-bold">Start with your image</p><p className="text-xs text-muted-foreground">JPG, PNG, WebP and browser-supported images · up to 15 MB</p></div>
          <button type="button" onClick={() => fileInputRef.current?.click()} className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground px-5 py-3 text-sm font-bold"><Upload className="w-4 h-4" />Upload image</button>
        </div>
      )}
      {(activeExamFamilyRef.current === 'rrb-ntpc' || activeExamFamilyRef.current === 'rrb-station-master') && targetType === 'photo' && <p role="note" className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-foreground">The reviewed NTPC 2025 and Station Master CEN 08/2026 notices require live photo capture in the RRB application. No photo upload preset is selected. Other photo presets are for different applications.</p>}
      {activeExamFamilyRef.current === 'rrb-ntpc' && targetType === 'document' && <p role="note" className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-3 text-sm text-foreground">For a CEN 06/2025 SC/ST free travel pass, export the certificate as PDF and check that the final PDF is clear and under 400 KB. The selected document preset does not verify the PDF size.</p>}
      {backgroundTransferNotice && <p role="status" className="rounded-xl border border-primary/25 bg-primary/5 p-3 text-sm">{backgroundTransferNotice}</p>}
      {!compactStudio && uploadError && <div id="upload-feedback" data-upload-feedback className="scroll-mt-32">
        <UploadChecks
          source={sourceImage ? { name: sourceFileName, type: sourceFileType, size: sourceOriginalSize, ...sourceDimensions } : null}
          error={uploadError} result={processedResult} preset={selectedPreset} mode={targetType} busy={isProcessing}
          onRestore={() => { if (selectedPreset) applyPreset(selectedPreset); }}
          onCrop={() => (studioRootRef.current?.querySelector('[data-studio-container]') ?? document.getElementById('studio-container'))?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
        />
      </div>}

      {/* Hidden Multi-File Input */}
      <input
        ref={fileInputRef}
        id="signature-file-input"
        aria-label="Upload signature or photo files"
        type="file"
        multiple
        accept="image/*"
        className="hidden"
        onClick={(e) => {
          (e.target as HTMLInputElement).value = '';
        }}
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0) {
            handleMultipleFiles(e.target.files);
          }
          e.target.value = '';
        }}
      />

      {/* ========================================================================= */}
      {/* 🚀 PRIMARY DEDICATED EXAM RESIZER SELECTOR (Signature / Photo / Documents) */}
      {/* ========================================================================= */}
      {!studioModeTabs && !isCoastGuardActive && !isTnpscActive && <div className="mode-selector p-2.5 sm:p-3.5 rounded-2xl border-2 border-primary/30 bg-card shadow-xs space-y-2 sm:space-y-2.5">
        <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-1.5">
          <div className="flex items-center gap-2 min-w-0">
            <div className="w-6 h-6 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0">
              <Zap className="w-3.5 h-3.5" />
            </div>
            <div className="min-w-0">
              <h2 className="text-xs sm:text-sm font-extrabold text-foreground flex items-center gap-1.5 truncate">
                <span>Dedicated Exam Resizer Mode</span>
                <span className="px-1.5 py-0.2 rounded-full text-[9px] font-mono font-bold bg-emerald-100 dark:bg-emerald-950/70 text-emerald-900 dark:text-emerald-200 border border-emerald-500/40 hidden sm:inline">
                  ⚡ Official Specs
                </span>
              </h2>
            </div>
          </div>

          <span className="text-[10px] sm:text-[11px] font-mono text-muted-foreground shrink-0">
            Active: <strong className="text-primary capitalize">{targetType}</strong>
          </span>
        </div>

        {isIbpsActive && (
          <div className="p-2.5 rounded-xl bg-primary/5 border border-primary/20 space-y-1.5">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-foreground flex items-center gap-1.5">
                <span>🏛️</span> IBPS Official Document Slots (CRP PO / Clerk / SO / RRB)
              </p>
              <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold hidden sm:inline">Annexure III Verified</span>
            </div>
            <p className="text-[11px] text-muted-foreground">Select an IBPS upload slot to lock exact pixel dimensions, file size limits, and guidelines:</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              <button 
                type="button" 
                onClick={() => selectIbpsSection('signature')} 
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition text-left cursor-pointer ${selectedPreset?.id === 'ibps-sbi' && targetType === 'signature' ? 'bg-primary text-primary-foreground border-primary shadow-xs' : 'border-border bg-card hover:bg-muted text-foreground'}`}
              >
                <div className="font-bold truncate">1. Signature</div>
                <div className="text-[10px] opacity-80 truncate">140×60 • 10–20 KB</div>
              </button>
              <button 
                type="button" 
                onClick={() => selectIbpsSection('photo')} 
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition text-left cursor-pointer ${selectedPreset?.id === 'ibps-photo' && targetType === 'photo' ? 'bg-primary text-primary-foreground border-primary shadow-xs' : 'border-border bg-card hover:bg-muted text-foreground'}`}
              >
                <div className="font-bold truncate">2. Passport Photo</div>
                <div className="text-[10px] opacity-80 truncate">200×230 • 20–50 KB</div>
              </button>
              <button 
                type="button" 
                onClick={() => selectIbpsSection('thumb')} 
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition text-left cursor-pointer ${selectedPreset?.id === 'ibps-thumb-impression' && targetType === 'document' ? 'bg-primary text-primary-foreground border-primary shadow-xs' : 'border-border bg-card hover:bg-muted text-foreground'}`}
              >
                <div className="font-bold truncate">3. Left Thumb</div>
                <div className="text-[10px] opacity-80 truncate">240×240 • 20–50 KB</div>
              </button>
              <button 
                type="button" 
                onClick={() => selectIbpsSection('declaration')} 
                className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition text-left cursor-pointer ${selectedPreset?.id === 'ibps-handwritten-declaration' && targetType === 'document' ? 'bg-primary text-primary-foreground border-primary shadow-xs' : 'border-border bg-card hover:bg-muted text-foreground'}`}
              >
                <div className="font-bold truncate">4. Declaration</div>
                <div className="text-[10px] opacity-80 truncate">800×400 • 50–100 KB</div>
              </button>
            </div>
          </div>
        )}

        {isWbpscActive && (
          <div className="p-2.5 rounded-xl bg-primary/5 border border-primary/20 space-y-1.5">
            <p className="text-xs font-semibold">WBPSC image preparation</p>
            <p className="text-[11px] text-muted-foreground">Match pixels, KB limits and ink instructions shown in your application.</p>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => selectWbpscSection('signature')} className="rounded-lg border border-border px-2.5 py-1 text-xs font-semibold hover:bg-muted">Signature: 140 x 60 px / 10-20 KB</button>
              <button type="button" onClick={() => selectWbpscSection('photo')} className="rounded-lg border border-border px-2.5 py-1 text-xs font-semibold hover:bg-muted">Photo: 138 x 177 px / 20-100 KB</button>
            </div>
          </div>
        )}

        {/* 3 Compact Segmented Mode Buttons (1 row on mobile, full card on desktop) */}
        <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5 pt-0.5">
          <button
            id="mode-tab-signature"
            type="button"
            aria-label="Switch to Signature Resizer Mode"
            onClick={() => switchTargetType('signature')}
            className={`p-1.5 sm:p-2.5 rounded-xl border text-center sm:text-left transition flex flex-col sm:flex-row items-center justify-center sm:justify-between group cursor-pointer ${
              targetType === 'signature'
                ? 'bg-primary text-primary-foreground border-primary shadow-xs ring-2 ring-primary/20'
                : 'bg-card border-border hover:bg-muted/60 text-foreground'
            }`}
          >
            <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2.5 min-w-0">
              <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center shrink-0 ${targetType === 'signature' ? 'bg-white/20 text-white' : 'bg-primary/10 text-primary'}`}>
                <PenTool className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0 text-center sm:text-left">
                <div className="font-bold text-[11px] sm:text-xs truncate">{isIbpsActive ? 'IBPS Signature' : isTnpscActive ? 'Signature' : isCoastGuardActive ? 'Signature' : isWbpscActive ? 'Signature' : isNdaActive ? 'NDA Signature' : isCdsActive ? 'CDS Signature' : isNrbActive ? 'NRB Signature' : t.tool.signatureMode}</div>
                <div className={`hidden sm:block text-[10px] truncate ${targetType === 'signature' ? 'text-primary-foreground/90 font-medium' : 'text-muted-foreground'}`}>
                  {isIbpsActive ? '140×60 px • 10–20 KB' : isTnpscActive ? '140×60 px • 10–20 KB' : isCoastGuardActive ? '10–100 KB' : isWbpscActive ? '140×60 px • 10–20 KB' : (isNdaActive || isCdsActive) ? '400×400 px • 20–100 KB' : isNrbActive ? '350×150 px • ≤50 KB' : t.tool.signatureSub}
                </div>
              </div>
            </div>
            {targetType === 'signature' && <Check className="w-3.5 h-3.5 text-white hidden sm:inline shrink-0 ml-1" />}
          </button>

          <button
            id="mode-tab-photo"
            type="button"
            aria-label="Switch to Passport Photo Resizer Mode"
            onClick={() => switchTargetType('photo')}
            className={`p-1.5 sm:p-2.5 rounded-xl border text-center sm:text-left transition flex flex-col sm:flex-row items-center justify-center sm:justify-between group cursor-pointer ${
              targetType === 'photo'
                ? 'bg-primary text-primary-foreground border-primary shadow-xs ring-2 ring-primary/20'
                : 'bg-card border-border hover:bg-muted/60 text-foreground'
            }`}
          >
            <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2.5 min-w-0">
              <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center shrink-0 ${targetType === 'photo' ? 'bg-white/20 text-white' : 'bg-primary/10 text-primary'}`}>
                <Camera className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0 text-center sm:text-left">
                <div className="font-bold text-[11px] sm:text-xs truncate">{isIbpsActive ? 'IBPS Photo' : isTnpscActive ? 'Passport Photo' : isCoastGuardActive ? 'Photo' : isWbpscActive ? 'Photo' : isNdaActive ? 'NDA Photo' : isCdsActive ? 'CDS Photo' : isNrbActive ? 'NRB Photo' : t.tool.photoMode}</div>
                <div className={`hidden sm:block text-[10px] truncate ${targetType === 'photo' ? 'text-primary-foreground/90 font-medium' : 'text-muted-foreground'}`}>
                  {isIbpsActive ? '200×230 px • 20–50 KB' : isTnpscActive ? '200×230 px • 20–50 KB' : isCoastGuardActive ? '10–100 KB' : isWbpscActive ? '138×177 px • 20–100 KB' : (isNdaActive || isCdsActive) ? '400×400 px • 20–200 KB' : isNrbActive ? '350×450 px • ≤50 KB' : t.tool.photoSub}
                </div>
              </div>
            </div>
            {targetType === 'photo' && <Check className="w-3.5 h-3.5 text-white hidden sm:inline shrink-0 ml-1" />}
          </button>

          <button
            id="mode-tab-document"
            type="button"
            aria-label="Switch to Document Resizer Mode"
            onClick={() => switchTargetType('document')}
            className={`p-1.5 sm:p-2.5 rounded-xl border text-center sm:text-left transition flex flex-col sm:flex-row items-center justify-center sm:justify-between group cursor-pointer ${
              targetType === 'document'
                ? 'bg-primary text-primary-foreground border-primary shadow-xs ring-2 ring-primary/20'
                : 'bg-card border-border hover:bg-muted/60 text-foreground'
            }`}
          >
            <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2.5 min-w-0">
              <div className={`w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center shrink-0 ${targetType === 'document' ? 'bg-white/20 text-white' : 'bg-primary/10 text-primary'}`}>
                <FileText className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0 text-center sm:text-left">
                <div className="font-bold text-[11px] sm:text-xs truncate">{isIbpsActive ? 'Thumb / Declaration' : isTnpscActive ? 'Documents' : isCoastGuardActive ? 'Documents' : isWbpscActive ? 'Documents' : isNrbActive ? 'NRB Document' : t.tool.documentMode}</div>
                <div className={`hidden sm:block text-[10px] truncate ${targetType === 'document' ? 'text-primary-foreground/90 font-medium' : 'text-muted-foreground'}`}>
                  {isIbpsActive ? '20–100 KB JPG' : isTnpscActive ? '50–200 KB' : isCoastGuardActive ? '50–150 KB' : isWbpscActive ? '100–300 KB' : isNrbActive ? 'A4 • ≤500 KB' : t.tool.documentSub}
                </div>
              </div>
            </div>
            {targetType === 'document' && <Check className="w-3.5 h-3.5 text-white hidden sm:inline shrink-0 ml-1" />}
          </button>
        </div>
      </div>

      }
      {/* Primary Exam Preset Selector & Guidance Alert (Hidden for dedicated single-suite workflows like Indian Coast Guard & TNPSC) */}
      {!canvasFirst && !compactStudio && !focusedWorkspace && !isCoastGuardActive && !isTnpscActive && presetSelector}


      {/* ========================================================================= */}
      {/* ⚡ BATCH MODE: SIMULTANEOUS MASTER EDITING SUITE (All 10 Signs Together) */}
      {/* ========================================================================= */}
      {toolMode === 'batch' && (
        <div className="batch-studio space-y-4">


          {/* Mode Switcher Bar in Batch Mode */}
          <div className="batch-toolbar flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-card border border-border shadow-xs">
            {isCoastGuardActive ? (
              <div className="studio-mode-tabs coast-guard-mode-tabs" role="group" aria-label="Coast Guard Document Type">
                <button
                  type="button"
                  data-mode="signature"
                  data-step="01"
                  aria-pressed={targetType === 'signature' && (selectedPreset?.id === 'indian-coast-guard' || (!selectedPreset?.id?.includes('-photo') && !selectedPreset?.id?.includes('-thumb') && !selectedPreset?.id?.includes('-document')))}
                  onClick={() => selectCoastGuardSection('signature')}
                  title="Signature.jpg • 10–100 KB • editable 140×60 px canvas"
                >
                  <PenTool className="w-3.5 h-3.5 shrink-0" />
                  <span>1. Signature</span>
                </button>
                <button
                  type="button"
                  data-mode="photo"
                  data-step="02"
                  aria-pressed={targetType === 'photo' || selectedPreset?.id === 'indian-coast-guard-photo'}
                  onClick={() => selectCoastGuardSection('photo')}
                  title="Passport_Photograph.jpg • 10–100 KB • editable 350×450 px canvas"
                >
                  <Camera className="w-3.5 h-3.5 shrink-0" />
                  <span>2. Photo</span>
                </button>

                <button
                  type="button"
                  data-mode="document"
                  data-step="03"
                  aria-pressed={targetType === 'document' && selectedPreset?.id === 'indian-coast-guard-document'}
                  onClick={() => selectCoastGuardSection('document')}
                  title="Certificate.jpg • 700×990 px • 50–150 KB (Identity proof; check other fields)"
                >
                  <FileText className="w-3.5 h-3.5 shrink-0" />
                  <span>3. Document</span>
                </button>
              </div>
            ) : isTnpscActive ? (
              <div className="studio-mode-tabs tnpsc-mode-tabs" role="group" aria-label="TNPSC Document Type">
                <button
                  type="button"
                  data-mode="signature"
                  data-step="01"
                  aria-pressed={targetType === 'signature' && selectedPreset?.id === 'tnpsc'}
                  onClick={() => selectTnpscSection('signature')}
                  title="tnpsc_signature.jpg • 140×60 px • 10–20 KB (Running Cursive)"
                >
                  <PenTool className="w-3.5 h-3.5 shrink-0" />
                  <span>1. Signature</span>
                </button>
                <button
                  type="button"
                  data-mode="photo"
                  data-step="02"
                  aria-pressed={targetType === 'photo' || selectedPreset?.id === 'tnpsc-photo'}
                  onClick={() => selectTnpscSection('photo')}
                  title="tnpsc_photo.jpg • 200×230 px • 20–50 KB (Name & Date)"
                >
                  <Camera className="w-3.5 h-3.5 shrink-0" />
                  <span>2. Photo (Name & Date)</span>
                </button>
                <button
                  type="button"
                  data-mode="document"
                  data-step="03"
                  aria-pressed={targetType === 'document' && selectedPreset?.id === 'tnpsc-document'}
                  onClick={() => selectTnpscSection('document')}
                  title="tnpsc_certificate.jpg • 700×990 px • 50–200 KB (SSLC / Community / PSTM)"
                >
                  <FileText className="w-3.5 h-3.5 shrink-0" />
                  <span>3. Certificates & PSTM</span>
                </button>
              </div>
            ) : studioModeTabs && (
              <div className="studio-mode-tabs" role="group" aria-label="Studio image type">
                {(twoModeTabsOnly ? (['signature', 'photo'] as const) : (['signature', 'photo', 'document'] as const)).map((type, index) => <button key={type} type="button" data-mode={type} data-step={`0${index + 1}`} aria-pressed={targetType === type} onClick={() => switchTargetType(type)}>
                  {type === 'signature' ? <PenTool className="w-4 h-4" /> : type === 'photo' ? <Camera className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                  <span>{lang === 'hi' ? (type === 'signature' ? 'हस्ताक्षर' : type === 'photo' ? 'फोटो' : 'दस्तावेज़') : lang === 'mr' ? (type === 'signature' ? 'स्वाक्षरी' : type === 'photo' ? 'फोटो' : 'कागदपत्रे') : (type === 'signature' ? 'Signature' : type === 'photo' ? 'Photo' : 'Documents')}</span>
                  {lang === 'en' && <small className="studio-mode-description">{type === 'signature' ? 'Crop & clean' : type === 'photo' ? 'Portrait sizing' : 'Scan & compress'}</small>}
                </button>)}
              </div>
            )}
            <div className="editor-mode-toggle inline-flex items-center gap-1 p-0.5 rounded-lg bg-muted/60 border border-border shrink-0">
              <button
                type="button"
                onClick={() => setToolMode('single')}
                aria-pressed={false}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold text-muted-foreground hover:text-foreground transition cursor-pointer"
              >
                <PenTool className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>{lang === 'hi' ? 'सिंगल स्टूडियो' : lang === 'mr' ? 'सिंगल स्टुडिओ' : 'Single Studio'}</span>
              </button>
              <button
                type="button"
                onClick={() => setToolMode('batch')}
                aria-pressed={true}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold bg-primary text-primary-foreground shadow-xs cursor-pointer"
              >
                <Layers className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === 'hi' ? 'बैच एडिटर' : lang === 'mr' ? 'बॅच एडिटर' : 'Batch Editor'}</span>
                <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono font-bold bg-primary-foreground/20 text-primary-foreground">
                  {batchItems.length > 0 ? `${batchItems.length}/10` : 'Up to 10'}
                </span>
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="px-3 py-1.5 bg-primary text-primary-foreground text-xs font-semibold rounded-xl hover:opacity-95 shadow-xs transition cursor-pointer"
              >
                + Add {modeConfig.shortNoun}s
              </button>
              <button
                type="button"
                onClick={loadSampleBatchSignatures}
                className="px-3 py-1.5 bg-muted text-foreground text-xs font-medium rounded-xl hover:bg-muted/80 border border-border transition cursor-pointer"
              >
                {modeConfig.batchSampleBtn}
              </button>
              {batchItems.length > 0 && (
                <button
                  type="button"
                  onClick={clearAllSelectedFiles}
                  className="px-3 py-1.5 text-xs font-semibold text-red-500 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-xl border border-red-200 dark:border-red-900/50 transition cursor-pointer"
                >
                  Clear All
                </button>
              )}
            </div>
          </div>

          {/* 1. Universal Simultaneous Master Editing Toolbar */}
          <div className="p-5 rounded-2xl border-2 border-primary/30 bg-card shadow-sm space-y-5">

            {/* Header with status */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border/80 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-primary/15 text-primary flex items-center justify-center font-bold">
                  <SlidersHorizontal className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
                    <span>Batch Master Controls (Edit All Simultaneously)</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-primary/10 text-primary border border-primary/20">
                      Sync: Active ({batchItems.length}/10)
                    </span>
                  </h3>
                  <p className="text-[11px] text-muted-foreground">
                    Adjust dimensions, rotation, filters, and KB bounds to apply to all {batchItems.length || 0} {modeConfig.plural} in real time.
                  </p>
                </div>
              </div>

              {/* Action Buttons for Batch */}
              <div className="flex flex-wrap items-center gap-2">
                {batchItems.length > 0 && (
                  <button
                    type="button"
                    onClick={clearAllSelectedFiles}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-red-600 dark:text-red-400 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 transition"
                    title="Clear all files from batch queue"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear All Files ({batchItems.length})</span>
                  </button>
                )}

                <button
                  type="button"
                  disabled={batchItems.length === 0 || isBatchProcessing}
                  onClick={processAllBatchSignatures}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-600/25 disabled:opacity-50 transition"
                >
                  {isBatchProcessing ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Optimizing ({batchProgress.current}/{batchProgress.total})...</span>
                    </>
                  ) : (
                    <>
                      <Zap className="w-3.5 h-3.5" />
                      <span>Process All ({batchItems.length})</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={batchItems.length === 0 || isZipCreating}
                  onClick={downloadAllBatchZip}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold shadow-md shadow-primary/25 disabled:opacity-50 transition"
                >
                  {isZipCreating ? (
                    <>
                      <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                      <span>Creating ZIP...</span>
                    </>
                  ) : (
                    <>
                      <Archive className="w-3.5 h-3.5" />
                      <span>Download All as ZIP ({batchItems.length})</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <FeedbackPrompt downloaded={hasDownloaded} tool={`${targetType} batch`} />
            {/* Master Toolbar: Grid of Dimensions, Transformations & Filters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">

              {/* Feature 1: Width & Height Direct Adjuster (in Master Toolbar) */}
              <div className="p-3.5 rounded-xl bg-muted/40 border border-border space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-foreground flex items-center gap-1.5">
                    <Scaling className="w-3.5 h-3.5 text-primary" />
                    <span>Dimensions for All</span>
                  </span>
                  {/* Unit Switcher */}
                  <div className="flex rounded-md border border-border p-0.5 bg-card">
                    {(['px', 'cm', 'mm', 'in'] as UnitType[]).map((u) => (
                      <button
                        key={u}
                        type="button"
                        onClick={() => handleUnitChange(u)}
                        aria-label={`Select unit ${u}`}
                        className={`min-h-[36px] min-w-[36px] flex items-center justify-center rounded text-[11px] font-mono transition cursor-pointer ${
                          unit === u
                            ? 'bg-primary text-primary-foreground font-bold'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {u}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Width & Height Steppers */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <label htmlFor="batch-width-input" className="text-[11px] text-muted-foreground flex justify-between">
                      <span>Width ({unit})</span>
                      <span className="font-mono text-foreground font-bold">{targetWidthPx}px</span>
                    </label>
                    <div className="flex items-center border border-border rounded-lg overflow-hidden bg-background min-h-[44px]">
                      <button
                        type="button"
                        onClick={() => adjustWidth(-1)}
                        aria-label="Decrease batch width"
                        className="min-w-[44px] min-h-[44px] flex items-center justify-center hover:bg-muted font-bold text-foreground cursor-pointer"
                      >
                        -
                      </button>
                      <input
                        id="batch-width-input"
                        type="text"
                        inputMode="decimal"
                        aria-label={`Target width for all images in ${unit}`}
                        value={widthInput}
                        onChange={(e) => handleWidthChange(e.target.value)}
                        className="w-full text-center font-mono font-bold text-foreground bg-transparent focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => adjustWidth(1)}
                        aria-label="Increase batch width"
                        className="min-w-[44px] min-h-[44px] flex items-center justify-center hover:bg-muted font-bold text-foreground cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="batch-height-input" className="text-[11px] text-muted-foreground flex justify-between">
                      <span>Height ({unit})</span>
                      <span className="font-mono text-foreground font-bold">{targetHeightPx}px</span>
                    </label>
                    <div className="flex items-center border border-border rounded-lg overflow-hidden bg-background min-h-[44px]">
                      <button
                        type="button"
                        onClick={() => adjustHeight(-1)}
                        aria-label="Decrease batch height"
                        className="min-w-[44px] min-h-[44px] flex items-center justify-center hover:bg-muted font-bold text-foreground cursor-pointer"
                      >
                        -
                      </button>
                      <input
                        id="batch-height-input"
                        type="text"
                        inputMode="decimal"
                        aria-label={`Target height for all images in ${unit}`}
                        value={heightInput}
                        onChange={(e) => handleHeightChange(e.target.value)}
                        className="w-full text-center font-mono font-bold text-foreground bg-transparent focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => adjustHeight(1)}
                        aria-label="Increase batch height"
                        className="min-w-[44px] min-h-[44px] flex items-center justify-center hover:bg-muted font-bold text-foreground cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {/* Target File Bounds (Min-Max KB) */}
                <div className="flex items-center justify-between pt-1 border-t border-border/50 text-[11px]">
                  <span className="text-muted-foreground font-medium">Target Size Range:</span>
                  <div className="flex items-center gap-1.5 font-mono font-bold text-primary">
                    <span>{minKb} KB</span>
                    <span>–</span>
                    <span>{maxKb} KB</span>
                  </div>
                </div>
              </div>

              {/* Feature 2: Rotate & Flip All Together */}
              <div className="p-3.5 rounded-xl bg-muted/40 border border-border space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-foreground">Rotate &amp; Flip All</span>
                    <span className="text-[10px] font-mono text-primary font-bold">{rotation}°</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleBatchRotateAll(-90)}
                      className="flex-1 flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-card border border-border hover:bg-muted font-medium transition"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>-90° All</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleBatchRotateAll(90)}
                      className="flex-1 flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-card border border-border hover:bg-muted font-medium transition"
                    >
                      <RotateCw className="w-3.5 h-3.5" />
                      <span>+90° All</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleBatchFlipHAll}
                      className={`px-2.5 py-1.5 rounded-lg border transition ${
                        flipH ? 'bg-primary text-primary-foreground border-primary font-bold' : 'bg-card border-border hover:bg-muted'
                      }`}
                      title="Flip All Horizontally"
                    >
                      <FlipHorizontal className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleBatchFlipVAll}
                      className={`px-2.5 py-1.5 rounded-lg border transition ${
                        flipV ? 'bg-primary text-primary-foreground border-primary font-bold' : 'bg-card border-border hover:bg-muted'
                      }`}
                      title="Flip All Vertically"
                    >
                      <FlipVertical className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1 border-t border-border/50 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setLockAspect(!lockAspect)}
                    className="text-primary hover:underline font-medium flex items-center gap-1"
                  >
                    {lockAspect ? <Lock className="w-3 h-3" /> : <Unlock className="w-3 h-3" />}
                    <span>{lockAspect ? 'Aspect Ratio Locked' : 'Free Ratio'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleBatchResetAllEdits}
                    className="text-muted-foreground hover:text-foreground font-medium"
                  >
                    Reset Rotations
                  </button>
                </div>
              </div>

              {/* Feature 3: Paper Cleaner & B&W Filters for All */}
              <div className="p-3.5 rounded-xl bg-muted/40 border border-border space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="font-bold text-foreground">Filters for All</span>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="flex items-center justify-between p-2 rounded-lg bg-card border border-border cursor-pointer hover:bg-muted/50 transition">
                      <span className="font-medium text-[11px] text-foreground">Clean Shadows</span>
                      <input
                        type="checkbox"
                        checked={filters.cleanPaper}
                        onChange={(e) => setFilters({ ...filters, cleanPaper: e.target.checked })}
                        className="w-3.5 h-3.5 rounded text-primary focus:ring-primary"
                      />
                    </label>

                    <label className="flex items-center justify-between p-2 rounded-lg bg-card border border-border cursor-pointer hover:bg-muted/50 transition">
                      <span className="font-medium text-[11px] text-foreground">Pure B&amp; W</span>
                      <input
                        type="checkbox"
                        checked={filters.blackAndWhite}
                        onChange={(e) => setFilters({ ...filters, blackAndWhite: e.target.checked })}
                        className="w-3.5 h-3.5 rounded text-primary focus:ring-primary"
                      />
                    </label>
                  </div>
                </div>

                <div className="space-y-1 pt-1 border-t border-border/50">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-muted-foreground font-medium">Batch Contrast Booster:</span>
                    <span className="font-mono text-primary font-bold">{filters.contrast}%</span>
                  </div>
                  <input
                    type="range"
                    min="-30"
                    max="40"
                    value={filters.contrast}
                    onChange={(e) => setFilters({ ...filters, contrast: parseInt(e.target.value, 10) })}
                    className="w-full accent-primary h-1.5 bg-muted rounded-lg cursor-pointer"
                  />
                </div>
              </div>

            </div>

          </div>

          {/* 3. Empty State in Batch Mode */}
          {batchItems.length === 0 && (
            <div className="p-10 text-center rounded-2xl bg-muted/20 border-2 border-dashed border-border space-y-4">
              <FolderArchive className="w-12 h-12 text-muted-foreground/40 mx-auto" />
              <div className="space-y-1">
                <p className="font-bold text-base text-foreground">{modeConfig.batchEmptyTitle}</p>
                <p className="text-xs text-muted-foreground max-w-md mx-auto leading-relaxed">
                  {modeConfig.batchEmptyDesc}
                </p>
              </div>
              <div className="flex justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold shadow-md shadow-primary/25"
                >
                  {modeConfig.batchSelectBtn}
                </button>
                <button
                  type="button"
                  onClick={loadSampleBatchSignatures}
                  className="px-4 py-2.5 rounded-xl bg-card border border-border text-foreground hover:bg-muted text-xs font-semibold"
                >
                  {modeConfig.batchSampleBtn}
                </button>
              </div>
            </div>
          )}

          {/* 4. Interactive Multi-Canvas Matrix (All 10 Signatures Edited Live Side-by-Side) */}
          {batchItems.length > 0 && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs px-1 text-muted-foreground">
                <div className="flex items-center gap-2 font-bold text-foreground">
                  <span>Live Canvases ({batchItems.length} of 10 max)</span>
                  <span className="text-[11px] font-normal text-muted-foreground">
                    • Target: <strong className="text-foreground">{targetWidthPx} × {targetHeightPx} px</strong> ({minKb}–{maxKb} KB)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={clearAllSelectedFiles}
                  className="text-red-500 hover:text-red-600 font-semibold flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Clear All</span>
                </button>
              </div>

              {/* Grid of All Signature Canvases */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {batchItems.map((item, index) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl border border-border bg-card shadow-xs flex flex-col justify-between space-y-3 hover:border-primary/50 transition group"
                  >
                    <div className="space-y-3">

                      {/* Card Header: Index, Filename, Remove */}
                      <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <span className="w-5 h-5 rounded-full bg-primary/15 text-primary flex items-center justify-center font-mono font-bold text-[10px] shrink-0">
                            {index + 1}
                          </span>
                          <span className="text-xs font-bold text-foreground truncate" title={item.fileName}>
                            {item.fileName}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeBatchItem(item.id)}
                          className="text-muted-foreground hover:text-red-500 p-1 rounded transition"
                          title={`Remove ${modeConfig.shortNoun.toLowerCase()} from batch`}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Live Processed Output Canvas Preview */}
                      <div className="p-3 rounded-xl bg-muted/40 border border-border flex items-center justify-center min-h-[110px] relative overflow-hidden">
                        {item.resultDataUrl ? (
                          <img
                            src={item.resultDataUrl}
                            alt={item.fileName}
                            className="max-h-20 max-w-full object-contain rounded shadow-xs border border-border/40 bg-white"
                          />
                        ) : (
                          <img
                            src={item.image.src}
                            alt={item.fileName}
                            className="max-h-20 max-w-full object-contain rounded opacity-60"
                          />
                        )}
                      </div>

                      {/* Size & Compliance Status Badge */}
                      <div className="flex items-center justify-between p-2 rounded-lg bg-muted/30 border border-border text-[11px]">
                        <div className="space-y-0.5">
                          <div className="text-[9px] uppercase font-bold text-muted-foreground">Output Size</div>
                          <div className="font-mono font-bold text-foreground">
                            {item.resultSizeKb ? `${item.resultSizeKb} KB` : 'Pending'}
                          </div>
                        </div>

                        <div>
                          {item.status === 'done' ? (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                              <CheckCircle2 className="w-3 h-3" />
                              {item.withinBounds ? 'Valid (In-Bounds)' : 'Processed'}
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-muted text-muted-foreground border border-border">
                              <Clock className="w-3 h-3" />
                              Ready
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Individual Override Controls (For this specific signature) */}
                      <div className="flex items-center justify-between gap-1 text-xs pt-1 border-t border-border/50">
                        <span className="text-[10px] text-muted-foreground font-medium">Fine-tune:</span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleRotateSingleBatchItem(item.id, 90)}
                            className="p-1 rounded bg-muted/50 hover:bg-muted text-foreground border border-border"
                            title="Rotate this image +90°"
                          >
                            <RotateCw className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleFlipSingleBatchItem(item.id, 'h')}
                            className="p-1 rounded bg-muted/50 hover:bg-muted text-foreground border border-border"
                            title="Flip this image horizontally"
                          >
                            <FlipHorizontal className="w-3 h-3" />
                          </button>
                          <button
                            type="button"
                            onClick={() => loadBatchItemToSingleEditor(item)}
                            className="flex items-center gap-1 px-2 py-1 rounded bg-muted/50 hover:bg-muted text-foreground border border-border text-[10px] font-medium"
                            title="Open in Single Cropper Studio"
                          >
                            <Maximize className="w-3 h-3 text-primary" />
                            <span>Crop</span>
                          </button>
                        </div>
                      </div>

                    </div>

                    {/* Download Button for this item */}
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => downloadSingleBatchItem(item)}
                        className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-primary text-primary-foreground text-xs font-bold shadow-xs hover:opacity-95 transition"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download #{index + 1} ({item.resultSizeKb || 0} KB)</span>
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      )}

      {/* ========================================================================= */}
      {/* 🎨 SINGLE SIGNATURE STUDIO (Cropper & Fine Tuning) */}
      {/* ========================================================================= */}
      {/* ========================================================================= */}
      {/* 🎨 UNIFIED SINGLE SIGNATURE STUDIO (Canvas Studio + Enlarged Live Preview) */}
      {/* ========================================================================= */}
      {toolMode === 'single' && (
        <div className="space-y-3.5 scroll-mt-24" id="studio-container" data-studio-container>

          {quickPresets && quickPresets.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-card/80 px-3 py-2.5 shadow-xs" role="tablist" aria-label="Switch document type">
              <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mr-1">Document:</span>
              {quickPresets.map((item) => {
                const isActive = selectedPreset?.id === item.presetId;
                return (
                  <button
                    key={item.presetId}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      const matched = findPresetByKey(item.presetId);
                      if (matched) {
                        applyPreset({ ...matched, targetType: presetMode(matched) });
                      }
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition border cursor-pointer ${
                      isActive
                        ? 'bg-primary text-primary-foreground border-primary shadow-xs'
                        : 'bg-background text-foreground border-border hover:border-primary/50 hover:bg-muted/40'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* 3-Step Guided Workflow Bar */}
          {!compactStudio && !isCoastGuardActive && !isTnpscActive && <StepIndicator
            hasImage={!!sourceImage}
            isProcessed={!!processedResult}
            targetType={targetType}
          />}

          {/* Top Bar: Active Preset One-Line Banner with Change Preset */}
          {!compactStudio && !isCoastGuardActive && !isTnpscActive && <PresetBanner
            selectedPreset={selectedPreset}
            targetWidthPx={targetWidthPx}
            targetHeightPx={targetHeightPx}
            minKb={minKb}
            maxKb={maxKb}
            dpi={dpi}
            hasSourceImage={!!sourceImage}
            targetType={targetType}
            onChangePresetClick={() => {
              setIsExamDropdownOpen((open) => !open);
              comboboxRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            onClearClick={clearAllSelectedFiles}
            onToast={addToast}
          />}

          {/* Main Studio 2-Column Grid: Left Column (Cropper & Filters) + Right Column (Live Preview & Custom Inputs) */}
          <div className="studio-grid grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

            {/* Left Column: Interactive Crop Area & Enhancements (7 Cols) */}
            <div className="studio-editor lg:col-span-7 space-y-5">

              {/* Card 1: Interactive Cropper Canvas */}
              <div className="studio-source-card bg-card border border-border rounded-2xl p-2.5 sm:p-5 shadow-xs space-y-4">

                {/* ⚓ INDIAN COAST GUARD (CGEPT) CANVAS HEADER & SPEC STATUS */}
                {isCoastGuardActive && (
                  <div className="space-y-2 relative">
                    {/* Compact Header: Portal badge, Authority link, Other Exams */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border/50 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-lg bg-primary/15 text-primary flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs">
                          ⚓
                        </span>
                        <span className="text-xs sm:text-sm font-extrabold text-foreground tracking-tight">
                          Indian Coast Guard (CGEPT) Tool Suite
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 hidden sm:inline">
                          01/2027 & 02/2027
                        </span>
                      </div>

                      <div className="flex items-center gap-2 flex-wrap">
                        <a
                          href="https://cgept.parikshasaarthi.in/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 px-2.5 py-1 rounded-full border border-emerald-500/30 transition shadow-2xs"
                          title="Official CGEPT Recruitment & Upload Guidelines Portal"
                        >
                          <span>CGEPT recruitment portal</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        <button
                          type="button"
                          onClick={() => setIsExamDropdownOpen((open) => !open)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground bg-card hover:bg-muted px-2.5 py-1 rounded-full border border-border transition cursor-pointer"
                          title="Switch to another exam or job preset"
                        >
                          <Search className="w-3 h-3 text-primary" />
                          <span>Other Exams</span>
                          {isExamDropdownOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                        </button>
                      </div>
                    </div>

                    {/* Floating Dropdown Popover for Other Exams */}
                    {isExamDropdownOpen && (
                      <div className="relative z-40">
                        <div className="absolute top-1 left-0 right-0 z-50 shadow-2xl animate-in fade-in slide-in-from-top-1 duration-150">
                          {renderExamDropdownPopover()}
                        </div>
                      </div>
                    )}

                    {/* Compact Requirement & Target Filename Indicator */}
                    <div className="p-2.5 rounded-xl bg-amber-500/10 dark:bg-amber-950/30 border border-amber-500/30 text-xs text-amber-950 dark:text-amber-200 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-sm shrink-0">⚠️</span>
                        <span className="text-[11px] leading-tight">
                          {targetType === 'photo' || selectedPreset?.id === 'indian-coast-guard-photo' ? (
                            <span>Recent colour front portrait on a light background. Complete <strong>live capture separately in the portal</strong>. Saved as <strong>Passport_Photograph.jpg</strong>.</span>
                          ) : targetType === 'signature' ? (
                            <span>Keep your scanned signature clear and complete. Saved as <strong>Signature.jpg</strong>.</span>
                          ) : selectedPreset?.id === 'indian-coast-guard-document' ? (
                            <span><strong>Original</strong> identity-proof scan: 50–150 KB. Check other document fields separately. Convenience filename: <strong>Certificate.jpg</strong>.</span>
                          ) : (
                            <span><strong>Legacy preset:</strong> thumb-image upload is not listed in the reviewed 2027 instructions. Saved as <strong>Thumb_Impression.jpg</strong>.</span>
                          )}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0 text-[10px] font-mono font-bold">
                        <span className="bg-amber-500/20 px-2 py-0.5 rounded">
                          {targetType === 'photo' || selectedPreset?.id === 'indian-coast-guard-photo'
                            ? 'Default 350×450 px • 10–100 KB'
                            : targetType === 'signature'
                            ? 'Default 140×60 px • 10–100 KB'
                            : selectedPreset?.id === 'indian-coast-guard-document'
                            ? 'Default 700×990 px • 50–150 KB'
                            : '240×240 px • 10–50 KB'}
                        </span>
                        <span className="bg-black/10 dark:bg-white/10 px-2 py-0.5 rounded">
                          {targetType === 'photo' || selectedPreset?.id === 'indian-coast-guard-photo'
                            ? 'Passport_Photograph.jpg'
                            : targetType === 'signature'
                            ? 'Signature.jpg'
                            : selectedPreset?.id === 'indian-coast-guard-document'
                            ? 'Certificate.jpg'
                            : 'Thumb_Impression.jpg'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 🏛️ TNPSC (TAMIL NADU PSC) CANVAS HEADER & SPEC STATUS */}
                {isTnpscActive && (
                  <div className="space-y-2 relative">
                    {/* Compact Header: Portal badge, Authority link, Other Exams */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border/50 text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-lg bg-primary/15 text-primary flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs">
                          🏛️
                        </span>
                        <span className="text-xs sm:text-sm font-extrabold text-foreground tracking-tight">
                          TNPSC (Group 1, 2, 4, VAO &amp; OTR) Tool Suite
                        </span>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 hidden sm:inline">
                          Official OTR
                        </span>
                      </div>

                      <div className="flex items-center gap-2 flex-wrap">
                        <a
                          href="https://apply.tnpscexams.in"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-500/10 hover:bg-emerald-500/20 px-2.5 py-1 rounded-full border border-emerald-500/30 transition shadow-2xs"
                          title="Official TNPSC Online Portal (apply.tnpscexams.in)"
                        >
                          <span>apply.tnpscexams.in</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                        <button
                          type="button"
                          onClick={() => setIsExamDropdownOpen((open) => !open)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground bg-card hover:bg-muted px-2.5 py-1 rounded-full border border-border transition cursor-pointer"
                          title="Switch to another exam or job preset"
                        >
                          <Search className="w-3 h-3 text-primary" />
                          <span>Other Exams</span>
                          {isExamDropdownOpen ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                        </button>
                      </div>
                    </div>

                    {/* Floating Dropdown Popover for Other Exams */}
                    {isExamDropdownOpen && (
                      <div className="relative z-40">
                        <div className="absolute top-1 left-0 right-0 z-50 shadow-2xl animate-in fade-in slide-in-from-top-1 duration-150">
                          {renderExamDropdownPopover()}
                        </div>
                      </div>
                    )}

                    {/* Compact Requirement & Target Filename Indicator */}
                    <div className="p-2.5 rounded-xl bg-amber-500/10 dark:bg-amber-950/30 border border-amber-500/30 text-xs text-amber-950 dark:text-amber-200 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-sm shrink-0">⚠️</span>
                        <span className="text-[11px] leading-tight">
                          {targetType === 'photo' || selectedPreset?.id === 'tnpsc-photo' ? (
                            <span>Candidate <strong>Name &amp; Date of Photo (DOP)</strong> must be printed in white box at bottom (Clause 3). Auto-saved as <strong>tnpsc_photo.jpg</strong>.</span>
                          ) : targetType === 'signature' ? (
                            <span>Natural <strong>running cursive handwriting</strong> only (BLOCK/CAPITAL letters strictly disqualified). Auto-saved as <strong>tnpsc_signature.jpg</strong>.</span>
                          ) : (
                            <span>SSLC / Community / PSTM certificates strictly <strong>50–200 KB</strong> in JPG or PDF. Auto-saved as <strong>tnpsc_certificate.jpg</strong>.</span>
                          )}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0 text-[10px] font-mono font-bold">
                        <span className="bg-amber-500/20 px-2 py-0.5 rounded">
                          {targetType === 'photo' || selectedPreset?.id === 'tnpsc-photo'
                            ? '200×230 px • 20–50 KB'
                            : targetType === 'signature'
                            ? '140×60 px • 10–20 KB'
                            : '700×990 px • 50–200 KB'}
                        </span>
                        <span className="bg-black/10 dark:bg-white/10 px-2 py-0.5 rounded">
                          {targetType === 'photo' || selectedPreset?.id === 'tnpsc-photo'
                            ? 'tnpsc_photo.jpg'
                            : targetType === 'signature'
                            ? 'tnpsc_signature.jpg'
                            : 'tnpsc_certificate.jpg'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

        {isWbpscActive && (
          <div className="p-3 rounded-xl bg-primary/5 border border-primary/20 space-y-2">
            <p className="text-sm font-semibold">WBPSC image preparation</p>
            <p className="text-xs text-muted-foreground">These are editable defaults. Match the pixels, KB limits and ink instructions shown in your active application before exporting.</p>
            <div className="flex flex-wrap gap-2">
              <button type="button" onClick={() => selectWbpscSection('signature')} className="min-h-11 rounded-lg border border-border px-3 text-xs font-semibold hover:bg-muted">Signature default: 140 x 60 px / 10-20 KB</button>
              <button type="button" onClick={() => selectWbpscSection('photo')} className="min-h-11 rounded-lg border border-border px-3 text-xs font-semibold hover:bg-muted">Photo default: 138 x 177 px / 20-100 KB</button>
            </div>
          </div>
        )}

                <div className="studio-meta-bar studio-inline-controls flex flex-wrap items-center justify-between gap-2 border-b border-border/50 pb-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    {/* Image type and editing mode share one compact toolbar (exact same size as main page canvas tool) */}
                    {isCoastGuardActive ? (
                      <div className="studio-mode-tabs coast-guard-mode-tabs" role="group" aria-label="Coast Guard Document Type">
                        <button
                          type="button"
                          data-mode="signature"
                          data-step="01"
                          aria-pressed={targetType === 'signature' && (selectedPreset?.id === 'indian-coast-guard' || (!selectedPreset?.id?.includes('-photo') && !selectedPreset?.id?.includes('-thumb') && !selectedPreset?.id?.includes('-document')))}
                          onClick={() => selectCoastGuardSection('signature')}
                          title="Signature.jpg • 10–100 KB • editable 140×60 px canvas"
                        >
                          <PenTool className="w-3.5 h-3.5 shrink-0" />
                          <span>1. Signature</span>
                        </button>
                        <button
                          type="button"
                          data-mode="photo"
                          data-step="02"
                          aria-pressed={targetType === 'photo' || selectedPreset?.id === 'indian-coast-guard-photo'}
                          onClick={() => selectCoastGuardSection('photo')}
                          title="Passport_Photograph.jpg • 10–100 KB • editable 350×450 px canvas"
                        >
                          <Camera className="w-3.5 h-3.5 shrink-0" />
                          <span>2. Photo</span>
                        </button>

                        <button
                          type="button"
                          data-mode="document"
                          data-step="03"
                          aria-pressed={targetType === 'document' && selectedPreset?.id === 'indian-coast-guard-document'}
                          onClick={() => selectCoastGuardSection('document')}
                          title="Certificate.jpg • 700×990 px • 50–150 KB (Identity proof; check other fields)"
                        >
                          <FileText className="w-3.5 h-3.5 shrink-0" />
                          <span>3. Document</span>
                        </button>
                      </div>
                    ) : isTnpscActive ? (
                      <div className="studio-mode-tabs tnpsc-mode-tabs" role="group" aria-label="TNPSC Document Type">
                        <button
                          type="button"
                          data-mode="signature"
                          data-step="01"
                          aria-pressed={targetType === 'signature' && selectedPreset?.id === 'tnpsc'}
                          onClick={() => selectTnpscSection('signature')}
                          title="tnpsc_signature.jpg • 140×60 px • 10–20 KB (Running Cursive)"
                        >
                          <PenTool className="w-3.5 h-3.5 shrink-0" />
                          <span>1. Signature</span>
                        </button>
                        <button
                          type="button"
                          data-mode="photo"
                          data-step="02"
                          aria-pressed={targetType === 'photo' || selectedPreset?.id === 'tnpsc-photo'}
                          onClick={() => selectTnpscSection('photo')}
                          title="tnpsc_photo.jpg • 200×230 px • 20–50 KB (Name & Date)"
                        >
                          <Camera className="w-3.5 h-3.5 shrink-0" />
                          <span>2. Photo (Name & Date)</span>
                        </button>
                        <button
                          type="button"
                          data-mode="document"
                          data-step="03"
                          aria-pressed={targetType === 'document' && selectedPreset?.id === 'tnpsc-document'}
                          onClick={() => selectTnpscSection('document')}
                          title="tnpsc_certificate.jpg • 700×990 px • 50–200 KB (SSLC / Community / PSTM)"
                        >
                          <FileText className="w-3.5 h-3.5 shrink-0" />
                          <span>3. Certificates & PSTM</span>
                        </button>
                      </div>
                    ) : studioModeTabs && (
                      <div className="studio-mode-tabs" role="group" aria-label="Studio image type">
                        {(twoModeTabsOnly ? (['signature', 'photo'] as const) : (['signature', 'photo', 'document'] as const)).map((type, index) => <button key={type} type="button" data-mode={type} data-step={`0${index + 1}`} aria-pressed={targetType === type} onClick={() => switchTargetType(type)}>
                          {type === 'signature' ? <PenTool className="w-4 h-4" /> : type === 'photo' ? <Camera className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                          <span>{lang === 'hi' ? (type === 'signature' ? 'हस्ताक्षर' : type === 'photo' ? 'फोटो' : 'दस्तावेज़') : lang === 'mr' ? (type === 'signature' ? 'स्वाक्षरी' : type === 'photo' ? 'फोटो' : 'कागदपत्रे') : (type === 'signature' ? 'Signature' : type === 'photo' ? 'Photo' : 'Documents')}</span>
                          {lang === 'en' && <small className="studio-mode-description">{type === 'signature' ? 'Crop & clean' : type === 'photo' ? 'Portrait sizing' : 'Scan & compress'}</small>}
                        </button>)}
                      </div>
                    )}
                    <div className="editor-mode-toggle inline-flex items-center gap-1 p-0.5 rounded-lg bg-muted/60 border border-border shrink-0">
                      <button
                        type="button"
                        onClick={() => setToolMode('single')}
                        aria-pressed={toolMode === 'single'}
                        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                          toolMode === 'single'
                            ? 'bg-card text-foreground shadow-xs border border-border font-bold'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        <PenTool className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span>{lang === 'hi' ? 'सिंगल स्टूडियो' : lang === 'mr' ? 'सिंगल स्टुडिओ' : 'Single Studio'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setToolMode('batch')}
                        aria-pressed={false}
                        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition cursor-pointer text-muted-foreground hover:text-foreground`}
                      >
                        <Layers className="w-3.5 h-3.5 shrink-0" />
                        <span>{lang === 'hi' ? 'बैच एडिटर' : lang === 'mr' ? 'बॅच एडिटर' : 'Batch Editor'}</span>
                        <span className="px-1.5 py-0.2 rounded-full text-[10px] font-mono font-bold bg-muted text-muted-foreground">
                          {batchItems.length > 0 ? `${batchItems.length}/10` : 'Up to 10'}
                        </span>
                      </button>
                    </div>

                    <div className="canvas-title flex items-center gap-2 pl-1 border-l border-border/60">
                      <span className="text-xs font-bold uppercase tracking-wider text-foreground flex items-center gap-1.5">
                        <Maximize className="w-4 h-4 text-primary" />
                        Interactive Studio Canvas ({modeConfig.shortNoun}):
                      </span>
                      {sourceImage && (
                        <span className="text-xs text-muted-foreground font-mono">
                          ({sourceDimensions.width} × {sourceDimensions.height} px)
                        </span>
                      )}
                    </div>
                  </div>

                  {sourceImage && (
                    <div className="flex items-center gap-1 text-xs">
                      <button
                        type="button"
                        onClick={() => setCropperZoom((prev) => Math.max(0.6, Number((prev - 0.2).toFixed(1))))}
                        className="p-1.5 rounded-lg border border-border bg-card hover:bg-muted text-foreground transition cursor-pointer"
                        title="Zoom Out Canvas"
                      >
                        <ZoomOut className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-mono text-[11px] font-bold px-1.5 text-muted-foreground">
                        {Math.round(cropperZoom * 100)}%
                      </span>
                      <button
                        type="button"
                        onClick={() => setCropperZoom((prev) => Math.min(2.5, Number((prev + 0.2).toFixed(1))))}
                        className="p-1.5 rounded-lg border border-border bg-card hover:bg-muted text-foreground transition cursor-pointer"
                        title="Zoom In Canvas"
                      >
                        <ZoomIn className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setCropperZoom(1)}
                        className="px-2 py-1 rounded-lg border border-border bg-card hover:bg-muted text-[10px] font-bold text-muted-foreground transition ml-0.5 cursor-pointer"
                      >
                        Fit View
                      </button>
                    </div>
                  )}
                </div>

                {focusedWorkspace && <WorkspacePresetPicker presets={workspacePresets} allPresets={ALL_COMBINED_PRESETS} selected={selectedPreset} mode={targetType} width={targetWidthPx} height={targetHeightPx} minKb={minKb} maxKb={maxKb} onSelect={preset => applyPreset({ ...preset, targetType: presetMode(preset) })} />}
                {focusedWorkspace && <p className="mobile-studio-hint">{sourceImage ? "Resized automatically. Adjust the crop if needed, then preview and download." : "Choose your file type and preset, then upload. Resizing is automatic."}</p>}

                {/* Selection Criteria Quick Bar (Auto-Fit, Aspect Ratios & Margins) */}
                <div className="crop-options p-2.5 rounded-xl bg-muted/30 border border-border/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {/* Smart Auto-Fit Button */}
                    <button
                      type="button"
                      onClick={handleAutoFit}
                      disabled={!sourceImage}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground font-bold shadow-xs hover:opacity-95 active:scale-95 transition disabled:opacity-40 cursor-pointer"
                      title={modeConfig.autoFitTitle}
                    >
                      {targetType === 'photo' ? (
                        <User className="w-3.5 h-3.5 text-primary-foreground" />
                      ) : targetType === 'document' ? (
                        <Maximize2 className="w-3.5 h-3.5 text-primary-foreground" />
                      ) : (
                        <Wand2 className="w-3.5 h-3.5 text-primary-foreground" />
                      )}
                      <span>{modeConfig.autoFitBtn}</span>
                    </button>

                    {/* Quick Aspect Ratio Chips */}
                    <div className="hidden sm:flex items-center gap-1 pl-1 border-l border-border/60">
                      <span className="text-[10px] uppercase font-bold text-muted-foreground">Ratio:</span>
                      <button
                        type="button"
                        onClick={() => applyAspectPreset(selectedPreset ? selectedPreset.aspectRatio : targetWidthPx / targetHeightPx)}
                        className={`ratio-btn px-2 py-1 rounded-md text-[11px] font-medium transition cursor-pointer ${
                          lockAspect && !modeConfig.ratios.some(item => item.ratio !== 'free' && Math.abs(crop.width / crop.height - Number(item.ratio)) < 0.01)
                            ? 'bg-primary text-primary-foreground font-bold border border-primary shadow-xs'
                            : 'bg-card text-slate-800 dark:text-slate-200 border border-border hover:bg-muted font-medium'
                        }`}
                        data-ratio="default"
                      >
                        {selectedPreset?.shortCode || 'Preset'}
                      </button>
                      {modeConfig.ratios.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => applyAspectPreset(item.ratio)}
                          className={`ratio-btn px-2 py-1 rounded-md text-[11px] font-medium transition cursor-pointer ${
                            (item.ratio === 'free' && !lockAspect) || (item.ratio !== 'free' && lockAspect && Math.abs(crop.width / crop.height - Number(item.ratio)) < 0.01)
                              ? 'bg-primary text-primary-foreground font-bold border border-primary shadow-xs'
                              : 'bg-card text-slate-800 dark:text-slate-200 border border-border hover:bg-muted font-medium'
                          }`}
                          data-ratio={item.label}
                          title={item.title}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Margin Padding Chips — hidden on mobile to prevent overflow */}
                  <div className="hidden sm:flex items-center gap-1">
                    <span className="text-[10px] uppercase font-bold text-muted-foreground">Margin:</span>
                    <button
                      type="button"
                      onClick={() => applyMarginPreset(0.9)}
                      disabled={!sourceImage}
                      className="px-2 py-1 rounded-md text-[11px] font-medium bg-card hover:bg-muted text-foreground border border-border transition disabled:opacity-40 cursor-pointer"
                      title={targetType === 'photo' ? "Tight crop on face" : targetType === 'document' ? "Tight crop on text" : "Contract crop tighter"}
                    >
                      Tight
                    </button>
                    <button
                      type="button"
                      onClick={() => applyMarginPreset(1.15)}
                      disabled={!sourceImage}
                      className="px-2 py-1 rounded-md text-[11px] font-medium bg-card hover:bg-muted text-foreground border border-border transition disabled:opacity-40 cursor-pointer"
                      title={targetType === 'photo' ? "Standard passport head-and-shoulder margin" : targetType === 'document' ? "Standard document margin" : "Add balanced breathing room (Prevents edge collision)"}
                    >
                      Balanced
                    </button>
                    <button
                      type="button"
                      onClick={() => applyMarginPreset(1.3)}
                      disabled={!sourceImage}
                      className="px-2 py-1 rounded-md text-[11px] font-medium bg-card hover:bg-muted text-foreground border border-border transition disabled:opacity-40 cursor-pointer"
                      title={targetType === 'photo' ? "Include extra background width" : targetType === 'document' ? "Include full certificate outer borders" : "Expand margin wide"}
                    >
                      Wide
                    </button>
                  </div>
                </div>

                {/* Dynamic Block-Capital Scrutiny Failure Check Banner */}
                {/* CTET Dual-Language Strategic Scoring Insight */}
                {(selectedPreset?.id === 'ctet-exam' || selectedPreset?.id === 'ctet-photo') && showCtetStrategyTip && (
                  <div className="p-3.5 rounded-xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/30 text-amber-950 dark:text-amber-200 text-xs flex items-start justify-between gap-3 shadow-2xs">
                    <div className="flex items-start gap-2.5">
                      <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <div className="font-bold text-[11px] text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                          <span>CTET Strategic Scoring Tip: Language 1 vs Language 2</span>
                          <span className="px-1.5 py-0.2 rounded-full text-[9px] font-mono bg-amber-500/20 text-amber-800 dark:text-amber-200 uppercase font-bold">+10–15 Marks</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground leading-relaxed">
                          Selecting your strongest native tongue (e.g. Hindi or Regional Language) as <strong>Language 1</strong> unlocks 2 straightforward prose comprehension passages instead of complex poetry analysis required under Language 2, boosting marks significantly.
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowCtetStrategyTip(false)}
                      className="text-muted-foreground hover:text-foreground p-1 rounded-md hover:bg-muted/50 cursor-pointer shrink-0"
                      title="Dismiss tip"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Cropper Container Stage or Embedded Dropzone */}
                <div
                  id="crop-workspace"
                  role="region"
                  aria-label={`${modeConfig.noun} upload and crop canvas`}
                  className="scroll-mt-24 relative overflow-hidden rounded-xl bg-muted/40 border border-border select-none min-h-[320px] sm:min-h-[400px] flex items-center justify-center p-1.5 sm:p-3"
                >
                  {sourceImage ? (
                    <div
                      ref={containerRef}
                      onPointerMove={handleContainerPointerMove}
                      onPointerUp={handleContainerPointerUp}
                      className="w-full h-full flex items-center justify-center cursor-crosshair touch-none select-none"
                      style={{
                        touchAction: 'none',
                        cursor: isDraggingCrop
                          ? activeHandle === 'move'
                            ? 'grabbing'
                            : activeHandle === 'nw' || activeHandle === 'se'
                            ? 'nwse-resize'
                            : activeHandle === 'ne' || activeHandle === 'sw'
                            ? 'nesw-resize'
                            : activeHandle === 'n' || activeHandle === 's'
                            ? 'ns-resize'
                            : activeHandle === 'e' || activeHandle === 'w'
                            ? 'ew-resize'
                            : 'crosshair'
                          : 'crosshair'
                      }}
                    >
                      <div
                        ref={imageWrapperRef}
                        className="relative inline-block max-w-full max-h-[500px]"
                        style={{
                          transform: `scale(${cropperZoom})`,
                          transformOrigin: 'center',
                          transition: 'transform 0.15s ease-out'
                        }}
                      >
                        <img
                          id="source-image"
                          src={sourceImage.src}
                          alt={`Source ${modeConfig.noun}`}
                          draggable={false}
                          style={{
                            transform: `rotate(${rotation}deg) scaleX(${flipH ? -1 : 1}) scaleY(${flipV ? -1 : 1})`,
                            maxHeight: 'min(480px, 60vh)',
                            maxWidth: '100%',
                            width: 'auto',
                            height: 'auto',
                            display: 'block'
                          }}
                          className="max-w-full rounded shadow-xs pointer-events-none object-contain"
                        />

                        {/* Crop Overlay Box with 8-Point Resize Handles (Unified Pointer Events + touch-action: none) */}
                        <div
                          role="region"
                          tabIndex={0}
                          aria-label="Crop selection box. Drag on screen or use arrow keys to adjust."
                          onKeyDown={(e) => {
                            const step = e.shiftKey ? 12 : 3;
                            if (e.key === 'ArrowLeft') {
                              e.preventDefault();
                              setCrop((prev) => ({ ...prev, x: Math.max(0, prev.x - step) }));
                            } else if (e.key === 'ArrowRight') {
                              e.preventDefault();
                              setCrop((prev) => ({ ...prev, x: Math.min(Math.max(0, naturalW - prev.width), prev.x + step) }));
                            } else if (e.key === 'ArrowUp') {
                              e.preventDefault();
                              setCrop((prev) => ({ ...prev, y: Math.max(0, prev.y - step) }));
                            } else if (e.key === 'ArrowDown') {
                              e.preventDefault();
                              setCrop((prev) => ({ ...prev, y: Math.min(Math.max(0, naturalH - prev.height), prev.y + step) }));
                            }
                          }}
                          onPointerDown={(e) => handleCropPointerDown(e, 'move')}
                          style={{
                            left: `${(crop.x / naturalW) * 100}%`,
                            top: `${(crop.y / naturalH) * 100}%`,
                            width: `${(crop.width / naturalW) * 100}%`,
                            height: `${(crop.height / naturalH) * 100}%`,
                            cursor: isDraggingCrop ? 'grabbing' : 'grab',
                            touchAction: 'none'
                          }}
                          className="absolute border-2 border-primary bg-primary/10 shadow-2xl backdrop-contrast-125 group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary touch-none select-none"
                        >
                          {/* Grid lines inside crop box */}
                          <div className="w-full h-full grid grid-cols-3 grid-rows-3 pointer-events-none opacity-40">
                            <div className="border-r border-b border-primary/50"></div>
                            <div className="border-r border-b border-primary/50"></div>
                            <div className="border-b border-primary/50"></div>
                            <div className="border-r border-b border-primary/50"></div>
                            <div className="border-r border-b border-primary/50"></div>
                            <div className="border-b border-primary/50"></div>
                            <div className="border-r border-b border-primary/50"></div>
                            <div className="border-r border-b border-primary/50"></div>
                            <div></div>
                          </div>

                          {/* Face Guideline Overlay for Photo Mode */}
                          {targetType === 'photo' && showFaceGuide && (
                            <div className="absolute inset-0 pointer-events-none flex flex-col items-center justify-center p-1 sm:p-2 opacity-70">
                              {(isUSActive || crop.width === crop.height) ? (
                                <svg className="w-full h-full" viewBox="0 0 100 100" fill="none">
                                  {/* Biometric Head Oval (50%-69% of photo height) */}
                                  <ellipse cx="50" cy="46" rx="21" ry="29" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 2" className="text-primary" />
                                  {/* Crown / Top of Head Line (~17% from top) */}
                                  <line x1="20" y1="17" x2="80" y2="17" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" className="text-emerald-500/80" />
                                  {/* Eye Level Line (~42% from top / 58% from bottom) */}
                                  <line x1="16" y1="42" x2="84" y2="42" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" className="text-cyan-500" />
                                  {/* Chin Baseline (~75% from top) */}
                                  <line x1="20" y1="75" x2="80" y2="75" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" className="text-rose-500/80" />
                                  {/* Shoulders arc */}
                                  <path d="M12 98 C 24 84, 76 84, 88 98" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" className="text-primary/60" />
                                  {/* Micro Indicator Labels */}
                                  <text x="50" y="14" textAnchor="middle" fill="currentColor" className="text-[4.5px] font-bold text-emerald-600 dark:text-emerald-400">Crown (Top of Head)</text>
                                  <text x="84" y="44" textAnchor="start" fill="currentColor" className="text-[4.5px] font-semibold text-cyan-600 dark:text-cyan-400">Eye Level</text>
                                  <text x="50" y="79.5" textAnchor="middle" fill="currentColor" className="text-[4.5px] font-bold text-rose-600 dark:text-rose-400">Chin (50–69% Head)</text>
                                </svg>
                              ) : (
                                <svg className="w-full h-full" viewBox="0 0 100 130" fill="none">
                                  <ellipse cx="50" cy="42" rx="26" ry="32" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" className="text-primary" />
                                  <line x1="30" y1="40" x2="70" y2="40" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" className="text-primary/70" />
                                  <path d="M15 125 C 25 85, 75 85, 85 125" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" className="text-primary" />
                                </svg>
                              )}
                            </div>
                          )}

                          {/* Candidate Name & Date Bottom Strip Preview */}
                          {targetType === 'photo' && addNameDateStamp && (
                            <div className="absolute bottom-0 left-0 right-0 bg-white/95 border-t border-slate-800/40 text-slate-950 text-[9px] font-bold text-center py-0.5 pointer-events-none truncate shadow-xs">
                              {candidateName.trim() ? candidateName.trim().toUpperCase() : 'CANDIDATE NAME'}
                              {dateOfPhoto.trim() ? ` • DOP: ${dateOfPhoto.trim()}` : ''}
                            </div>
                          )}


                          {/* Dimensions Tooltip badge inside crop box (never clipped by sticky header) */}
                          <div className="absolute top-1.5 left-1.5 z-10 px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-900/85 text-white pointer-events-none shadow whitespace-nowrap">
                            Crop {crop.width}×{crop.height} → Out {targetWidthPx}×{targetHeightPx}px
                          </div>

                          {/* 8-Point Touch-Optimized Precision Resize Handles (Unified Pointer Events) */}
                          <div
                            onPointerDown={(e) => handleCropPointerDown(e, 'nw')}
                            className="absolute -top-4 -left-4 w-9 h-9 sm:w-7 sm:h-7 flex items-center justify-center cursor-nwse-resize touch-none select-none z-10"
                            title="Resize Top-Left"
                          >
                            <div className="w-4 h-4 sm:w-3.5 sm:h-3.5 bg-primary rounded-full border-2 border-white shadow-md hover:scale-125 transition-transform pointer-events-none" />
                          </div>
                          <div
                            onPointerDown={(e) => handleCropPointerDown(e, 'ne')}
                            className="absolute -top-4 -right-4 w-9 h-9 sm:w-7 sm:h-7 flex items-center justify-center cursor-nesw-resize touch-none select-none z-10"
                            title="Resize Top-Right"
                          >
                            <div className="w-4 h-4 sm:w-3.5 sm:h-3.5 bg-primary rounded-full border-2 border-white shadow-md hover:scale-125 transition-transform pointer-events-none" />
                          </div>
                          <div
                            onPointerDown={(e) => handleCropPointerDown(e, 'sw')}
                            className="absolute -bottom-4 -left-4 w-9 h-9 sm:w-7 sm:h-7 flex items-center justify-center cursor-nesw-resize touch-none select-none z-10"
                            title="Resize Bottom-Left"
                          >
                            <div className="w-4 h-4 sm:w-3.5 sm:h-3.5 bg-primary rounded-full border-2 border-white shadow-md hover:scale-125 transition-transform pointer-events-none" />
                          </div>
                          <div
                            onPointerDown={(e) => handleCropPointerDown(e, 'se')}
                            className="absolute -bottom-4 -right-4 w-9 h-9 sm:w-7 sm:h-7 flex items-center justify-center cursor-nwse-resize touch-none select-none z-10"
                            title="Resize Bottom-Right"
                          >
                            <div className="w-4 h-4 sm:w-3.5 sm:h-3.5 bg-primary rounded-full border-2 border-white shadow-md hover:scale-125 transition-transform pointer-events-none" />
                          </div>
                          <div
                            onPointerDown={(e) => handleCropPointerDown(e, 'n')}
                            className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-10 h-7 flex items-center justify-center cursor-ns-resize touch-none select-none z-10"
                            title="Resize Top Edge"
                          >
                            <div className="w-6 h-2 bg-primary rounded-full border border-white shadow hover:scale-125 transition-transform pointer-events-none" />
                          </div>
                          <div
                            onPointerDown={(e) => handleCropPointerDown(e, 's')}
                            className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 w-10 h-7 flex items-center justify-center cursor-ns-resize touch-none select-none z-10"
                            title="Resize Bottom Edge"
                          >
                            <div className="w-6 h-2 bg-primary rounded-full border border-white shadow hover:scale-125 transition-transform pointer-events-none" />
                          </div>
                          <div
                            onPointerDown={(e) => handleCropPointerDown(e, 'w')}
                            className="absolute -left-3.5 top-1/2 -translate-y-1/2 w-7 h-10 flex items-center justify-center cursor-ew-resize touch-none select-none z-10"
                            title="Resize Left Edge"
                          >
                            <div className="w-2 h-6 bg-primary rounded-full border border-white shadow hover:scale-125 transition-transform pointer-events-none" />
                          </div>
                          <div
                            onPointerDown={(e) => handleCropPointerDown(e, 'e')}
                            className="absolute -right-3.5 top-1/2 -translate-y-1/2 w-7 h-10 flex items-center justify-center cursor-ew-resize touch-none select-none z-10"
                            title="Resize Right Edge"
                          >
                            <div className="w-2 h-6 bg-primary rounded-full border border-white shadow hover:scale-125 transition-transform pointer-events-none" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div
                      id="upload-dropzone"
                      aria-label={`Upload ${modeConfig.noun} image. Click, press Enter or Space, or drag and drop a file here.`}
                      role="button"
                      tabIndex={0}
                      onClick={() => fileInputRef.current?.click()}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          fileInputRef.current?.click();
                        }
                      }}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragOver(true);
                      }}
                      onDragLeave={() => setIsDragOver(false)}
                      onDrop={handleDrop}
                      className={`w-full h-full min-h-[340px] p-3.5 sm:p-6 text-center flex flex-col items-center justify-center rounded-xl border-2 border-dashed transition-all cursor-pointer ${
                        isDragOver ? 'border-primary bg-primary/10' : 'border-border/80 bg-card/60 hover:border-primary/40'
                      }`}
                    >
                      <div className="w-14 h-14 mx-auto rounded-2xl bg-primary/10 text-primary flex items-center justify-center shadow-inner border border-primary/20 mb-3">
                        <Upload className="w-7 h-7 animate-pulse" />
                      </div>
                      <p className="font-bold text-base text-foreground mb-1">
                        {focusedWorkspace && lang === 'en' ? (targetType === 'document' ? 'Upload a document image' : modeConfig.uploadBtn) : t.tool.uploadTitle}
                      </p>
                      <p className="text-xs text-muted-foreground mb-4 max-w-sm leading-relaxed">
                        {t.tool.supportedFormats} • <span className="font-semibold text-foreground">{targetWidthPx} × {targetHeightPx} px</span> ({minKb}–{maxKb} KB)
                      </p>
                      <div className="flex flex-wrap items-center justify-center gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            fileInputRef.current?.click();
                          }}
                          className="px-4 py-2 bg-primary text-primary-foreground font-semibold rounded-xl text-xs hover:opacity-95 shadow-xs transition cursor-pointer"
                        >
                          {t.tool.uploadButton}
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            loadSingleSampleSignature();
                          }}
                          className="px-3.5 py-2 bg-card border border-border text-foreground font-medium rounded-xl text-xs hover:bg-muted transition shadow-2xs cursor-pointer"
                        >
                          {t.tool.sampleButton}
                        </button>
                        {targetType === 'signature' && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setIsDrawingPadOpen(true);
                            }}
                            className="px-3.5 py-2 bg-card border border-border text-foreground font-medium rounded-xl text-xs hover:bg-muted transition shadow-2xs cursor-pointer"
                          >
                            {t.tool.drawButton}
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Transformation Toolbar */}
                <div className="transform-options flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setRotation((prev) => (prev - 90 + 360) % 360)}
                      disabled={!sourceImage}
                      className="p-2 rounded-lg border border-border bg-card hover:bg-muted text-foreground transition disabled:opacity-40 cursor-pointer"
                      title="Rotate 90° Left"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setRotation((prev) => (prev + 90 + 360) % 360)}
                      disabled={!sourceImage}
                      className="p-2 rounded-lg border border-border bg-card hover:bg-muted text-foreground transition disabled:opacity-40 cursor-pointer"
                      title="Rotate 90° Right"
                    >
                      <RotateCw className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setFlipH(!flipH)}
                      disabled={!sourceImage}
                      className={`p-2 rounded-lg border transition disabled:opacity-40 cursor-pointer ${
                        flipH ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border hover:bg-muted text-foreground'
                      }`}
                      title="Flip Horizontal"
                    >
                      <FlipHorizontal className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setFlipV(!flipV)}
                      disabled={!sourceImage}
                      className={`p-2 rounded-lg border transition disabled:opacity-40 cursor-pointer ${
                        flipV ? 'bg-primary text-primary-foreground border-primary' : 'bg-card border-border hover:bg-muted text-foreground'
                      }`}
                      title="Flip Vertical"
                    >
                      <FlipVertical className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="canvas-file-actions flex flex-wrap items-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => setLockAspect(!lockAspect)}
                      aria-pressed={lockAspect}
                      title="Lock or unlock the crop aspect ratio"
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border transition cursor-pointer ${
                        lockAspect
                          ? 'bg-primary/10 border-primary/30 text-primary font-semibold'
                          : 'bg-card border-border text-muted-foreground'
                      }`}
                    >
                      {lockAspect ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
                      <span>{lockAspect ? 'Ratio locked' : 'Free ratio'}</span>
                    </button>

                    <button
                      id="reset-crop-btn"
                      type="button"
                      onClick={() => {
                        if (sourceImage) {
                          const targetAspect = selectedPreset ? selectedPreset.aspectRatio : targetWidthPx / targetHeightPx;
                          initCropBox(sourceImage, targetAspect);
                        }
                        setRotation(0);
                        setFlipH(false);
                        setFlipV(false);
                      }}
                      className="px-3 py-1.5 rounded-lg border border-border bg-card hover:bg-muted text-foreground transition cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Reset Crop
                    </button>
                    <button
                      id="clear-canvas-files"
                      type="button"
                      onClick={clearAllSelectedFiles}
                      disabled={!sourceImage && batchItems.length === 0}
                      className="canvas-clear-button px-3 py-1.5 rounded-lg border border-border bg-card text-foreground transition cursor-pointer"
                      title="Remove selected files and reset the output preview"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Clear files
                    </button>
                  </div>
                </div>

                {/* 📱 Mobile Quick Preview & Jump to Download Bar (Directly below Crop Canvas) */}
                {sourceImage && (
                  <div className="sm:hidden flex items-center justify-between gap-2 p-2.5 rounded-xl bg-primary/10 border border-primary/25 text-xs animate-in fade-in duration-150">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="font-bold text-primary truncate">
                        {processedResult ? `✓ ${processedResult.sizeKb} KB · ${processedResult.width}×${processedResult.height} px` : isProcessing ? '⚡ Optimizing…' : 'Preparing preview…'}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        disabled={!processedResult}
                        onClick={() => setIsInspectModalOpen(true)}
                        className="px-2.5 py-1.5 rounded-lg bg-card border border-border text-foreground font-semibold text-xs shadow-2xs hover:bg-muted transition flex items-center gap-1 cursor-pointer disabled:opacity-50"
                      >
                        <Eye className="w-3.5 h-3.5 text-primary" /> Inspect Preview
                      </button>
                      <button
                        type="button"
                        disabled={!processedResult}
                        onClick={() => document.getElementById('preview-status-text')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
                        className="px-2.5 py-1.5 rounded-lg bg-primary text-primary-foreground font-bold text-xs shadow-xs hover:opacity-90 transition flex items-center gap-1 cursor-pointer disabled:opacity-50"
                      >
                        <Download className="w-3.5 h-3.5" /> Download
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {sourceImage && (
                <ImageRuleChecks
                  image={sourceImage}
                  source={{ name: sourceFileName, type: sourceFileType, size: sourceOriginalSize, ...sourceDimensions }}
                  preset={selectedPreset}
                  mode={targetType}
                  rule={exportRule}
                  processedResult={processedResult}
                  onClean={() => setFilters((prev) => ({ ...prev, cleanPaper: true }))}
                  onRemoveBackground={focusBackgroundFix}
                />
              )}
              {sourceImage && <PortraitBackgroundFix key={targetType} mode={targetType} country={selectedPreset?.country} image={sourceImage} isSample={isSampleImage} onApply={image => {
                setProcessedResult(null);
                setSourceImage(image);
                setSourceDimensions({ width: image.naturalWidth, height: image.naturalHeight });
                if (targetType === 'signature') {
                  initCropBox(image, selectedPreset ? selectedPreset.aspectRatio : targetWidthPx / targetHeightPx);
                }
              }} />}

              {/* PHOTO-SPECIFIC CONTROLS (FACE GUIDE & NAME/DATE ON PHOTO DOP) */}
              {targetType === 'photo' && (
                <div className="rounded-2xl border-2 border-primary/25 bg-card p-3 sm:p-5 shadow-xs space-y-3 transition-all">
                  <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                        <Camera className="w-3.5 h-3.5 text-primary" />
                        <span>{isUSActive ? 'US Official Photo Standards' : isBdActive ? 'Photo Compliance Tools (Bangladesh)' : selectedPreset?.shortCode ? `${selectedPreset.shortCode} Compliance Tools` : 'Photo Compliance Tools'}</span>
                      </h3>
                      <span className="text-[10px] font-mono font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-md border border-primary/20">
                        Govt Norms
                      </span>
                      {!showComplianceTools && (showFaceGuide || addNameDateStamp) && (
                        <span className="text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded-md border border-emerald-500/30">
                          Active
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowComplianceTools(prev => !prev)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-muted/60 hover:bg-muted text-foreground border border-border/70 hover:border-border transition cursor-pointer"
                      aria-expanded={showComplianceTools}
                      title={showComplianceTools ? "Hide photo compliance tools" : "Show photo compliance tools"}
                    >
                      <span>{showComplianceTools ? 'Hide' : 'Show'}</span>
                      <ChevronDown className={`w-3.5 h-3.5 text-muted-foreground transition-transform duration-200 ${showComplianceTools ? 'rotate-180' : ''}`} />
                    </button>
                  </div>

                  {showComplianceTools && (
                    <div className="space-y-4 pt-1">
                      {/* Face Guide Toggle */}
                      <label className="flex items-center justify-between p-3 rounded-xl bg-muted/30 border border-border cursor-pointer hover:bg-muted/50 transition">
                        <div>
                          <span className="text-xs font-semibold text-foreground block">
                            {isUSActive ? 'US Biometric 50%–69% Alignment Guide' : 'Face & Shoulder Alignment Guide'}
                          </span>
                          <span className="text-[10px] text-muted-foreground">
                            {isUSActive
                              ? 'State Dept standard: head 50%–69% of height, eye level & chin baseline'
                              : 'Displays passport alignment oval & eye level line'}
                          </span>
                        </div>
                        <input
                          type="checkbox"
                          checked={showFaceGuide}
                          onChange={(e) => setShowFaceGuide(e.target.checked)}
                          className="w-4 h-4 rounded text-primary focus:ring-primary"
                        />
                      </label>

                      {/* Name & Date on Photo (DoP) Stamp */}
                      {isBdActive ? (
                        <div className="p-3 rounded-xl border border-amber-500/30 bg-amber-500/10 space-y-1">
                          <div className="flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-300">
                            <span>⚠️</span>
                            <span>Name &amp; Date Overlays Strictly Prohibited</span>
                          </div>
                          <p className="text-[11px] text-muted-foreground leading-relaxed">
                            Teletalk All Jobs, BPSC (BCS Exam) and Bangladesh Bank strictly reject photos containing candidate names or dates printed at the bottom. Upload only clean portrait photographs without text banners.
                          </p>
                        </div>
                      ) : (
                        <div className="p-3.5 rounded-xl border border-primary/20 bg-primary/5 space-y-3">
                        <label className="flex items-center justify-between cursor-pointer">
                          <div>
                            <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                              <User className="w-3.5 h-3.5 text-primary" />
                              <span>Add Name &amp; Date of Photo (DoP)</span>
                            </span>
                            <span className="text-[10px] text-muted-foreground">
                              Use only if your active application asks for a name and date overlay
                            </span>
                          </div>
                          <input
                            type="checkbox"
                            checked={addNameDateStamp}
                            onChange={(e) => setAddNameDateStamp(e.target.checked)}
                            className="w-4 h-4 rounded text-primary focus:ring-primary"
                          />
                        </label>

                        {addNameDateStamp && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-primary/10">
                            <div className="space-y-1">
                              <label htmlFor="candidate-name-input" className="text-[10px] uppercase font-bold text-muted-foreground">Candidate Full Name:</label>
                              <input
                                id="candidate-name-input"
                                type="text"
                                placeholder="e.g. RAHUL SHARMA"
                                aria-label="Candidate Full Name"
                                value={candidateName}
                                onChange={(e) => setCandidateName(e.target.value)}
                                className="w-full px-3 py-1.5 text-xs rounded-lg border border-border bg-background text-foreground font-semibold"
                              />
                            </div>
                            <div className="space-y-1">
                              <label htmlFor="date-of-photo-input" className="text-[10px] uppercase font-bold text-muted-foreground">Date of Photo (DoP):</label>
                              <input
                                id="date-of-photo-input"
                                type="text"
                                placeholder="DD/MM/YYYY"
                                aria-label="Date of Photo"
                                value={dateOfPhoto}
                                onChange={(e) => setDateOfPhoto(e.target.value)}
                                className="w-full px-3 py-1.5 text-xs rounded-lg border border-border bg-background text-foreground font-mono font-semibold"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* DOCUMENT-SPECIFIC CONTROLS (TEXT CLARITY & SCAN ENHANCER) */}
              {targetType === 'document' && (
                <div className="rounded-2xl border-2 border-primary/25 bg-card p-3 sm:p-5 shadow-xs space-y-3 transition-all">
                  <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                        <FileText className="w-3.5 h-3.5 text-primary" />
                        <span>Document &amp; Certificate Scanner Tools</span>
                      </h3>
                      <span className="text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-md border border-emerald-500/30">
                        OCR Legibility
                      </span>
                      {!showDocScannerTools && documentHighContrast && (
                        <span className="text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded-md border border-emerald-500/30">
                          Active
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowDocScannerTools(prev => !prev)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-muted/60 hover:bg-muted text-foreground border border-border/70 hover:border-border transition cursor-pointer"
                      aria-expanded={showDocScannerTools}
                      title={showDocScannerTools ? "Hide document scanner tools" : "Show document scanner tools"}
                    >
                      <span>{showDocScannerTools ? 'Hide' : 'Show'}</span>
                      <ChevronDown className={`w-3.5 h-3.5 text-muted-foreground transition-transform duration-200 ${showDocScannerTools ? 'rotate-180' : ''}`} />
                    </button>
                  </div>

                  {showDocScannerTools && (
                    <div className="pt-1">
                      <label className="flex items-center justify-between p-3 rounded-xl bg-muted/30 border border-border cursor-pointer hover:bg-muted/50 transition">
                        <div>
                          <span className="text-xs font-semibold text-foreground block">High-Clarity Document Text Booster</span>
                          <span className="text-[10px] text-muted-foreground">Prevents blur on marksheet roll numbers, seal stamps &amp; signatures</span>
                        </div>
                        <input
                          type="checkbox"
                          checked={documentHighContrast}
                          onChange={(e) => setDocumentHighContrast(e.target.checked)}
                          className="w-4 h-4 rounded text-primary focus:ring-primary"
                        />
                      </label>
                    </div>
                  )}
                </div>
              )}

              {/* IMAGE ENHANCEMENT FILTERS */}
              <div className="enhancement-options rounded-2xl border border-border bg-card p-3 sm:p-5 shadow-xs space-y-3 transition-all">
                <div className={`flex items-center justify-between ${showEnhancementFilters ? 'border-b border-border/60 pb-2.5' : ''}`}>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-primary" />
                      <span>Image Enhancement Filters</span>
                    </h2>
                    <span className="text-[11px] text-muted-foreground font-mono hidden sm:inline">{modeConfig.filtersSubtitle}</span>
                    {!showEnhancementFilters && (filters.cleanPaper || filters.blackAndWhite) && (
                      <span className="text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded-md border border-emerald-500/30">
                        {filters.cleanPaper && filters.blackAndWhite ? 'Clean + B&W' : filters.cleanPaper ? 'Clean Paper' : 'B&W Mode'}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowEnhancementFilters(prev => !prev)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-muted/60 hover:bg-muted text-foreground border border-border/70 hover:border-border transition cursor-pointer"
                    aria-expanded={showEnhancementFilters}
                    title={showEnhancementFilters ? "Hide image enhancement filters" : "Show image enhancement filters"}
                  >
                    <span>{showEnhancementFilters ? 'Hide' : 'Show'}</span>
                    <ChevronDown className={`w-3.5 h-3.5 text-muted-foreground transition-transform duration-200 ${showEnhancementFilters ? 'rotate-180' : ''}`} />
                  </button>
                </div>

                {showEnhancementFilters && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs pt-1">
                    <label className="flex items-center justify-between p-3 rounded-xl bg-muted/30 border border-border cursor-pointer hover:bg-muted/50 transition">
                      <div>
                        <span className="text-foreground font-semibold block">{modeConfig.cleanFilterTitle}</span>
                        <span className="text-[10px] text-muted-foreground">{modeConfig.cleanFilterSub}</span>
                      </div>
                      <input
                        type="checkbox"
                        id="clean-paper-filter"
                        checked={filters.cleanPaper}
                        onChange={(e) => setFilters({ ...filters, cleanPaper: e.target.checked })}
                        className="w-4 h-4 rounded text-primary focus:ring-primary"
                      />
                    </label>

                    <label className="flex items-center justify-between p-3 rounded-xl bg-muted/30 border border-border cursor-pointer hover:bg-muted/50 transition">
                      <div>
                        <span className="text-foreground font-semibold block">{modeConfig.bwFilterTitle}</span>
                        <span className="text-[10px] text-muted-foreground">{modeConfig.bwFilterSub}</span>
                      </div>
                      <input
                        type="checkbox"
                        id="bw-mode-filter"
                        checked={filters.blackAndWhite}
                        onChange={(e) => setFilters({ ...filters, blackAndWhite: e.target.checked })}
                        className="w-4 h-4 rounded text-primary focus:ring-primary"
                      />
                    </label>

                    <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3 p-3 rounded-xl bg-muted/30 border border-border min-w-0">
                      <div className="min-w-0">
                        <label htmlFor="single-contrast-slider" className="text-foreground font-semibold block">
                          {targetType === 'signature' ? 'Ink Contrast & Sharpness' : 'Contrast Boost'}
                        </label>
                        <span className="text-[10px] text-muted-foreground block">
                          {targetType === 'signature'
                            ? `Increase if thin pen strokes look faint at ${targetWidthPx}×${targetHeightPx} px`
                            : 'Fine-tune clarity before export'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 w-full sm:w-auto sm:min-w-[190px] min-w-0">
                        <input
                          id="single-contrast-slider"
                          type="range"
                          min="-20"
                          max="60"
                          step="5"
                          value={filters.contrast}
                          onChange={(e) => setFilters({ ...filters, contrast: parseInt(e.target.value, 10) })}
                          className="w-full min-w-0 accent-primary cursor-pointer"
                        />
                        <span className="font-mono font-bold text-primary w-9 text-right shrink-0">
                          {filters.contrast > 0 ? `+${filters.contrast}` : filters.contrast}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

            </div>

            {/* Right Column: Big Size Real-Time Live Preview Canvas & Custom Bounds (5 Cols, Sticky) */}
            <div className="studio-export lg:col-span-5 space-y-5 lg:sticky lg:top-20">
              {compactStudio && uploadError && <div id="upload-feedback" data-upload-feedback className="scroll-mt-24">
                <UploadChecks compact source={sourceImage ? { name: sourceFileName, type: sourceFileType, size: sourceOriginalSize, ...sourceDimensions } : null} error={uploadError} result={processedResult} preset={selectedPreset} mode={targetType} busy={isProcessing} onRestore={() => { if (selectedPreset) applyPreset(selectedPreset); }} onCrop={() => (studioRootRef.current?.querySelector('[data-studio-container]') ?? document.getElementById('studio-container'))?.scrollIntoView({ behavior: 'smooth', block: 'start' })} />
              </div>}

              {/* Big Live Output Preview Card */}
              <div className="output-card bg-card border-2 border-primary/20 rounded-2xl p-5 shadow-md space-y-4">

                {/* Header: Title, Live indicator & Inspect Button */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
                      <Eye className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="font-bold text-sm text-foreground flex items-center gap-2">
                        <span>{compactStudio ? 'Export' : `Real-Time ${selectedPreset?.shortCode || (targetType === 'signature' ? 'Signature' : targetType === 'photo' ? 'Photo' : 'Output')} Preview (${targetWidthPx} × ${targetHeightPx} px)`}</span>
                        <span className="live-badge inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                          Live Sync
                        </span>
                      </h3>
                      <p className="text-[11px] text-muted-foreground">
                        {targetType === 'signature'
                          ? (selectedPreset?.shortCode ? `Simulated ${selectedPreset.shortCode} output view with high-contrast ink sync.` : 'Simulated signature output view with high-contrast ink sync.')
                          : targetType === 'photo'
                          ? (selectedPreset?.shortCode ? `Simulated ${selectedPreset.shortCode} print preview with facial centering.` : 'Simulated photo print preview with facial centering.')
                          : modeConfig.previewSubtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span id="preview-dim-tag" className="text-xs font-mono font-bold bg-primary/10 text-primary px-2.5 py-0.5 rounded-full border border-primary/20">
                      {targetWidthPx} × {targetHeightPx} px
                    </span>
                    {processedResult && (
                      <button
                        type="button"
                        onClick={() => setIsInspectModalOpen(true)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold text-primary bg-primary/10 hover:bg-primary/20 border border-primary/25 transition shadow-2xs cursor-pointer"
                        title="Open Full Detail Inspection Zoom Modal"
                      >
                        <Maximize2 className="w-3 h-3" />
                        <span>Inspect</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Preview Display Controls (Scale & Background Paper Switcher) */}
                <div className="preview-options flex items-center justify-between p-2 rounded-xl bg-muted/40 border border-border/80 text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] uppercase font-bold text-muted-foreground px-1">Scale:</span>
                    {[
                      { val: 1, label: '1x' },
                      { val: 1.5, label: '1.5x' },
                      { val: 2, label: '2x' }
                    ].map((s) => (
                      <button
                        key={s.val}
                        type="button"
                        onClick={() => setPreviewScale(s.val)}
                        aria-pressed={previewScale === s.val}
                        className={`px-2.5 py-1 rounded-lg text-xs font-mono transition cursor-pointer ${
                          previewScale === s.val
                            ? 'bg-primary text-primary-foreground font-bold shadow-xs'
                            : 'text-muted-foreground hover:text-foreground bg-card border border-border/60'
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setPreviewBg('white')}
                      aria-pressed={previewBg === 'white'}
                      className={`px-3 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                        previewBg === 'white'
                          ? 'bg-primary text-primary-foreground font-bold shadow-xs'
                          : 'text-muted-foreground hover:text-foreground bg-card border border-border/60'
                      }`}
                      title={targetType === 'photo' ? 'Show on Pure White Studio background' : targetType === 'document' ? 'Show on Pure White Scan background' : 'Show on Pure White Paper background'}
                    >
                      White
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewBg('checker')}
                      aria-pressed={previewBg === 'checker'}
                      className={`px-3 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
                        previewBg === 'checker'
                          ? 'bg-primary text-primary-foreground font-bold shadow-xs'
                          : 'text-muted-foreground hover:text-foreground bg-card border border-border/60'
                      }`}
                      title="Show on Transparency Grid background"
                    >
                      Grid
                    </button>
                  </div>
                </div>

                {/* Big Size Canvas Preview Container (Visual Scaling for 140x60 etc) */}
                <div
                  className={`output-canvas p-6 rounded-2xl border border-border flex flex-col items-center justify-center min-h-[220px] sm:min-h-[260px] overflow-hidden relative transition-colors shadow-inner ${
                    previewBg === 'checker'
                      ? 'bg-[repeating-conic-gradient(#cbd5e1_0%_25%,#ffffff_0%_50%)] dark:bg-[repeating-conic-gradient(#334155_0%_25%,#0f172a_0%_50%)] [background-size:20px_20px]'
                      : 'bg-muted/30 dark:bg-slate-900/60'
                  }`}
                >
                  {processedResult ? (
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setIsInspectModalOpen(true)}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setIsInspectModalOpen(true); } }}
                      title="Tap to inspect full-size in preview lightbox"
                      className="relative group cursor-pointer max-w-full flex items-center justify-center focus-visible:outline-2 focus-visible:outline-primary rounded-xl"
                    >
                      <img
                        src={processedResult.dataUrl}
                        alt={modeConfig.previewAlt}
                        style={{
                          transform: `scale(${previewScale})`,
                          transformOrigin: 'center',
                          transition: 'transform 0.15s ease'
                        }}
                        className="max-h-[240px] sm:max-h-[220px] max-w-full object-contain rounded-lg shadow-sm border border-border/40 group-hover:ring-2 group-hover:ring-primary/40 transition"
                      />
                      <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 rounded-lg flex items-center justify-center transition pointer-events-none">
                        <span className="text-[11px] font-bold bg-background/90 text-foreground px-2.5 py-1 rounded-md shadow border border-border flex items-center gap-1.5 backdrop-blur-xs">
                          <Maximize2 className="w-3.5 h-3.5 text-primary" /> Fullscreen Inspect
                        </span>
                      </div>
                    </div>
                  ) : sourceImage || isProcessing ? (
                    /* Processing status when image uploaded */
                    <div className="flex flex-col items-center justify-center text-center space-y-3 py-6 animate-pulse">
                      <div className="w-9 h-9 rounded-full border-2 border-primary border-t-transparent animate-spin" />
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-foreground">
                          Processing {selectedPreset?.shortCode || (targetType === 'signature' ? 'Signature' : targetType === 'photo' ? 'Photo' : 'Image')}…
                        </p>
                        <p className="text-[11px] text-muted-foreground font-mono">
                          Optimizing to {targetWidthPx} × {targetHeightPx} px ({minKb}–{maxKb} KB)
                        </p>
                      </div>
                    </div>
                  ) : (
                    /* Simulated preview before upload */
                    <div className="flex flex-col items-center justify-center text-center space-y-3 py-2">
                      <div className={`border-2 border-dashed border-border/80 shadow-xs rounded-xl flex items-center justify-center p-3 ${targetType === 'photo' ? (targetWidthPx === targetHeightPx ? 'w-[150px] h-[150px]' : 'w-[140px] h-[175px]') : targetType === 'document' ? 'w-[150px] h-[190px]' : 'w-[240px] h-[90px]'} bg-card dark:bg-slate-900`}>
                        {targetType === 'photo' ? (
                          <div className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 space-y-1">
                            <User className="w-10 h-10 stroke-1 text-primary/60" />
                            <span className="font-bold text-xs tracking-wider text-muted-foreground">{selectedPreset?.shortCode || 'Photo'}</span>
                          </div>
                        ) : targetType === 'document' ? (
                          <div className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 space-y-1">
                            <FileText className="w-10 h-10 stroke-1 text-primary/60" />
                            <span className="font-bold text-xs tracking-wider text-muted-foreground">{selectedPreset?.shortCode || 'Marksheet / Doc'}</span>
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center space-y-1">
                            <span className="font-serif italic text-lg sm:text-xl text-slate-400 dark:text-slate-500 select-none tracking-wider">
                              {selectedPreset?.shortCode ? `${selectedPreset.shortCode} Specimen` : 'Sample Signature'}
                            </span>
                            {selectedPreset?.shortCode && (
                              <span className="text-[10px] font-mono text-muted-foreground">({targetWidthPx} × {targetHeightPx} px)</span>
                            )}
                          </div>
                        )}
                      </div>
                      <span id="preview-status-text" className="text-[11px] text-muted-foreground font-mono">
                        {targetType === 'signature'
                          ? `Awaiting ${selectedPreset?.shortCode ? `${selectedPreset.shortCode} ` : 'signature '}upload... (${targetWidthPx} × ${targetHeightPx} px)`
                          : targetType === 'photo'
                          ? `Awaiting ${selectedPreset?.shortCode ? `${selectedPreset.shortCode} ` : 'photo '}upload... (${targetWidthPx} × ${targetHeightPx} px)`
                          : `${modeConfig.awaitingText} (${targetWidthPx} × ${targetHeightPx} px)`}
                      </span>
                    </div>
                  )}

                  {/* Corner Dimension Overlay Badge */}
                  <div className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-lg text-[11px] font-mono font-bold bg-foreground/80 text-background shadow-md border border-border/20 pointer-events-none backdrop-blur-xs">
                    {targetWidthPx} × {targetHeightPx} px
                  </div>
                </div>

                {/* Exact File Size & Target Metric Pill */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 p-3 rounded-xl bg-muted/30 border border-border text-xs">
                  <div>
                    <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Output File Size</div>
                    <div className="font-mono font-extrabold text-base text-foreground">
                      {processedResult ? `${processedResult.sizeKb} KB` : 'Awaiting upload'}
                    </div>
                    {processedResult && <div className="text-[10px] text-muted-foreground break-words">{processedResult.width}×{processedResult.height} px · {processedResult.format} · {processedResult.sizeBytes.toLocaleString()} bytes</div>}
                    {processedResult?.paddedToMinKb && (
                      <div className="text-[10px] text-sky-700 dark:text-sky-300 font-medium leading-snug pt-0.5">
                        Padded to meet the {minKb} KB minimum floor without blurring pixels.
                      </div>
                    )}
                  </div>

                  <div>
                    <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Target Bounds</div>
                    <div className="font-mono text-xs font-bold text-primary">
                      {minKb} KB – {maxKb} KB
                    </div>
                  </div>

                  <div className="col-span-2 sm:col-span-1">
                    <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Status</div>
                    <div className="pt-0.5">
                      {processedResult ? (
                        !processedResult.withinTargetBounds || inspectExport(processedResult, exportRule).length > 0 || (selectedPreset && inspectExport(processedResult, selectedPreset).length > 0) ? (
                          <button
                            type="button"
                            onClick={() => setShowExportChecks(true)}
                            className="inline-flex items-center gap-1 font-bold text-amber-900 dark:text-amber-300 bg-amber-500/15 border border-amber-500/40 px-2 py-0.5 rounded text-[10px] cursor-pointer hover:bg-amber-500/25 transition"
                            title="Click to view file checks"
                          >
                            <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                            <span>Fix Export</span>
                          </button>
                        ) : backgroundIssues?.some((i) => i.code === 'triple_signature') ? (
                          <button
                            type="button"
                            onClick={() => setShowExportChecks(true)}
                            className="inline-flex items-center gap-1 font-bold text-rose-700 dark:text-rose-400 bg-rose-500/15 border border-rose-500/40 px-2 py-0.5 rounded text-[10px] cursor-pointer hover:bg-rose-500/25 transition"
                            title="3 vertically stacked signatures required for UPSC CAF / NDA / CDS"
                          >
                            <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
                            <span>3 Signs Needed</span>
                          </button>
                        ) : backgroundIssues?.some((i) => i.code === 'ruled_paper') ? (
                          <button
                            type="button"
                            onClick={() => setShowExportChecks(true)}
                            className="inline-flex items-center gap-1 font-bold text-rose-700 dark:text-rose-400 bg-rose-500/15 border border-rose-500/40 px-2 py-0.5 rounded text-[10px] cursor-pointer hover:bg-rose-500/25 transition"
                            title="Ruled notebook lines detected. UPSSSC and exams require plain unruled white paper."
                          >
                            <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
                            <span>Notebook Lines</span>
                          </button>
                        ) : backgroundIssues?.some((i) => i.code === 'background') ? (
                          <button
                            type="button"
                            onClick={() => setShowExportChecks(true)}
                            className="inline-flex items-center gap-1 font-bold text-amber-700 dark:text-amber-400 bg-amber-500/15 border border-amber-500/40 px-2 py-0.5 rounded text-[10px] cursor-pointer hover:bg-amber-500/25 transition"
                            title="Non-white or shadowed background detected"
                          >
                            <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                            <span>Check Background</span>
                          </button>
                        ) : selectedPreset?.requiresPhysicalSlate === true && targetType === 'photo' && !slateConfirmed ? (
                          <button
                            type="button"
                            onClick={() => setShowExportChecks(true)}
                            className="inline-flex items-center gap-1 font-bold text-amber-700 dark:text-amber-400 bg-amber-500/15 border border-amber-500/40 px-2 py-0.5 rounded text-[10px] cursor-pointer hover:bg-amber-500/25 transition"
                            title="Indian Coast Guard requires physical slate with Name & Date"
                          >
                            <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                            <span>Confirm Slate</span>
                          </button>
                        ) : isTnpscActive && targetType === 'photo' && !tnpscPhotoConfirmed ? (
                          <button
                            type="button"
                            onClick={() => setShowExportChecks(true)}
                            className="inline-flex items-center gap-1 font-bold text-amber-700 dark:text-amber-400 bg-amber-500/15 border border-amber-500/40 px-2 py-0.5 rounded text-[10px] cursor-pointer hover:bg-amber-500/25 transition"
                            title="TNPSC Clause 3 requires Candidate Name & Date of Photo"
                          >
                            <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                            <span>Confirm Name &amp; Date</span>
                          </button>
                        ) : isTnpscActive && targetType === 'signature' && !tnpscSignConfirmed ? (
                          <button
                            type="button"
                            onClick={() => setShowExportChecks(true)}
                            className="inline-flex items-center gap-1 font-bold text-amber-700 dark:text-amber-400 bg-amber-500/15 border border-amber-500/40 px-2 py-0.5 rounded text-[10px] cursor-pointer hover:bg-amber-500/25 transition"
                            title="TNPSC disqualifies block/capital letters. Cursive handwriting only."
                          >
                            <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                            <span>Confirm Cursive</span>
                          </button>
                        ) : isUpssscActive && targetType === 'signature' && !upssscConfirmed ? (
                          <button
                            type="button"
                            onClick={() => setShowExportChecks(true)}
                            className="inline-flex items-center gap-1 font-bold text-amber-700 dark:text-amber-400 bg-amber-500/15 border border-amber-500/40 px-2 py-0.5 rounded text-[10px] cursor-pointer hover:bg-amber-500/25 transition"
                            title="UPSSSC PET Clause 9.3: English Sign + Hindi Name on Unruled White Paper"
                          >
                            <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                            <span>Clause 9.3 Check</span>
                          </button>
                        ) : isBdActive && processedResult?.withinTargetBounds ? (
                          <button
                            type="button"
                            onClick={() => setShowExportChecks(true)}
                            className="inline-flex items-center gap-1 font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/15 border border-emerald-500/40 px-2 py-0.5 rounded text-[11px] cursor-pointer hover:bg-emerald-500/25 transition shadow-2xs"
                            title={selectedPreset?.portalExactSpecsVerified === false
                              ? 'Local preparation preset bounds matched (confirm circular specs on portal)'
                              : 'Validated: exact pixel resolution and byte size match portal requirements'}
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>
                              {selectedPreset?.portalExactSpecsVerified === false
                                ? 'Preset Checked'
                                : selectedPreset?.id?.includes('bank')
                                  ? 'BB Verified'
                                  : /(teletalk|nsi|minland|bcs|bpsc|dpe|ntrca|dgme|medical)/.test(selectedPreset?.id || '')
                                    ? 'Teletalk Verified'
                                    : 'Portal Specs Met'}
                            </span>
                          </button>
                        ) : isGujaratPoliceActive && processedResult ? (
                          processedResult.sizeBytes <= 14500 ? (
                            <button
                              type="button"
                              onClick={() => setShowExportChecks(true)}
                              className="inline-flex items-center gap-1 font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/15 border border-emerald-500/40 px-2 py-0.5 rounded text-[11px] cursor-pointer hover:bg-emerald-500/25 transition shadow-2xs"
                              title="Validated: file is under 14,500 bytes (≤14.5 KB), 100% compliant with OJAS portal standards"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              <span>OJAS Safe ({(processedResult.sizeBytes / 1024).toFixed(1)} KB)</span>
                            </button>
                          ) : processedResult.sizeBytes <= 15360 ? (
                            <button
                              type="button"
                              onClick={() => setShowExportChecks(true)}
                              className="inline-flex items-center gap-1 font-bold text-amber-700 dark:text-amber-300 bg-amber-500/15 border border-amber-500/40 px-2 py-0.5 rounded text-[11px] cursor-pointer hover:bg-amber-500/25 transition shadow-2xs"
                              title="File is between 14.5 KB and 15 KB. OJAS strictly enforces under 15 KB. Recommended to land ≤ 14.5 KB."
                            >
                              <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                              <span>{(processedResult.sizeBytes / 1024).toFixed(1)} KB (Warn: Safe is ≤14.5 KB)</span>
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setShowExportChecks(true)}
                              className="inline-flex items-center gap-1 font-bold text-rose-700 dark:text-rose-300 bg-rose-500/15 border border-rose-500/40 px-2 py-0.5 rounded text-[11px] cursor-pointer hover:bg-rose-500/25 transition shadow-2xs"
                              title="File exceeds 15 KB limit. OJAS portal rejects files over 15 KB."
                            >
                              <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
                              <span>&gt;15 KB (Exceeds OJAS)</span>
                            </button>
                          )
                        ) : isRssbActive && processedResult?.withinTargetBounds ? (
                          <button
                            type="button"
                            onClick={() => setShowExportChecks(true)}
                            className="inline-flex items-center gap-1 font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/15 border border-emerald-500/40 px-2 py-0.5 rounded text-[11px] cursor-pointer hover:bg-emerald-500/25 transition shadow-2xs"
                            title="Validated: 20–50 KB range for Rajasthan SSO OTR JEN 2026 portal"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>20–50 KB ✓</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setShowExportChecks(true)}
                            className="inline-flex items-center gap-1 font-bold text-emerald-800 dark:text-emerald-300 bg-emerald-500/15 border border-emerald-500/30 px-2 py-0.5 rounded text-[11px] cursor-pointer hover:bg-emerald-500/25 transition"
                            title="Click to inspect compliance checklist"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>Ready</span>
                          </button>
                        )
                      ) : (
                        <span className="text-[11px] text-muted-foreground font-mono">Awaiting upload</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* APPSC OTPR: state the result against the official ceiling (photo 50 KB, signature 30 KB) */}
                {processedResult && processedResult.format === 'JPG' && (selectedPreset?.id === 'appsc-photo' || selectedPreset?.id === 'appsc-preset') && (() => {
                  const appscLimitKb = selectedPreset?.id === 'appsc-photo' ? 50 : 30;
                  const withinAppscLimit = processedResult.sizeBytes <= appscLimitKb * 1024;
                  return (
                    <div
                      role="status"
                      data-appsc-result-chip
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-semibold ${withinAppscLimit ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-800 dark:text-emerald-300' : 'bg-rose-500/10 border-rose-500/30 text-rose-800 dark:text-rose-300'}`}
                    >
                      {withinAppscLimit ? <CheckCircle2 className="w-4 h-4 shrink-0" /> : <AlertCircle className="w-4 h-4 shrink-0" />}
                      <span>
                        JPG · {processedResult.width} × {processedResult.height} px · {Math.ceil(processedResult.sizeKb)} KB — {withinAppscLimit ? `within the APPSC ${appscLimitKb} KB limit` : `over the APPSC ${appscLimitKb} KB limit, reduce it before uploading`}
                      </span>
                    </div>
                  );
                })()}

                {/* Warning Alert if out of bounds */}
                {processedResult && !processedResult.withinTargetBounds && (
                  <div className="p-3 rounded-xl bg-amber-100 dark:bg-amber-950/70 border-2 border-amber-500/40 text-amber-900 dark:text-amber-200 text-xs space-y-1.5">
                    <div className="flex items-start gap-2 font-semibold">
                      <AlertCircle className="w-4 h-4 text-amber-800 dark:text-amber-300 shrink-0 mt-0.5" />
                      <div>
                        {processedResult.sizeKb < minKb ? (
                          <span>File size below {minKb} KB floor. Portals may reject files under {minKb} KB.</span>
                        ) : (
                          <span>File size exceeds {maxKb} KB limit. Portals reject files over {maxKb} KB.</span>
                        )}
                      </div>
                    </div>
                    {processedResult.sizeKb < minKb && (
                      <button
                        type="button"
                        onClick={autoFixMinKb}
                        className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs transition cursor-pointer"
                      >
                        Auto-Fix Min KB Floor →
                      </button>
                    )}
                  </div>
                )}

                {/* Reassurance badge when encoded cleanly well below maxKb */}
                {processedResult && processedResult.withinTargetBounds && processedResult.format === 'JPG' && processedResult.sizeKb < maxKb * 0.75 && !processedResult.paddedToMinKb && (
                  <div className="px-3 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-800 dark:text-emerald-200 text-xs flex items-center gap-2">
                    <span className="font-bold shrink-0">✓ Optimal quality</span>
                    <span>{processedResult.sizeKb} KB is inside the {minKb}–{maxKb} KB limit — smaller clean files are normal and accepted.</span>
                  </div>
                )}

                {/* 🚨 COMPLIANCE & REJECTION WARNING AUDIT (BELOW PREVIEW IMAGE FOR ALL TOOLS ACROSS THE WEBSITE) */}
                {processedResult && (
                  <ComplianceRejectionAudit
                    preset={selectedPreset}
                    mode={targetType}
                    rule={exportRule}
                    sourceImage={sourceImage}
                    processedResult={processedResult}
                    backgroundIssues={backgroundIssues}
                    slateConfirmed={slateConfirmed}
                    onConfirmSlate={setSlateConfirmed}
                    upssscConfirmed={upssscConfirmed}
                    onConfirmUpsssc={setUpssscConfirmed}
                    tnpscPhotoConfirmed={tnpscPhotoConfirmed}
                    onConfirmTnpscPhoto={setTnpscPhotoConfirmed}
                    tnpscSignConfirmed={tnpscSignConfirmed}
                    onConfirmTnpscSign={setTnpscSignConfirmed}
                    onRemoveBackground={focusBackgroundFix}
                    onClean={() => {
                      setFilters((prev) => ({
                        ...prev,
                        cleanPaper: true,
                        blackAndWhite: true,
                        contrast: Math.max(prev.contrast, 20),
                      }));
                      addToast('Clean White Paper & Pure Ink Filter applied. Ruled lines bleached.', 'Filter Applied', 'success');
                    }}
                    variant="previewCard"
                  />
                )}

                {/* Primary Download & Copy Action Buttons */}
                <div className="space-y-2 pt-1">
                  <button
                    id="download-btn"
                    type="button"
                    disabled={(compactStudio && !processedResult) || isProcessing}
                    onClick={() => {
                      if (!processedResult) {
                        fileInputRef.current?.click();
                        return;
                      }
                      const hasExportIssues = !processedResult.withinTargetBounds || inspectExport(processedResult, exportRule).length > 0 || (selectedPreset && inspectExport(processedResult, selectedPreset).length > 0);
                      const needsSpecialConfirm =
                        (selectedPreset?.requiresPhysicalSlate === true && targetType === 'photo' && !slateConfirmed) ||
                        (isUpssscActive && targetType === 'signature' && !upssscConfirmed) ||
                        (isTnpscActive && ((targetType === 'photo' && !tnpscPhotoConfirmed) || (targetType === 'signature' && !tnpscSignConfirmed)));
                      if (hasExportIssues || needsSpecialConfirm) {
                        setShowExportChecks(true);
                      } else {
                        handleDownload();
                      }
                    }}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-primary text-primary-foreground font-bold shadow-md shadow-primary/20 hover:opacity-95 active:scale-98 transition text-xs sm:text-sm cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Download className="w-4 h-4" />
                    <span>
                      {processedResult
                        ? (lang === 'hi'
                            ? `रिसाइज ${targetType === 'photo' ? 'फोटो' : targetType === 'document' ? 'दस्तावेज़' : 'हस्ताक्षर'} डाउनलोड करें (${processedResult.sizeKb} KB • ${targetFormat === 'image/jpeg' ? 'JPG' : targetFormat === 'image/png' ? 'PNG' : 'WEBP'})`
                            : lang === 'mr'
                            ? `रिसाइझ ${targetType === 'photo' ? 'फोटो' : targetType === 'document' ? 'दस्तऐवज' : 'स्वाक्षरी'} डाउनलोड करा (${processedResult.sizeKb} KB • ${targetFormat === 'image/jpeg' ? 'JPG' : targetFormat === 'image/png' ? 'PNG' : 'WEBP'})`
                            : modeConfig.downloadReady(processedResult.sizeKb, targetFormat === 'image/jpeg' ? 'jpg' : targetFormat === 'image/png' ? 'png' : 'webp'))
                        : (lang === 'hi'
                            ? `डाउनलोड करने के लिए पहले फ़ाइल चुनें`
                            : lang === 'mr'
                            ? `डाउनलोड करण्यासाठी आधी फाईल निवडा`
                            : modeConfig.downloadEmpty)}
                    </span>
                  </button>

                  {hasDownloaded && processedResult && downloadedFileName && (
                    <div role="status" className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3 text-xs space-y-2">
                      <div className="flex items-center gap-2 font-bold text-emerald-800 dark:text-emerald-200">
                        <CheckCircle2 className="w-4 h-4 shrink-0" />
                        <span>Download started: {downloadedFileName}</span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        In Chrome, open <strong>⋮ → Downloads</strong> to find the file, then upload it to the application form. This {processedResult.format} is {processedResult.width} × {processedResult.height} px and {processedResult.sizeKb} KB.
                      </p>
                      <button
                        type="button"
                        onClick={handleDownload}
                        className="min-h-[40px] rounded-lg border border-emerald-600/40 bg-card px-3 py-2 font-semibold text-emerald-800 dark:text-emerald-200 transition hover:bg-emerald-500/10"
                      >
                        Download again
                      </button>
                    </div>
                  )}

                  <FeedbackPrompt downloaded={hasDownloaded} tool={targetType} />

                  {processedResult && (
                    <>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-card border border-border text-foreground hover:bg-muted text-xs font-semibold transition cursor-pointer"
                        >
                          {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>{copied ? 'Copied!' : 'Copy to Clipboard'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setIsInspectModalOpen(true)}
                          className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-card border border-border text-foreground hover:bg-muted text-xs font-semibold transition cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5 text-primary" />
                          <span>Inspect Detail</span>
                        </button>
                      </div>

                      <button
                        id="download-pdf-btn"
                        type="button"
                        onClick={handleDownloadPdf}
                        disabled={isGeneratingPdf}
                        className={`w-full flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl border text-xs font-bold transition cursor-pointer ${
                          targetType === 'document'
                            ? 'bg-amber-500/15 hover:bg-amber-500/25 text-amber-800 dark:text-amber-200 border-amber-500/30 shadow-xs'
                            : 'bg-card hover:bg-muted/70 text-foreground border-border'
                        }`}
                        title="Download compliant single-page PDF (< 300 KB) for UPSC OTR, GATE & State PSC portals"
                      >
                        <FileText className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                        <span>
                          {isGeneratingPdf
                            ? 'Generating PDF Document...'
                            : `Download as PDF (${targetType === 'document' ? 'UPSC / GATE / PSC < 300 KB' : 'PDF Format'})`}
                        </span>
                      </button>

                      {/* Send applicants only to the selected preset's official destination. */}
                      {(selectedPreset?.id === 'ctet-exam' || selectedPreset?.id === 'ctet-photo' || (hasDownloaded && Boolean(selectedPreset?.sourceUrl))) && (
                        <div className="pt-3 border-t border-border/80 space-y-2">
                          <div className="p-3 rounded-xl bg-primary/10 border border-primary/25 space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-bold text-foreground flex items-center gap-1.5">
                                <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                                <span>{requiresNoticeCheck ? 'Check the official source' : 'Official Portal Submission'}</span>
                              </span>
                              {!requiresNoticeCheck && <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-primary/20 text-primary font-bold">
                                48–72h Window
                              </span>}
                            </div>
                            <p className="text-[11px] text-muted-foreground leading-relaxed">
                              {requiresNoticeCheck ? 'Reopen your downloaded image and compare it with the instructions in your active application. The source below is a reference, not an upload form.' : selectedPreset?.id === 'ctet-exam' || selectedPreset?.id === 'ctet-photo'
                                ? 'CBSE discrepancy notifications require re-uploading corrected images within 48 to 72 hours. Jump straight to the login portal below.'
                                : 'After checking the file in Downloads, upload it only on the official portal for this selected exam.'}
                            </p>
                            <a
                              href={selectedPreset?.sourceUrl || 'https://ctet.nic.in'}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs transition shadow-2xs"
                            >
                              <span>
                                {selectedPreset?.id === 'ctet-exam' || selectedPreset?.id === 'ctet-photo'
                                  ? 'Open ctet.nic.in Candidate Login'
                                  : `Open ${selectedPreset?.sourceLabel || 'official application portal'}`}
                              </span>
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </div>

              </div>

              {/* Card 2: Custom Dimensions & Units Controls */}
              {compactStudio && selectedPreset && <details className="compact-requirements"><summary>Preset requirements</summary><p>{selectedPreset.notes}</p><p>Ink: {selectedPreset.inkRequirement}. Verify the current application notice.</p></details>}
              {compactStudio && <button type="button" className="compact-advanced" aria-expanded={studioAdvanced} aria-controls="studio-custom-bounds" onClick={() => setStudioAdvanced(!studioAdvanced)}><SlidersHorizontal size={15} />Advanced settings<ChevronDown size={14} /></button>}
              <SettingsPanel id={compactStudio ? 'studio-custom-bounds' : undefined} hidden={compactStudio && !studioAdvanced} className="custom-export-settings bg-card border border-border rounded-2xl p-4 sm:p-5 shadow-xs space-y-4 text-xs">
                {focusedWorkspace && <summary className="cursor-pointer font-semibold text-sm">Advanced settings <span className="text-xs font-normal text-muted-foreground">· pixels, cm and KB limits</span></summary>}
                <div className="flex items-center justify-between border-b border-border/60 pb-2">
                  <span className="font-bold text-foreground flex items-center gap-1.5">
                    <Scaling className="w-4 h-4 text-primary" />
                    <span>{lang === 'hi' ? 'कस्टम आकार और सीमाएँ' : lang === 'mr' ? 'कस्टम आकार आणि मर्यादा' : 'Custom Dimensions & Bounds'}</span>
                  </span>
                  <div className="flex rounded-lg border border-border p-0.5 bg-muted/40">
                    {(['px', 'cm', 'mm', 'in'] as UnitType[]).map((u) => (
                      <button
                        key={u}
                        type="button"
                        onClick={() => handleUnitChange(u)}
                        aria-label={`Select unit ${u}`}
                        className={`min-h-[36px] min-w-[36px] flex items-center justify-center rounded text-[11px] font-mono transition cursor-pointer ${
                          unit === u
                            ? 'bg-primary text-primary-foreground font-bold'
                            : 'text-muted-foreground hover:text-foreground'
                        }`}
                      >
                        {u}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Width & Height Inputs */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label htmlFor="width-input" className="text-muted-foreground font-medium flex justify-between">
                      <span>Width ({unit})</span>
                      <span className="font-mono text-foreground font-bold">{targetWidthPx}px</span>
                    </label>
                    <div className="flex items-center border border-border rounded-lg overflow-hidden bg-background min-h-[44px]">
                      <button
                        type="button"
                        onClick={() => adjustWidth(-1)}
                        aria-label="Decrease width"
                        className="w-7 sm:w-8 min-w-[28px] sm:min-w-[32px] shrink-0 min-h-[44px] flex items-center justify-center hover:bg-muted font-bold text-foreground cursor-pointer text-sm select-none"
                      >
                        -
                      </button>
                      <input
                        id="width-input"
                        type="text"
                        inputMode="decimal"
                        aria-label={`Target width in ${unit}`}
                        value={widthInput}
                        onChange={(e) => handleWidthChange(e.target.value)}
                        className="w-full min-w-0 px-0.5 text-center font-mono font-bold text-sm text-foreground bg-transparent focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => adjustWidth(1)}
                        aria-label="Increase width"
                        className="w-7 sm:w-8 min-w-[28px] sm:min-w-[32px] shrink-0 min-h-[44px] flex items-center justify-center hover:bg-muted font-bold text-foreground cursor-pointer text-sm select-none"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label htmlFor="height-input" className="text-muted-foreground font-medium flex justify-between">
                      <span>Height ({unit})</span>
                      <span className="font-mono text-foreground font-bold">{targetHeightPx}px</span>
                    </label>
                    <div className="flex items-center border border-border rounded-lg overflow-hidden bg-background min-h-[44px]">
                      <button
                        type="button"
                        onClick={() => adjustHeight(-1)}
                        aria-label="Decrease height"
                        className="w-7 sm:w-8 min-w-[28px] sm:min-w-[32px] shrink-0 min-h-[44px] flex items-center justify-center hover:bg-muted font-bold text-foreground cursor-pointer text-sm select-none"
                      >
                        -
                      </button>
                      <input
                        id="height-input"
                        type="text"
                        inputMode="decimal"
                        aria-label={`Target height in ${unit}`}
                        value={heightInput}
                        onChange={(e) => handleHeightChange(e.target.value)}
                        className="w-full min-w-0 px-0.5 text-center font-mono font-bold text-sm text-foreground bg-transparent focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => adjustHeight(1)}
                        aria-label="Increase height"
                        className="w-7 sm:w-8 min-w-[28px] sm:min-w-[32px] shrink-0 min-h-[44px] flex items-center justify-center hover:bg-muted font-bold text-foreground cursor-pointer text-sm select-none"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                {isBdActive && selectedPreset && (targetWidthPx !== selectedPreset.widthPx || targetHeightPx !== selectedPreset.heightPx) && (
                  <div className="p-2.5 rounded-lg border border-amber-500/40 bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs space-y-1.5">
                    <div className="flex items-center gap-1.5 font-bold">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0 text-amber-600" />
                      <span>Teletalk Strict Dimension Warning</span>
                    </div>
                    <p className="text-[11px] leading-relaxed">
                      Teletalk strictly checks for exactly {selectedPreset.widthPx}×{selectedPreset.heightPx} px. Deviating will cause upload failure on alljobs.teletalk.com.bd.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setWidth(selectedPreset.widthPx);
                        setHeight(selectedPreset.heightPx);
                        setWidthInput(String(selectedPreset.widthPx));
                        setHeightInput(String(selectedPreset.heightPx));
                        setUnit('px');
                      }}
                      className="px-2 py-0.5 rounded bg-amber-600 text-white font-bold text-[10px] hover:bg-amber-700 transition cursor-pointer"
                    >
                      Reset to {selectedPreset.widthPx}×{selectedPreset.heightPx} px
                    </button>
                  </div>
                )}

                {/* Target File Size Bounds Panel (Min KB - Max KB) */}
                <div className="space-y-2 pt-2 border-t border-border/60">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-foreground">Target File Bounds</span>
                    <span className="font-mono text-primary font-bold">{minKb} KB – {maxKb} KB</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label htmlFor="min-kb-input" className="text-muted-foreground text-[11px] block" title="Automatically pads tiny JPGs up to this minimum KB without blurring pixels">Min KB (Increase Floor)</label>
                      <div className="flex items-center border border-border rounded-lg overflow-hidden bg-background min-h-[44px]">
                        <button
                          type="button"
                          onClick={() => adjustMinKb(-1)}
                          aria-label="Decrease minimum KB limit"
                          className="w-7 sm:w-8 min-w-[28px] sm:min-w-[32px] shrink-0 min-h-[44px] flex items-center justify-center hover:bg-muted font-bold text-foreground cursor-pointer text-sm select-none"
                        >
                          -
                        </button>
                        <input
                          id="min-kb-input"
                          type="text"
                          inputMode="numeric"
                          aria-label="Minimum file size in KB"
                          value={minKbInput}
                          onChange={(e) => handleMinKbChange(e.target.value)}
                          className="w-full min-w-0 px-0.5 text-center font-mono font-bold text-sm text-foreground bg-transparent focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => adjustMinKb(1)}
                          aria-label="Increase minimum KB limit"
                          className="w-7 sm:w-8 min-w-[28px] sm:min-w-[32px] shrink-0 min-h-[44px] flex items-center justify-center hover:bg-muted font-bold text-foreground cursor-pointer text-sm select-none"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="max-kb-input" className="text-muted-foreground text-[11px] block" title="Automatically compresses oversized uploads below this maximum KB limit">Max KB (Reduce Limit)</label>
                      <div className="flex items-center border border-border rounded-lg overflow-hidden bg-background min-h-[44px]">
                        <button
                          type="button"
                          onClick={() => adjustMaxKb(-1)}
                          aria-label="Decrease maximum KB limit"
                          className="w-7 sm:w-8 min-w-[28px] sm:min-w-[32px] shrink-0 min-h-[44px] flex items-center justify-center hover:bg-muted font-bold text-foreground cursor-pointer text-sm select-none"
                        >
                          -
                        </button>
                        <input
                          id="max-kb-input"
                          type="text"
                          inputMode="numeric"
                          aria-label="Maximum file size in KB"
                          value={maxKbInput}
                          onChange={(e) => handleMaxKbChange(e.target.value)}
                          className="w-full min-w-0 px-0.5 text-center font-mono font-bold text-sm text-foreground bg-transparent focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => adjustMaxKb(1)}
                          aria-label="Increase maximum KB limit"
                          className="w-7 sm:w-8 min-w-[28px] sm:min-w-[32px] shrink-0 min-h-[44px] flex items-center justify-center hover:bg-muted font-bold text-foreground cursor-pointer text-sm select-none"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

              </SettingsPanel>

            </div>

          </div>
        </div>
      )}

      {canvasFirst && !compactStudio && !focusedWorkspace && !isCoastGuardActive && !isTnpscActive && presetSelector}

      {/* On-Screen Signature Drawing Pad Modal */}
      {isDrawingPadOpen && (
        <Suspense fallback={<div role="status" className="fixed inset-0 z-50 grid place-items-center bg-slate-950/80 text-white">Loading signature pad…</div>}>
        <SignaturePadModal
          isOpen={isDrawingPadOpen}
          onClose={() => setIsDrawingPadOpen(false)}
          onSave={(dataUrl) => {
            const img = new Image();
            img.onload = () => {
              setSourceImage(img);
              setSourceFileName('drawn_signature');
              setSourceOriginalSize(35000);
              setSourceDimensions({ width: img.naturalWidth, height: img.naturalHeight });
              initCropBox(img, selectedPreset ? selectedPreset.aspectRatio : targetWidthPx / targetHeightPx);
              setIsDrawingPadOpen(false);
            };
            img.src = dataUrl;
          }}
        />
        </Suspense>
      )}

      {/* 🔍 Full-Detail Signature Pixel Inspector & Quality Verification Modal (Mobile Lightbox / 100dvh Sheet) */}
      {isInspectModalOpen && processedResult && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modeConfig.inspectorTitle}
          data-modal-open="true"
          className={`fixed inset-0 z-50 flex items-center justify-center ${isInspectFullscreen ? 'p-0' : 'p-0 sm:p-4'} bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-150`}
          onClick={() => setIsInspectModalOpen(false)}
        >
          <div
            className={`w-full ${isInspectFullscreen ? 'h-full max-h-[100dvh] rounded-none border-0' : 'h-[100dvh] sm:h-auto sm:max-w-4xl sm:max-h-[92vh] sm:rounded-2xl border-0 sm:border'} bg-card border-border shadow-2xl overflow-hidden flex flex-col text-foreground`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between p-3.5 sm:p-4 border-b border-border bg-muted/30">
              <div className="space-y-0.5">
                <h3 className="text-base font-bold flex items-center gap-2 text-foreground">
                  <Maximize2 className="w-4 h-4 text-primary" />
                  <span>{modeConfig.inspectorTitle}</span>
                </h3>
                <p className="text-xs text-muted-foreground">
                  {modeConfig.inspectorDesc}
                </p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setIsInspectFullscreen((prev) => !prev)}
                  className="hidden sm:inline-flex p-2 rounded-xl hover:bg-muted text-muted-foreground hover:text-foreground transition cursor-pointer"
                  title={isInspectFullscreen ? 'Restore Standard Size' : 'Expand Edge-to-Edge Fullscreen'}
                >
                  <Maximize className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsInspectModalOpen(false)}
                  className="p-2 rounded-xl hover:bg-muted text-muted-foreground hover:text-foreground transition cursor-pointer"
                  title="Close Modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Inspection Toolbar: Mode & Zoom Level */}
            <div className="p-2.5 sm:p-3 border-b border-border bg-card flex flex-wrap items-center justify-between gap-2.5 text-xs">
              {/* Tab Selector */}
              <div className="flex rounded-lg border border-border p-0.5 bg-muted/40">
                <button
                  type="button"
                  onClick={() => setInspectTab('processed')}
                  className={`px-3 py-1 rounded-md font-medium transition cursor-pointer ${
                    inspectTab === 'processed'
                      ? 'bg-primary text-primary-foreground font-bold shadow-xs'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Processed ({processedResult.sizeKb} KB)
                </button>
                <button
                  type="button"
                  onClick={() => setInspectTab('original')}
                  className={`px-3 py-1 rounded-md font-medium transition cursor-pointer ${
                    inspectTab === 'original'
                      ? 'bg-primary text-primary-foreground font-bold shadow-xs'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  Raw Source
                </button>
              </div>

              {/* Zoom Buttons */}
              <div className="flex items-center gap-1">
                <span className="text-[11px] font-semibold text-muted-foreground mr-1">Zoom:</span>
                {[
                  { z: 1, label: '1x' },
                  { z: 1.5, label: '1.5x' },
                  { z: 2, label: '2x' },
                  { z: 3, label: '3x' }
                ].map((item) => (
                  <button
                    key={item.z}
                    type="button"
                    onClick={() => setInspectZoom(item.z)}
                    className={`px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-md text-[11px] font-mono transition cursor-pointer ${
                      inspectZoom === item.z
                        ? 'bg-primary text-primary-foreground font-bold'
                        : 'bg-muted/60 text-muted-foreground hover:text-foreground border border-border'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Inspection Stage / Canvas View with Natural Touch Fit & Pinch Inspection */}
            <div className="p-4 sm:p-6 bg-muted/40 dark:bg-slate-900/50 flex-1 flex items-center justify-center min-h-[260px] overflow-auto relative">
              <div className="relative inline-block border border-border/60 rounded-lg shadow-md bg-white overflow-hidden p-2 sm:p-3 max-w-full">
                {inspectTab === 'processed' ? (
                  <img
                    src={processedResult.dataUrl}
                    alt={modeConfig.previewAlt}
                    style={{
                      transform: `scale(${inspectZoom})`,
                      transformOrigin: 'center',
                      transition: 'transform 0.15s ease-out'
                    }}
                    className="max-h-[50vh] sm:max-h-60 max-w-full object-contain select-none"
                  />
                ) : (
                  sourceImage && (
                    <img
                      src={sourceImage.src}
                      alt={`Original Source ${modeConfig.noun}`}
                      style={{
                        transform: `scale(${inspectZoom * 0.6}) rotate(${rotation}deg) scaleX(${flipH ? -1 : 1}) scaleY(${flipV ? -1 : 1})`,
                        transformOrigin: 'center',
                        transition: 'transform 0.15s ease-out'
                      }}
                      className="max-h-[50vh] sm:max-h-60 max-w-full object-contain select-none"
                    />
                  )
                )}
              </div>
            </div>

            {/* Technical Verification Status Bar */}
            <div className="p-2.5 sm:p-3 border-t border-border bg-muted/20 grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-center">
              <div className="p-2 rounded-lg bg-card border border-border/60">
                <div className="text-[10px] text-muted-foreground uppercase font-semibold">Dimensions</div>
                <div className="font-mono font-bold text-foreground">{targetWidthPx} × {targetHeightPx} px</div>
              </div>
              <div className="p-2 rounded-lg bg-card border border-border/60">
                <div className="text-[10px] text-muted-foreground uppercase font-semibold">Exact Size</div>
                <div className="font-mono font-bold text-emerald-600 dark:text-emerald-400">{processedResult.sizeKb} KB</div>
              </div>
              <div className="p-2 rounded-lg bg-card border border-border/60">
                <div className="text-[10px] text-muted-foreground uppercase font-semibold">Format</div>
                <div className="font-mono font-bold text-foreground">{processedResult.format} (200 DPI)</div>
              </div>
              <div className="p-2 rounded-lg bg-card border border-border/60">
                <div className="text-[10px] text-muted-foreground uppercase font-semibold">Portal Status</div>
                <div className={`font-bold flex items-center justify-center gap-1 ${selectedPreset?.portalExactSpecsVerified === false || (selectedPreset && inspectExport(processedResult, selectedPreset).length > 0) ? 'text-amber-700 dark:text-amber-300' : 'text-emerald-600 dark:text-emerald-400'}`}>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{isUppscPcsJActive && !(selectedPreset && inspectExport(processedResult, selectedPreset).length > 0) ? 'Ready for OTR upload' : selectedPreset?.portalExactSpecsVerified === false ? 'Check advertisement' : selectedPreset && inspectExport(processedResult, selectedPreset).length > 0 ? 'Preset mismatch' : 'Verified OK'}</span>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="p-3 sm:p-4 border-t border-border bg-card flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2.5">
              <button
                type="button"
                onClick={() => setIsInspectModalOpen(false)}
                className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold transition text-center cursor-pointer"
              >
                Close Inspector
              </button>
              <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex-1 sm:flex-none px-3.5 py-2.5 rounded-xl border border-border bg-card hover:bg-muted text-xs font-semibold transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  disabled={isGeneratingPdf}
                  className="flex-1 sm:flex-none px-3.5 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-700 dark:text-amber-300 border border-amber-500/30 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer"
                  title="Download as single-page PDF document"
                >
                  <FileText className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                  <span>{isGeneratingPdf ? 'PDF...' : 'Download PDF'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowExportChecks(true)}
                  className="w-full sm:w-auto px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold shadow-md shadow-primary/25 hover:opacity-95 transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download File</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Floating Toast Notification Stack & Mobile Conversion Bar */}
      {focusedWorkspace && toolMode === 'single' && sourceImage && <MobileConversionBar result={processedResult} busy={isProcessing || isDraggingCrop} error={uploadError} onReview={() => setShowExportChecks(true)} />}

      {/* 📱 Mobile Sticky Live Mini-Preview (PiP) Chip + Tap to Fullscreen */}
      {toolMode === 'single' && sourceImage && !isInspectModalOpen && !showExportChecks && (
        <div
          className="sm:hidden fixed right-3 z-30 flex flex-col items-end select-none pointer-events-none"
          style={{ bottom: focusedWorkspace ? 'calc(76px + env(safe-area-inset-bottom, 0px))' : 'calc(16px + env(safe-area-inset-bottom, 0px))' }}
        >
          {isMiniPreviewCollapsed ? (
            <button
              type="button"
              onClick={() => setIsMiniPreviewCollapsed(false)}
              aria-label="Expand live preview chip"
              className="pointer-events-auto p-2 rounded-full bg-card/95 text-foreground shadow-lg border border-border backdrop-blur-md hover:bg-muted flex items-center justify-center cursor-pointer transition active:scale-95"
              title="Show live mini-preview"
            >
              <Eye className="w-4 h-4 text-primary" />
            </button>
          ) : (
            <div className="pointer-events-auto w-[112px] bg-card/95 backdrop-blur-md rounded-xl border border-border shadow-xl overflow-hidden flex flex-col text-foreground transition-all">
              {/* Mini Header / Minimize Button */}
              <div className="flex items-center justify-between px-1.5 py-0.5 bg-muted/60 border-b border-border/60 text-[9px] font-bold text-muted-foreground">
                <span className="flex items-center gap-1 text-[9px] font-semibold text-foreground truncate">
                  <Eye className="w-2.5 h-2.5 text-primary shrink-0" />
                  Live Preview
                </span>
                <button
                  type="button"
                  onClick={() => setIsMiniPreviewCollapsed(true)}
                  aria-label="Minimize preview chip"
                  className="p-0.5 rounded hover:bg-muted text-muted-foreground hover:text-foreground cursor-pointer transition"
                  title="Minimize"
                >
                  <ChevronDown className="w-3 h-3" />
                </button>
              </div>

              {/* Tappable Thumbnail Stage */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => setIsInspectModalOpen(true)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setIsInspectModalOpen(true); } }}
                aria-label="Tap to inspect processed preview in fullscreen"
                className="relative p-1.5 bg-muted/20 flex items-center justify-center min-h-[52px] max-h-[76px] cursor-pointer group active:opacity-90"
                title="Tap for Fullscreen Inspection"
              >
                {(processedResult?.dataUrl || lastPreviewUrlRef.current) ? (
                  <img
                    src={processedResult?.dataUrl || lastPreviewUrlRef.current || ''}
                    alt="Mini preview"
                    className={`max-h-[56px] max-w-full object-contain rounded border border-border/50 shadow-2xs transition-opacity duration-150 ${isProcessing || isDraggingCrop ? 'opacity-70' : 'opacity-100'}`}
                  />
                ) : (
                  <div className="text-[9px] font-mono text-muted-foreground text-center py-2">
                    Preparing…
                  </div>
                )}
                {(isProcessing || isDraggingCrop) && (
                  <div className="absolute inset-0 bg-card/30 backdrop-blur-[0.5px] flex items-center justify-center">
                    <span className="w-3 h-3 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  </div>
                )}
              </div>

              {/* Status footer with KB and preset bounds pass/check */}
              <div
                role="button"
                tabIndex={0}
                onClick={() => setIsInspectModalOpen(true)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setIsInspectModalOpen(true); } }}
                className="px-1.5 py-0.5 bg-muted/40 border-t border-border/60 flex items-center justify-between text-[9px] font-mono cursor-pointer"
              >
                <span className="font-bold text-foreground">
                  {processedResult ? `${processedResult.sizeKb} KB` : '...'}
                </span>
                {processedResult && selectedPreset && (
                  <span
                    className={`font-bold flex items-center gap-0.5 ${
                      processedResult.sizeKb >= selectedPreset.minSizeKb && processedResult.sizeKb <= selectedPreset.maxSizeKb
                        ? 'text-emerald-600 dark:text-emerald-400'
                        : 'text-amber-600 dark:text-amber-400'
                    }`}
                  >
                    {processedResult.sizeKb >= selectedPreset.minSizeKb && processedResult.sizeKb <= selectedPreset.maxSizeKb ? '✓' : '⚠️'}
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      )}
      <ExportChecksDialog
        open={showExportChecks}
        result={processedResult}
        preset={selectedPreset}
        rule={exportRule}
        backgroundIssues={backgroundIssues}
        busy={isProcessing}
        mode={targetType}
        lang={lang}
        slateConfirmed={slateConfirmed}
        onConfirmSlate={setSlateConfirmed}
        upssscConfirmed={upssscConfirmed}
        onConfirmUpsssc={setUpssscConfirmed}
        tnpscPhotoConfirmed={tnpscPhotoConfirmed}
        onConfirmTnpscPhoto={setTnpscPhotoConfirmed}
        tnpscSignConfirmed={tnpscSignConfirmed}
        onConfirmTnpscSign={setTnpscSignConfirmed}
        onClose={() => setShowExportChecks(false)}
        onDownload={() => {
          handleDownload();
          setShowExportChecks(false);
        }}
        onRestore={() => {
          if (selectedPreset) applyPreset(selectedPreset);
          setShowExportChecks(false);
        }}
        onRemoveBackground={() => {
          setShowExportChecks(false);
          setTimeout(focusBackgroundFix, 120);
        }}
        onClean={() => {
          setShowExportChecks(false);
          setFilters((prev) => ({
            ...prev,
            cleanPaper: true,
            blackAndWhite: true,
            contrast: Math.max(prev.contrast, 20),
          }));
          addToast('Clean White Paper & Pure Ink Filter applied. Ruled lines bleached.', 'Filter Applied', 'success');
        }}
      />
      <ToastNotification toasts={toasts} onDismiss={removeToast} />

    </div>
  );
};

