export type UnitType = 'px' | 'cm' | 'mm' | 'in';

export type OutputFormat = 'image/jpeg' | 'image/png' | 'image/webp';

export interface BatchSignatureItem {
  id: string;
  file?: File;
  fileName: string;
  originalSize: number;
  image: HTMLImageElement;
  status: 'pending' | 'processing' | 'done' | 'error';
  rotation: number;
  flipH: boolean;
  flipV: boolean;
  customCrop?: CropArea;
  sourceUrl?: string;
  resultBlob?: Blob;
  resultDataUrl?: string;
  resultSizeKb?: number;
  resultWidth?: number;
  resultHeight?: number;
  withinBounds?: boolean;
  errorMessage?: string;
}

export interface ExamPreset {
  id: string;
  name: string;
  shortCode: string;
  authority: string;
  category:
    | 'SSC'
    | 'Banking'
    | 'UPSC'
    | 'Engineering'
    | 'Railways'
    | 'Identity'
    | 'State PSC'
    | 'Law'
    | 'Management'
    | 'Defense'
    | 'Teaching'
    | 'PSU & Regulators'
    | 'International'
    | 'General';
  country?: 'IN' | 'PK' | 'PH' | 'BD' | 'NP' | 'LK' | 'ID' | 'US' | 'UK' | 'CA' | 'AU' | 'SA' | 'KR' | 'SG' | 'VN' | 'GH' | 'NZ' | 'QA' | 'BR' | 'TH' | 'KE' | 'GLOBAL';
  widthPx: number;
  heightPx: number;
  widthCm?: number;
  heightCm?: number;
  minKb: number;
  maxKb: number;
  recommendedKb: number;
  dpi: number;
  format: 'JPG' | 'JPEG' | 'PNG';
  aspectRatio: number; // width / height
  notes: string;
  inkRequirement: 'Black Ink Only' | 'Black or Blue Ink' | 'Any Ink' | 'Ink specified in your application';
  isPopular?: boolean;
  targetType?: 'signature' | 'photo' | 'document';
  requiresNameDate?: boolean;
  /** Only true when the selected recruitment source requires a physical slate. */
  requiresPhysicalSlate?: boolean;
  faceGuide?: boolean;
  docCategory?: string;
  sourceUrl?: string;
  sourceLabel?: string;
  /** False when a source omits universal exact pixel requirements for this post. */
  portalExactSpecsVerified?: boolean;
  /** Additional search aliases matched by preset comboboxes and site search. */
  searchTerms?: string;
}

export type ToolTargetMode = 'signature' | 'photo' | 'document';


export interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface FilterOptions {
  cleanPaper: boolean; // Auto-whitens paper and enhances ink contrast
  brightness: number;  // -50 to +50 (default 0)
  contrast: number;    // -50 to +50 (default 0)
  blackAndWhite: boolean;
  threshold: number;   // 0-255 (for signature sharpening)
}

export interface ResizeConfig {
  unit: UnitType;
  width: number;
  height: number;
  dpi: number;
  lockAspectRatio: boolean;
  minKb: number;
  maxKb: number;
  format: OutputFormat;
  rotation: number;    // 0, 90, 180, 270
  flipHorizontal: boolean;
  flipVertical: boolean;
}

export interface ProcessedImageResult {
  blob: Blob;
  dataUrl: string;
  width: number;
  height: number;
  sizeBytes: number;
  sizeKb: number;
  format: string;
  withinTargetBounds: boolean;
  paddedToMinKb?: boolean;
}
