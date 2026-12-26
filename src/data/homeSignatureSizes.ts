// Homepage "Signature Resize — Standard Sizes for Every Portal" chart, HowTo steps and FAQ.
// House rule: print only figures taken from an official source already cited on the exam page
// (examGuidance.ts / examPagesData.ts). Where a source is missing or two official figures
// conflict, the cell is left empty ("—") instead of guessing. See reports/ deploy log for the
// list of figures deliberately left out.

export interface SignatureSizeRow {
  exam: string;
  href: string;
  source: string;
  pixels: string | null;
  kb: string | null;
  physical: string | null;
}

export const SIGNATURE_SIZE_ROWS: SignatureSizeRow[] = [
  {
    exam: 'SSC (CGL, CHSL, MTS)',
    href: '/ssc-signature-resize/',
    source: 'CGL 2026, CHSL 2025 and MTS 2025 notices',
    pixels: null, // notices set no pixel size
    kb: '10–20 KB JPG',
    physical: null, // 6 × 2 cm (§9.6) vs 4 × 2 cm (Annexure IV) conflict
  },
  {
    exam: 'RRB NTPC',
    href: '/rrb-ntpc-signature-resize/',
    source: 'CEN 06/2025 §14.5.1 and CEN 07/2025 FAQ',
    pixels: 'At least 140 × 60 px',
    kb: '30–49 KB JPG',
    physical: '35 × 20 mm box',
  },
  {
    exam: 'IBPS',
    href: '/ibps-signature-resize/',
    source: 'IBPS CRP PO/MT-XVI notification, Annexure III',
    pixels: '140 × 60 px',
    kb: '10–20 KB JPG',
    physical: null,
  },
  {
    exam: 'UPSC (CAF)',
    href: '/upsc-signature-resize/',
    source: 'UPSC photo and signature upload instructions',
    pixels: '350–500 px',
    kb: '20–100 KB JPG',
    physical: null,
  },
  {
    exam: 'UPPSC (OTR)',
    href: '/uppsc-signature-resize/',
    source: 'UPPSC OTR scanning guidelines',
    pixels: null,
    kb: null, // OTR PDF says under 30 KB; application portals say 10–20 KB
    physical: '6 × 3 cm at 200 DPI',
  },
  {
    exam: 'APPSC (OTPR)',
    href: '/appsc-signature-resize/',
    source: 'APPSC OTPR registration form',
    pixels: null,
    kb: 'Under 30 KB JPG',
    physical: '3.5 × 1.5 cm',
  },
  {
    exam: 'BPSC',
    href: '/bpsc-signature-resize/',
    source: 'BPSC online user manual, Step 6',
    pixels: null, // English and Hindi pixel ranges in the manual conflict
    kb: 'Under 20 KB',
    physical: null,
  },
  {
    exam: 'OJAS (Gujarat Police / GPRB)',
    href: '/gujarat-police-photo-signature-resize/',
    source: 'GPRB Advt 202627/1–4 & ojas.gujarat.gov.in',
    pixels: '295 × 98 px @ 100 DPI',
    kb: 'Under 15 KB JPG',
    physical: '7.5 × 2.5 cm',
  },
];

export const SIGNATURE_SIZE_NOT_LISTED =
  'India Post GDS, PAN Card, Passport and other state PSCs are not in this chart yet because we have not confirmed one official figure for them. Open their tool pages and check the current notice.';

export interface HowToStep {
  name: string;
  text: string;
}

export const HOME_HOWTO_TITLE = 'How to resize a signature online';

export const HOME_HOWTO_STEPS: HowToStep[] = [
  {
    name: 'Check the upload rules',
    text: 'Read the upload instructions for your application. Note the image format, pixel dimensions and minimum and maximum file size.',
  },
  {
    name: 'Upload and crop your signature',
    text: 'Upload a clear scan or photograph of your own handwritten signature. Crop unused paper while keeping every stroke visible.',
  },
  {
    name: 'Set the preset or KB limits',
    text: 'Choose the matching preset or enter custom dimensions and KB bounds. Use paper cleanup only if it preserves the original strokes.',
  },
  {
    name: 'Download and inspect the JPG',
    text: 'Download the JPG, reopen it at actual size and inspect its clarity. Check the file properties and the application preview before submitting.',
  },
];

export const HOME_FAQS = [
  {
    q: 'What is the standard signature size for online forms?',
    a: 'Most Indian government and exam portals require a clear JPG/JPEG signature on unruled white paper in black ink, commonly 10–20 KB (SSC, IBPS, SBI) or 30–49 KB (RRB NTPC, Station Master) with box or pixel specs such as 140 × 60 px, 3.5 × 1.5 cm, or 50 × 20 mm. Set your width, height, DPI, and KB bounds in the signature resize tool above, check your active exam notice, and inspect the downloaded JPG at normal size.',
  },
  {
    q: 'How do I resize a signature to 10–20 KB?',
    a: 'Upload a clear scan of your signature and crop away unused paper. Pick your exam preset, or set Min KB to 10 and Max KB to 20 in Target File Bounds, then export as JPG. Check the exact file size in Export checks before you download, and reopen the JPG at actual size to make sure every stroke is still sharp.',
  },
  {
    q: 'What is the signature size for SSC, RRB and IBPS?',
    a: 'SSC: the CGL 2026, CHSL 2025 and MTS 2025 notices ask for a 10–20 KB JPG/JPEG; they set no pixel size and their cm figures conflict (6 × 2 cm vs 4 × 2 cm). RRB NTPC: CEN 06/2025 and CEN 07/2025 ask for a 30–49 KB JPG/JPEG of at least 140 × 60 px, signed inside a 35 × 20 mm box. IBPS: 140 × 60 px and 10–20 KB JPG. Always confirm against the notice for your exact cycle.',
  },
  {
    q: 'What is the signature size for UPSC and OJAS?',
    a: 'UPSC (CAF) asks for a 20–100 KB JPG signature measuring 350–500 px. Gujarat Police (GPRB / OJAS) asks for a JPG strictly under 15 KB (target ≤14.5 KB) at 7.5 × 2.5 cm (295 × 98 px @ 100 DPI or 886 × 295 px @ 300 DPI). Note that GPSC OJAS notices can use a different limit (5–20 KB), so always check the active advertisement before uploading.',
  },
  {
    q: 'Why does my portal reject my signature file?',
    a: 'The usual causes are a file outside the KB range, the wrong format, or a blurred or cut-off signature. Set both Min KB and Max KB to the portal limits, export a real JPG (renaming a PNG, WebP or PDF does not convert it), keep every stroke inside the crop, and use Clean White Paper to remove shadows. The Portal upload diagnostics section above walks through each error message.',
  },
];
