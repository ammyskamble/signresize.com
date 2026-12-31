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
    {
      q: 'UP Police OTR registration kaise kare (how to complete OTR on uppbpb.gov.in)?',
      a: 'Visit uppbpb.gov.in and open the One Time Registration (OTR) portal. Enter your active mobile number, email ID, and Aadhaar/DigiLocker details for identity verification, complete OTP verification, lock your basic profile (name, DOB, parent names cannot be edited later), and generate your OTR number before applying for SI (1,668 posts, closes 4 Jan 2027), Constable (2,954 posts, closes 10 Jan 2027), or SI/ASI Confidential (151 posts, closes 17 Jan 2027).',
    },
    {
      q: 'Live photo upload problem aa rahi hai — how to fix UP Police live webcam capture?',
      a: 'Sit facing even natural light or a front lamp with a plain white/light wall behind you. Remove caps, dark glasses, and masks, keep your eyes and both ears clearly visible, and avoid backlight/shadows. If the camera fails to load, switch to Google Chrome, allow Camera permission in site settings, close other apps using the webcam, or retry from a smartphone browser. Check framing beforehand with our Live Webcam Photo Pre-Check tool.',
    },
    {
      q: 'What are the UP Police SI 2026 fee, age limit, running time, height & chest rules?',
      a: 'Application fee is ₹500 for General/OBC/EWS and ₹400 for SC/ST (verify exact category exemption on the live payment screen). Typical SI standards: male running 4.8 km in 28 minutes and female running 2.4 km in 16 minutes; height 168 cm (male Gen/OBC/SC) / 160 cm (ST) and 152 cm (female Gen/OBC/SC) / 147 cm (ST); male chest 79–84 cm (ST 77–82 cm). Check PRPB-B-25/2026 on uppbpb.gov.in for official age and category relaxations.',
    },
    {
      q: 'When will the UP Police SI 2026 admit card date be announced?',
      a: 'UPPRPB has not released the exact written exam or admit card date yet. Admit cards are published on uppbpb.gov.in a few days before the exam date and can be downloaded using your OTR/registration number and date of birth.',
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
    },
    {
      q: 'UP Police OTR registration kaise kare on uppbpb.gov.in?',
      a: 'Open the OTR portal on uppbpb.gov.in, register with your active mobile number and email ID, verify via OTP and DigiLocker/Aadhaar, double-check your name, DOB, and parent names before locking (locked OTR fields cannot be edited later), and use your OTR number to submit the SI (PRPB-B-25/2026) application before 4 Jan 2027.'
    },
    {
      q: 'UP Police live photo upload problem or webcam error — how do I fix it?',
      a: 'Use even front lighting against a plain white/light background with no cap, mask, or dark glasses. If the webcam is blocked or blurry, allow Camera access in Chrome settings, close background apps using the camera, switch to a phone camera if needed, and avoid bright windows behind you. Test your setup with SignResize Live Webcam Photo Pre-Check.'
    },
    {
      q: 'What are the UP Police SI running time (4.8 km / 2.4 km), height, and chest standards?',
      a: 'For UP Police SI (1,668 posts): Male candidates run 4.8 km in 28 minutes; Female candidates run 2.4 km in 16 minutes. Minimum height is 168 cm for Gen/OBC/SC males (160 cm ST) and 152 cm for Gen/OBC/SC females (147 cm ST). Male chest is 79 cm unexpanded / 84 cm expanded (77–82 cm for ST; minimum 5 cm expansion). Always confirm final parameters in PRPB-B-25/2026.'
    },
    {
      q: 'What is the UP Police SI 2026 application fee and age limit?',
      a: 'The application fee is ₹500 for General/OBC/EWS and ₹400 for SC/ST (pay online via UPI, card, or net banking; fee reconciliation closes 7 Jan 2027). Standard UP Police SI age is 21–28 years with UP Government category relaxations — verify exact birth-date cutoffs inside PRPB-B-25/2026.'
    },
    {
      q: 'When will the UP Police SI 2026 admit card date and cut-off be released?',
      a: 'The official exam date and admit card release date are to be announced on uppbpb.gov.in (admit cards typically go live a few days before the exam). Official cut-off marks are declared only after the written exam and normalization — any pre-exam cut-off figure seen online is only an unofficial estimate, not an official UPPRPB release.'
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
    },
    {
      q: 'UP Police OTR registration kaise kare for Constable 2026 (2,954 posts)?',
      a: 'Go to uppbpb.gov.in and select One Time Registration (OTR). Enter your active mobile number and email ID, verify via OTP, connect DigiLocker or enter Aadhaar/Class 10th details, review every detail carefully before locking, and generate your OTR number. Completing OTR is mandatory before applying for Constable Civil Police (2,060) & SSF (894) by 10 Jan 2027.'
    },
    {
      q: 'UP Police Constable live photo upload problem — webcam not working or rejected?',
      a: 'Sit in front of bright, even lighting against a plain white or light wall without caps, masks, or dark glasses. Make sure your face is centered and no shadows fall behind you. If the portal camera fails to open, allow Camera permission in Chrome/Edge, close other video apps, clear browser cache, or switch to a smartphone browser. Pre-check lighting and framing with our Live Webcam Photo Pre-Check.'
    },
    {
      q: 'What is the UP Police Constable running 4.8 km time (male) and 2.4 km time (female)?',
      a: 'In the Physical Efficiency Test (PET), male candidates must complete a 4.8 km run within 25 minutes, and female candidates must complete a 2.4 km run within 14 minutes. PET is qualifying in nature but mandatory to advance to the final merit list.'
    },
    {
      q: 'What are the UP Police Constable height and chest requirements?',
      a: 'Height: 168 cm for General/OBC/SC males (160 cm for ST males) and 152 cm for General/OBC/SC females (147 cm for ST females). Chest (males only): 79 cm unexpanded and 84 cm expanded for Gen/OBC/SC (77–82 cm for ST, minimum 5 cm expansion required). For female candidates, chest measurement does not apply (minimum weight standard is typically 40 kg).'
    },
    {
      q: 'What is the UP Police Constable written 300 marks syllabus and exam pattern?',
      a: 'The objective written exam carries 300 marks (150 questions, +2 per correct answer, −0.50 negative marking, 120 minutes) across 4 subjects: General Knowledge (History, Geography, Constitution, Economy, UP GK & Current Affairs), General Hindi (grammar, vocabulary, comprehension), Numerical Ability (Maths), and Mental Aptitude / IQ / Reasoning.'
    },
    {
      q: 'What is the UP Police Constable 2026 age limit (18–22) and application fee (₹500)?',
      a: 'The base age limit for General (UR) male candidates is 18 to 22 years (calculated as on 1 July 2026), and 18 to 25 years for UR females, with upper-age relaxations for OBC/SC/ST as per UP Government rules and PRPB-B (Constable Cadre)-18/2026. The application fee is ₹500 for Gen/OBC/EWS and ₹400 for SC/ST (fee adjustment window closes 13 Jan 2027).'
    },
    {
      q: 'When is the UP Police Constable 2026–27 admit card date?',
      a: 'The exact written exam date and admit card release date have not been announced yet. Once scheduled, UPPRPB will release admit cards on uppbpb.gov.in a few days before the exam; download using your OTR/registration number and date of birth.'
    },
    {
      q: 'What is the UP Police Constable 2026 expected cut-off out of 300 marks? (Estimate only)',
      a: 'Estimate only — NOT official: Because this cycle has 2,954 posts, unofficial coaching projections estimate roughly 185–195+ for UR, 175–185+ for EWS, 172–182+ for OBC, 145–155+ for SC, and 115–125+ for ST out of 300 marks. Actual official cut-offs depend on exam difficulty, total applicants, and normalization, and are published only by UPPRPB after the exam.'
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
    },
    {
      q: 'UP Police OTR registration kaise kare for SI/ASI Confidential 2026–27?',
      a: 'Visit uppbpb.gov.in and complete One Time Registration (OTR) first using your active mobile number, email ID, and DigiLocker/Aadhaar verification. Verify name, DOB, and parent names carefully before locking — OTR is mandatory before applying for SI (Confidential: 29), ASI (Clerk: 104), or ASI (Accounts: 18) under PRPB-B(Li.Sa.)-01/2026 by 17 Jan 2027.'
    },
    {
      q: 'Live photo upload problem aa rahi hai — how to fix webcam capture on uppbpb.gov.in?',
      a: 'Face an even light source against a plain white/light wall with no cap, mask, or dark glasses. If the camera fails to capture, switch to Google Chrome, grant Camera permission in site settings, close other apps using the webcam, or retry on a smartphone browser. Test framing first with SignResize Live Webcam Photo Pre-Check.'
    },
    {
      q: 'What are the height, chest, running, age limit, and fee rules for SI/ASI Confidential (151 posts)?',
      a: 'For PRPB-B(Li.Sa.)-01/2026: Height is 163 cm (male Gen/OBC/SC; 156 cm ST) and 150 cm (female Gen/OBC; 145 cm ST); male chest is 77–82 cm (ST 75–80 cm). There is NO running test (only PST measurements + typing/shorthand skill tests as applicable). Age limit is 21–28 years as on 1 July 2026 (plus UP Govt category relaxations). Application fee is ₹500 (Gen/OBC/EWS) and ₹400 (SC/ST/Female).'
    },
    {
      q: 'What is the written exam syllabus and admit card date for UP Police SI/ASI Confidential?',
      a: 'The written exam is objective-type for 400 marks (200 questions, 150 minutes) across General Hindi/Computer Knowledge (100 marks), General Awareness/Current Affairs (100 marks), Numerical Ability (100 marks), and Reasoning/Mental Aptitude (100 marks). The exam date and admit card release date are to be notified on uppbpb.gov.in. Official cut-offs are declared only after the exam — treat any pre-exam numbers online strictly as unofficial estimates.'
    }
  ]
}, {
  slug: 'otet-photo-signature-resize',
  presetId: 'otet-photo',
  pageTitle: 'OTET 2027 Photo & Signature Resize (Closed · Exam 31 Jan 2027) – SignResize',
  metaDescription: 'OTET 2027 (Notification 3619/Conf-I, 8 Dec 2026; applications closed 28 Dec 2026 23:45 IST; exam 31 Jan 2027) photo (200×230 px, 20–50 KB JPG, target ~35 KB) and signature (140×60 px, 10–20 KB JPG) — safe defaults for next-cycle prep.',
  keywords: 'otet 2027 photo signature resize, otet photo size kb, otet signature size kb, bse odisha otet 2027 photo resize, odisha tet photo resizer 2027, otet 2027 31 jan 2027',
  h1: 'OTET 2027 Photo & Signature Resizer (BSE Odisha)',
  subheading: 'Applications closed 28 Dec 2026 (23:45 IST) · Exam on 31 Jan 2027. Safe editable defaults for Odisha Teacher Eligibility Test — OTET 2027 (Notification 3619/Conf-I, 8 Dec 2026): Photo 200×230 px, 20–50 KB JPG (target ~35 KB) & Signature 140×60 px, 10–20 KB JPG.',
  authority: 'Board of Secondary Education (BSE), Odisha',
  targetExams: 'OTET 2027 (Paper I & Paper II) — Closed 28 Dec 2026 (23:45 IST) · Exam 31 Jan 2027',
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
  datesStrip: 'Closed · Applications closed 28 Dec 2026 (23:45 IST) · Exam 31 Jan 2027 · Photo 200×230 px, 20–50 KB JPG & Signature 140×60 px, 10–20 KB JPG (safe defaults)',
  guidanceLabel: 'Closed 28 Dec 2026 · Exam 31 Jan 2027',
  verifiedOn: '2026-12-29',
  sources: [
    { label: 'Board of Secondary Education, Odisha (bseodisha.ac.in)', url: 'https://www.bseodisha.ac.in/' },
  ],
  strictNotice: 'Status: OTET 2027 applications (Notification 3619/Conf-I, 8 Dec 2026) closed on 28 Dec 2026 (23:45 IST). Exam is scheduled for 31 Jan 2027. Kept live for admit-card checks and next-cycle preparation. Official KB/pixel upload limits appear inside the application dashboard, not in the notification. Safe defaults here — Photo 200×230 px, 20–50 KB JPG (target ~35 KB); Signature 140×60 px, 10–20 KB JPG.',
  relatedTools: ['photo-resizer', 'compress-image-to-kb', 'document-resizer', 'make-signature-background-white'],
  tips: [
    'Use the Photo tab for a recent colour passport photo on a plain light/white background with no cap or dark glasses (safe default: 200×230 px, 20–50 KB JPG, target ~35 KB).',
    'Switch to the Signature tab for a clean black/blue ink signature on plain white paper, cropped tightly around the strokes (safe default: 140×60 px, 10–20 KB JPG).',
    'Check the live KB/pixel requirement on your bseodisha.ac.in upload screen in future cycles — adjust the target KB slider immediately if the form shows a different band (safe default: 20–50 KB photo, 10–20 KB signature).',
    'OTET 2027 applications closed on 28 Dec 2026 (23:45 IST); check bseodisha.ac.in for admit card updates ahead of the 31 Jan 2027 exam.'
  ],
  faqs: [
    {
      q: 'Are OTET 2027 applications still open?',
      a: 'No. Online applications for OTET 2027 (Notification 3619/Conf-I, 8 Dec 2026) on bseodisha.ac.in / bseodisha.nic.in closed on 28 December 2026 at 23:45 IST. The exam is scheduled for 31 January 2027.'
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
}, {
  slug: 'bihar-police-constable-photo-signature-resize',
  presetId: 'bihar-police-photo',
  pageTitle: 'Bihar Police Constable Photo & Signature Resize (CSBC · 15–25 KB) + Physical Marks – SignResize',
  metaDescription: 'CSBC Bihar Police Constable (csbc.bihar.gov.in) combined photo (15–25 KB) & Hindi/English signature (15–25 KB) resizer, plus height 165 cm, chest, 1.6 km running time, 100-mark PET chart, syllabus, age limit, admit card & 2027 vacancy status.',
  keywords: 'bihar police constable photo signature size, csbc photo signature resize 15 to 25 kb, bihar police height 165 chest, bihar police running 1.6km time, bihar police physical test marks, bihar police written syllabus, bihar police vacancy 2027 kab aayegi, csbc admit card',
  h1: 'Bihar Police Constable Photo & Signature Resize (CSBC · 15–25 KB)',
  subheading: 'Combined CSBC (csbc.bihar.gov.in) uploader for passport photo (15–25 KB JPG, white background) and separate Hindi & English signatures (15–25 KB JPG each) — plus verified PST/PET 100-mark chart, syllabus, age limit & 2027 vacancy status.',
  authority: 'Central Selection Board of Constable (CSBC)',
  targetExams: 'Bihar Police Constable (CSBC Sipahi) — Combined Photo, Hindi Signature & English Signature Tool',
  widthPx: 200,
  heightPx: 230,
  widthCm: 3.5,
  heightCm: 4.5,
  minKb: 15,
  maxKb: 25,
  recommendedKb: 20,
  dpi: 200,
  ink: 'Black or Blue Ink on Plain White Paper (Signatures)',
  aspectRatioLabel: '20:23 (Photo) / 7:3 (Signatures)',
  datesStrip: 'CSBC Portal: csbc.bihar.gov.in · Photo: 15–25 KB JPG · Signatures: Hindi & English (15–25 KB JPG each) · 2027 Vacancy: No official notification released yet',
  guidanceLabel: 'CSBC verified baseline · 2026-12-29 (confirm live notice PDF)',
  verifiedOn: '2026-12-29',
  sources: [
    { label: 'Central Selection Board of Constable (CSBC) Official Portal', url: 'https://csbc.bihar.gov.in/' },
  ],
  strictNotice: 'CSBC (csbc.bihar.gov.in) handles Bihar Police Constable (BPSSC handles SI/Daroga). Standard CSBC rules require a recent color photo (15–25 KB JPG, plain white background, within 2 months) and TWO separate signatures — Hindi and English (15–25 KB JPG each). Some cycles allow up to 50 KB; confirm the live advertisement PDF before final submission.',
  relatedTools: ['bihar-police-photo-resize', 'bihar-police-signature-resize', 'make-signature-background-white', 'background-remover'],
  tips: [
    'Use the switcher tabs above to resize both your CSBC Photo (200×230 px · 15–25 KB) and your Hindi / English Signatures (140×60 px · 15–25 KB each).',
    'CSBC requires a plain white/light background photo taken within 2 months — no caps, masks, or dark glasses.',
    'Sign both Hindi (Devanagari) and English in natural running handwriting using black or blue ink on unruled white paper (no capital block letters).',
    'For final selection, remember the Bihar Police Constable merit list depends 100% on the 100-mark Physical Efficiency Test (PET), while the written exam is qualifying (30% minimum).'
  ],
  faqs: [
    {
      q: 'What is the Bihar Police Constable photo and signature size for CSBC?',
      a: 'On csbc.bihar.gov.in, the standard requirement is a recent color passport photo (15–25 KB JPG, plain white/light background, taken within 2 months) plus TWO separate signature JPGs — one in English and one in Hindi — each 15–25 KB (140 × 60 px default, black or blue ink on white paper). Some cycles permit up to 50 KB, so always double-check the active notice PDF.'
    },
    {
      q: 'What are the Bihar Police Constable height (165 cm) and chest requirements (PST)?',
      a: 'Height (Qualifying): 165 cm for Gen/BC males, 160 cm for EBC/SC/ST males, and 155 cm for all female candidates. Chest (Male only): 81 cm unexpanded / 86 cm expanded for Gen/BC, and 79–84 cm for SC/ST (minimum 5 cm expansion). Weight (Female only): minimum 48 kg.'
    },
    {
      q: 'What is the Bihar Police Constable running 1.6 km time and physical test marks (100 marks)?',
      a: 'The final merit list is built entirely from the 100-mark PET: Running (50 marks) — Male 1.6 km: <5:00 min (50), 5:00–5:20 (40), 5:20–5:40 (30), 5:40–6:00 (20), >6:00 fail; Female 1 km: <4:00 min (50), 4:00–4:20 (40), 4:20–4:40 (30), 4:40–5:00 (20), >5:00 fail. Shot Put/Gola Fek (25 marks) — Male 16 lb (min 16 ft), Female 12 lb (min 12 ft). High Jump (25 marks) — Male min 4 ft (5 ft = 25 marks), Female min 3 ft (4 ft = 25 marks).'
    },
    {
      q: 'What is the Bihar Police Constable written exam syllabus?',
      a: 'The OMR written exam (100 marks) is strictly qualifying — you need at least 30% marks to reach the physical test, and written scores are NOT added to the final merit list. Subjects (Class 10–12 level): Hindi, English, Mathematics, Social Science (History, Geography, Civics, Economics), Science (Physics, Chemistry, Biology), and General Knowledge & Current Affairs.'
    },
    {
      q: 'Bihar Police Constable vacancy 2027 kab aayegi (latest CSBC status)?',
      a: 'As of December 2026, CSBC (csbc.bihar.gov.in) has NOT released an official notification or exact date for a 2027 Constable recruitment drive. Although media reports speculate on 20,000–22,000+ upcoming posts, rely only on official advertisements published on csbc.bihar.gov.in.'
    },
    {
      q: 'What is the Bihar Police Constable age limit?',
      a: 'General (UR) male & female: 18 to 25 years. BC & EBC male: 18 to 27 years. BC & EBC female: 18 to 28 years. SC/ST male & female: 18 to 30 years. Additional relaxations apply for Bihar Home Guards and reserved categories per the official CSBC notification.'
    },
    {
      q: 'How do I download the CSBC Bihar Police admit card?',
      a: 'Visit csbc.bihar.gov.in, open the relevant Constable recruitment tab, click the e-Admit Card link, and log in using your Registration ID / Mobile Number and Date of Birth. Carry a printed admit card plus a valid photo ID (Aadhaar, Voter ID, Driving Licence, or Passport) to the exam/PET center.'
    },
    {
      q: 'Where can I read the complete bilingual (EN/HI) Bihar Police Physical Test Marks Guide?',
      a: 'Open our detailed EN/HI guide at /blog/bihar-police-constable-physical-test-marks-running-height-chest-csbc-guide/ for the full tables covering Running, Gola Fek, High Jump, PST measurements, syllabus, and CSBC upload tips.'
    }
  ]
}, {
  slug: 'rajasthan-police-constable-photo-signature-resize',
  presetId: 'rajasthan-police-photo',
  pageTitle: 'Rajasthan Police Constable Photo & Signature Resize (SSO 50–100 / 20–50 KB) – SignResize',
  metaDescription: 'Combined SSO Rajasthan (sso.rajasthan.gov.in) resizer for Rajasthan Police Constable photo (350×450 px, 50–100 KB JPG) & signature (280×80 px, 20–50 KB JPG), plus 5 km running time, height/chest, 150-mark syllabus, age limit & 2027 vacancy status.',
  keywords: 'rajasthan police constable photo size, rajasthan police signature resize, sso rajasthan photo 50 to 100 kb, rajasthan police height chest, rajasthan police running 5km time, rajasthan police written syllabus, rajasthan police vacancy 2027, rajasthan police age limit',
  h1: 'Rajasthan Police Constable Photo & Signature Resize (SSO Portal)',
  subheading: 'Combined SSO Rajasthan (sso.rajasthan.gov.in) tool: Photo (350×450 px, 50–100 KB JPG) & Signature (280×80 px, 20–50 KB JPG) — plus verified 5 km running time, height/chest, 150-mark syllabus, age limit & 2027 vacancy info.',
  authority: 'Rajasthan Police / SSO Portal (sso.rajasthan.gov.in)',
  targetExams: 'Rajasthan Police Constable (District Police, RAC/MBC, Telecom, Driver)',
  widthPx: 350,
  heightPx: 450,
  widthCm: 3.5,
  heightCm: 4.5,
  minKb: 50,
  maxKb: 100,
  recommendedKb: 75,
  dpi: 200,
  ink: 'Black or Dark Blue Ink (Signature)',
  aspectRatioLabel: '7:9 (Photo) / 7:2 (Signature)',
  datesStrip: 'SSO Portal: sso.rajasthan.gov.in · Photo: 50–100 KB JPG · Signature: 20–50 KB JPG · 2027 Vacancy: Check police.rajasthan.gov.in',
  guidanceLabel: 'SSO Rajasthan verified baseline · 2026-12-29 (confirm live notice PDF)',
  verifiedOn: '2026-12-29',
  sources: [
    { label: 'Rajasthan Police Official Portal', url: 'https://police.rajasthan.gov.in/' },
    { label: 'Rajasthan Single Sign-On (SSO) Portal', url: 'https://sso.rajasthan.gov.in/' },
  ],
  strictNotice: 'SSO Rajasthan (sso.rajasthan.gov.in) typically enforces 50–100 KB JPG for passport photo (350×450 px) and 20–50 KB JPG for signature (280×80 px, black/dark blue ink, no block capitals). Older sub-portals occasionally accepted 20–50 KB photo / 10–20 KB sign — confirm your live SSO upload box before submitting.',
  relatedTools: ['rajasthan-police-photo-resize', 'rajasthan-police-signature-resize', 'background-remover', 'make-signature-background-white'],
  tips: [
    'Use the switcher tabs above to resize both your SSO Photo (350×450 px · 50–100 KB) and SSO Signature (280×80 px · 20–50 KB).',
    'Keep the photo background plain white or light, with direct eye contact, both ears visible, and no caps or dark glasses.',
    'Sign in running cursive handwriting using black or dark blue ballpoint ink on unruled white paper (NO capital block letters).',
    'Confirm CET (Senior Secondary Level) eligibility if applying for non-RAC District Police/Telecom posts.'
  ],
  faqs: [
    {
      q: 'What is the Rajasthan Police Constable photo and signature size on SSO Rajasthan?',
      a: 'Standard SSO Rajasthan (sso.rajasthan.gov.in) specs are: Photo 350×450 px (3.5×4.5 cm), 50–100 KB JPG, plain white/light background; Signature 280×80 px, 20–50 KB JPG, black or dark blue ink in running handwriting (no ALL CAPS). Confirm the live upload box if an older cycle range appears.'
    },
    {
      q: 'What is the Rajasthan Police Constable 5 km running time (PET)?',
      a: 'Male candidates (General): 5 km in 25 minutes. Female candidates: 5 km in 35 minutes. Ex-Servicemen and Sahariya / TSP SC-ST candidates: 5 km in 30 minutes.'
    },
    {
      q: 'What are the Rajasthan Police Constable height and chest standards (PST)?',
      a: 'General area height: 168 cm for males (160 cm for Sahariya/TSP relaxations) and 152 cm for females (minimum female weight typically 47.5 kg). Male chest: 81 cm unexpanded / 86 cm expanded (minimum 5 cm expansion).'
    },
    {
      q: 'What is the Rajasthan Police Constable written exam syllabus and negative marking?',
      a: '150 objective questions for 150 marks (2 hours, 0.25 negative marking): Reasoning & Basic Computer Knowledge (60 Qs / 60 marks), GK, General Science, Current Affairs & Women/Children Rights (45 Qs / 45 marks), and Rajasthan History, Culture, Geography, Polity & Economy (45 Qs / 45 marks).'
    },
    {
      q: 'What is the Rajasthan Police Constable age limit?',
      a: 'Standard General (UR) bracket is typically 18 to 23/24 years depending on the active notification cutoff date, with upper-age relaxations for SC/ST/OBC/MBC/EWS and Women candidates per Rajasthan Government rules (often +5 years for UR women/reserved males, +10 years for reserved category women).'
    },
    {
      q: 'What is the Rajasthan Police Constable vacancy 2027 status?',
      a: 'Monitor police.rajasthan.gov.in and sso.rajasthan.gov.in directly for any official 2027 Constable advertisement and exact seat breakup. We do not invent release dates or post counts.'
    }
  ]
}, {
  slug: 'haryana-police-constable-photo-signature-resize',
  presetId: 'haryana-police-photo',
  pageTitle: 'Haryana Police Constable Photo & Signature Resize (HSSC · 20–50 / 10–20 KB) – SignResize',
  metaDescription: 'Free HSSC Haryana Police Constable (hssc.gov.in) photo (200×230 px, 20–50 KB JPG) & signature (140×60 px, 10–20 KB JPG) resizer — plus height 170 cm, 2.5 km running time, CET written syllabus, vacancy & age limit (EN/HI).',
  keywords: 'hssc constable photo signature size, haryana police photo resize, haryana police signature 10 to 20 kb, haryana police height chest, haryana police running 2.5km time, haryana police cet written syllabus, haryana police age limit, हरियाणा पुलिस फोटो साइज',
  h1: 'Haryana Police Constable Photo & Signature Resize (HSSC)',
  subheading: 'Prepare HSSC Haryana Police Constable (hssc.gov.in) Photo (200×230 px, 20–50 KB JPG) & Signature (140×60 px, 10–20 KB JPG) in one tool — plus height/chest, 2.5 km running time, Group-C CET written syllabus, vacancy & age limit.',
  authority: 'Haryana Staff Selection Commission (HSSC)',
  targetExams: 'Haryana Police Male Constable (GD / GRP) & Female Constable (GD) via HSSC Group-C CET',
  widthPx: 200,
  heightPx: 230,
  widthCm: 3.5,
  heightCm: 4.5,
  minKb: 20,
  maxKb: 50,
  recommendedKb: 35,
  dpi: 200,
  ink: 'Black or Dark Blue Ink (Signature)',
  aspectRatioLabel: '20:23 (Photo) / 7:3 (Signature)',
  datesStrip: 'HSSC Portal: hssc.gov.in · Photo: 20–50 KB JPG · Signature: 10–20 KB JPG · Benchmark: ~5,500 posts (check live Advt)',
  guidanceLabel: 'HSSC baseline specs · 2026-12-29 (verify active Advt PDF)',
  verifiedOn: '2026-12-29',
  sources: [
    { label: 'Haryana Staff Selection Commission Official Portal', url: 'https://hssc.gov.in/' },
  ],
  strictNotice: 'HSSC (hssc.gov.in) Haryana Police Constable standard upload limits: Photo 20–50 KB JPG (plain white/light background, ~70–80% face) and Signature 10–20 KB JPG (black or dark blue ink, running hand). Always verify exact KB/pixel bounds on your live CET Phase-II upload screen.',
  relatedTools: ['make-signature-background-white', 'background-remover', 'hpsc-ppsc-signature-resize'],
  tips: [
    'Switch tabs above to resize both your HSSC Photo (200×230 px · 20–50 KB) and HSSC Signature (140×60 px · 10–20 KB).',
    'Keep the photo background plain white or light with direct eye contact and no caps or dark glasses.',
    'Sign on unruled white paper in black or dark blue ink in natural running handwriting.',
    'Confirm your HSSC Group-C CET qualification before applying for Constable GD/GRP drives.'
  ],
  faqs: [
    {
      q: 'What is the HSSC Haryana Police Constable photo and signature size?',
      a: 'Standard HSSC (hssc.gov.in) specs are: Photo 3.5×4.5 cm (200×230 px default), 20–50 KB JPG, plain white/light background; Signature 3.5×1.5 cm (140×60 px default), 10–20 KB JPG, black or dark blue ink on white paper. Verify live CET portal instructions if slightly different.'
    },
    {
      q: 'What are the Haryana Police Constable height and chest standards (PMT)?',
      a: 'Male: Height 170 cm General / 168 cm Reserved (Haryana); Chest 83–87 cm General / 81–85 cm Reserved (minimum 4 cm expansion). Female: Height 158 cm General / 156 cm Reserved (no chest measurement). PMT is qualifying only.'
    },
    {
      q: 'What is the Haryana Police Constable running 2.5 km time (PST)?',
      a: 'Male (GD / GRP): 2.5 km in 12 minutes. Female: 1 km in 6 minutes. Ex-Servicemen: 1 km in 5 minutes. PST is strictly qualifying.'
    },
    {
      q: 'What is the HSSC written CET requirement and Knowledge Test syllabus?',
      a: 'Applicants must have qualified the HSSC Group-C CET and passed 10+2 (with Hindi or Sanskrit up to Matric/10th). Knowledge Test (OMR, 90 min, ~97 marks + up to 3 NCC bonus marks) covers Haryana GK, General Studies, Science, Current Affairs, Numerical Ability, Reasoning, Computer Knowledge, and basic Agriculture & Animal Husbandry. Check the active Advt for any 5th-option OMR rule.'
    },
    {
      q: 'What is the Haryana Police Constable age limit and vacancy benchmark?',
      a: 'Age limit: 18 to 25 years (General/EWS), with up to 5 years upper-age relaxation for bonafide Haryana reserved categories (SC, BC-A, BC-B, EWS) per state rules. Recent benchmark notifications cover ~5,500 posts (4,500 Male GD, 600 Female GD, 400 Male GRP) — always confirm active advertisements on hssc.gov.in.'
    },
    {
      q: 'हरियाणा पुलिस कांस्टेबल फोटो साइज, ऊंचाई और 2.5 किमी दौड़ समय क्या है?',
      a: 'HSSC फोटो साइज: 20–50 KB JPG (200×230 px, सफेद बैकग्राउंड) व हस्ताक्षर 10–20 KB JPG (140×60 px, काली/नीली स्याही)। ऊंचाई: पुरुष 170 सेमी (आरक्षित 168 सेमी), महिला 158 सेमी (आरक्षित 156 सेमी)। दौड़: पुरुष 2.5 किमी (12 मिनट), महिला 1 किमी (6 मिनट), पूर्व सैनिक 1 किमी (5 मिनट)। पूरा हिंदी गाइड पढ़ें: /blog/haryana-police-constable-hssc-photo-signature-height-2-5km-running-cet-guide/।'
    }
  ]
}, {
  slug: 'punjab-police-constable-photo-signature-resize',
  presetId: 'punjab-police-photo',
  pageTitle: 'Punjab Police Constable Photo & Signature Resize (20–50 / 10–20 KB) – SignResize',
  metaDescription: 'Free Punjab Police Constable (punjabpolice.gov.in) photo (200×240 px, 20–50 KB JPG) & signature (140×80 px, 10–20 KB JPG) resizer — editable for 80–200 KB cycles. Includes height 5\'7", 1600m run, Paper 1 & 2 Punjabi syllabus & Punjabi FAQs.',
  keywords: 'punjab police constable photo size, punjab police signature resize, punjab police height, punjab police running 1600m time, punjab police written syllabus, punjab police vacancy, ਪੰਜਾਬ ਪੁਲਿਸ ਕਾਂਸਟੇਬਲ ਭਰਤੀ',
  h1: 'Punjab Police Constable Photo & Signature Resize',
  subheading: 'Resize Punjab Police Constable (punjabpolice.gov.in) Photo (200×240 px, 20–50 KB JPG) & Signature (140×80 px, 10–20 KB JPG) — editable for cycles that allow 80–200 KB. Includes height, 1600m running time, Paper I & II Punjabi syllabus & Punjabi FAQs.',
  authority: 'Punjab Police Recruitment Board (punjabpolice.gov.in)',
  targetExams: 'Punjab Police Constable (District Police & Armed Police Cadre)',
  widthPx: 200,
  heightPx: 240,
  widthCm: 3.5,
  heightCm: 4.5,
  minKb: 20,
  maxKb: 50,
  recommendedKb: 35,
  dpi: 200,
  ink: 'Black or Blue Ink (Signature)',
  aspectRatioLabel: '5:6 (Photo) / 7:4 (Signature)',
  datesStrip: 'Portal: punjabpolice.gov.in · Default: Photo 20–50 KB / Sign 10–20 KB JPG (verify 80–200 KB cycle prompt)',
  guidanceLabel: 'Editable spec baseline · 2026-12-29 (confirm live portal prompt)',
  verifiedOn: '2026-12-29',
  sources: [
    { label: 'Punjab Police Official Portal', url: 'https://www.punjabpolice.gov.in/' },
  ],
  strictNotice: 'Portal upload limits vary slightly across Punjab Police Constable cycles: default presets target 20–50 KB JPG (photo, 200×240 px) and 10–20 KB JPG (signature, 140×80 px), while certain TCS iON forms allow 80–200 KB. Always verify the live upload box on punjabpolice.gov.in and adjust the KB slider if needed.',
  relatedTools: ['make-signature-background-white', 'background-remover', 'hpsc-ppsc-signature-resize'],
  tips: [
    'Use the switcher tabs above to resize both your Punjab Police Photo (200×240 px · 20–50 KB) and Signature (140×80 px · 10–20 KB).',
    'If your active form prompt asks for 80–200 KB instead, drag the target KB slider up inside the tool without re-uploading.',
    'Use a recent color photo (≤3 months old) on a plain white/light background without caps or dark glasses.',
    'Sign in black or blue ink on plain white paper in natural running handwriting (avoid ALL CAPS).'
  ],
  faqs: [
    {
      q: 'What is the Punjab Police Constable photo and signature size?',
      a: 'Common Punjab Police Constable (punjabpolice.gov.in) defaults are: Photo 200×240 px (3.5×4.5 cm), 20–50 KB JPG on plain white/light background; Signature 140×80 px, 10–20 KB JPG in black or blue ink. Note: some cycles accept 80–200 KB — check your live upload screen and adjust the KB slider accordingly.'
    },
    {
      q: 'What is the Punjab Police Constable height requirement (PMT)?',
      a: 'Male candidates: 5 ft 7 in (170.2 cm). Female & Transgender candidates: 5 ft 2 in (157.5 cm). PMT is qualifying only.'
    },
    {
      q: 'What is the Punjab Police Constable 1600m running time (PST)?',
      a: 'Male (up to 35 years): 1600m run in 6 min 30 sec (1 chance), Long Jump 3.80 m, High Jump 1.10 m. Female (up to 35 years): 800m run in 4 min 30 sec, Long Jump 3.00 m, High Jump 0.95 m. PST is strictly qualifying.'
    },
    {
      q: 'What is the Punjab Police Constable written syllabus (Paper I & Paper II)?',
      a: 'Two CBT papers with NO negative marking: Paper I (100 Qs / 100 marks, 2 hrs — decides merit): General Awareness (35), Quantitative Aptitude (20), Reasoning (20), English (10), Punjabi (10), Digital Literacy (5). Paper II (50 Qs / 50 marks, 1 hr): mandatory Matric-level Punjabi qualifying test (50% / 25 marks minimum; failing disqualifies Paper I).'
    },
    {
      q: 'ਪੰਜਾਬ ਪੁਲਿਸ ਕਾਂਸਟੇਬਲ ਫੋਟੋ ਸਾਈਜ਼, ਲੰਬਾਈ ਅਤੇ 1600m ਦੌੜ ਦਾ ਸਮਾਂ ਕੀ ਹੈ?',
      a: 'ਫੋਟੋ ਸਾਈਜ਼: 20–50 KB JPG (ਕਈ ਵਾਰ 80–200 KB — ਲਾਈਵ ਫਾਰਮ ਚੈੱਕ ਕਰੋ), ਦਸਤਖ਼ਤ: 10–20 KB JPG। ਲੰਬਾਈ (PMT): ਪੁਰਸ਼ 5 ਫੁੱਟ 7 ਇੰਚ (170.2 ਸੈ.ਮੀ.), ਮਹਿਲਾ 5 ਫੁੱਟ 2 ਇੰਚ (157.5 ਸੈ.ਮੀ.)। ਦੌੜ (PST): ਪੁਰਸ਼ 1600 ਮੀਟਰ (6 ਮਿੰਟ 30 ਸਕਿੰਟ), ਮਹਿਲਾ 800 ਮੀਟਰ (4 ਮਿੰਟ 30 ਸਕਿੰਟ)। ਪੂਰਾ ਗਾਈਡ: /blog/punjab-police-constable-photo-size-height-1600m-running-syllabus-guide/।'
    },
    {
      q: 'What is the Punjab Police Constable vacancy status?',
      a: 'Monitor punjabpolice.gov.in directly for official District & Armed Police Cadre notifications and seat counts — we do not invent release dates or vacancies.'
    }
  ]
}, {
  slug: 'delhi-police-constable-photo-signature-resize',
  presetId: 'ssc-gd-constable',
  pageTitle: 'Delhi Police Constable Photo & Signature Resize (SSC · 10–20 / 20–50 KB) – SignResize',
  metaDescription: 'Reuse exact SSC (ssc.gov.in) specs for Delhi Police Constable (Executive): signature (140×60 px, 10–20 KB JPG), live webcam photo rules & fallback (240×320 px, 20–50 KB), plus height 170/157 cm, 1600m running (6/8 min) & 100-mark syllabus.',
  keywords: 'delhi police constable photo signature ssc, delhi police signature 10 to 20 kb, delhi police height chest, delhi police running 1600m time, delhi police written syllabus, delhi police vacancy, ssc.gov.in live photo',
  h1: 'Delhi Police Constable Photo & Signature Resize (SSC Spec)',
  subheading: 'Reuses verified SSC (ssc.gov.in) upload specs for Delhi Police Constable (Executive): Signature (140×60 px, 10–20 KB JPG, black ink) & Live Webcam Photo (with 240×320 px, 20–50 KB fallback tab) — plus height, 1600m run time & 100-mark syllabus.',
  authority: 'Staff Selection Commission (SSC) — Delhi Police',
  targetExams: 'Delhi Police Constable (Executive — Male & Female) via ssc.gov.in',
  widthPx: 140,
  heightPx: 60,
  widthCm: 4.0,
  heightCm: 2.0,
  minKb: 10,
  maxKb: 20,
  recommendedKb: 15,
  dpi: 200,
  ink: 'Black Ink Only (Running Hand)',
  aspectRatioLabel: '7:3 (Signature) / 3:4 (Photo)',
  datesStrip: 'Portal: ssc.gov.in · Signature: 10–20 KB JPG · Photo: Live webcam capture in SSC OTR (fallback 20–50 KB)',
  guidanceLabel: 'Reused SSC verified spec · 2026-12-29 (verify live SSC notice)',
  verifiedOn: '2026-12-29',
  sources: [
    { label: 'Staff Selection Commission Official Portal', url: 'https://ssc.gov.in/' },
  ],
  strictNotice: 'Delhi Police Constable (Executive) is conducted by SSC on ssc.gov.in. SSC OTR captures your photograph LIVE via webcam/mobile camera (no static upload unless prompted). Signature must be 10–20 KB JPG (black ink, running hand, no ALL CAPS) — verify the active notice PDF before final submit.',
  relatedTools: ['live-webcam-photo-checker', 'ssc-gd-signature-resize', 'ssc-gd-photo-resize', 'make-signature-background-white'],
  tips: [
    'Use the SSC Signature tab (140×60 px, 10–20 KB JPG) signed in black ink on plain white paper (no block capitals).',
    'SSC captures your photograph LIVE inside the ssc.gov.in portal — pre-test lighting and plain light background with our Live Webcam Photo Pre-Check.',
    'If a form step asks for a static photo upload, switch to the SSC Photo Fallback tab (240×320 px, 20–50 KB JPG).',
    'Keep the signature crisp and unclipped; blurred or sideways SSC signatures are rejected during scrutiny.'
  ],
  faqs: [
    {
      q: 'What is the Delhi Police Constable photo and signature size on SSC (ssc.gov.in)?',
      a: 'Delhi Police Constable reuses exact SSC specs: Signature 140×60 px (4.0×2.0 cm), 10–20 KB JPG in black ink (running handwriting, no ALL CAPS). Photograph is captured LIVE via webcam/phone camera inside the ssc.gov.in form (plain background, no cap or glasses; fallback static preset: 240×320 px, 20–50 KB JPG).'
    },
    {
      q: 'What are the Delhi Police Constable height and chest standards (PST)?',
      a: 'Male: Height 170 cm (5 cm relaxation for hill areas, ST & wards of Delhi Police personnel); Chest 81–85 cm (min 4 cm expansion). Female: Height 157 cm (5 cm relaxation for hill areas, ST & wards of Delhi Police personnel; no chest test).'
    },
    {
      q: 'What is the Delhi Police Constable 1600m running time (PET)?',
      a: 'For candidates up to 30 years of age (qualifying only): Male — 1600m in 6 minutes, Long Jump 14 ft, High Jump 3\'9". Female — 1600m in 8 minutes, Long Jump 10 ft, High Jump 3 ft. Relaxed timings apply for 30–40 and above-40 brackets.'
    },
    {
      q: 'What is the Delhi Police Constable written exam syllabus (100 marks)?',
      a: 'CBT with 100 objective MCQs for 100 marks (90 minutes, 0.25 negative marking): General Knowledge / Current Affairs (50 marks), Reasoning (25 marks), Numerical Ability (15 marks), and Computer Fundamentals (MS Word, MS Excel, Internet, WWW, Email — 10 marks).'
    },
    {
      q: 'Where do I check Delhi Police Constable vacancy updates and notifications?',
      a: 'All official Delhi Police Constable (Executive) advertisements, exam dates, and admit cards are published directly on ssc.gov.in (SSC exam calendar). We do not invent release dates or seat counts.'
    }
  ]
}, {
  slug: 'ap-ts-police-constable-photo-signature-resize',
  presetId: 'ap-ts-police-photo',
  pageTitle: 'AP & Telangana Police Constable Photo & Signature Resize (SLPRB / TGSLPRB) – SignResize',
  metaDescription: 'Free AP SLPRB (slprb.ap.gov.in) & Telangana TGSLPRB Constable photo (200×230 px, 20–50 KB JPG) & signature (140×60 px, 10–20 KB JPG) resizer — plus height 167.6 cm, 1600m run (8 min AP / 7:15 min TS), 200-mark Prelims syllabus & Telugu FAQ.',
  keywords: 'ap police constable photo size, ts police constable photo signature, slprb ap photo resize, tgslprb photo signature 20 to 50 kb, ap police height 167.6, ap police running 1600m, ap police prelims syllabus, ఏపీ పోలీస్ కానిస్టేబుల్ ఫోటో సైజ్',
  h1: 'AP & Telangana Police Constable Photo & Signature Resize',
  subheading: 'Shared SLPRB AP (slprb.ap.gov.in) & TGSLPRB Telangana resizer: Photo (200×230 px, 20–50 KB JPG) & Signature (140×60 px, 10–20 KB JPG) — plus height, 1600m running time, 200-mark Prelims syllabus & inline Telugu FAQ.',
  authority: 'SLPRB Andhra Pradesh & TGSLPRB Telangana',
  targetExams: 'AP Police Constable (Civil / AR / APSP) & Telangana Police Constable (TGSLPRB)',
  widthPx: 200,
  heightPx: 230,
  widthCm: 3.5,
  heightCm: 4.5,
  minKb: 20,
  maxKb: 50,
  recommendedKb: 35,
  dpi: 200,
  ink: 'Black or Dark Blue Ink (Signature)',
  aspectRatioLabel: '20:23 (Photo) / 7:3 (Signature)',
  datesStrip: 'AP: slprb.ap.gov.in · TS: tgslprb.in · Photo: 20–50 KB JPG · Signature: 10–20 KB JPG',
  guidanceLabel: 'SLPRB AP & TGSLPRB baseline · 2026-12-29 (verify live notice PDF)',
  verifiedOn: '2026-12-29',
  sources: [
    { label: 'SLPRB Andhra Pradesh Official Portal', url: 'https://slprb.ap.gov.in/' },
  ],
  strictNotice: 'AP SLPRB allows <50 KB JPG for photo (200×230 px) and signature (140×60 px). TGSLPRB uses 20–50 KB JPG photo (275×354 px ratio) and 10–20 KB JPG signature (or 30–100 KB if a combined vertical photo+sign strip is requested). Always confirm the live upload prompt.',
  relatedTools: ['appsc-tspsc-signature-resize', 'make-signature-background-white', 'background-remover'],
  tips: [
    'Use the switcher tabs above to resize both your Photo (200×230 px · 20–50 KB JPG) and Signature (140×60 px · 10–20 KB JPG).',
    'Keep the photo background plain white or light with direct eye contact and no caps or dark glasses.',
    'Sign in black or dark blue ink on unruled white paper in natural running handwriting.',
    'Telugu mirror decision: inline Telugu FAQs are included here; a full /te/ site mirror will be added only if GSC impressions prove sustained demand.'
  ],
  faqs: [
    {
      q: 'What are the AP Police (SLPRB) and Telangana Police (TGSLPRB) photo & signature sizes?',
      a: 'AP SLPRB (slprb.ap.gov.in): Photo 200×230 px (<50 KB JPG), Signature 140×60 px (<50 KB JPG, target 10–20 KB). Telangana TGSLPRB: Photo 20–50 KB JPG (275×354 px / 3.5×4.5 cm ratio), Signature 10–20 KB JPG (or 30–100 KB if a combined vertical strip is prompted).'
    },
    {
      q: 'What are the AP & Telangana Police Constable height and chest standards (PMT)?',
      a: 'General Male height: 167.6 cm (both AP & TS). General Female height: 152.5 cm. AP General Male chest: minimum 86.3 cm on full inspiration with at least 5 cm expansion. Relaxed limits apply for ST/Aboriginal tribes per official notifications.'
    },
    {
      q: 'What is the 1600m running time for AP Police vs Telangana Police?',
      a: 'AP SLPRB: Male 1600m in 8 minutes; Female 1600m in 10 min 30 sec (plus 100m run & Long Jump). Telangana TGSLPRB: Male 1600m in 7 min 15 sec; Female 800m in 5 min 20 sec (plus Long Jump & Shot Put).'
    },
    {
      q: 'What is the AP Police Constable Prelims syllabus (200 marks)?',
      a: '200 objective MCQs for 200 marks in 3 hours (English, Telugu & Urdu medium; qualifying/screening only): English, Arithmetic, Reasoning & Mental Ability, General Science, Indian History & Culture, Indian Geography/Polity/Economy, and Current Affairs. Qualifying marks: OC/EWS 40% (80), BC 35% (70), SC/ST/Ex-Servicemen 30% (60).'
    },
    {
      q: 'ఏపీ & తెలంగాణ పోలీస్ కానిస్టేబుల్ ఫోటో సైజ్, ఎత్తు మరియు 1600m పరుగు సమయం ఎంత?',
      a: 'ఫోటో: 20–50 KB JPG (తెలుపు బ్యాక్‌గ్రౌండ్), సంతకం: 10–20 KB JPG (నలుపు/నీలం ఇంక్). ఎత్తు: పురుషులు 167.6 సెం.మీ., మహిళలు 152.5 సెం.మీ. 1600m పరుగు: AP పురుషులు 8 నిమిషాలు / మహిళలు 10 నిమిషాల 30 సెకన్లు; TS పురుషులు 7 నిమిషాల 15 సెకన్లు / మహిళలు 800m (5 నిమిషాల 20 సెకన్లు). పూర్తి గైడ్: /blog/ap-telangana-police-constable-photo-height-1600m-prelims-syllabus-guide/.'
    }
  ]
}, {
  slug: 'karnataka-police-constable-photo-signature-resize',
  presetId: 'karnataka-police-photo',
  pageTitle: 'Karnataka Police Constable (KSP) Photo & Signature Resize (20–50 / 10–20 KB) – SignResize',
  metaDescription: 'Free KSP Karnataka Police Constable (ksp-recruitment.in) photo (200×230 px, 20–50 KB JPG) & signature (140×80 px, 10–20 KB JPG) resizer — plus height 168 cm, chest 86 cm, 1600m running (6m 30s), 100-mark written exam & Kannada FAQ.',
  keywords: 'karnataka police constable photo, ksp photo signature resize, karnataka police height 168, karnataka police running 1600m, karnataka police written exam syllabus, ksp-recruitment.in photo size, ಕರ್ನಾಟಕ ಪೊಲೀಸ್ ಕಾನ್ಸ್‌ಟೇಬಲ್ ಫೋಟೋ',
  h1: 'Karnataka Police Constable (KSP) Photo & Signature Resize',
  subheading: 'Resize KSP Karnataka Police Constable (ksp-recruitment.in) Photo (200×230 px, 20–50 KB JPG) & Signature (140×80 px, 10–20 KB JPG) — plus height/chest, 1600m running time, 100-mark written exam & inline Kannada FAQ.',
  authority: 'Karnataka State Police (KSP — ksp-recruitment.in)',
  targetExams: 'Karnataka State Police (KSP) Civil & Armed Police Constable',
  widthPx: 200,
  heightPx: 230,
  widthCm: 3.5,
  heightCm: 4.5,
  minKb: 20,
  maxKb: 50,
  recommendedKb: 35,
  dpi: 200,
  ink: 'Black or Dark Blue Ink (Signature)',
  aspectRatioLabel: '20:23 (Photo) / 7:4 (Signature)',
  datesStrip: 'Portal: ksp-recruitment.in · Photo: 20–50 KB JPG · Signature: 10–20 KB JPG (verify live Advt)',
  guidanceLabel: 'KSP baseline specs · 2026-12-29 (verify active notice PDF)',
  verifiedOn: '2026-12-29',
  sources: [
    { label: 'Karnataka State Police Recruitment Portal', url: 'https://ksp-recruitment.in/' },
  ],
  strictNotice: 'KSP (ksp-recruitment.in) standard limits are Photo 20–50 KB JPG (200×230 px, plain white/light background) and Signature 10–20 KB JPG (140×80 px, black/dark blue ink, no ALL CAPS; some cycles allow up to 50 KB). Verify the live upload instruction box.',
  relatedTools: ['make-signature-background-white', 'background-remover', 'ap-ts-police-constable-photo-signature-resize'],
  tips: [
    'Use the switcher tabs above to resize both your KSP Photo (200×230 px · 20–50 KB JPG) and KSP Signature (140×80 px · 10–20 KB JPG).',
    'Keep the photo background plain white or light with direct eye contact and no caps or dark glasses.',
    'Sign in black or dark blue ink on unruled white paper in running handwriting (no block capitals).',
    'Kannada mirror decision: inline Kannada FAQs are included now; a full /kn/ site mirror will be built only if GSC impressions prove sustained demand.'
  ],
  faqs: [
    {
      q: 'What is the Karnataka Police Constable (KSP) photo and signature size?',
      a: 'KSP (ksp-recruitment.in): Photo 200×230 px, 20–50 KB JPG (plain white/light background, recent). Signature 140×80 px, 10–20 KB JPG in black or dark blue ink (no ALL CAPS; some portals allow up to 50 KB). Confirm the active notification box before submitting.'
    },
    {
      q: 'What are the Karnataka Police Constable height and chest standards (PST)?',
      a: 'Male (General): minimum height 168 cm, chest 81 cm unexpanded / 86 cm expanded (minimum 5 cm expansion). Relaxed limits apply for reserved/tribal categories per official KSP notifications.'
    },
    {
      q: 'What is the Karnataka Police Constable running time (PET)?',
      a: 'Male candidates: 1600m run in 6 minutes 30 seconds (plus Long Jump/High Jump and Shot Put — strictly qualifying, no marks awarded).'
    },
    {
      q: 'What is the Karnataka Police Constable written exam pattern (100 marks)?',
      a: '100 objective MCQs for 100 marks in 90 minutes (+1 correct, −0.25 negative marking) covering General Knowledge, General Studies, Current Affairs, Mental Ability, and basic Science/Social Studies.'
    },
    {
      q: 'ಕರ್ನಾಟಕ ಪೊಲೀಸ್ ಕಾನ್ಸ್‌ಟೇಬಲ್ (KSP) ಫೋಟೋ ಸೈಜ್, ಎತ್ತರ ಮತ್ತು 1600m ಓಟದ ಸಮಯ ಎಷ್ಟು?',
      a: 'ಫೋಟೋ: 20–50 KB JPG (200×230 px, ಬಿಳಿ ಹಿನ್ನೆಲೆ), ಸಹಿ: 10–20 KB JPG (ಕಪ್ಪು/ನೀಲಿ ಶಾಯಿ). ಎತ್ತರ: ಪುರುಷರು ಕನಿಷ್ಠ 168 ಸೆಂ.ಮೀ., ಎದೆ 81–86 ಸೆಂ.ಮೀ. (5 ಸೆಂ.ಮೀ. ವಿಸ್ತರಣೆ). ಓಟ (PET): ಪುರುಷರು 1600m — 6 ನಿಮಿಷ 30 ಸೆಕೆಂಡ್. ಪೂರ್ಣ ಮಾರ್ಗದರ್ಶಿ: /blog/karnataka-police-constable-ksp-photo-height-1600m-written-guide/.'
    }
  ]
}, {
  slug: 'tnusrb-police-constable-photo-signature-resize',
  presetId: 'tnusrb-photo',
  pageTitle: 'TNUSRB Tamil Nadu Police Constable Photo & Signature Resize (20–50 / 10–20 KB) – SignResize',
  metaDescription: 'Free TNUSRB (tnusrb.tn.gov.in) Tamil Nadu Police Constable photo (275×354 px, 20–50 KB JPG) & signature (200×80 px, 10–20 KB JPG) resizer — plus height 170/159 cm, 1500m run (7 min), 70-mark written exam & Tamil FAQ.',
  keywords: 'tn police constable photo size, tnusrb photo signature resize, tn police height 170 159, tn police running 1500m, tnusrb written exam 70 marks, tnusrb.tn.gov.in photo resize, தமிழ்நாடு காவலர் போட்டோ சைஸ்',
  h1: 'TNUSRB Tamil Nadu Police Constable Photo & Signature Resize',
  subheading: 'Resize TNUSRB (tnusrb.tn.gov.in) Photo (275×354 px, 20–50 KB JPG) & Signature (200×80 px, 10–20 KB JPG) — plus height, 1500m running time, 70-mark written exam & inline Tamil FAQ.',
  authority: 'Tamil Nadu Uniformed Services Recruitment Board (TNUSRB)',
  targetExams: 'TNUSRB Gr. II Police Constable, Jail Warder & Fireman',
  widthPx: 275,
  heightPx: 354,
  widthCm: 3.5,
  heightCm: 4.5,
  minKb: 20,
  maxKb: 50,
  recommendedKb: 35,
  dpi: 200,
  ink: 'Black or Dark Blue Ink (Signature)',
  aspectRatioLabel: '275:354 (Photo) / 5:2 (Signature)',
  datesStrip: 'Portal: tnusrb.tn.gov.in · Photo: 20–50 KB JPG · Signature: 10–20 KB JPG (verify live Advt)',
  guidanceLabel: 'TNUSRB baseline specs · 2026-12-29 (verify active notice PDF)',
  verifiedOn: '2026-12-29',
  sources: [
    { label: 'TNUSRB Official Portal', url: 'https://www.tnusrb.tn.gov.in/' },
  ],
  strictNotice: 'TNUSRB (tnusrb.tn.gov.in) standard limits are Photo 20–50 KB JPG (275×354 px, white background; name & photo date often printed at bottom) and Signature 10–20 KB JPG (200×80 px, black/dark blue ink, running hand). Verify your active notification PDF.',
  relatedTools: ['photo-with-name-and-date-maker', 'make-signature-background-white', 'background-remover'],
  tips: [
    'Use the switcher tabs above to resize both your TNUSRB Photo (275×354 px · 20–50 KB JPG) and Signature (200×80 px · 10–20 KB JPG).',
    'If the active TNUSRB notice asks for your name and date on the photo, add them first via our Name & Date Photo tool.',
    'Sign in black or dark blue ink on unruled white paper in natural running handwriting (avoid ALL CAPS).',
    'Tamil mirror decision: inline Tamil FAQ ships now (lower priority); a full /ta/ mirror will be created only if GSC impressions justify it.'
  ],
  faqs: [
    {
      q: 'What is the TNUSRB Tamil Nadu Police Constable photo and signature size?',
      a: 'TNUSRB (tnusrb.tn.gov.in): Photo 275×354 px (3.5×4.5 cm), 20–50 KB JPG on plain white/light background (often requires name & photo date printed at the bottom). Signature 200×80 px, 10–20 KB JPG in black or dark blue ink (no ALL CAPS).'
    },
    {
      q: 'What is the TNUSRB Police Constable height requirement (PMT)?',
      a: 'Men: 170 cm (Gen/BC/MBC/DNC) and 167 cm (SC/ST). Women / Transgender: 159 cm (Gen/BC/MBC/DNC) and 157 cm (SC/ST). Check the active notification for chest/relaxation rules.'
    },
    {
      q: 'What is the TNUSRB 1500m running time (PET)?',
      a: 'Men: 1500m run (commonly within 7 minutes per official TNUSRB grading/qualifying rules). Women run 400m / 100m events per the active notification PDF.'
    },
    {
      q: 'What is the TNUSRB written exam pattern (70 marks)?',
      a: 'The main written exam carries 70 marks covering General Knowledge & Psychology, alongside the mandatory Tamil Language Eligibility Test criteria published in the active TNUSRB brochure.'
    },
    {
      q: 'தமிழ்நாடு காவலர் (TNUSRB) போட்டோ சைஸ், உயரம் மற்றும் 1500m ஓட்ட நேரம் என்ன?',
      a: 'போட்டோ: 20–50 KB JPG (275×354 px, வெள்ளை பின்னணி; தேவைப்பட்டால் பெயர்/தேதி), கையொப்பம்: 10–20 KB JPG (200×80 px). உயரம்: ஆண்கள் 170 செ.மீ. (SC/ST 167), பெண்கள் 159 செ.மீ. (SC/ST 157). 1500m ஓட்டம்: ஆண்கள் 7 நிமிடங்களுக்குள். எழுத்துத் தேர்வு: 70 மதிப்பெண்கள் (அதிகாரப்பூர்வ அறிவிப்பை tnusrb.tn.gov.in இல் சரிபார்க்கவும்).'
    }
  ]
}, {
  slug: 'chhattisgarh-police-constable-photo-signature-resize',
  presetId: 'cg-police-photo',
  pageTitle: 'Chhattisgarh Police (CGSSB) Photo & Signature Resize 2026–27 (5,659 Posts) – SignResize',
  metaDescription: 'OPEN 29 Dec 2026–18 Jan 2027 (5,659 posts, exam 4 Apr 2027 on cgssb.cgstate.gov.in): resize CGSSB Police Constable photo (200×240 px, 50–200 KB JPG) & signature (140×80 px, 10–50 KB JPG), plus height/chest, PET & syllabus.',
  keywords: 'chhattisgarh police constable photo signature size, cgssb constable 5659 posts, cg police photo 50 to 200 kb, cg police height chest, cg police running time, cgssb syllabus 2027, cgssb.cgstate.gov.in',
  h1: 'Chhattisgarh Police Constable (CGSSB) Photo & Signature Resize (5,659 Posts)',
  subheading: 'OPEN NOW: 29 Dec 2026 – 18 Jan 2027 (5:00 PM) · Correction 19–21 Jan · Written Exam 4 Apr 2027 (cgssb.cgstate.gov.in). Resize Photo (200×240 px, 50–200 KB JPG) & Signature (140×80 px, 10–50 KB JPG).',
  authority: 'Chhattisgarh Staff Selection Board (CGSSB)',
  targetExams: 'CGSSB Group-4 Uniformed Services (5,659 posts: District Police GD 4,000 · CAF GD 1,417 · Excise 100 · Jail Guard 100 · Band/Dog/Mounted/Sepoy 42)',
  widthPx: 200,
  heightPx: 240,
  widthCm: 3.5,
  heightCm: 4.5,
  minKb: 50,
  maxKb: 200,
  recommendedKb: 100,
  dpi: 200,
  ink: 'Black or Blue Ink (Signature)',
  aspectRatioLabel: '5:6 (Photo) / 7:4 (Signature)',
  datesStrip: 'OPEN · 5,659 Posts · 29 Dec 2026 – 18 Jan 2027 (5:00 PM) · Correction 19–21 Jan · Exam 4 Apr 2027 · cgssb.cgstate.gov.in',
  guidanceLabel: 'Checked 2026-12-29 · Verify live cgssb.cgstate.gov.in upload box',
  verifiedOn: '2026-12-29',
  sources: [
    { label: 'Chhattisgarh Staff Selection Board Official Portal', url: 'https://cgssb.cgstate.gov.in/' },
  ],
  strictNotice: 'Window OPEN (29 Dec 2026 – 18 Jan 2027, 5:00 PM · 5,659 posts). Defaults match standard CGSSB upload limits: Photo 50–200 KB JPG (200×240 px) & Signature 10–50 KB JPG (140×80 px). Always verify the exact KB/pixel prompt on your live cgssb.cgstate.gov.in upload box before final submission.',
  relatedTools: ['make-signature-background-white', 'background-remover', 'document-resizer'],
  tips: [
    'Use the switcher tabs above to resize both your CGSSB Photo (200×240 px · 50–200 KB JPG) and Signature (140×80 px · 10–50 KB JPG).',
    'Keep the photo background plain white or light, front-facing, with no caps or dark glasses (~60–70% face visible).',
    'Sign clearly in black or blue ballpoint ink on unruled white paper (avoid ALL CAPS).',
    'Submit before 18 Jan 2027 (5:00 PM IST); correction window runs 19–21 Jan 2027.'
  ],
  faqs: [
    {
      q: 'What are the CGSSB Chhattisgarh Police 2026–27 dates and vacancy breakup (5,659 posts)?',
      a: 'Online applications open 29 Dec 2026 and close 18 Jan 2027 (5:00 PM), correction 19–21 Jan 2027, written exam 4 Apr 2027 on cgssb.cgstate.gov.in. Vacancies (5,659 total): District Police GD (4,000), CAF GD (1,417), Excise Constable (100), Jail Guard/Warder (100), Band (14), Dog Squad (14), Mounted (4), Sepoy (10).'
    },
    {
      q: 'What is the CGSSB photo and signature size?',
      a: 'Standard CGSSB defaults: Photo 200×240 px, 50–200 KB JPG (plain white/light background); Signature 140×80 px, 10–50 KB JPG (black or blue ink). Verify your live upload screen on cgssb.cgstate.gov.in and adjust the KB slider if prompted.'
    },
    {
      q: 'What are the Chhattisgarh Police Constable height, chest, and PET running standards?',
      a: 'Standard benchmarks: Male height 168 cm (relaxations for ST/tribal areas), Female 155–158 cm; Male chest 81–86 cm (min 5 cm expansion). PET typically includes Long Jump, High Jump, Shot Put, and running/sprint events (800m/1500m per active notification PDF).'
    },
    {
      q: 'What is the CGSSB written exam syllabus (exam 4 Apr 2027)?',
      a: 'Offline OMR written exam covering: General Studies/GK (including Chhattisgarh GK), Logical Reasoning & Mental Ability, Numerical Ability/Mathematics, and General Hindi/English. Verify the full PDF syllabus on cgssb.cgstate.gov.in.'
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
