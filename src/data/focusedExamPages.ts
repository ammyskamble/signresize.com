import type { ExamPageInfo } from './examPagesData';

const verifiedOn = '2026-10-03';
const sbiSources = [
  { label: 'SBI Careers: choose your current PO or Clerk notification', url: 'https://sbi.co.in/web/careers/current-openings' },
  { label: 'SBI signature guidance example (specialist recruitment, January 2026)', url: 'https://home.sbi.bank.in/documents/77530/52947104/12012026_FINAL%2BDETAILED%2BADVT%2BSCO%2B20%2BAVP%2BHR%2B%281%29.pdf/12012026_FINAL%20DETAILED%20ADVT%20SCO%2020%20AVP%20HR%20%281%295c0e.pdf?t=1768197915210' },
];
const ossscSources = [
  { label: 'OSSSC official recruitment portal - Radiographer-2026 listed under Advertisement No. IIE-60/2026-2630/OSSSC', url: 'https://www.osssc.gov.in/Public/OSSSC/Default.aspx' },
  { label: 'OSSSC official upload guide - requirements are applicable by post', url: 'https://www.osssc.gov.in/Docs/WHATSNEW_How_do_I_OSSSC.pdf' },
];
const ossscSignature: ExamPageInfo = {
  slug: 'osssc-signature-resize', presetId: 'osssc-preset',
  pageTitle: 'OSSSC Radiographer Signature Resizer (20 to 50 KB) - SignResize',
  metaDescription: 'Prepare a Radiographer-2026 OSSSC signature between 20 KB and 50 KB. Private browser tool with official OSSSC source links and an advertisement-specific checklist.',
  keywords: 'osssc radiographer signature resize, osssc signature size 20 to 50 kb, osssc radiographer 2026 signature upload, odisha subordinate signature compressor',
  h1: 'OSSSC Radiographer Signature Resizer (20 KB - 50 KB)',
  subheading: 'For OSSSC Radiographer-2026: prepare a 20-50 KB signature file, then confirm the active-advertisement requirements before submitting.',
  authority: 'Odisha Sub-ordinate Staff Selection Commission (OSSSC)',
  targetExams: 'OSSSC Radiographer-2026 (Advertisement No. IIE-60/2026-2630/OSSSC only)',
  widthPx: 140, heightPx: 60, widthCm: 3.5, heightCm: 1.5,
  minKb: 20, maxKb: 50, recommendedKb: 35, dpi: 200,
  ink: 'Use the signature presentation required by the current advertisement',
  aspectRatioLabel: '7:3 tool default (not a universal OSSSC pixel rule)',
  hidePhysicalSize: true,
  pixelNote: 'The official OSSSC upload guide gives file bounds and says requirements apply by post. 140x60 px is this tool default, not a claimed universal OSSSC requirement.',
  guidanceLabel: 'OSSSC Radiographer-2026 upload guidance', verifiedOn: '2026-10-20', sources: ossscSources,
  strictNotice: 'This page is calibrated for Radiographer-2026, not every OSSSC recruitment. Check the active advertisement and application screen before upload.',
  relatedTools: ['osssc-photo-resizer', 'photo-resizer'],
  tips: [
    'Use the same signature format and ink presentation required by the Radiographer-2026 advertisement.',
    'Use the Clean White Paper filter only when it preserves the clarity of the signature.',
    'Confirm the downloaded file is between 20 KB and 50 KB before upload.',
    'For CRE, RI, ARI, Amin, PEO, Nursing Officer, or other vacancies, use that recruitment notice instead of this preset.',
  ],
  faqs: [
    { q: 'What signature size does this OSSSC tool use?', a: 'This page is for OSSSC Radiographer-2026 and targets 20 KB to 50 KB. OSSSC requirements vary by post, so confirm the active advertisement and application screen for a different recruitment.' },
    { q: 'Is 140x60 px mandatory for every OSSSC signature?', a: 'No. The official upload guide used here does not establish one universal OSSSC pixel rule. This tool uses 140x60 px only as a practical crop default.' },
  ],
};
const ossscPhoto: ExamPageInfo = {
  slug: 'osssc-photo-resizer', presetId: 'osssc-radiographer-photo',
  pageTitle: 'OSSSC Radiographer Photo Resizer (20 to 100 KB) - SignResize',
  metaDescription: 'Prepare a recent passport-style photo for OSSSC Radiographer-2026 between 20 KB and 100 KB. Private browser photo resizer with official-source links and an advertisement-specific checklist.',
  keywords: 'osssc photo resizer, osssc radiographer photo size 20 to 100 kb, osssc photo compressor, osssc radiographer 2026 photo upload, odisha subordinate photo resize',
  h1: 'OSSSC Radiographer Photo Resizer (20 KB - 100 KB)',
  subheading: 'Prepare a recent photo for OSSSC Radiographer-2026 within the 20-100 KB file range. Check the active advertisement before upload because OSSSC requirements differ by post.',
  authority: 'Odisha Sub-ordinate Staff Selection Commission (OSSSC)',
  targetExams: 'OSSSC Radiographer-2026 (Advertisement No. IIE-60/2026-2630/OSSSC only)',
  widthPx: 350, heightPx: 450, widthCm: 3.5, heightCm: 4.5,
  minKb: 20, maxKb: 100, recommendedKb: 60, dpi: 100,
  ink: 'Recent colour passport-style photograph', aspectRatioLabel: '7:9 SignResize crop default',
  hidePhysicalSize: true,
  pixelNote: 'The available official OSSSC source states the file range and format, not a mandatory pixel canvas. This tool defaults to a 7:9, 350x450 px crop; do not treat that as an OSSSC-mandated pixel rule.',
  guidanceLabel: 'OSSSC Radiographer-2026 upload guidance', verifiedOn: '2026-10-20', sources: ossscSources,
  strictNotice: 'Use this preset only for Radiographer-2026. For every other OSSSC recruitment, follow the current advertisement and application screen rather than reusing this photo setting.',
  relatedTools: ['osssc-signature-resize', 'photo-resizer'],
  tips: [
    'Start with a clear, recent colour photograph that visibly identifies the candidate.',
    'Use a clean, plain background and ensure the face is sharply focused before compression.',
    'Download JPG and verify that the actual file is between 20 KB and 100 KB.',
    'Open the Radiographer-2026 application instructions again before submitting; do not assume this setting applies to CRE or another post.',
  ],
  faqs: [
    { q: 'What photo file size does OSSSC Radiographer-2026 require?', a: 'The Radiographer-2026 source used for this page specifies a recent photograph in JPG/JPEG/PNG format from 20 KB to 100 KB. Check the active OSSSC advertisement before submission.' },
    { q: 'What pixel size should I use for an OSSSC photo?', a: 'The official source linked here specifies file size and format, not one mandatory pixel value. This tool uses a 350x450 px, 7:9 crop default so you can produce a clear file, but it is not presented as an official OSSSC pixel requirement.' },
    { q: 'Can I use this OSSSC photo preset for CRE, RI, ARI, Amin or PEO?', a: 'No. OSSSC states that upload rules are applicable by post. Use the current advertisement and application screen for that recruitment.' },
  ],
};
const sbi: ExamPageInfo = {
  slug: 'sbi-signature-resize', presetId: 'sbi-signature',
  pageTitle: 'SBI Signature Resizer – 10–20 KB, 140×60 px | SignResize',
  metaDescription: 'Resize your handwritten SBI signature to 140×60 pixels and 10–20 KB JPG online. Free private tool for PO and Clerk applicants, with upload guidance and source links.',
  keywords: 'sbi signature resizer, sbi signature resize, sbi signature size 10 to 20 kb, sbi po signature resize, sbi clerk signature resizer',
  h1: 'SBI Signature Resizer',
  subheading: 'Upload a scan or photograph of your handwritten signature, crop to 140×60 pixels and download a 10–20 KB JPG. Check your recruitment notification before submitting.',
  authority: 'State Bank of India (SBI)', targetExams: 'SBI PO and SBI Clerk applications, subject to the current notification',
  widthPx: 140, heightPx: 60, widthCm: 1.778, heightCm: 0.762,
  minKb: 10, maxKb: 20, recommendedKb: 15, dpi: 200,
  ink: 'Black ink on white paper', aspectRatioLabel: '7:3', hidePhysicalSize: true,
  guidanceLabel: 'SBI upload guidance', verifiedOn, sources: sbiSources,
  pixelNote: '140×60 pixels is a preferred size in the linked SBI example; confirm your current PO or Clerk notification.',
  strictNotice: 'Use your own handwritten signature in black ink on white paper. Capital-letter signatures are not accepted. Resizing cannot guarantee acceptance by SBI.',
  tips: [
    'Photograph or scan your own handwritten signature in clear, even light.',
    'Crop away unused paper without cutting off any signature strokes.',
    'Download JPG and verify the actual file is between 10 KB and 20 KB.',
    'Check your exact PO or Clerk notification and inspect the portal preview before submission.',
  ],
  faqs: [
    { q: 'How do I use the SBI signature resizer?', a: 'Upload your handwritten signature image, adjust the crop, review the 140×60 pixel output and download the JPG. Check that its size is within 10–20 KB before uploading to SBI.' },
    { q: 'What is the SBI signature size?', a: 'The linked SBI recruitment example specifies 10–20 KB and prefers 140×60 pixels. PO and Clerk candidates should confirm the upload instructions in their own current notification.' },
    { q: 'Can I use a typed or drawn digital signature?', a: 'Use a scan or photograph of your physical handwritten signature for the exam application. The drawing and typing tools on this website serve other purposes.' },
    { q: 'Why does SBI reject my signature file?', a: 'Check the file format, both file-size limits, legibility, complete crop and black ink on white paper. A suitable file size alone does not guarantee acceptance.' },
  ],
  relatedTools: ['sbi-po-signature-resize', 'sbi-clerk-signature-resize', 'ibps-signature-resize'],
};

export const FOCUSED_EXAM_PAGES: ExamPageInfo[] = [ossscPhoto, sbi, {
  slug: 'iit-jam-signature-resize', presetId: 'iit-jam',
  pageTitle: 'IIT JAM Signature Resize 2027 (50–150 KB) – JOAPS Resizer | SignResize',
  metaDescription: 'Free IIT JAM 2027 signature resizer & compressor. Format to official 560×160 px (7×2 cm) and 50–150 KB JPG for JOAPS portal. Automated padding prevents rejection.',
  keywords: 'iit jam signature resize 2027, iit jam signature resizer, iit jam signature size 2027, jam signature 50 to 150 kb, joaps signature resizer, iit jam photo and signature resize',
  h1: 'IIT JAM 2027 Signature Resize & Compressor (50 KB – 150 KB)',
  subheading: 'Resize your handwritten signature to the official 560×160 px (7.0×2.0 cm) dimensions and strict 50–150 KB JPG corridor. Client-side private tool calibrated for IIT Kharagpur JOAPS scrutiny.',
  authority: 'IIT Kharagpur · JAM 2027', targetExams: 'IIT JAM 2027 (M.Sc. & Joint Ph.D. Admissions)',
  widthPx: 560, heightPx: 160, widthCm: 7, heightCm: 2,
  minKb: 50, maxKb: 150, recommendedKb: 100, dpi: 203.2,
  ink: 'Black or dark blue ink on white paper', aspectRatioLabel: '7:2 (3.5:1)',
  guidanceLabel: 'JAM 2027 requirements', verifiedOn,
  physicalSizeNote: 'Official signing box: 7 cm wide × 2 cm high; this is not a universal pixel-to-centimetre conversion.',
  pixelNote: 'Width first: minimum 280×80 px, maximum 560×160 px. The tool defaults to the maximum size.',
  sources: [
    { label: 'JAM 2027 official signature requirements', url: 'https://www.jam.iitkgp.ac.in/doc-req.html' },
    { label: 'JAM 2026 brochure (previous cycle: 10–150 KB)', url: 'https://jam2026.iitb.ac.in/files/JAM2026_Brochure-2.pdf' },
  ],
  strictNotice: '⚠️ Mandatory JOAPS Rule: Sign inside a 7 cm wide × 2 cm high box on white paper using black or dark blue ink. JOAPS strictly rejects signatures below 50 KB or in all-capital letters. SignResize ensures guaranteed 50–150 KB compliance.',
  tips: [
    'Sign horizontally inside the 7×2 cm box and scan the complete signature without shadows.',
    'Crop tightly to the box border without clipping any strokes; inspect preview for clarity.',
    'Download JPG and check both the 50 KB minimum and 150 KB maximum for JAM 2027.',
    'Use the separate IIT JAM Photo Resizer for candidate photographs (20–200 KB).'
  ],
  faqs: [
    { q: 'What is the IIT JAM 2027 signature size and dimension?', a: 'The official JAM 2027 document guidelines require a scanned signature in JPG/JPEG format, file size strictly between 50 KB and 150 KB, signed inside a 7 cm wide × 2 cm high rectangular box (pixel limits: 280×80 px minimum, 560×160 px maximum).' },
    { q: 'Why does JOAPS reject signatures below 50 KB?', a: 'JOAPS enforces a strict 50 KB lower bound to ensure signatures retain crisp visual detail when scaled on Admit Cards and Scorecards. Clean digital scans often compress to 10–20 KB; SignResize automatically applies lossless JPEG comment padding to securely lift the file into the 50–150 KB corridor.' },
    { q: 'Can I use capital letters for IIT JAM signature?', a: 'No. Signatures written in ALL CAPITAL LETTERS or using only initials are disqualified by the organizing IIT without refund. Sign naturally in running handwriting.' },
    { q: 'Is the IIT JAM signature size the same as GATE?', a: 'No. IIT JAM requires a 7×2 cm box (560×160 px) and 50–150 KB. GATE specifies 480×160 px and 3–300 KB. Use the dedicated tools for each respective exam.' },
    { q: 'What pen color should I use for IIT JAM signature?', a: 'Use a black or dark blue ink ballpoint or gel pen on clean, unruled white paper. Do not use pencils, sketch pens, or lined notebook paper.' },
  ], relatedTools: ['iit-jam-photo-resize', 'gate-signature-resize'],
}, {
  slug: 'rrb-station-master-signature-resize',
  presetId: 'rrb-station-master',
  datePublished: '2026-11-12T09:00:00+05:30',
  dateModified: '2026-11-28T14:30:00+05:30',
  pageTitle: 'RRB Station Master Signature Size 2026 (30–49 KB) Resizer',
  metaDescription: 'Official RRB Station Master signature size (CEN 08/2026): strictly 30–49 KB JPG/JPEG, minimum 140×60 px (≥100 DPI), black ink on white paper in a 50×20 mm box. Free in-browser tool.',
  keywords: 'rrb station master signature size, rrb station master signature resize, rrb station master signature size in kb, cen 08/2026 signature size, rrb signature 30 to 49 kb, station master signature 50x20 mm, rrb station master document upload size',
  h1: 'RRB Station Master Signature Size (30–49 KB) Resizer',
  subheading: 'Official RRB Station Master (CEN 08/2026 para 16.6) signature size: strictly 30–49 KB JPG/JPEG, minimum 140 × 60 px (≥100 DPI), black ink on white paper in a 50 × 20 mm box.',
  datesStrip: 'CEN 08/2026 · Correction Window: 28 Nov – 7 Dec 2026 (applications closed 25 Nov) · Verified 28 Nov 2026',
  authority: 'Railway Recruitment Boards (RRB)',
  targetExams: 'RRB Station Master · CEN 08/2026',
  widthPx: 350,
  heightPx: 140,
  widthCm: 5.0,
  heightCm: 2.0,
  minKb: 30,
  maxKb: 49,
  recommendedKb: 40,
  dpi: 178,
  ink: 'Black ballpoint ink on unruled white paper; running handwriting (no capital letters)',
  aspectRatioLabel: '5:2 box canvas (50 × 20 mm)',
  hidePhysicalSize: true,
  pixelNote: '350 × 140 px is an editable 5:2 preparation canvas matching the 50 × 20 mm box proportions and comfortably exceeding the 140 × 60 px official minimum.',
  guidanceLabel: 'CEN 08/2026 official source verified',
  verifiedOn: '2026-11-28',
  sources: [
    { label: 'CEN 08/2026 Station Master: signature instructions, para 16.5 & 16.6(a)–(b)', url: 'https://rrb.indianrailways.gov.in/-/image/1793016771817CEN_08_2026_StationMaster.pdf/examsDocuments' },
    { label: 'RRB application portal (rrbapply.gov.in): live photo capture & active CEN verification', url: 'https://www.rrbapply.gov.in/' },
  ],
  strictNotice: 'Sources reviewed: Station Master CEN 08/2026 para 16.5 & 16.6(a)–(b). Upload only a 30–49 KB JPG/JPEG signature (min 140 × 60 px, ≥100 DPI) in black ink inside a 50 × 20 mm box in running handwriting. Capital letters are 100% disqualified. Photograph is captured live on rrbapply.gov.in.',
  relatedTools: ['rrb-ntpc-signature-resize', 'rrb-signature-resize', 'rrb-alp-signature-resize', 'rrb-group-d-photo-resize'],
  tips: [
    'Draw or sign inside a 50 mm × 20 mm box on plain, unruled white paper using a black ballpoint pen in natural running handwriting (capital or block letters strictly disqualified per para 16.6(b)).',
    'Scan at 100 DPI or higher and ensure the cropped signature meets at least 140 × 60 px without clipping any strokes.',
    'Export in JPG/JPEG format and confirm the final file weight is strictly between 30 KB and 49 KB. Any file exceeding 49 KB will be rejected by the portal.',
    'Beware of generic tools that output 50–70 KB files; the CEN 08/2026 portal ceiling is strictly 49 KB.',
    'Capture your photograph live inside the rrbapply.gov.in portal via webcam; do not try to replace live capture with an uploaded file.',
  ],
  faqs: [
    { q: 'What is the exact signature size in KB and pixels for RRB Station Master CEN 08/2026?', a: 'For RRB Station Master CEN 08/2026 (para 16.6), upload a JPG/JPEG signature strictly between 30 KB and 49 KB, with minimum dimensions of 140 × 60 pixels, scanned at ≥100 DPI. The signature must be signed with black ballpoint ink on unruled white paper inside a 50 × 20 mm box in natural running cursive handwriting.' },
    { q: 'Why does the RRB application portal reject signatures between 50 KB and 70 KB?', a: 'Some generic online resizers mistakenly use the older 30–70 KB range. Under CEN 08/2026 para 16.6(a), the RRB portal enforces an absolute ceiling of 49 KB. Any signature file measuring 50 KB to 70 KB triggers an immediate upload error on rrbapply.gov.in. SignResize strictly compresses signatures to the 30–49 KB corridor.' },
    { q: 'What is the physical box size for RRB Station Master vs RRB NTPC?', a: 'Station Master CEN 08/2026 specifies a 50 mm wide × 20 mm high box (5:2 ratio). In contrast, RRB NTPC (CEN 06/2025 Graduate & CEN 07/2025 Undergraduate) specifies a 35 mm × 20 mm box (7:4 ratio). Both require 30–49 KB and ≥140×60 px, but Station Master uses a wider signing corridor.' },
    { q: 'Does RRB Station Master require a scanned passport photo upload?', a: 'No. In CEN 08/2026, candidate photographs are captured live using a webcam or mobile phone camera directly inside the rrbapply.gov.in portal. You do not upload a photograph file. Avoid tools that sell photo upload presets for Station Master.' },
    { q: 'Why is a signature file smaller than 30 KB rejected by the RRB portal?', a: 'The RRB application portal rejects any signature file under 30 KB because excessively compressed files lose stroke definition when printed onto Admit Cards and Document Verification dockets. SignResize automatically adds lossless metadata padding to ensure clean crops never fall below the 30 KB threshold.' },
    { q: 'Can I sign in CAPITAL or BLOCK letters for RRB Station Master?', a: 'No. Para 16.6(b) of CEN 08/2026 explicitly states: "Signatures in Capital / Block Letters will not be accepted." Applications with block-letter signatures are rejected during scrutiny without refund. Always use natural running cursive handwriting.' },
    { q: 'What pen color and paper should I use for RRB Station Master signature?', a: 'Use a black ballpoint pen on plain, unruled, pure white paper. Do not use blue ink, gel pens that bleed, pencils, or lined notebook paper, as paper lines and faint ink trigger automated optical verification errors.' },
    { q: 'What are the community / caste certificate upload specifications for RRB?', a: 'Candidates from SC/ST categories seeking a free sleeper railway travel pass must upload their scanned community certificate as a clear PDF document strictly under 500 KB (recommended 100–400 KB). Other categories do not upload certificates during initial application.' },
    { q: 'What is the difference between editable canvas (350×140 px) and minimum pixels (140×60 px)?', a: '140 × 60 pixels is the official minimum threshold below which the portal rejects the upload. The SignResize preset uses a 350 × 140 pixel canvas (5:2 ratio) to give you an editable high-resolution working area that matches the 50 × 20 mm box perfectly while surpassing the minimum pixel mandate.' },
    { q: 'How do I upload and verify the signature in the rrbapply.gov.in application portal?', a: 'Resize your signature using this 30–49 KB preset, log in to rrbapply.gov.in, go to the Document Upload section, upload your JPG/JPEG, inspect the preview to ensure no edges or loops are clipped, and proceed to the live webcam photograph capture step.' },
    { q: 'When is the RRB Station Master CEN 08/2026 signature correction window?', a: 'The CEN 08/2026 modification/correction window runs from 28 November to 7 December 2026 on rrbapply.gov.in. If your signature needs re-uploading during the correction window, use this 30–49 KB preset and verify the preview before final submission.' },
  ],
}, {
  slug: 'up-police-si-signature-resize',
  presetId: 'up-police-si',
  pageTitle: 'UP Police SI 2026 Signature Resize (140×60 px, 30–50 KB) & Live Photo Rules – SignResize',
  metaDescription: 'UP Police SI 2026 (1,668 posts, closes 4 Jan): resize signature to 140×60 px and 30–50 KB JPG. Photograph is live capture in the application form (no photo file upload).',
  keywords: 'up police si signature resize, up police si 2026 signature size, up police si photo live capture, uppbpb si signature 30 to 50 kb, up police sub inspector 2026, up police si 140x60 px',
  h1: 'UP Police SI 2026 Signature Resizer (140×60 px, 30–50 KB)',
  subheading: 'Verified UP Police SI 2026 (1,668 posts, closes 4 Jan): resize your signature to 140×60 px and 30–50 KB JPG. Photograph is captured live in the form — do not upload a photo file.',
  authority: 'UP Police Recruitment & Promotion Board (UPPRPB)',
  targetExams: 'UP Police Sub-Inspector (SI) 2026 (1,668 posts)',
  widthPx: 140,
  heightPx: 60,
  widthCm: 3.5,
  heightCm: 1.5,
  minKb: 30,
  maxKb: 50,
  recommendedKb: 40,
  dpi: 200,
  ink: 'Black Ink Only on Plain White Paper',
  aspectRatioLabel: '7:3 (140×60 px)',
  datesStrip: 'UP Police SI 2026 · 1,668 Posts · Closes 4 Jan · Photo: Live capture in form · Signature: 140×60 px, 30–50 KB JPG',
  guidanceLabel: 'UP Police SI 2026 verified upload specifications',
  verifiedOn: '2026-12-08',
  sources: [
    { label: 'UP Police Recruitment & Promotion Board (UPPRPB) Official Portal', url: 'https://uppbpb.gov.in' },
  ],
  strictNotice: 'UP Police SI 2026 differs from UP Police Constable: signature must be 140×60 px and 30–50 KB JPG (not 5–20 KB), and the photograph is captured LIVE in the application form (no static photo upload).',
  relatedTools: ['live-webcam-photo-checker', 'up-police-signature-resize', 'make-signature-background-white'],
  tips: [
    'Sign in black ink on plain unruled white paper, then crop tightly around the signature.',
    'Keep the final JPG file strictly between 30 KB and 50 KB at 140×60 px — Constable’s 5–20 KB range will be rejected for SI 2026.',
    'Do not prepare or upload a static passport photo file for UP Police SI 2026; the portal captures your photograph live via camera inside the form.',
    'Use our Live Webcam Photo Pre-Check tool to test your lighting and plain background before starting the live capture step on uppbpb.gov.in.',
  ],
  faqs: [
    {
      q: 'What are the photo and signature specifications for UP Police SI 2026?',
      a: 'For UP Police SI 2026 (1,668 posts, closes 4 Jan): the signature must be 140 × 60 pixels and 30 KB to 50 KB in JPG format. The photograph is captured live inside the online application form rather than uploaded as a pre-saved file.',
    },
    {
      q: 'Why does UP Police SI 2026 require 30–50 KB instead of 5–20 KB?',
      a: 'The 5–20 KB signature limit and 200×230 px photo upload apply to UP Police Constable, not UP Police SI 2026. For SI 2026, the UPPRPB form enforces 140×60 px at 30–50 KB for the signature and uses live camera capture for the photograph.',
    },
    {
      q: 'Do I need to resize a passport photo for UP Police SI 2026?',
      a: 'No. UP Police SI 2026 captures your photograph live in the application form. Sit in front of even lighting against a plain light background without caps or spectacles when completing the form.',
    },
    {
      q: 'When does the UP Police SI 2026 application close?',
      a: 'The UP Police SI 2026 recruitment for 1,668 posts closes on 4 January. Always verify the final submission status and preview on uppbpb.gov.in before the deadline.',
    },
  ],
}, {
  slug: 'uksssc-photo-signature-resize',
  presetId: 'uksssc',
  pageTitle: 'UKSSSC Advt 84/2026 Photo & Signature Resizer (Unverified Spec Guide) – SignResize',
  metaDescription: 'UKSSSC Advt 84/2026 (1,694 posts, closes 25 Dec): preparation resizer with editable px/KB controls. Official sssc.uk.gov.in photo/signature rules are unverified and third-party sources conflict.',
  keywords: 'uksssc advt 84 2026 photo signature resize, uksssc uniformed group c photo size, uksssc police constable pac irb fireman forest guard jail warder, uksssc signature size 150x100, sssc.uk.gov.in upload guidelines, uksssc 1694 posts 2026',
  h1: 'UKSSSC Advt 84/2026 Photo & Signature Resizer (Preparation Preset)',
  subheading: 'UKSSSC Advt 84/2026 Uniformed Group-C (1,694 posts: Police Constable, PAC/IRB, Fireman, Forest Guard, Jail Warder · closes 25 Dec): editable preparation tool only. Official upload specs on sssc.uk.gov.in are unverified and secondary sources conflict — confirm your live form screen before exporting.',
  authority: 'Uttarakhand Subordinate Services Selection Commission (UKSSSC)',
  targetExams: 'UKSSSC Advt 84/2026 Uniformed Group-C (1,694 Posts — Police Constable, PAC/IRB, Fireman, Forest Guard, Jail Warder)',
  widthPx: 150,
  heightPx: 100,
  widthCm: 3.5,
  heightCm: 2.3,
  minKb: 10,
  maxKb: 50,
  recommendedKb: 25,
  dpi: 200,
  ink: 'Follow the ink & paper instruction shown in the active sssc.uk.gov.in form',
  aspectRatioLabel: '3:2 working canvas (150×100 px default — not a verified official mandate)',
  hidePhysicalSize: true,
  pixelNote: 'Unverified preparation default only. Secondary sources conflict on exact KB bounds and whether Advt 84/2026 uses live photo capture or static upload. Adjust width, height, and KB bounds in the tool to match your active sssc.uk.gov.in form.',
  datesStrip: 'UKSSSC Advt 84/2026 · 1,694 Posts · Closes 25 Dec 2026 (some guides say 30 Dec — unverified) · Specs Unverified (Sources Conflict — Verify Live Form)',
  guidanceLabel: 'UKSSSC Advt 84/2026 conflict & preparation guidance',
  verifiedOn: '2026-12-10',
  sources: [
    { label: 'UKSSSC Official Portal (sssc.uk.gov.in — check Advt 84/2026 PDF & live upload screen)', url: 'https://sssc.uk.gov.in' },
  ],
  strictNotice: 'Unverified specification warning: third-party sources conflict on UKSSSC Advt 84/2026 photo (live capture vs. 150×200 px upload), signature KB limits, and left thumb impression rules. Do not treat this working preset as an official UKSSSC guarantee — confirm the exact limits on sssc.uk.gov.in.',
  relatedTools: ['live-webcam-photo-checker', 'photo-resizer', 'make-signature-background-white'],
  tips: [
    'Open the Advt 84/2026 PDF and the live upload screen on sssc.uk.gov.in before resizing.',
    'Check whether your form triggers live webcam photo capture or requests a static JPG file upload.',
    'Use the custom Width, Height, Min KB, and Max KB fields in SignResize if your live form displays different limits than the 150×100 px / 10–50 KB default.',
    'If the form also requests a Left Thumb Impression, check its exact pixel and KB prompt on screen before exporting.',
  ],
  faqs: [
    {
      q: 'What is the official photo and signature size for UKSSSC Advt 84/2026?',
      a: 'We have not yet verified a single unambiguous specification directly from the official Advt 84/2026 PDF on sssc.uk.gov.in, and secondary sources conflict. Some guides report live photo capture in the portal and 150×100 px signature/LTI uploads, while older OTR guides cite 150×200 px photo uploads with varying KB limits. Always verify the live upload prompt on sssc.uk.gov.in.',
    },
    {
      q: 'Does UKSSSC Advt 84/2026 use live photo capture or a passport photo upload?',
      a: 'Secondary sources conflict: some report live webcam capture inside the Advt 84/2026 form, while standard OTR instructions describe a 150×200 px JPG upload. Check the photograph step inside your sssc.uk.gov.in application before preparing a photo file.',
    },
    {
      q: 'Can I adjust the pixel and KB limits in this tool if sssc.uk.gov.in shows different numbers?',
      a: 'Yes. The SignResize workspace lets you edit Width (px), Height (px), Min KB, and Max KB directly so you can match whatever the live UKSSSC upload screen requires.',
    },
  ],
}, {
  slug: 'bpsc-aedo-signature-resize',
  presetId: 'bpsc-aedo',
  pageTitle: 'BPSC AEDO 2026 Signature Resize (200×280 px · 150–220 × 250–320 px, < 20 KB) – SignResize',
  metaDescription: 'BPSC AEDO Advt 16/2026 (935 posts, closes 31 Dec 2026): resize separate Hindi and English signature JPGs to 200×280 px (inside official 150–220 × 250–320 px portrait box), ≤19 KB each, plus live photo capture guide.',
  keywords: 'bpsc aedo signature resize, bpsc advt 16/2026, bpsc aedo 150-220 250-320 px, bpsc aedo 200x280 signature, bpsc aedo 2026 photo signature size, bpsc aedo 935 posts, bpsc aedo hindi english signature, bpsconline bihar gov in aedo',
  h1: 'BPSC AEDO Signature Resizer (200×280 px · Hindi & English, < 20 KB)',
  subheading: 'BPSC AEDO Advt 16/2026 (935 posts, closes 31 Dec 2026): official signature dimensions are width 150–220 px × height 250–320 px (portrait box), separate Hindi and English JPGs up to 20 KB each. Defaults to 200×280 px and ≤19 KB so both axes and KB pass validation.',
  authority: 'Bihar Public Service Commission (BPSC)',
  targetExams: 'BPSC Assistant Education Development Officer (AEDO) — Advt 16/2026 (Bihar, 935 Posts)',
  widthPx: 200,
  heightPx: 280,
  widthCm: 0,
  heightCm: 0,
  minKb: 1,
  maxKb: 19,
  recommendedKb: 15,
  dpi: 200,
  ink: 'Black or Blue Ink on Plain White Paper',
  aspectRatioLabel: '5:7 portrait (200×280 px; inside 150–220 × 250–320 px)',
  hidePhysicalSize: true,
  pixelNote: 'Official Advt 16/2026 portrait signature box: width 150–220 px, height 250–320 px (each ≤ 20 KB JPG). Default output 200×280 px sits strictly inside the official range on both axes — do not use landscape 280×180 px, which gets rejected for dimensions even when under 20 KB.',
  datesStrip: 'BPSC AEDO Advt 16/2026 · 935 Posts · Closes 31 Dec 2026 · Photo: Live capture in portal · Signatures: Separate Hindi & English (width 150–220 × height 250–320 px, < 20 KB JPG)',
  guidanceLabel: 'Checked 2026-12-23 · Advt 16/2026 Portrait Box (150–220 × 250–320 px)',
  verifiedOn: '2026-12-23',
  sources: [
    { label: 'BPSC User Manual: Step 6 (Hindi/English Signatures & Live Photo), PDF pages 12–13', url: 'https://bpsconline.bihar.gov.in/downloads/User_Manual.pdf#page=12' },
    { label: 'BPSC Online Application Portal (bpsconline.bihar.gov.in)', url: 'https://bpsconline.bihar.gov.in/candidate/login' },
  ],
  strictNotice: 'Corrected 2026-12-23 for Advt 16/2026: Signature MUST be a portrait image — width 150–220 px and height 250–320 px (JPG up to 20 KB each for Hindi & English). Landscape 280×180 px is outside the official box on both axes and fails portal upload even under 20 KB. Default output is now 200×280 px, ≤19 KB.',
  relatedTools: ['bpsc-signature-resize', 'bpsc-tre-hindi-signature-resize', 'bpsc-tre-english-signature-resize', 'live-webcam-photo-checker'],
  tips: [
    'Prepare two separate handwritten signature files: one in Hindi (Devanagari) and one in English cursive (no ALL CAPS).',
    'Export both inside the official portrait box (width 150–220 px, height 250–320 px) — our default 200×280 px passes both axes cleanly.',
    'Keep each signature JPG under 20 KB (default target 1–19 KB, recommended ~15 KB).',
    'Do not upload a landscape 280×180 px file — it can pass the 20 KB check yet still get rejected for dimensions.',
    'BPSC uses live webcam photo capture inside bpsconline.bihar.gov.in — use our Live Webcam Photo Pre-Check only to practise lighting and framing.',
  ],
  faqs: [
    {
      q: 'What are the exact photo and signature dimensions for BPSC AEDO Advt 16/2026 (935 posts)?',
      a: 'Separate Hindi and English signature JPGs: official portrait dimensions are width 150–220 px and height 250–320 px, each up to 20 KB. SignResize defaults to 200×280 px and 1–19 KB so your file sits safely inside both bounds. Photographs are captured live via webcam inside bpsconline.bihar.gov.in.',
    },
    {
      q: 'Why was my 280×180 px BPSC AEDO signature rejected even under 20 KB?',
      a: '280×180 px is landscape, which falls outside the official portrait range (width 150–220 px, height 250–320 px) on both axes. Even when the file size is under 20 KB, the portal rejects the upload for wrong dimensions. Re-export at 200×280 px (≤19 KB).',
    },
    {
      q: 'Does BPSC AEDO require both Hindi and English signatures?',
      a: 'Yes. Standard BPSC online forms on bpsconline.bihar.gov.in require two separate JPG uploads: your Hindi (Devanagari) signature and your English signature on plain white paper.',
    },
    {
      q: 'Do I upload a passport photo file or use live webcam capture for BPSC AEDO?',
      a: 'The reviewed BPSC portal manual describes live webcam photo capture inside the application rather than a static file upload. Complete the live capture directly inside bpsconline.bihar.gov.in against a plain light background without caps or glasses.',
    },
    {
      q: 'When does BPSC AEDO close?',
      a: 'The BPSC AEDO recruitment (Advt 16/2026, 935 posts) closes on 31 December 2026. Verify final submission status on bpsconline.bihar.gov.in before the deadline.',
    },
  ],
}, {
  slug: 'uksssc-si-signature-resize',
  presetId: 'uksssc-si',
  pageTitle: 'UKSSSC SI Advt 85/2026 Signature & Photo Resizer (200 Posts) – SignResize',
  metaDescription: 'UKSSSC SI Advt 85/2026 (200 posts, closes 31 Dec): editable 150×100 px signature resizer with conflict notice. Specs are partly verified and sources conflict on live photo vs upload and KB limits.',
  keywords: 'uksssc si advt 85 2026, uksssc sub inspector signature resize, uttarakhand police si photo signature size, uksssc fire officer platoon commander 85/2026, uksssc si 200 posts photo signature size, sssc.uk.gov.in si 85/2026',
  h1: 'UKSSSC SI Advt 85/2026 Signature & Photo Resizer (Preparation Preset)',
  subheading: 'UKSSSC Sub-Inspector (SI), Fire Officer & Platoon Commander Advt 85/2026 (200 posts, closes 31 Dec): editable preparation tool. Specs are partly verified and secondary sources conflict — confirm your live sssc.uk.gov.in upload screen before exporting.',
  authority: 'Uttarakhand Subordinate Services Selection Commission (UKSSSC)',
  targetExams: 'UKSSSC Sub-Inspector (SI), Fire Officer & Platoon Commander — Advt 85/2026 (200 Posts)',
  widthPx: 150,
  heightPx: 100,
  widthCm: 3.5,
  heightCm: 2.3,
  minKb: 10,
  maxKb: 50,
  recommendedKb: 25,
  dpi: 200,
  ink: 'Black or dark blue ink on plain white paper (confirm active form)',
  aspectRatioLabel: '3:2 working canvas (150×100 px default)',
  hidePhysicalSize: true,
  pixelNote: 'Partly verified working preset: guides commonly cite 150×100 px for signature (and LTI), but KB limits conflict (10–50 KB vs up to 200 KB) and photo rules conflict between live webcam capture and 150×200 px upload.',
  datesStrip: 'UKSSSC SI Advt 85/2026 · 200 Posts · Closes 31 Dec · Specs Partly Verified (Sources Conflict — Verify Live Form)',
  guidanceLabel: 'UKSSSC SI Advt 85/2026 · partly verified, sources conflict',
  verifiedOn: '2026-12-10',
  sources: [
    { label: 'UKSSSC Official Portal (sssc.uk.gov.in — check Advt 85/2026 PDF & live upload screen)', url: 'https://sssc.uk.gov.in' },
  ],
  strictNotice: 'Partly verified & conflicting specs: secondary sources conflict on whether Advt 85/2026 uses live webcam photo capture or a 150×200 px upload (20–50 KB vs 200–500 KB), and on signature KB ceilings (10–50 KB vs 200 KB). Confirm the exact prompt on sssc.uk.gov.in.',
  relatedTools: ['uksssc-photo-signature-resize', 'live-webcam-photo-checker', 'photo-resizer'],
  tips: [
    'Check the live sssc.uk.gov.in Advt 85/2026 form first to see if it triggers live webcam photo capture or asks for a 150×200 px JPG file.',
    'Prepare your handwritten signature in black or dark blue ink on plain white paper; start with 150×100 px and adjust Width/Height/KB if the portal validator shows different bounds.',
    'Check whether a 150×100 px Left Thumb Impression (LTI) is requested on your application screen.',
    'Keep supporting PDFs (10th certificate, category certificate, Aadhaar) clear and within the portal’s KB limit (commonly 100–200 KB).',
  ],
  faqs: [
    {
      q: 'What are the photo and signature specifications for UKSSSC SI Advt 85/2026?',
      a: 'Specs for UKSSSC SI Advt 85/2026 (200 posts, closes 31 Dec) are partly verified and sources conflict. Guides commonly cite 150×100 px JPG for signature (and LTI), while KB caps vary (10–50 KB vs up to 200 KB) and photo rules conflict between live webcam capture and 150×200 px JPG upload (20–50 KB vs 200–500 KB). Always verify on sssc.uk.gov.in.',
    },
    {
      q: 'Is UKSSSC SI Advt 85/2026 different from Advt 84/2026?',
      a: 'Yes. Advt 85/2026 covers 200 Sub-Inspector and equivalent posts and closes on 31 December, whereas Advt 84/2026 covers 1,694 Constable/Group-C posts and closes on 25 December. Use the page matching your advertisement and confirm the active upload screen.',
    },
    {
      q: 'Can I change the pixel and KB limits in SignResize if sssc.uk.gov.in asks for a different size?',
      a: 'Yes. You can edit Width (px), Height (px), Min KB, and Max KB directly in Custom Dimensions & Bounds before downloading.',
    },
  ],
}, {
  slug: 'up-police-si-photo-signature-resize',
  presetId: 'up-police-si',
  pageTitle: 'UP Police SI Photo & Signature Resize 2026 (140×60 px, 30–50 KB) – SignResize',
  metaDescription: 'UP Police SI Photo & Signature Resize 2026 (1,668 posts, closes 4 Jan 2027): photo is live capture in the form (no upload); signature tool targets 140×60 px, 30–50 KB JPG in black ink per PRPB-B-25/2026 paras 5.7–5.8.',
  keywords: 'up police si photo signature resize 2026, up police si signature 30 to 50 kb, up police platoon commander pac 1513, up police ssf 40 posts, up police si civil 115, up police si live photo capture, prpb-b-25/2026, uppbpb si 140x60',
  h1: 'UP Police SI & Equivalent Photo & Signature Resize 2026',
  subheading: 'Photo is live capture in the application form (or OTR 20–50 KB if prompted). Use the signature tool below for 140×60 px, 30–50 KB JPG in black ink (1,668 posts: SI Civil Police 115, Platoon Commander PAC 1,513, SSF 40 · opens 5 Dec 2026, closes 4 Jan 2027, fee reconciliation to 7 Jan · PRPB-B-25/2026 paras 5.7–5.8).',
  authority: 'UP Police Recruitment & Promotion Board (UPPRPB)',
  targetExams: 'UP Police Sub-Inspector (SI) Civil Police (115), Platoon Commander PAC (1,513) & SSF (40) — 1,668 posts, closes 4 Jan 2027 (PRPB-B-25/2026)',
  widthPx: 140,
  heightPx: 60,
  widthCm: 3.5,
  heightCm: 1.5,
  minKb: 30,
  maxKb: 50,
  recommendedKb: 40,
  dpi: 200,
  ink: 'Black Ink Only on Plain White Paper',
  aspectRatioLabel: '7:3 (140×60 px)',
  datesStrip: 'UP Police SI 2026 · 1,668 Posts · Opens 5 Dec – Closes 4 Jan 2027 (fee reconciliation to 7 Jan) · Photo: Live capture · Signature: 140×60 px, 30–50 KB · PRPB-B-25/2026',
  guidanceLabel: 'Checked 2026-12-10 · PRPB-B-25/2026 paras 5.7–5.8',
  verifiedOn: '2026-12-10',
  sources: [
    { label: 'UP Police Recruitment notice PRPB-B-25/2026, paras 5.7–5.8 (uppbpb.gov.in)', url: 'https://uppbpb.gov.in' },
  ],
  strictNotice: 'Checked 2026-12-09 (PRPB-B-25/2026 paras 5.7–5.8): Photograph is live capture in the UP Police SI 2026 application form (no photo upload). Signature must be 140×60 px, 30–50 KB JPG in black ink on plain white paper.',
  relatedTools: ['up-police-signature-resize', 'live-webcam-photo-checker', 'make-signature-background-white'],
  tips: [
    'Do not upload or resize a photo file: the UP Police SI 2026 form captures your photograph live.',
    'Sign in black ink on plain unruled white paper, then crop tightly around the strokes.',
    'Keep the exported JPG at 140×60 px strictly within 30–50 KB (PRPB-B-25/2026 paras 5.7–5.8).',
    'Complete your application before 4 Jan 2027 (1,668 posts).'
  ],
  faqs: [
    {
      q: 'Do I need to upload a photo?',
      a: 'No — the photograph is captured live inside the UP Police SI 2026 application form. There is no photo file to upload or resize.'
    },
    {
      q: 'What are the signature size, 30–50 KB band, and black ink rules?',
      a: 'Per UP Police Recruitment notice PRPB-B-25/2026 (paras 5.7–5.8), your signature must be 140×60 px in JPG format, strictly between 30 KB and 50 KB, signed in black ink on plain white paper.'
    },
    {
      q: 'When does UP Police SI 2026 close?',
      a: 'UP Police SI 2026 (1,668 posts) closes on 4 Jan 2027.'
    }
  ]
}, {
  slug: 'up-police-constable-photo-signature-resize',
  presetId: 'up-police',
  pageTitle: 'UP Police Constable 2026 Photo & Signature Resize (140×60 px, 30–50 KB) – SignResize',
  metaDescription: 'UP Police Constable 2026 (PRPB-B-18/2026 · 2,954 posts, 11 Dec 2026–10 Jan 2027): photograph is live webcam capture in the form (no upload); resize signature to 140×60 px, 30–50 KB JPG in black ink.',
  keywords: 'up police constable photo signature resize 2026, up police constable signature 30 to 50 kb, prpb-b-18/2026, up police constable 2954 posts, up police constable ssf 894 posts, up police constable civil 2060 posts, uppbpb constable 140x60, up police constable live photo',
  h1: 'UP Police Constable 2026 Photo & Signature Resize (140×60 px, 30–50 KB)',
  subheading: 'Photo is captured live in the application form (no photo upload). Use the signature tool below for 140×60 px, 30–50 KB JPG in black ink (2,954 posts: Constable Civil Police 2,060 & Constable SSF 894 · opens 11 Dec 2026, closes 10 Jan 2027, fee adjustment to 13 Jan · PRPB-B (Constable Cadre)-18/2026).',
  authority: 'UP Police Recruitment & Promotion Board (UPPRPB)',
  targetExams: 'UP Police Constable Civil Police (2,060) & Constable Special Security Force SSF (894) — 2,954 posts · 11 Dec 2026 to 10 Jan 2027',
  widthPx: 140,
  heightPx: 60,
  widthCm: 3.5,
  heightCm: 1.5,
  minKb: 30,
  maxKb: 50,
  recommendedKb: 40,
  dpi: 200,
  ink: 'Black Ink Only on Plain White Paper',
  aspectRatioLabel: '7:3 (140×60 px)',
  datesStrip: 'UP Police Constable 2026 · 2,954 Posts (Civil Police 2,060 · SSF 894) · Opens 11 Dec 2026 – Closes 10 Jan 2027 (correction/fee adjustment to 13 Jan) · Photo: Live capture · Signature: 140×60 px, 30–50 KB · PRPB-B (Constable Cadre)-18/2026',
  guidanceLabel: 'Checked 2026-12-22 · PRPB-B (Constable Cadre)-18/2026',
  verifiedOn: '2026-12-22',
  sources: [
    { label: 'UP Police Constable notice PRPB-B (Constable Cadre)-18/2026 (uppbpb.gov.in)', url: 'https://uppbpb.gov.in' },
  ],
  strictNotice: 'Checked 2026-12-22 (PRPB-B (Constable Cadre)-18/2026): Photograph is captured LIVE inside the application form (no photo file upload). Signature must be 140×60 px, 30–50 KB JPG in black ink on plain white paper — do not use outdated 5–20 KB guides. Supporting certificates use DigiLocker or PDF.',
  relatedTools: ['up-police-si-photo-signature-resize', 'live-webcam-photo-checker', 'document-resizer', 'make-signature-background-white'],
  tips: [
    'Do not prepare or upload a static photo file: UP Police Constable 2026 captures your photograph live via webcam or phone camera inside the form.',
    'Sign in black ink on plain unruled white paper in running handwriting (no block/capital letters), then crop tightly.',
    'Keep the exported signature JPG at 140×60 px strictly between 30 KB and 50 KB — old 5–20 KB Constable specs are outdated.',
    'Use our Live Webcam Photo Pre-Check to test camera lighting and plain background before starting live capture on uppbpb.gov.in, or the Document PDF Resizer if certificates need compression alongside DigiLocker.',
    'Finished submitting your form? Practice our free bilingual UP Police Constable 2026–27 Mock Tests (2 full 150-Q mocks + 4 sectionals, 300 Qs, +2/−0.50, zero login) at signresize.in/mock-test/up-police-constable/.'
  ],
  faqs: [
    {
      q: 'Do I upload a passport photo file for UP Police Constable 2026 (2,954 posts)?',
      a: 'No. Under UPPRPB PRPB-B (Constable Cadre)-18/2026, your photograph is captured LIVE inside the application portal — do not prepare or upload a static photo file unless specifically prompted during OTR.'
    },
    {
      q: 'What are the exact signature specs for UP Police Constable 2026?',
      a: 'Signature must be 140 × 60 px (3.5 × 1.5 cm ratio) in JPG format, strictly between 30 KB and 50 KB, signed with a black ink pen on plain white paper (no capital/block letters). Many older sites still quote 5–20 KB from previous cycles, which fails on the 30–50 KB validation.'
    },
    {
      q: 'What are the application dates and post breakdown for UP Police Constable 2026–27?',
      a: 'Online applications run from 11 December 2026 to 10 January 2027 (fee adjustment / correction window up to 13 January 2027) for 2,954 total vacancies: 2,060 Constable Civil Police posts and 894 Constable Special Security Force (SSF) posts.'
    },
    {
      q: 'How are supporting educational or category certificates handled?',
      a: 'UPPRPB supports DigiLocker fetch for verified marksheets/certificates, or scanned PDF uploads where prompted — check the live upload field limit on uppbpb.gov.in (typically up to 300 KB per PDF) and use our Document PDF Resizer if compression is needed.'
    },
    {
      q: 'Is there a free UP Police Constable 2026–27 mock test in Hindi and English?',
      a: 'Yes. SignResize offers 2 full-length 150-question mocks and 4 standalone sectional speed tests (300 unique bilingual questions, +2 / −0.50 negative marking, worked solutions, and local Mistake Notebook) with no login at https://signresize.in/mock-test/up-police-constable/.'
    }
  ]
}, {
  slug: 'rrc-er-apprentice-photo-signature-resize',
  presetId: 'rrc-er-apprentice-photo',
  pageTitle: 'RRC Eastern Railway Act Apprentice Photo, Signature & LTI Resize (20–50 / 10–40 KB) – SignResize',
  metaDescription: 'RRC Eastern Railway Act Apprentice 2026–27 (3,304 posts, opens 22 Dec 2026–21 Jan 2027 on rrcer.org): resize photo (3.5×3.5 cm, 20–50 KB JPG), signature & thumb impression (10–40 KB JPG), plus 100–300 KB PDF guidance.',
  keywords: 'rrc eastern railway act apprentice photo signature resize, rrc er apprentice 3304 posts photo size, rrcer.org photo 20 to 50 kb, rrc eastern railway signature 10 to 40 kb, rrc er left thumb impression resize, rrc/er/act apprentices/2026-27',
  h1: 'RRC Eastern Railway Act Apprentice Photo, Signature & Thumb Resizer (2026–27)',
  subheading: 'Upload prep for RRC Eastern Railway Act Apprentices (Advt. RRC/ER/Act Apprentices/2026-27 · 3,304 posts across Howrah, Jamalpur, Liluah, Sealdah, Asansol, Kanchrapara & Malda · opens 22 Dec 2026, closes 21 Jan 2027 at 18:00): Photo (3.5×3.5 cm, 20–50 KB), Signature & Left Thumb (10–40 KB JPG), supporting PDFs (100–300 KB).',
  authority: 'Railway Recruitment Cell (RRC) — Eastern Railway',
  targetExams: 'RRC Eastern Railway Act Apprentices 2026–27 — 3,304 Training Slots (Howrah 659, Jamalpur 667, Liluah 612, Sealdah 440, Asansol 412, Kanchrapara 222, Malda 131, IOH/CPOH KPA 106, Signal Workshop HWH 55)',
  widthPx: 350,
  heightPx: 350,
  widthCm: 3.5,
  heightCm: 3.5,
  minKb: 20,
  maxKb: 50,
  recommendedKb: 35,
  dpi: 100,
  ink: 'Photo: recent colour portrait (light background) · Sign & LTI: black/blue ink on white paper',
  aspectRatioLabel: 'Photo 3.5×3.5 cm (20–50 KB) · Sign & Thumb (10–40 KB editable canvas)',
  pixelNote: '350×350 px square working canvas (sign/LTI pixel counts are not fixed in secondary instructions)',
  datesStrip: 'RRC Eastern Railway Act Apprentices 2026–27 · 3,304 Posts · Opens 22 Dec 2026 (10:00) – Closes 21 Jan 2027 (18:00) · Photo 20–50 KB · Sign & LTI 10–40 KB JPG · PDFs 100–300 KB',
  guidanceLabel: 'Checked 2026-12-15 · Check primary rrcer.org PDF before final submit',
  verifiedOn: '2026-12-15',
  sources: [
    { label: 'RRC Eastern Railway Official Portal (rrcer.org — RRC/ER/Act Apprentices/2026-27)', url: 'https://rrcer.org/' },
  ],
  strictNotice: 'Checked 2026-12-15 against RRC Eastern Railway portal instructions: Photo 3.5×3.5 cm JPG (20–50 KB, 100 DPI), Signature & Left Thumb Impression JPG (10–40 KB, 100 DPI, no block capitals), Supporting Certificates PDF (100–300 KB). Exact pixel values (350×350 / 140×60 / 240×240 px) are editable working canvases — confirm live validation prompts on rrcer.org because full pixel rules are unverified from the primary 2026-27 PDF.',
  relatedTools: ['rrc-nr-apprentice-photo-signature-resize', 'document-resizer', 'make-signature-background-white', 'photo-resizer'],
  tips: [
    'Photograph: square 3.5×3.5 cm recent colour portrait against a white/light background, 20–50 KB JPG (100 DPI).',
    'Signature: running handwriting in black or blue ink on clean white paper (no CAPITAL letters), 10–40 KB JPG.',
    'Left Thumb Impression (LTI): clear, unsmudged thumb impression on plain white paper, 10–40 KB JPG.',
    'Supporting Certificates (10th marksheet, ITI NCVT/SCVT NTC, DOB proof, SC/ST/OBC/EWS): PDF only, strictly 100 KB to 300 KB — use our Document & Certificate PDF Resizer if needed.',
    'Selection is merit-based on 10th (minimum 50%) + ITI average percentage (no written exam).'
  ],
  faqs: [
    {
      q: 'What are the photo, signature, and left thumb sizes for RRC Eastern Railway Act Apprentice 2026–27?',
      a: 'RRC Eastern Railway portal instructions specify: Photograph in JPG (3.5×3.5 cm, 20–50 KB, 100 DPI); Signature in JPG (10–40 KB, 100 DPI, running hand — no CAPITAL letters); and Left Thumb Impression in JPG (10–40 KB, 100 DPI). Pixel counts on this tool are editable working defaults — always confirm against the live rrcer.org notice.'
    },
    {
      q: 'What are the dates and unit-wise vacancies for RRC/ER/Act Apprentices/2026-27?',
      a: 'Online applications open 22 December 2026 (10:00 AM) and close 21 January 2027 (6:00 PM) on rrcer.org for 3,304 slots: Jamalpur (667), Howrah (659), Liluah (612), Sealdah (440), Asansol (412), Kanchrapara (222), Malda (131), IOH/CPOH KPA (106), and Signal Workshop Howrah (55).'
    },
    {
      q: 'What is the PDF size limit for 10th marksheet, ITI, and category certificates?',
      a: 'Supporting documents (Class 10th marksheet/age proof, ITI NTC/marksheet, caste/EWS/PwBD certificate) must be uploaded in PDF format between 100 KB and 300 KB each. Use our Document PDF Resizer to compress PDFs cleanly.'
    },
    {
      q: 'Is there any written exam for RRC Eastern Railway Act Apprentices?',
      a: 'No. Selection under the Apprentices Act, 1961 is purely merit-based using the average percentage of Matriculation (Class 10th ≥50%) and ITI NCVT/SCVT marks, followed by Document Verification.'
    }
  ]
}, {
  slug: 'goa-ssc-group-c-photo-signature-resize',
  presetId: 'goa-ssc-group-c-photo',
  pageTitle: 'Goa SSC Group C 2026 Photo & Signature Resize (676 Posts · Advt 5/2026) – SignResize',
  metaDescription: 'Goa SSC Group C Recruitment 2026–27 (Advt. No. 5/2026 · 676 posts: MTS 507, Driver, Sailor · closes 4 Jan 2027 on gssc.goa.gov.in): prepare JPG photo & signature (< 1 MB) with editable dimensions.',
  keywords: 'goa ssc group c photo signature resize, gssc.goa.gov.in advt 5 2026, goa ssc 676 posts mts driver sailor, goa staff selection commission photo size, goa ssc group c signature size kb, goa ssc last date 4 jan 2027',
  h1: 'Goa SSC Group C 2026 Photo & Signature Resizer (676 Posts)',
  subheading: 'Upload prep for Goa Staff Selection Commission Advt. No. 5 of Year 2026 (676 Group C posts across 26 categories including MTS 507, Light Vehicle Driver 52 & Sailor 42 · opens 14 Dec 2026, closes 4 Jan 2027 on gssc.goa.gov.in).',
  authority: 'Goa Staff Selection Commission (GSSC)',
  targetExams: 'Goa SSC Group C Advt. No. 5 of Year 2026 — 676 Posts (Multi-Tasking Staff 507, Light Vehicle Driver 52, Sailor 42, Milkman 23, Mess Servant 8, Heavy Vehicle Driver 5, Police Constable Band 5 & others)',
  widthPx: 200,
  heightPx: 250,
  minKb: 20,
  maxKb: 200,
  recommendedKb: 80,
  dpi: 200,
  ink: 'Photo: plain white/light background · Sign: black/blue ink on white paper (no capitals)',
  aspectRatioLabel: 'Working Photo 200×250 · Sign 140×80 px (editable; official portal cap < 1 MB JPG)',
  hidePhysicalSize: true,
  pixelNote: 'Editable working canvas (secondary guides cite 200×250 / 140×80 px; gssc.goa.gov.in specifies JPG < 1 MB)',
  datesStrip: 'Goa SSC Group C · Advt. No. 5/2026 · 676 Posts (MTS 507 · Driver 52 · Sailor 42) · Opens 14 Dec 2026 – Closes 4 Jan 2027 · Portal limit: JPG < 1 MB',
  guidanceLabel: 'Checked 2026-12-15 · Unverified exact pixel mandate (confirm live gssc.goa.gov.in prompt)',
  verifiedOn: '2026-12-15',
  sources: [
    { label: 'Goa Staff Selection Commission Official Portal (gssc.goa.gov.in — Advt. No. 5 of Year 2026)', url: 'https://gssc.goa.gov.in/' },
  ],
  strictNotice: 'Checked 2026-12-15: Goa SSC general instructions specify JPEG/JPG under 1 MB without published fixed pixel dimensions, while third-party guides quote 200×250 px (photo), 140×80 px (signature), and 10–500 KB. Working defaults on this page are editable — verify the active Advt. No. 5/2026 booklet & live upload screen on gssc.goa.gov.in (note: Advt. No. 4/2026 was withdrawn).',
  relatedTools: ['document-resizer', 'make-signature-background-white', 'photo-resizer'],
  tips: [
    'Use the Group C Photo tab (200×250 px, 20–200 KB JPG default) for a clear passport colour photograph against a plain white or light background.',
    'Switch to the Group C Signature tab (140×80 px, 10–100 KB JPG default); sign clearly with black or dark blue ink on plain white paper without block capitals.',
    'All defaults stay safely inside gssc.goa.gov.in’s < 1 MB JPG limit, and you can adjust custom pixels or KB bounds freely if your dashboard prompt differs.',
    'Prepare supporting PDFs (15-year Goa Residence certificate, Employment Exchange card, 10th/ITI & category certificates) with our Document & Certificate PDF Resizer if compression under 500 KB / 1 MB is required.'
  ],
  faqs: [
    {
      q: 'What are the photo and signature specifications for Goa SSC Group C Advt. No. 5/2026?',
      a: 'Goa SSC instructions specify JPEG/JPG format under 1 MB (light/white background for photo; clear dark-ink signature on white paper). Secondary form guides cite 200×250 px (photo) and 140×80 px (signature) within 10–500 KB. Because exact pixel rules are not verified in the primary Advt. No. 5 PDF, this page provides editable working defaults—confirm against your live gssc.goa.gov.in upload screen.'
    },
    {
      q: 'Which posts and dates fall under Goa SSC Advertisement No. 5 of Year 2026?',
      a: 'Advt. No. 5 of Year 2026 (dated 14 Dec 2026, closing 4 Jan 2027) covers 676 Group C vacancies across 26 categories, led by Multi-Tasking Staff (507), Light Vehicle Driver (52), Sailor (42), Milkman (23), Mess Servant (8), Heavy Vehicle Driver (5), and Police Constable Band (5). Earlier Advt. No. 4/2026 was withdrawn.'
    },
    {
      q: 'What supporting documents and PDFs are required for Goa SSC Group C?',
      a: 'Applicants generally need a valid 15-year Goa Residence Certificate, Goa Employment Exchange registration card, Class 10th/ITI qualification certificates, and category/PwD proof in PDF format (typically 100 KB–500 KB / under 1 MB). Use our Document PDF Resizer if your PDF exceeds portal limits.'
    }
  ]
}, {
  slug: 'up-police-si-confidential-photo-signature-resize',
  presetId: 'up-police-si-confidential',
  pageTitle: 'UP Police SI/ASI Confidential 2026–27 Photo & Signature Resize (140×60 px, 30–50 KB) – SignResize',
  metaDescription: 'UP Police SI (Confidential), ASI (Clerk) & ASI (Accounts) 2026–27 (PRPB-B(Li.Sa.)-01/2026 · 151 posts, 18 Dec 2026–17 Jan 2027): signature preset 140×60 px, 30–50 KB JPG (black ink), live photo pre-check, OTR photo fallback & PDF guide.',
  keywords: 'up police si confidential photo signature resize, up police asi clerk accounts signature size, prpb-b li.sa. 01/2026, up police si asi confidential 151 posts, uppbpb confidential signature 30 to 50 kb, up police asi signature 140x60, up police ministerial live photo',
  h1: 'UP Police SI/ASI Confidential 2026–27 Photo & Signature Resize (140×60 px, 30–50 KB)',
  subheading: 'Prep for UP Police SI (Confidential: 29), ASI (Clerk: 104) & ASI (Accounts: 18) — 151 posts · opens 18 Dec 2026, closes 17 Jan 2027 (fee adjustment to 20 Jan · Advt. No. PRPB-B(Li.Sa.)-01/2026). Defaults match Dec 2026 UPPRPB rules: 140×60 px, 30–50 KB JPG black-ink signature + live photo guidance.',
  authority: 'UP Police Recruitment & Promotion Board (UPPRPB)',
  targetExams: 'UP Police Sub-Inspector (Confidential: 29), Assistant Sub-Inspector (Clerk: 104) & ASI (Accounts: 18) — 151 posts · 18 Dec 2026 to 17 Jan 2027',
  widthPx: 140,
  heightPx: 60,
  widthCm: 3.5,
  heightCm: 1.5,
  minKb: 30,
  maxKb: 50,
  recommendedKb: 40,
  dpi: 200,
  ink: 'Black Ink Only on Plain White Paper',
  aspectRatioLabel: '7:3 (140×60 px)',
  datesStrip: 'UP Police SI/ASI Confidential 2026–27 · 151 Posts (SI Conf. 29 · ASI Clerk 104 · ASI Accounts 18) · Opens 18 Dec 2026 – Closes 17 Jan 2027 (fee adj. 20 Jan) · Signature: 140×60 px, 30–50 KB · PRPB-B(Li.Sa.)-01/2026',
  guidanceLabel: 'Checked 2026-12-22 · PRPB-B(Li.Sa.)-01/2026 (verify live form)',
  verifiedOn: '2026-12-22',
  sources: [
    { label: 'UP Police Recruitment & Promotion Board (uppbpb.gov.in)', url: 'https://uppbpb.gov.in' },
  ],
  strictNotice: 'Unverified direct PDF band — checked 2026-12-22 (PRPB-B(Li.Sa.)-01/2026): Defaults mirror UPPRPB’s active Dec 2026 SI & Constable notices (140×60 px, 30–50 KB JPG black-ink signature + live webcam photo capture). Several older sites still quote 5–20 KB signature or 20–50 KB static photo; confirm the exact KB band inside the live application portal on uppbpb.gov.in before final submission.',
  relatedTools: ['up-police-si-photo-signature-resize', 'up-police-constable-photo-signature-resize', 'live-webcam-photo-checker', 'document-resizer', 'make-signature-background-white'],
  tips: [
    'Use the SI/ASI Confidential Signature preset (140×60 px, 30–50 KB JPG) signed with a black ink ballpoint pen on plain unruled white paper (no block capitals).',
    'Recent Dec 2026 UPPRPB forms capture your photograph LIVE via webcam or phone camera. Run our Live Webcam Photo Pre-Check beforehand to verify lighting and a plain light background.',
    'If your OTR or portal module still prompts a static photo upload, switch to the OTR Photo Fallback tab (200×230 px, 20–50 KB JPG).',
    'If the portal rejects a 30–50 KB signature and asks for 5–20 KB (older template), lower the target KB slider inside the tool without re-uploading.',
    'Supporting marksheets, O-Level/computer, caste, and domicile certificates are fetched via DigiLocker or uploaded as clean PDFs (often 50–100 KB or up to 300 KB) — use the Document PDF Resizer if needed.'
  ],
  faqs: [
    {
      q: 'What are the dates, advt number, and vacancy breakup for UP Police SI/ASI Confidential 2026–27?',
      a: 'Under Advt. No. PRPB-B(Li.Sa.)-01/2026 (dated 17 Dec 2026), online applications run from 18 December 2026 to 17 January 2027 (fee adjustment up to 20 January 2027) for 151 total posts: SI (Confidential) — 29, ASI (Clerk) — 104, and ASI (Accounts) — 18.'
    },
    {
      q: 'What is the signature size for UP Police SI/ASI Confidential — 30–50 KB or 5–20 KB?',
      a: 'Active Dec 2026 UPPRPB forms (SI PRPB-B-25/2026 and Constable PRPB-B-18/2026) enforce 140×60 px JPG in black ink strictly between 30 KB and 50 KB. Because older third-party guides still copy-paste 5–20 KB, this preset defaults to 30–50 KB (40 KB target) and lets you adjust target KB immediately if the live PRPB-B(Li.Sa.)-01/2026 upload slot asks for 5–20 KB.'
    },
    {
      q: 'Do I upload a passport photo or capture a live webcam photo?',
      a: 'Recent UPPRPB OTR/application forms use live webcam photo capture against a plain white/light background (no cap, dark glasses, or shadows). If your form asks for a static file instead, use the OTR Photo Fallback tab (200×230 px, 20–50 KB JPG).'
    },
    {
      q: 'What PDF size limit applies to certificates (10th, 12th, graduation, O-Level, caste, domicile)?',
      a: 'Many certificates are pulled via DigiLocker during OTR. Where manual PDF upload is required, portals commonly cap files around 50–100 KB (or up to 300 KB). Use SignResize Document PDF Resizer to compress PDFs cleanly without blurring text.'
    }
  ]
}, {
  slug: 'otet-photo-signature-resize',
  presetId: 'otet-photo',
  pageTitle: 'OTET 2027 Photo & Signature Resize (BSE Odisha · Closes 28 Dec) – SignResize',
  metaDescription: 'Prepare OTET 2027 (Notification 3619/Conf-I, 8 Dec 2026; closes 28 Dec 2026 11:45 PM; exam 31 Jan 2027) photo (200×230 px, 20–50 KB JPG, target ~35 KB) and signature (140×60 px, 10–20 KB JPG) — safe defaults, confirm on live bseodisha.ac.in form.',
  keywords: 'otet 2027 photo signature resize, otet photo size kb, otet signature size kb, bse odisha otet 2027 photo resize, odisha tet photo resizer 2027, otet 2027 31 jan 2027',
  h1: 'OTET 2027 Photo & Signature Resizer (BSE Odisha)',
  subheading: 'Safe editable defaults for Odisha Teacher Eligibility Test — OTET 2027 (Notification 3619/Conf-I, 8 Dec 2026; exam 31 Jan 2027; closes 28 Dec 2026, 11:45 PM on bseodisha.ac.in): Photo 200×230 px, 20–50 KB JPG (target ~35 KB) & Signature 140×60 px, 10–20 KB JPG (confirm the band on your live bseodisha.ac.in form).',
  authority: 'Board of Secondary Education (BSE), Odisha',
  targetExams: 'OTET 2027 (Paper I & Paper II) — closes 28 Dec 2026 (11:45 PM) · Exam 31 Jan 2027',
  widthPx: 200,
  heightPx: 230,
  widthCm: 3.5,
  heightCm: 4.5,
  minKb: 20,
  maxKb: 50,
  recommendedKb: 35,
  dpi: 200,
  ink: 'Black or Dark Blue Ink on Plain White Paper (Signature)',
  aspectRatioLabel: '20:23 (Photo) / 7:3 (Signature)',
  datesStrip: 'OTET 2027 (Notification 3619/Conf-I, 8 Dec 2026; exam 31 Jan 2027) · Apply 14–28 Dec 2026 (11:45 PM) · Photo 200×230 px, 20–50 KB JPG & Signature 140×60 px, 10–20 KB JPG (safe defaults)',
  guidanceLabel: 'Checked 2026-12-25 · Verify live bseodisha.ac.in prompt',
  verifiedOn: '2026-12-25',
  sources: [
    { label: 'Board of Secondary Education, Odisha (bseodisha.ac.in)', url: 'https://www.bseodisha.ac.in/' },
  ],
  strictNotice: 'Checked 2026-12-25: BSE Odisha Notification 3619/Conf-I (8 Dec 2026) sets applications for 14–28 Dec 2026 (11:45 PM) and exam on 31 Jan 2027. Official KB/pixel upload limits appear inside the application dashboard, not in the notification. Safe defaults here — Photo 200×230 px, 20–50 KB JPG (target ~35 KB); Signature 140×60 px, 10–20 KB JPG — safe default — confirm the band on your live bseodisha.ac.in form.',
  relatedTools: ['photo-resizer', 'compress-image-to-kb', 'document-resizer', 'make-signature-background-white'],
  tips: [
    'Use the Photo tab for a recent colour passport photo on a plain light/white background with no cap or dark glasses (safe default: 200×230 px, 20–50 KB JPG, target ~35 KB).',
    'Switch to the Signature tab for a clean black/blue ink signature on plain white paper, cropped tightly around the strokes (safe default: 140×60 px, 10–20 KB JPG).',
    'Check the live KB/pixel requirement on your bseodisha.ac.in upload screen — adjust the target KB slider immediately if your live form shows a different band (safe default: 20–50 KB photo, 10–20 KB signature — confirm the band on your live bseodisha.ac.in form).',
    'Submit and complete fee payment before 28 Dec 2026 (11:45 PM) to avoid final-day server traffic.'
  ],
  faqs: [
    {
      q: 'What is the last date to apply for OTET 2027?',
      a: 'Online application and fee payment for OTET 2027 (Notification 3619/Conf-I, 8 Dec 2026; exam 31 Jan 2027) on bseodisha.ac.in / bseodisha.nic.in close on 28 December 2026 at 11:45 PM.'
    },
    {
      q: 'What photo and signature size does OTET 2027 require?',
      a: 'Official upload KB and pixel limits are displayed inside the application dashboard, not fixed in the notification. Safe defaults: Photo 200×230 px, 20–50 KB JPG (target ~35 KB); Signature 140×60 px, 10–20 KB JPG — safe default — confirm the band on your live bseodisha.ac.in form before final submission.'
    }
  ]
}, {
  slug: 'jee-main-photo-signature-resize',
  presetId: 'jee-main-photo',
  pageTitle: 'JEE Main 2027 Session 2 Photo & Signature Resize (10–200 KB / 10–100 KB) – SignResize',
  metaDescription: 'All-in-one NTA JEE Main 2027 Session 2 (5 Jan–3 Feb 2027, exam 2–7 Apr) photo (10–200 KB JPG) & signature (10–100 KB JPG) resizer verified against Information Bulletin pp. 8–9. Includes Class 10 PDF (50–300 KB) & live photo tips.',
  keywords: 'jee main 2027 photo size signature size session 2, jee main photo and signature resize online, jee main 2027 photo 10 to 200 kb, jee main signature 10 to 100 kb, jeemain.nta.nic.in live photo capture, jee main session 2 5 jan 2027',
  h1: 'JEE Main 2027 Session 2 Photo & Signature Resizer (10–200 KB / 10–100 KB)',
  subheading: 'Switch seamlessly between Photo (10–200 KB JPG, 80% face, ears visible, white background) and Signature (10–100 KB JPG, avoid under-10 KB trap) — verified against the 2027 Information Bulletin (pp. 8–9).',
  authority: 'National Testing Agency (NTA)',
  targetExams: 'JEE Main 2027 Session 2 (B.E./B.Tech, B.Arch, B.Planning) — 5 Jan to 3 Feb 2027',
  widthPx: 300,
  heightPx: 400,
  widthCm: 3.5,
  heightCm: 4.5,
  minKb: 10,
  maxKb: 200,
  recommendedKb: 50,
  dpi: 200,
  ink: 'White Background Colour Photo + Black/Blue Ink Signature',
  aspectRatioLabel: '3:4 Photo / 7:3 Signature (recommended canvases)',
  datesStrip: 'Session 1 closed · JEE Main 2027 Session 2: 5 Jan – 3 Feb 2027 (11:50 PM) · Late fee 4–7 Feb · Correction 8–10 Feb · Exam 2–7 Apr 2027. Session 1 candidates reuse the same Application Number.',
  guidanceLabel: 'Checked 2026-12-22 · 2027 Bulletin Verified (pp. 8–9)',
  verifiedOn: '2026-12-22',
  sources: [
    { label: 'NTA JEE (Main) 2027 Information Bulletin (Pages 6, 8–10)', url: 'https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/10/202610241890224107.pdf' },
    { label: 'NTA JEE (Main) 2027 Official Portal (jeemain.nta.nic.in)', url: 'https://jeemain.nta.nic.in/' }
  ],
  pixelNote: 'Recommended output canvases (not mandated by bulletin): Photo 300×400 px (3.5×4.5 cm), Signature 275×118 px (3.5×1.5 cm). Bulletin specifies only KB ranges & JPG/JPEG format.',
  strictNotice: 'Checked 2026-12-22 (Bulletin pp. 8–9): Photo 10–200 KB JPG (80% face, both ears, no mask, white background) · Signature 10–100 KB JPG (never under 10 KB!) · Class 10 PDF 50–300 KB · Mandatory live webcam/QR photo capture & DigiLocker/Aadhaar e-KYC.',
  relatedTools: ['jee-main-photo-resize', 'jee-main-signature-resize', 'live-webcam-photo-checker', 'document-resizer', 'background-remover'],
  tips: [
    'Use the Photo & Signature tabs above to resize both files in seconds without leaving this page — 100% private in your browser.',
    'Photo (10–200 KB JPG): recent colour photo, 80% face with both ears visible, plain white background. Name/date stamp is NOT required.',
    'Signature (10–100 KB JPG): natural running handwriting (no CAPITAL letters). If your file drops below 10 KB, bump target KB to ~25–40 KB.',
    'Session 1 candidates: log in with your EXISTING Application Number for Session 2 — do not register twice.',
    'Mandatory Live Photo: practice lighting & framing with our Live Webcam Photo Checker before completing Aadhaar/DigiLocker e-KYC on jeemain.nta.nic.in.',
    'Class 10 Certificate/Marksheet: upload as a readable PDF strictly between 50 KB and 300 KB using our Document PDF Resizer.'
  ],
  faqs: [
    {
      q: 'What are the exact JEE Main 2027 Session 2 photo, signature, and PDF specs?',
      a: 'Per Information Bulletin pp. 8–9: Passport Photo — recent colour JPG/JPEG, 10–200 KB (80% face, both ears visible, white background, no mask); Signature — JPG/JPEG, 10–100 KB (running handwriting, no capital letters); Class 10 Certificate — PDF, 50–300 KB. No fixed pixel limits are published.'
    },
    {
      q: 'What are the Session 2 registration, late fee, correction, and exam dates?',
      a: 'Session 1 is closed. Session 2 registration runs 5 Jan – 3 Feb 2027 (11:50 PM), late fee window 4–7 Feb 2027, correction window 8–10 Feb 2027, and exam dates 2–7 Apr 2027 on jeemain.nta.nic.in.'
    },
    {
      q: 'Do Session 1 candidates need a new application number for Session 2?',
      a: 'No. Log in with your existing Session 1 Application Number and Password to apply for Session 2.'
    },
    {
      q: 'Why does NTA reject signatures under 10 KB?',
      a: 'Older pre-2025 guides quote 4–30 KB. The 2027 Bulletin enforces a strict 10 KB minimum (10–100 KB JPG/JPEG), so any 4–9 KB file fails automatically. Target 25–40 KB in SignResize.'
    },
    {
      q: 'Is live webcam photo capture mandatory for Session 2?',
      a: 'Yes. Along with the uploaded 10–200 KB photo, jeemain.nta.nic.in mandates a live webcam/mobile QR photo capture matched against your Aadhaar/DigiLocker e-KYC record.'
    }
  ]
}];

export const EXAM_PAGE_UPDATES: Record<string, Partial<ExamPageInfo>> = {
  'osssc-signature-resize': ossscSignature,
  'ibps-signature-resize': {
    pageTitle: 'IBPS Signature Resizer – 10–20 KB, 140×60 px | SignResize',
    metaDescription: 'Resize your handwritten IBPS signature to 140×60 pixels and 10–20 KB JPG. Private online tool; check the current PO, Clerk, SO or RRB notification.',
    h1: 'IBPS Signature Resizer (10–20 KB)', keywords: 'ibps signature resize, ibps signature resizer, ibps signature 10 to 20 kb, ibps po signature size, ibps clerk signature resize',
    subheading: 'Resize a handwritten IBPS signature to 140×60 pixels and 10–20 KB JPG. Confirm the requirements in your current recruitment notification.',
    authority: 'Institute of Banking Personnel Selection (IBPS)', targetExams: 'IBPS PO, Clerk, SO and RRB, subject to the current notification',
    hidePhysicalSize: true, guidanceLabel: 'IBPS upload guidance',
    verifiedOn: '2026-11-14',
    sources: [{ label: 'IBPS CRP PO/MT-XVI Detailed Notification (Annexure III)', url: 'https://www.ibps.in/' }],
    strictNotice: 'Use your own handwritten signature in black ink on white paper. Check the current IBPS notification for all upload rules.',
    faqs: [ { q: 'What size should an IBPS signature be?', a: 'This preset produces a 140×60 pixel JPG within 10–20 KB. Check the exact upload requirements in the current IBPS recruitment notification.' }, { q: 'Where is the SBI signature resizer?', a: 'Use the dedicated SBI signature resizer linked below for SBI PO and Clerk guidance.' } ],
    relatedTools: ['ibps-photo-signature-resize', 'sbi-signature-resize', 'ibps-thumb-impression-resize'],
  },
  'sbi-po-signature-resize': {
    ...sbi, slug: 'sbi-po-signature-resize', presetId: 'sbi-po',
    pageTitle: 'SBI PO Signature Resizer – 10–20 KB JPG | SignResize', h1: 'SBI PO Signature Resizer',
    metaDescription: 'Prepare a handwritten SBI PO signature as a 140×60 pixel, 10–20 KB JPG. Private tool with PO upload checklist and links to official recruitment guidance.',
    keywords: 'sbi po signature resize, sbi po signature resizer, sbi po signature size', targetExams: 'SBI PO, subject to the current recruitment notification',
    relatedTools: ['sbi-signature-resize', 'sbi-clerk-signature-resize'],
    faqs: [...sbi.faqs.slice(0, 2), { q: 'What should SBI PO candidates check before submitting?', a: 'Open the current Probationary Officer notification from SBI Careers, confirm its signature instructions, and inspect the final signature preview before submitting your application.' }],
  },
  'sbi-clerk-signature-resize': {
    ...sbi, slug: 'sbi-clerk-signature-resize', presetId: 'sbi-clerk',
    pageTitle: 'SBI Clerk Signature Resizer – 10–20 KB JPG | SignResize', h1: 'SBI Clerk Signature Resizer',
    metaDescription: 'Prepare a handwritten SBI Clerk signature as a 140×60 pixel, 10–20 KB JPG. Private tool with Junior Associate upload guidance and official source links.',
    keywords: 'sbi clerk signature resize, sbi clerk signature resizer, sbi junior associate signature size', targetExams: 'SBI Clerk / Junior Associates, subject to the current recruitment notification',
    relatedTools: ['sbi-signature-resize', 'sbi-po-signature-resize'],
    faqs: [...sbi.faqs.slice(0, 2), { q: 'What should SBI Clerk candidates check before submitting?', a: 'Choose the current Junior Associates advertisement on SBI Careers. Check the signature instructions and the separate photograph, thumb impression and declaration requirements in that notification.' }],
  },
  'gate-signature-resize': {
    pageTitle: 'GATE Signature Resize 2027 (3–300 KB, 480×160 px) – GOAPS Resizer | SignResize',
    metaDescription: 'Resize your handwritten GATE 2027 signature to JPG, 3–300 KB. Dedicated 480×160 pixel preset, official aspect-ratio guidance and private browser processing.',
    h1: 'GATE 2027 Signature Resizer (3 KB – 300 KB)', keywords: 'gate signature resize 2027, gate signature resizer, gate signature size 2027, goaps signature resizer, gate signature 3 to 300 kb',
    subheading: 'Use the 480×160 pixel JPG preset for GATE 2027, with a 3:1 aspect ratio and 3–300 KB bounds strictly conforming to IIT Madras GOAPS portal guidelines.',
    authority: 'IIT Madras · GATE 2027', targetExams: 'GATE 2027', widthPx: 480, heightPx: 160, minKb: 3, maxKb: 300,
    hidePhysicalSize: true, guidanceLabel: 'GATE 2027 requirements', verifiedOn,
    pixelNote: 'Official limits: 250×80 to 580×180 px; width-to-height ratio 2.75–3.75. Preset: 480×160 px (3:1).',
    sources: [{ label: 'GATE 2027 official photograph and signature requirements', url: 'https://gate2027.iitm.ac.in/photograph_and_signature' }],
    strictNotice: 'Use your own handwritten signature in black or dark blue ink. The signature should occupy 70–80% of the cropped image. Digital signatures and CAPITAL letters are not accepted.',
    tips: ['Scan your own handwritten signature clearly on white paper.', 'Crop to a width-to-height ratio between 2.75 and 3.75.', 'Keep the signature within the crop and occupying 70–80% of the image.', 'Download JPG within 3–300 KB and inspect the portal preview. Use the separate IIT JAM tool for JAM.'],
    faqs: [{ q: 'What are the GATE 2027 signature requirements?', a: 'The official page specifies JPG/JPEG, 3–300 KB, a width-to-height ratio between 2.75 and 3.75 and pixel bounds from 250×80 to 580×180. This tool defaults to 480×160 pixels.' }, { q: 'Can I use the GATE preset for IIT JAM?', a: 'No. JAM has different requirements (7×2 cm box and 50–150 KB). Use the dedicated IIT JAM signature resizer.' }],
    relatedTools: ['gate-photo-resize', 'iit-jam-signature-resize'],
  },
};
