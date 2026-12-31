import { EXAM_PAGE_UPDATES, FOCUSED_EXAM_PAGES } from './focusedExamPages';
import { GUIDANCE_PAGE_UPDATES } from './examGuidance';

export interface ExamPageInfo {
  datePublished?: string;
  dateModified?: string;
  guidanceLabel?: string;
  verifiedOn?: string;
  noindex?: boolean;
  sources?: Array<{ label: string; url: string }>;
  pixelNote?: string;
  hidePhysicalSize?: boolean;
  physicalSizeNote?: string;
  fileSizeNote?: string;
  relatedTools?: string[];
  datesStrip?: string;
  admissionSeason?: {
    id: string;
    badge: string;
    heading: string;
    intro: string;
    items: Array<{
      name: string;
      window: string;
      specNote: string;
      href?: string;
      ctaLabel?: string;
    }>;
  };
  slug: string; // e.g. 'ssc-signature-resize'
  presetId: string; // matches id in EXAM_PRESETS
  pageTitle: string;
  metaDescription: string;
  keywords: string;
  h1: string;
  subheading: string;
  authority: string;
  targetExams: string;
  widthPx: number;
  heightPx: number;
  widthCm: number;
  heightCm: number;
  minKb: number;
  maxKb: number;
  recommendedKb: number;
  dpi: number;
  ink: string;
  aspectRatioLabel: string;
  strictNotice: string;
  faqs: Array<{ q: string; a: string }>;
  tips: string[];
}

const BASE_EXAM_PAGES_DATA: ExamPageInfo[] = [
  {
    slug: 'ssc-signature-resize',
    presetId: 'ssc-general',
    pageTitle: 'SSC Signature Resizer (10 to 20 KB) — 140×60 px CGL, CHSL, MTS, GD - SignResize',
    metaDescription: 'Official SSC signature resizer & compressor tool. Compress signature to 10 to 20 KB (exact 140x60 px, 4x2 cm) at 200 DPI in black ink. 100% accepted on ssc.gov.in portal.',
    keywords: 'ssc signature resize, ssc signature resize 10 to 20 kb, ssc signature size 140x60, ssc signature in cm, ssc cgl signature resize, ssc chsl signature size, ssc gd signature resize, staff selection commission signature resizer',
    h1: 'SSC Signature Resize & Compressor (10 KB – 20 KB)',
    subheading: 'Exact 140×60 px (4.0×2.0 cm) dimensions with dual-boundary 10–20 KB compression strictly adhering to official Staff Selection Commission guidelines.',
    authority: 'Staff Selection Commission (SSC)',
    targetExams: 'SSC CGL, SSC CHSL, SSC MTS, SSC GD Constable, SSC CPO, SSC Stenographer, SSC Selection Posts',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ballpoint Ink Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'Signatures in CAPITAL LETTERS or BLOCK LETTERS will be disqualified by SSC. Signatures must be in running natural handwriting.',
    relatedTools: ['ssc-cgl-signature-resize', 'ssc-photo-resize', 'photo-resizer', 'resize-signature-to-10kb-20kb'],
    tips: [
      'Use a fresh black ballpoint pen on plain, unruled white paper (do not use ruled notebook sheets).',
      'Crop tight around your signature so it fills 75–85% of the frame without cutting edges.',
      'Enable the Clean White Paper filter to eliminate phone shadow and paper yellowness.',
      'Ensure the resulting file size displays between 10.0 KB and 19.9 KB before uploading to the SSC portal.'
    ],
    faqs: [
      {
        q: 'What is the official SSC signature size for 2026?',
        a: 'The official SSC signature size requires dimensions of 140 pixels width by 60 pixels height (approximately 4.0 cm × 2.0 cm) and a file size strictly between 10 KB and 20 KB in JPG or JPEG format.'
      },
      {
        q: 'Can I upload a signature in capital letters for SSC exams?',
        a: 'No. SSC exam guidelines strictly declare that signatures written in capital / block letters will be rejected. You must sign in natural, running cursive handwriting.'
      },
      {
        q: 'Which ink color is mandatory for SSC signature upload?',
        a: 'SSC mandates signing with a black ballpoint pen on an unruled, spotless white sheet of paper. Blue ink is generally discouraged and may lead to scrutiny.'
      },
      {
        q: 'Why does SSC reject signatures under 10 KB or over 20 KB?',
        a: 'Files under 10 KB suffer from severe compression artifacts making biometric verification impossible during exams. Files over 20 KB exceed the SSC server upload buffer.'
      }
    ]
  },
  {
    slug: 'ssc-cgl-signature-resize',
    presetId: 'ssc-cgl',
    pageTitle: 'SSC CGL Photo and Signature Size 2026: 10–20 KB Resizer (140×60 px) - SignResize',
    metaDescription: 'Official SSC CGL 2026 photo & signature resizer. Resize signature to 10–20 KB (140x60 px) and verify ssc.gov.in live webcam photo capture rules. Free instant download.',
    keywords: 'ssc cgl photo and signature size 2026, ssc cgl signature resize, ssc cgl photo size, ssc cgl signature size, ssc cgl signature resize 10 to 20 kb, ssc cgl photo and signature size in kb, ssc cgl signature dimensions, ssc cgl live photo webcam rules',
    h1: 'SSC CGL Photo & Signature Size 2026 Resizer (10 KB – 20 KB)',
    subheading: 'Official Staff Selection Commission standards: 140×60 px signature strictly compressed between 10 KB to 20 KB in black ink, plus complete ssc.gov.in live webcam photo capture and 3.5×4.5 cm specifications.',
    authority: 'Staff Selection Commission (SSC CGL)',
    targetExams: 'SSC CGL 2026 (Assistant Section Officer, Income Tax Inspector, GST Inspector, Sub-Inspector CBI, Auditor, Tax Assistant)',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ballpoint Pen Only (No Capital Letters)',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'Signatures in CAPITAL / BLOCK LETTERS will be rejected automatically. Live photo must be taken against a plain light background without glasses or caps.',
    relatedTools: ['ssc-photo-resize', 'ssc-signature-resize', 'photo-resizer', 'resize-signature-to-10kb-20kb'],
    tips: [
      'Sign with a black ballpoint pen on unruled white paper. Black ink provides highest contrast for SSC biometric verification.',
      'Crop closely leaving 2–3 mm margins around signature strokes so it fills at least 80% of the horizontal frame.',
      'For the live photo on ssc.gov.in: sit directly facing a light source against a plain white wall; remove all spectacles and caps.',
      'If uploading an offline photo for admit card or verification: format to 3.5×4.5 cm and 20 KB to 50 KB in JPG.'
    ],
    faqs: [
      {
        q: 'What is the official SSC CGL photo and signature size for 2026?',
        a: 'For SSC CGL 2026: Signature must be scanned and resized to 140 × 60 pixels (4.0 cm × 2.0 cm) with a file size strictly between 10 KB and 20 KB in JPG format. For photograph, the portal captures a live photo via webcam/MySSC app, or requires a 3.5 × 4.5 cm (20 KB to 50 KB) JPG for offline verification and admit card records.'
      },
      {
        q: 'Does SSC CGL allow uploading a saved photo file on ssc.gov.in?',
        a: 'No. On the new official portal (ssc.gov.in), the Staff Selection Commission requires candidates to capture a live photograph in real-time using their webcam or the official MySSC mobile application. However, physical admit cards and document verification still require passport photos meeting 3.5 × 4.5 cm and 20–50 KB.'
      },
      {
        q: 'Can I use blue ink for SSC CGL signature?',
        a: 'SSC guidelines strongly recommend black ballpoint pen on plain white paper. Blue ink is prone to fading during high-speed monochrome scanning at examination centres, which can cause rejection.'
      },
      {
        q: 'Why does the SSC portal reject signatures written in capital letters?',
        a: 'Writing your full name in capital or block letters (e.g., RAHUL SHARMA) is considered printing, not an authentic legal cursive signature. The SSC automated scrutiny software automatically flags and disqualifies capital-letter signatures.'
      },
      {
        q: 'How to resize signature to 10 to 20 KB for SSC CGL online?',
        a: 'Upload your photo or signature scan to SignResize. The SSC CGL preset automatically sets the 140×60 px canvas and compresses the image precisely between 10.0 KB and 19.9 KB. Click download to get your portal-ready JPG instantly.'
      }
    ]
  },
  {
    slug: 'ssc-photo-resize',
    presetId: 'ssc-photo',
    pageTitle: 'SSC Photo Resize 20 to 50 KB (3.5x4.5 cm) Online - SignResize',
    metaDescription: 'Free SSC photo resizer for SSC CGL, CHSL, MTS, and GD Constable. Format passport photo to 3.5x4.5 cm (240x320 px), 20 to 50 KB in JPG format with white background & live webcam guidelines.',
    keywords: 'ssc photo resize, ssc photo resize 20 to 50 kb, ssc photo size 3.5x4.5, ssc cgl photo resize, ssc chsl photo size, ssc gd photo resizer, staff selection commission photo resizer online',
    h1: 'SSC Photo Resize & Compressor (20 KB – 50 KB)',
    subheading: 'Official 3.5×4.5 cm (240×320 px) passport photo format with strict 20 KB to 50 KB dual-boundary compression for SSC CGL, CHSL, MTS, and GD applications.',
    authority: 'Staff Selection Commission (SSC)',
    targetExams: 'SSC CGL, SSC CHSL, SSC MTS, SSC GD Constable, SSC CPO, SSC Selection Posts',
    widthPx: 240,
    heightPx: 320,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 20,
    maxKb: 50,
    recommendedKb: 35,
    dpi: 200,
    ink: 'Any (Passport Photo)',
    aspectRatioLabel: '7:9 (~3.5×4.5 cm)',
    strictNotice: 'Photograph must have a plain light/white background. Spectacles (glasses), caps, masks, and selfies are strictly prohibited on all SSC portals.',
    relatedTools: ['ssc-cgl-signature-resize', 'ssc-signature-resize', 'photo-resizer', 'photo-with-name-and-date-maker'],
    tips: [
      'Ensure the face occupies 75% to 80% of the frame, showing both ears and forehead clearly.',
      'Background must be plain white or off-white. Avoid patterns, door frames, or shadows behind your head.',
      'Do not wear reading spectacles or sunglasses. Lens reflection causes instant rejection.',
      'Use SignResize to ensure the photo stays securely between 20.0 KB and 49.9 KB.'
    ],
    faqs: [
      {
        q: 'What is the required photo size for SSC exams in 2026?',
        a: 'The standard photograph size for SSC applications is 3.5 cm in width by 4.5 cm in height (approximately 240 × 320 pixels) with a file size between 20 KB and 50 KB in JPG/JPEG format.'
      },
      {
        q: 'How does live photo capture work on the new ssc.gov.in portal?',
        a: 'The candidate opens the application on ssc.gov.in or the MySSC Android app, grants camera permission, aligns their face within the on-screen green oval in a well-lit room with a plain white background, and captures the image directly.'
      },
      {
        q: 'Is Name and Date of Photo mandatory on SSC photos?',
        a: 'Currently, the general SSC guidelines do not mandate printing Name and Date on the photo unless explicitly specified in an individual recruitment notification. A clean, recent photo is accepted.'
      },
      {
        q: 'Can I wear spectacles during SSC photo capture?',
        a: 'No. SSC guidelines strictly forbid wearing spectacles or glasses of any kind during photo capture or upload. Even clear prescription glasses can cause glare that obscures the eyes.'
      }
    ]
  },
  {
    slug: 'upsc-signature-resize',
    verifiedOn: '2026-12-02',
    presetId: 'upsc-civil-services',
    pageTitle: 'UPSC Signature Resize 20–100 KB (Triple Signature, CAF) - SignResize',
    metaDescription: 'Free UPSC triple signature resizer for the Common Application Form (CAF): sign three times one below the other in black ink, JPG 20–100 KB, image dimensions 350–500 px. For UPSC CSE, CMS, IES and other exams.',
    keywords: 'upsc signature resize, upsc triple signature, upsc signature size 20 to 100 kb, upsc caf signature, upsc signature 350 to 500 pixels, upsc cse signature resizer, upsc urn caf signature upload, ias exam signature resize, upsconline signature',
    h1: 'UPSC Triple Signature Resize (20 KB – 100 KB, CAF)',
    subheading: 'Three signatures, one below the other, black ink on plain white paper — scanned as one JPG of 20–100 KB within UPSC\'s 350–500 px image band, for the Common Application Form on upsconline.nic.in.',
    authority: 'Union Public Service Commission (UPSC)',
    targetExams: 'UPSC Civil Services (IAS, IPS, IFS, IFoS), CMS, IES/ISS, CAPF, EPFO and other UPSC exams applied through URN + Common Application Form (CAF)',
    widthPx: 400,
    heightPx: 400,
    widthCm: 3.5,
    heightCm: 3.5,
    minKb: 20,
    maxKb: 100,
    recommendedKb: 45,
    dpi: 200,
    ink: 'Black Ink Only',
    aspectRatioLabel: '1:1 Square (400×400 px tool output, inside UPSC\'s 350–500 px band)',
    strictNotice: 'UPSC CAF: sign three times, one below the other, in black ink on plain white unruled paper and scan all three as ONE image. JPG, 20–100 KB, image dimensions 350–500 px, saved as signature.jpg. UPSC states that signature files not meeting these specifications will be rejected.',
    sources: [{ label: 'UPSC — Instructions for Uploading Photo and Signature (CAF)', url: 'https://upsconline.nic.in/caf/assets/PDF/instruction-photo-signature-upload-upsc.pdf' }, { label: 'UPSC Online (URN + CAF)', url: 'https://upsconline.nic.in/' }],
    relatedTools: ['upsc-photo-resize', 'nda-signature-resize', 'cds-signature-resize', 'photo-resizer'],
    tips: [
      'Sign three times vertically (one below the other) on plain white paper with no lines or colours, using black ink.',
      'Leave clear gaps between the three signatures and scan all three in a single image.',
      'Keep the file between 20 KB and 100 KB in JPG and save it with the file name signature.',
      'Use good lighting and the Clean Paper filter so the white background stays white and the ink stays sharp.'
    ],
    faqs: [
      {
        q: 'What is the UPSC signature size for the Common Application Form (CAF)?',
        a: 'UPSC\'s "Instructions for Uploading Photo and Signature" set the signature file at 20 KB – 100 KB in JPG, with image dimensions of 350 – 500 pixels. This tool outputs a 400 × 400 px JPG, inside that band.'
      },
      {
        q: 'Why do I have to sign three times for UPSC?',
        a: 'The CAF asks for a triple signature: sign three times vertically, one below the other, on plain white paper using black ink, and scan all three signatures as a single image saved as signature.jpg.'
      },
      {
        q: 'Is the old 20–300 KB, 350–1000 px UPSC signature size still valid?',
        a: 'No. Those figures come from UPSC\'s older OTR-era material for the retired application system. The current CAF instruction PDF on upsconline.nic.in sets 20–100 KB and 350–500 px for the signature.'
      },
      {
        q: 'Does UPSC accept blue ink signatures?',
        a: 'No. The CAF instructions ask for signatures in black ink on plain white paper with no lines or colours.'
      }
    ]
  },
  {
    slug: 'upsc-photo-resize',
    verifiedOn: '2026-12-02',
    presetId: 'upsc-photo',
    pageTitle: 'UPSC Photo Resize 20–200 KB (CAF, White Background) - SignResize',
    metaDescription: 'Free UPSC photo resizer for the Common Application Form (CAF): colour JPG, 20–200 KB, plain white background, face covering at least 3/4 of the frame. For UPSC CSE, CMS, IES and other exams on upsconline.nic.in.',
    keywords: 'upsc photo resize, upsc photo size 20 to 200 kb, upsc caf photo, upsc photo white background, upsc cse photo resizer, upsc passport photo size, upsc urn caf photo upload, upsc live photo, upsconline photo',
    h1: 'UPSC Photo Resize & Compressor (20 KB – 200 KB, CAF)',
    subheading: 'Colour JPG of 20–200 KB on a plain white background with your face covering at least 3/4 of the frame — the upload photo for the Common Application Form on upsconline.nic.in.',
    authority: 'Union Public Service Commission (UPSC)',
    targetExams: 'UPSC Civil Services (IAS, IPS, IFS, IFoS), CMS, IES/ISS, CAPF, EPFO and other UPSC exams applied through URN + Common Application Form (CAF)',
    widthPx: 400,
    heightPx: 400,
    widthCm: 3.5,
    heightCm: 3.5,
    minKb: 20,
    maxKb: 200,
    recommendedKb: 60,
    dpi: 200,
    ink: 'Any (Passport Photo)',
    aspectRatioLabel: '1:1 Square (400×400 px tool canvas — UPSC sets no pixel size)',
    strictNotice: 'UPSC CAF: colour photo in JPG, 20–200 KB, saved as photo.jpg, plain white background, face covering at least 3/4 (75%) of the photo; do not sign the photo. UPSC sets no pixel size — the 400×400 px canvas is a tool choice. The CAF also captures a live photo that is matched against this upload; a mismatch stops the application.',
    sources: [{ label: 'UPSC — Instructions for Uploading Photo and Signature (CAF)', url: 'https://upsconline.nic.in/caf/assets/PDF/instruction-photo-signature-upload-upsc.pdf' }, { label: 'UPSC Online (URN + CAF)', url: 'https://upsconline.nic.in/' }],
    relatedTools: ['upsc-signature-resize', 'nda-photo-resize', 'cds-photo-resize', 'photo-resizer'],
    tips: [
      'Use a recent colour photo with a full frontal face, eyes open, both ears visible and a natural expression.',
      'Keep the background plain white and make sure your face covers at least 75% of the photo.',
      'Keep the file between 20 KB and 200 KB in JPG and save it with the file name photo.',
      'Do not sign the photograph. The live photo captured in the form must match it, so use a current likeness.'
    ],
    faqs: [
      {
        q: 'What is the UPSC photo size for the Common Application Form (CAF)?',
        a: 'UPSC\'s "Instructions for Uploading Photo and Signature" ask for a colour photo in JPG between 20 KB and 200 KB, saved as photo, on a plain white background. UPSC sets no pixel dimension for the photo; this tool uses a 400 × 400 px canvas as its own choice.'
      },
      {
        q: 'How much of the photo should my face cover?',
        a: 'At least 3/4 of the photo. UPSC\'s instructions say the face must cover at least 75% of the area in the photo.'
      },
      {
        q: 'Is the old 20–300 KB, 350–1000 px UPSC photo size still valid?',
        a: 'No. Those figures come from UPSC\'s older OTR-era material for the retired application system. The current CAF instruction PDF on upsconline.nic.in sets 20–200 KB and no pixel size for the photo.'
      },
      {
        q: 'What is the live photo in the UPSC form?',
        a: 'The CAF also captures a live photograph during the application, and it is matched against the photo you upload. If they do not match, you cannot proceed. The live capture happens on upsconline.nic.in, not in this tool.'
      }
    ]
  },
  {
    slug: 'rrb-signature-resize',
    presetId: 'rrb-railway',
    pageTitle: 'Railway RRB Signature Resize 10 to 20 KB (140x60 px) Online - SignResize',
    metaDescription: 'Resize signature for Railway RRB (NTPC, ALP, Group D, JE) online. Format to 140x60 px (4x2 cm), 10 KB to 20 KB JPG. Remove shadows and whiten background for instant upload acceptance.',
    keywords: 'rrb ntpc admit card 2026, rrb ntpc exam date 2026, rrb ntpc photo and signature size, rrb ntpc recruitment 2025, rrb ntpc apply online, rrb signature resize, rrb signature 10 to 20 kb, railway signature resize, rrb ntpc signature size, rrb alp signature resizer, rrb group d signature format, railway recruitment board signature resize',
    h1: 'Railway RRB Signature & Photo Resize (10 KB – 20 KB)',
    subheading: 'Standard 140×60 px (4.0×2.0 cm) format with strict 10 KB to 20 KB file bounds for Railway Recruitment Boards nationwide (NTPC, ALP, Group D).',
    authority: 'Railway Recruitment Boards (RRB / RRC)',
    targetExams: 'RRB NTPC (Graduate & Undergraduate CEN 05/2024 & 06/2024), RRB ALP (Assistant Loco Pilot), RRB Technician, RRB Group D (Level 1), RRB JE, RPF Sub-Inspector & Constable',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ink Ballpoint Pen',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'Signatures in CAPITAL LETTERS or signed on behalf of candidate are strictly rejected by Railway Recruitment Boards.',
    relatedTools: ['rrb-photo-resize', 'rrb-ntpc-signature-resize', 'rrb-alp-signature-resize', 'photo-resizer'],
    tips: [
      'Draw signature in dark black ink in running hand on pure white paper.',
      'Crop out any table shadows or paper borders around the signature.',
      'Ensure the final file is strictly between 10 KB and 20 KB before submitting on the RRB portal.',
      'Check that the text remains crisp and not blurred at 100% zoom.'
    ],
    faqs: [
      {
        q: 'What is the signature size for RRB NTPC and ALP recruitment?',
        a: 'The standard RRB signature size is 140 pixels width by 60 pixels height (4 cm × 2 cm), with a file size strictly between 10 KB and 20 KB in JPG format.'
      },
      {
        q: 'Can I use a blue pen for my Railway RRB signature?',
        a: 'RRB notifications state a strong preference for black ink on unruled white paper. Blue ink signatures with low contrast often lead to application rejection during scrutinization.'
      },
      {
        q: 'What photo and signature must I carry on RRB NTPC exam day?',
        a: 'On exam day, carry your printed RRB NTPC admit card, original photo ID (Aadhaar/PAN/Voter ID), and one color passport photograph (35x45 mm) identical to the one submitted during online application. You must sign the attendance sheet in running handwriting in front of the invigilator.'
      },
      {
        q: 'Why was my RRB signature rejected in previous exams?',
        a: 'Common rejection causes include: all-caps lettering, file size under 10 KB or over 20 KB, blurry camera scan, dark grey background, or signature cropped off.'
      }
    ]
  },
  {
    slug: 'pan-card-signature-resize',
    presetId: 'pan-card-nsdl',
    pageTitle: 'PAN Card Signature Resize 200 DPI (4.5x2 cm, <50 KB) - SignResize',
    metaDescription: 'Resize PAN card signature for NSDL (Protean) & UTIITSL online. Set exact 200 DPI, 4.5 cm x 2 cm (400x200 px), and compress under 50 KB JPG. 100% browser-based private processing.',
    keywords: 'pan card signature resize, pan card signature size 200 dpi, nsdl signature resize, utiitsl signature size, pan card signature 4.5 x 2 cm, pan signature compressor under 50 kb, resize signature for pan card online',
    h1: 'PAN Card Signature Resize (NSDL & UTIITSL 200 DPI)',
    subheading: 'Official 4.5×2.0 cm dimensions at 200 DPI resolution, compressed under 50 KB for Protean (NSDL) and UTIITSL portals.',
    authority: 'Income Tax Department (NSDL Protean / UTIITSL)',
    targetExams: 'New PAN Card (Form 49A), PAN Card Correction / Update, Minor to Major PAN, Instant e-PAN, Reprint PAN Card',
    widthPx: 400,
    heightPx: 200,
    widthCm: 4.5,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 50,
    recommendedKb: 25,
    dpi: 200,
    ink: 'Black Ballpoint Pen Only',
    aspectRatioLabel: '2:1 (4.5 cm × 2.0 cm)',
    strictNotice: 'NSDL and UTIITSL require scanning at 200 DPI resolution with file size strictly under 50 KB. Signature must not touch the box boundaries.',
    tips: [
      'Draw a light pencil rectangle of 4.5 cm × 2.0 cm on a white sheet and sign cleanly inside.',
      'Sign with a dense black ballpoint pen so the line weight is thick and legible on the plastic card.',
      'Ensure the final file size is greater than 10 KB and less than 50 KB.',
      'The Clean White Paper filter helps remove yellowish tint from indoor mobile photos.'
    ],
    faqs: [
      {
        q: 'What is the signature specification for NSDL PAN card application?',
        a: 'NSDL (Protean) specifies that signatures must be 200 DPI, 4.5 cm width by 2.0 cm height (~400 × 200 pixels), and under 50 KB file size in JPEG/JPG format.'
      },
      {
        q: 'Can I use blue ink on a PAN card signature?',
        a: 'The Income Tax Department and NSDL strongly advise signing with a black ink pen only. Blue ink often scans poorly when engraved onto the physical PAN card.'
      },
      {
        q: 'How to resize PAN card photo and signature together?',
        a: 'On SignResize, choose the PAN Card Signature preset (4.5x2 cm, <50KB) for your signature, then select the PAN Card Photo preset (3.5x2.5 cm, <50KB) for your applicant photograph.'
      }
    ]
  },
  {
    slug: 'ibps-signature-resize',
    presetId: 'ibps-sbi',
    pageTitle: 'IBPS & SBI Signature Resize 10 to 20 KB (140x60 px) Online - SignResize',
    metaDescription: 'Resize signature for IBPS & SBI (PO, Clerk, SO, RRB) recruitment. Format to 140x60 pixels, 10 to 20 kb JPG, black ink only. Running handwriting verified against bank guidelines.',
    keywords: 'ibps signature resize, sbi signature resize, ibps signature 10 to 20 kb, ibps po signature size, sbi clerk signature resizer, ibps rrb signature size, bank exam signature resize',
    h1: 'IBPS & SBI Signature Resize (10 KB – 20 KB)',
    subheading: 'Exact 140×60 px (4.0×2.0 cm) dimensions with dual-boundary 10–20 KB compression verified for IBPS and SBI banking portals.',
    authority: 'Institute of Banking Personnel Selection (IBPS) & State Bank of India (SBI)',
    targetExams: 'IBPS PO, IBPS Clerk, IBPS SO, IBPS RRB Scale I/II/Office Assistant, SBI PO, SBI Clerk (Junior Associate), SBI SO, RBI Assistant & Grade B',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ballpoint Ink Pen Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    verifiedOn: '2026-11-14',
    sources: [{ label: 'IBPS CRP PO/MT-XVI Detailed Notification (Annexure III)', url: 'https://www.ibps.in/' }],
    relatedTools: ['ibps-photo-signature-resize', 'ibps-thumb-impression-resize', 'ibps-handwritten-declaration-resize', 'sbi-clerk-photo-resize'],
    strictNotice: 'Signatures in CAPITAL / BLOCK letters are 100% disqualified by IBPS & SBI. Candidates must sign in natural cursive running handwriting.',
    tips: [
      'Sign only with a black ink pen on spotless white unruled paper.',
      'Sign in your normal, customary signature that matches your identity proofs.',
      'Keep the file between 10.0 KB and 19.9 KB.',
      'Do not compress using third-party lossy apps that blur edges; our client-side engine retains vector-like clarity.'
    ],
    faqs: [
      {
        q: 'What is the size and dimension of IBPS signature upload?',
        a: 'The required dimensions are 140 × 60 pixels (~4.0 cm × 2.0 cm) and the file size must be between 10 KB and 20 KB in JPEG/JPG format.'
      },
      {
        q: 'Does IBPS allow capital letter signatures?',
        a: 'No. The official IBPS brochure explicitly states that signatures in capital letters will NOT be accepted and will result in disqualification.'
      },
      {
        q: 'What about the IBPS left thumb impression (LTI)?',
        a: 'IBPS also requires a left thumb impression of 240 × 240 pixels (3 cm × 3 cm), between 10 KB and 20 KB (or up to 50 KB depending on exam notification), which you can format using our Thumb Impression tool.'
      }
    ]
  },
  {
    slug: 'gate-signature-resize',
    presetId: 'gate-jam',
    pageTitle: 'GATE Signature Resize 2027 (3–300 KB, 480x160 px) Online - SignResize',
    metaDescription: 'Official GATE 2027 signature resizer & compressor. Format handwritten signature to 480×160 px (3:1 ratio) and 3 KB to 300 KB JPG for IIT Madras GOAPS portal. 100% private.',
    keywords: 'gate signature resize, gate signature size 2027, gate 2027 signature requirements, goaps signature resizer, gate signature 3 to 300 kb',
    h1: 'GATE 2027 Signature Resizer (3 KB – 300 KB)',
    subheading: 'Format handwritten signature for GATE 2027 to 480×160 px (3:1 aspect ratio) and 3–300 KB JPG corridor strictly conforming to IIT Madras GOAPS guidelines.',
    authority: 'IIT Madras · GATE 2027',
    targetExams: 'GATE 2027 (IITs & IISc M.Tech / PSU Recruitment)',
    widthPx: 480,
    heightPx: 160,
    widthCm: 6.0,
    heightCm: 2.0,
    minKb: 3,
    maxKb: 300,
    recommendedKb: 50,
    dpi: 200,
    ink: 'Dark Blue or Black Ink Pen',
    aspectRatioLabel: '3:1 (480×160 px)',
    strictNotice: 'The signature must occupy between 70% and 80% of the cropped rectangle. Signatures in CAPITAL LETTERS or initials are disqualified.',
    relatedTools: ['gate-photo-resize', 'iit-jam-signature-resize'],
    tips: [
      'Draw a rectangular box with light pencil on plain white paper and sign comfortably inside.',
      'Use dark blue or black ink pen only. Do not sign on ruled notebook pages.',
      'Ensure the final file is between 3 KB and 300 KB in JPG/JPEG format.',
      'For M.Sc. admissions under IIT JAM, use the separate IIT JAM signature tool.'
    ],
    faqs: [
      {
        q: 'What are the GATE 2027 signature dimensions and file size?',
        a: 'The official GATE 2027 guidelines specify a width-to-height ratio between 2.75 and 3.75 (SignResize defaults to 480 × 160 px, 3:1 ratio), and a file size strictly between 3 KB and 300 KB in JPG format.'
      },
      {
        q: 'Can I use the GATE signature tool for IIT JAM?',
        a: 'No. IIT JAM specifies a 7×2 cm box (560×160 px) and a strict 50 KB to 150 KB file size. Use our dedicated IIT JAM Signature Resizer for JAM applications.'
      },
      {
        q: 'Can I sign with blue ink for GATE 2027?',
        a: 'Yes, GATE guidelines accept either dark blue or black ink on unruled white paper.'
      }
    ]
  },
  {
    slug: 'gate-photo-resize',
    presetId: 'gate-photo',
    pageTitle: 'GATE Photo Resize 2027 (5 to 200 KB, 3.5x4.5 cm) Online - SignResize',
    metaDescription: 'Resize candidate photograph for GATE 2027 exam registration. Format to 480×640 px (3.5×4.5 cm), 5 KB to 200 KB JPG for GOAPS portal. 100% free and private in-browser tool.',
    keywords: 'gate photo resize 2027, gate photo resizer, gate photo size 5 to 200 kb, goaps photo resizer, gate candidate photo specifications',
    h1: 'GATE 2027 Photo Resizer (5 KB – 200 KB)',
    subheading: 'Resize and crop candidate photograph for GATE 2027 to 480×640 px (3.5×4.5 cm) and 5–200 KB JPG complying with IIT Madras GOAPS portal standards.',
    authority: 'IIT Madras · GATE 2027',
    targetExams: 'GATE 2027',
    widthPx: 480,
    heightPx: 640,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 5,
    maxKb: 200,
    recommendedKb: 50,
    dpi: 200,
    ink: 'Clear White Background',
    aspectRatioLabel: '3.5:4.5 (480×640 px)',
    strictNotice: 'Photograph must be taken in a professional studio against a clean white background. Face should occupy 60–70% of the area. No caps, sunglasses, or colored spectacles.',
    relatedTools: ['gate-signature-resize', 'iit-jam-photo-resize'],
    tips: [
      'Take a passport-size photo with even lighting on face and zero background shadow.',
      'Maintain 60–70% face coverage from forehead to chin with both ears visible.',
      'Format to JPG between 5 KB and 200 KB; ensure aspect ratio is 3.5:4.5 (480×640 px).'
    ],
    faqs: [
      {
        q: 'What is the required photo size for GATE 2027?',
        a: 'The photograph must be in JPG/JPEG format, with dimensions of 480 × 640 pixels (or min 240 × 320 px) and a file size strictly between 5 KB and 200 KB.'
      },
      {
        q: 'Can I wear spectacles in my GATE 2027 photo?',
        a: 'Standard clear vision spectacles are allowed only if there is no glare or reflection obscuring the eyes. Sunglasses, dark glasses, and tinted lenses are strictly rejected.'
      }
    ]
  },
  {
    slug: 'iit-jam-photo-resize',
    presetId: 'iit-jam-photo',
    pageTitle: 'IIT JAM Photo Resize 2027 (20 to 200 KB, 3.5x4.5 cm) – JOAPS Resizer | SignResize',
    metaDescription: 'Resize candidate photograph for IIT JAM 2027 JOAPS portal to 480×640 px (3.5×4.5 cm) and 20–200 KB JPG. 100% private client-side processing without quality loss.',
    keywords: 'iit jam photo resize 2027, iit jam photo resizer, iit jam photo size 20 to 200 kb, joaps photo resizer, iit jam photo specifications',
    h1: 'IIT JAM 2027 Photo Resizer (20 KB – 200 KB)',
    subheading: 'Crop and resize candidate passport-style photo for IIT JAM 2027 to 480×640 px (3.5×4.5 cm) and 20–200 KB JPG adhering strictly to JOAPS guidelines.',
    authority: 'IIT Kharagpur · JAM 2027',
    targetExams: 'IIT JAM 2027',
    widthPx: 480,
    heightPx: 640,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 20,
    maxKb: 200,
    recommendedKb: 100,
    dpi: 200,
    ink: 'Plain Light / White Background',
    aspectRatioLabel: '3.5:4.5 (480×640 px)',
    strictNotice: 'Photograph must show clear frontal view of face (50–70% coverage) with both ears visible against a plain white/light background. No flash reflections on glasses. Photos in selfie orientation are rejected.',
    relatedTools: ['iit-jam-signature-resize', 'gate-photo-resize'],
    tips: [
      'Capture photo in bright, diffused light against a white wall with no shadow behind your head.',
      'Look straight into the lens with a neutral expression and open eyes.',
      'Ensure the file size is between 20 KB and 200 KB in JPEG format.'
    ],
    faqs: [
      {
        q: 'What are the photo dimensions for IIT JAM 2027 JOAPS?',
        a: 'The photo must have an aspect ratio of 3.5 cm width by 4.5 cm height (pixel bounds: minimum 240 × 320 px, maximum 480 × 640 px) and a file size between 20 KB and 200 KB.'
      },
      {
        q: 'What background color is required for IIT JAM photo?',
        a: 'The background must be plain white or very light color without any pattern or textures.'
      }
    ]
  },
  {
    slug: 'thumb-impression-resize',
    presetId: 'thumb-impression-general',
    pageTitle: 'Thumb Impression Resize & Compressor (10 to 50 KB) Online - SignResize',
    metaDescription: 'Resize and compress left thumb impression (LTI) online for SSC, IBPS, RRB, and NTA exams. Square 1:1 ratio (3x3 cm / 240x240 px), 10 KB to 50 KB. Clear ridgeline enhancement.',
    keywords: 'thumb impression resize, thumb impression 10 to 20 kb, thumb impression resize 10 to 50 kb, left thumb impression resize, ibps thumb impression size, ssc thumb impression resizer, lti resize online',
    h1: 'Thumb Impression Resizer & Compressor (10 KB – 50 KB)',
    subheading: 'Square 1:1 ratio (240×240 px / 3.0×3.0 cm) with high-contrast ridgeline enhancement for SSC, IBPS, RRB, and NTA portals.',
    authority: 'Government Recruitment Bodies (SSC, IBPS, RRB, NTA)',
    targetExams: 'IBPS PO/Clerk/RRB, Railway RRB, SSC Exams, NTA NEET / JEE Main, Central & State PSC Portals',
    widthPx: 240,
    heightPx: 240,
    widthCm: 3.0,
    heightCm: 3.0,
    minKb: 10,
    maxKb: 50,
    recommendedKb: 20,
    dpi: 200,
    ink: 'Blue or Black Stamp Pad Ink',
    aspectRatioLabel: '1:1 Square (240×240 px)',
    strictNotice: 'Thumb impression must show clear, distinct dermatoglyphic ridges without ink smudges or multiple impressions.',
    tips: [
      'Take impression of your LEFT THUMB unless specifically requested otherwise in the notification.',
      'Gently dab your thumb on a stamp pad (do not press too hard to prevent ink pooling and smudged ridges).',
      'Press firmly once on unruled white paper and lift straight up without sliding.',
      'Set target size slider between 10 KB and 20 KB (for SSC/RRB) or 20 KB and 50 KB (for IBPS/NTA).'
    ],
    faqs: [
      {
        q: 'Which thumb impression is required for IBPS and government exams?',
        a: 'Indian government recruitment portals almost universally mandate the candidate’s Left Thumb Impression (LTI). Only if the left thumb is missing may the right thumb be used (with appropriate notification).'
      },
      {
        q: 'What is the standard dimension for thumb impression upload?',
        a: 'The standard dimension is a 1:1 square ratio: 3.0 cm × 3.0 cm (or 240 × 240 pixels), with a file size between 10 KB and 20 KB or 10 KB and 50 KB depending on the specific exam.'
      },
      {
        q: 'How to fix smudged thumb impressions?',
        a: 'Clean your thumb with soap and water, let it dry completely, dab lightly on the stamp pad, and press gently onto clean white paper. Use the contrast enhancement slider on SignResize to highlight ridge detail.'
      }
    ]
  },
  // NTA NEET & CUET (JEE Main moved to dedicated 10–100 KB tool)
  {
    slug: 'nta-neet-jee-signature-resize',
    presetId: 'nta-neet-jee',
    pageTitle: 'NTA NEET & CUET Signature Resize (4 to 30 KB) — Use 10–100 KB for JEE Main 2027',
    metaDescription: 'Resize signature for NTA NEET UG/PG and CUET exams to 140x60 px (3.5x1.5 cm), 4 KB to 30 KB JPG in black ink. Applying for JEE Main 2027? Use our dedicated 10–100 KB JEE Main Signature Resizer.',
    keywords: 'nta signature resize, neet signature resize 4 to 30 kb, cuet signature format, nta signature upload, neet 2027 signature resizer',
    h1: 'NTA Signature Resize & Compressor (NEET UG & CUET · 4–30 KB)',
    subheading: '4 KB to 30 KB (140×60 px / 3.5×1.5 cm) for NEET UG, CUET & legacy NTA portals. ⚠️ For JEE Main 2027 (Session 1 & 2), the bulletin requires 10–100 KB JPG — use /jee-main-signature-resize/ instead.',
    authority: 'National Testing Agency (NTA)',
    targetExams: 'NEET UG, NEET PG, CUET UG & PG, CMAT, GPAT (NOT JEE Main 2027 — JEE Main requires 10–100 KB)',
    widthPx: 140,
    heightPx: 60,
    widthCm: 3.5,
    heightCm: 1.5,
    minKb: 4,
    maxKb: 30,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ink Ballpoint Pen Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    relatedTools: ['jee-main-photo-signature-resize', 'jee-main-signature-resize', 'neet-photo-resize', 'cuet-signature-resize'],
    strictNotice: 'Important: This 4–30 KB preset is for NEET UG / legacy NTA forms ONLY. JEE Main 2027 requires 10–100 KB JPG/JPEG (Bulletin Pages 8–9) — do NOT upload a 4–9 KB file to jeemain.nta.nic.in. Signatures in CAPITAL/BLOCK LETTERS are rejected.',
    tips: [
      'Applying for JEE Main 2027 Session 2? Switch immediately to our JEE Main Photo & Signature Resizer (10–100 KB signature, 10–200 KB photo).',
      'For NEET UG / CUET: sign with a black ballpoint pen on pure white paper.',
      'Crop tightly so signature covers 70% to 80% of the box without touching borders.',
      'Maintain the file size strictly between 4.0 KB and 30.0 KB (for NEET UG / legacy NTA portals).'
    ],
    faqs: [
      {
        q: 'Can I use this 4–30 KB tool for JEE Main 2027?',
        a: 'No. The official NTA JEE (Main) 2027 Information Bulletin (Pages 8–9) requires 10 KB to 100 KB JPG/JPEG for signatures. Files below 10 KB fail portal validation on jeemain.nta.nic.in. Use /jee-main-signature-resize/ or /jee-main-photo-signature-resize/ for JEE Main 2027.'
      },
      {
        q: 'What is the official signature size for NEET UG?',
        a: 'For NEET UG / legacy NTA forms, the 4 KB to 30 KB (3.5 × 1.5 cm, ~140 × 60 px) JPG rule applies in running black-ink handwriting on white paper.'
      },
      {
        q: 'Can I upload a blue ink signature for NTA exams?',
        a: 'NTA guidelines state a strict preference for black ink ballpoint pens on white unruled sheets. Blue ink signatures may cause scanner contrast issues.'
      }
    ]
  },
  // UPPSC
  {
    slug: 'uppsc-signature-resize',
    presetId: 'uppsc',
    pageTitle: 'UPPSC Signature Resize — 10 to 20 KB · 140×60 px Resizer',
    metaDescription: 'Resize signature for UPPSC OTR, Combined State PCS & competitive exams online. Auto-format to 140×60 px, 10–20 KB JPG (complies with UPPSC OTR under-30 KB limit). 100% private in browser.',
    keywords: 'uppsc signature resize, uppsc ro aro signature resize, ro aro sign resize, samiksha adhikari signature resize, uppsc otr signature size, uppsc pcs signature format, up psc signature upload',
    h1: 'UPPSC Signature Resize — 10 KB to 20 KB (140×60 px)',
    subheading: 'Official 140×60 px format with 10 KB to 20 KB file bounds for UPPSC Combined State / Upper Subordinate Services (PCS) & OTR portals (complying with OTR under-30 KB limit).',
    datesStrip: 'UPPSC Combined State / Upper Subordinate Services (PCS) & OTR: Format signature to official 140×60 px (10–20 KB) online with zero server uploads.',
    verifiedOn: '2026-11-17',
    sources: [
      {
        label: 'UPPSC GuideLines for Scanning Photograph with Signature (OTR_PHOTO_INSTRUCTION.pdf)',
        url: 'https://uppsc.up.nic.in/CMS/OTR_DOC/OTR_PHOTO_INSTRUCTION.pdf'
      },
      {
        label: 'UPPSC Active Notifications — Combined State / Upper Subordinate Services (PCS)',
        url: 'https://uppsc.up.nic.in/CandidatePages/Notifications.aspx'
      },
      {
        label: 'UPPSC One-Time Registration (OTR) Portal',
        url: 'https://otr.pariksha.nic.in/'
      }
    ],
    pixelNote: '140×60 px prep preset (OTR PDF specifies physical 6×3 cm @ 200 DPI, no pixel mandate; UPPSC portals accept 140×60 px)',
    physicalSizeNote: 'Preset default 3.5×1.5 cm; official UPPSC OTR PDF states 6×3 cm (signature) & 5×6 cm (photo) at 200 DPI True Colour',
    fileSizeNote: 'Official UPPSC application portals specify 10–20 KB JPG (~15 KB target). The master OTR PDF ceiling is under 30 KB.',
    relatedTools: ['uppsc-ro-aro-photo-signature-resize', 'uppsc-pcs-j-photo-signature-resize', 'thumb-impression-resize', 'photo-resizer', 'upsssc-pet-signature-resize', 'up-police-signature-resize'],
    authority: 'Uttar Pradesh Public Service Commission (UPPSC)',
    targetExams: 'UPPSC Combined State / Upper Subordinate Services (PCS), UPPSC OTR (One Time Registration)',
    widthPx: 140,
    heightPx: 60,
    widthCm: 3.5,
    heightCm: 1.5,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ink / Running Handwriting',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'Sign in full running handwriting on plain white paper with black/dark ink — the official UPPSC OTR PDF strictly forbids initials and ALL CAPITAL / BLOCK letters. Produces 10–20 KB (strictly satisfies UPPSC OTR under-30 KB limit).',
    tips: [
      'Write your full signature on clean, unruled white paper with a black ballpoint pen (initials and ALL CAPITAL / BLOCK letters are rejected by UPPSC).',
      'Keep your signature at 10–20 KB JPG (140×60 px) — this satisfies both UPPSC Combined State / PCS exams and UPPSC OTR (under 30 KB @ 6×3 cm, 200 DPI).',
      'For UPPSC RO/ARO 2026 3-in-1 preparation (photo, signature, thumb impression), use the dedicated 3-in-1 resizer tool.',
      'Use the Clean White Paper filter to remove phone shadows before uploading to otr.pariksha.nic.in or uppsc.up.nic.in.'
    ],
    faqs: [
      {
        q: 'What is the signature requirement for UPPSC OTR?',
        a: 'Per the official UPPSC OTR scanning PDF (OTR_PHOTO_INSTRUCTION.pdf), the signature scan box is 6 cm × 3 cm at 200 DPI (True Colour) with a maximum file size under 30 KB (and photograph 5 cm × 6 cm at 200 DPI under 50 KB). Signatures must be in full running handwriting; initials and CAPITAL letters are not permitted. Compressing your signature to 10–20 KB at 140×60 px satisfies both PCS application limits and the OTR under-30 KB rule.'
      },
      {
        q: 'What is the UPPSC PCS signature size?',
        a: 'The UPPSC PCS (Combined State / Upper Subordinate Services) signature must be a JPG/JPEG of 140×60 px, between 10 KB and 20 KB, signed in black ink on white paper in running handwriting, as per the UPPSC OTR rules.'
      },
      {
        q: 'Is the PCS signature size the same as other UPPSC exams?',
        a: 'Yes. PCS, RO/ARO and other UPPSC recruitments use the same OTR signature window — 140×60 px and 10–20 KB. RO/ARO additionally requires a photo (20–50 KB) and left thumb impression (10–20 KB) in its dedicated 3-in-1 format.'
      },
      {
        q: 'Why is my UPPSC PCS signature rejected on the OTR portal?',
        a: 'The common reasons are: file above the 30 KB OTR ceiling or below 10 KB, signature in capital/block letters, blue ink instead of black, a photo of a photo (blurry scan), or dimensions other than 140×60 px. Re-resize to 140×60 px and 10–20 KB and upload again.'
      },
      {
        q: 'Can I use blue ink for UPPSC PCS signature?',
        a: 'No. UPPSC OTR and PCS portal instructions require black ink. Signatures in blue ink, sketch pens, gel pens that bleed, or pencil are rejected by the automatic scanner.'
      },
      {
        q: 'Is UPPSC OTR signature valid for PCS?',
        a: 'Yes. The signature you upload during UPPSC One Time Registration (OTR) is automatically pulled into your UPPSC PCS application. If your OTR signature meets the 140×60 px, 10–20 KB rule, no re-upload is needed for PCS.'
      },
      {
        q: 'What are the photograph requirements for UPPSC OTR and PCS?',
        a: 'Under UPPSC OTR guidelines, the passport photo scan box is 5 cm × 6 cm at 200 DPI with a file size under 50 KB (typically 20–50 KB JPG). The background must be clean white or light off-white with 75% facial coverage.'
      },
      {
        q: 'Can I scan my signature with a mobile phone for UPPSC?',
        a: 'Yes. Take a clear, well-lit photo of your black ink signature on plain white unruled paper. Use SignResize\'s Clean White Paper filter to remove phone shadows and grey tints, then download the exact 140×60 px, 10–20 KB JPG.'
      }
    ]
  },
  // MPSC
  {
    slug: 'mpsc-signature-resize',
    presetId: 'mpsc',
    pageTitle: 'MPSC Signature Resize 256x64 px (10 to 50 KB) - SignResize',
    metaDescription: 'Resize signature for Maharashtra Public Service Commission (MPSC Rajyaseva, Combine Group B & C). Format to 256x64 px (4:1 ratio), 10 KB to 50 KB JPG.',
    keywords: 'mpsc signature resize, mpsc signature 256x64, mpsc rajyaseva signature size, maharashtra psc signature format, mpsc combine signature resize',
    h1: 'MPSC Signature Resize & Compressor (256×64 px)',
    subheading: 'Exact 256×64 px 4:1 banner format with 10 KB to 50 KB file boundary matching Maharashtra PSC online portal requirements.',
    authority: 'Maharashtra Public Service Commission (MPSC)',
    targetExams: 'MPSC State Services (Rajyaseva), Maharashtra Subordinate Services Group B & C, RTO, Forest Services',
    datesStrip: 'MPSC Group C Combined Prelims (Advt. 017/2026): Sunday, 24 January 2027 · Verify admit card & OTR photo/signature on mpsc.gov.in / mpsconline.gov.in. MPSC 2027 annual calendar awaited.',
    verifiedOn: '2026-12-22',
    guidanceLabel: 'Checked 2026-12-22 · MPSC OTR Verified',
    sources: [
      { label: 'Maharashtra Public Service Commission (mpsc.gov.in)', url: 'https://mpsc.gov.in/' },
      { label: 'MPSC Online Application Portal (mpsconline.gov.in)', url: 'https://mpsconline.gov.in/' }
    ],
    relatedTools: ['maharashtra-police-bharti-photo-signature-resize', 'maharashtra-police-signature-resize', 'photo-resizer', 'make-signature-background-white'],
    widthPx: 256,
    heightPx: 64,
    widthCm: 4.5,
    heightCm: 1.5,
    minKb: 10,
    maxKb: 50,
    recommendedKb: 25,
    dpi: 200,
    ink: 'Black Ballpoint Pen Only',
    aspectRatioLabel: '4:1 Banner (256×64 px)',
    strictNotice: 'MPSC requires a unique 4:1 aspect ratio with exact 256 width by 64 height pixel dimensions. Signatures outside this ratio are rejected by the portal.',
    tips: [
      'Sign across a horizontal rectangle on clean unruled white paper using black ink.',
      'Lock aspect ratio to 4:1 for exact 256×64 px compliance.',
      'Keep file size strictly between 10 KB and 50 KB in JPG format.',
      'Preparing for Group C Combined Prelims (24 Jan 2027)? Practice our free MPSC Combined mock test at signresize.in/mock-test/mpsc-combined/.'
    ],
    faqs: [
      {
        q: 'What is the required dimension for MPSC signature upload?',
        a: 'MPSC mandates 256 pixels width by 64 pixels height (4:1 ratio) with a file size between 10 KB and 50 KB in JPG format.'
      },
      {
        q: 'When is the MPSC Group C Combined Prelims exam?',
        a: 'The rescheduled MPSC Group C Combined Preliminary Examination (2026 cycle, Advt. No. 017/2026) is scheduled for Sunday, 24 January 2027 (offline OMR). Check mpsc.gov.in for hall ticket updates and the 2027 Rajyaseva annual calendar.'
      },
      {
        q: 'Can I reuse the same signature file for MPSC Rajyaseva and Combined Group B & C OTR?',
        a: 'Yes. MPSC Online uses a unified One Time Registration (OTR) profile across Rajyaseva, Group B & C Combined, RTO, and Forest Services — keeping your signature at 256×64 px (10–50 KB JPG) works across these exams.'
      },
      {
        q: 'Where can I practice free MPSC Combined mock tests?',
        a: 'You can practice free, no-login MPSC Combined mock tests directly on SignResize at https://signresize.in/mock-test/mpsc-combined/.'
      }
    ]
  },
  // Maharashtra Police Bharti
  {
    slug: 'maharashtra-police-signature-resize',
    presetId: 'maharashtra-police',
    relatedTools: ['maharashtra-police-bharti-photo-signature-resize', 'maharashtra-police-photo-resize', 'mpsc-signature-resize', 'photo-resizer', 'resize-signature-to-10kb-20kb'],
    verifiedOn: '2026-12-24',
    guidanceLabel: 'Checked 2026-12-24 · policerecruitment.mahait.org unreachable; verify active notice',
    pageTitle: 'Maharashtra Police Bharti Signature & Photo Resize 5 to 20 KB - SignResize',
    metaDescription: 'Resize signature (256x64 px) and photo (160x212 px) for Maharashtra Police Bharti 2025/2026. File size 5 to 20 KB JPG for policerecruitment.mahait.org.',
    keywords: 'maharashtra police bharti 2026, maharashtra police bharti 2025, maharashtra police Bharti, maharashtra police bharti online form, maharashtra police bharti hall ticket, maharashtra police bharti ground marks, maharashtra police bharti 1600 meter running time, maharashtra police bharti syllabus, maharashtra police bharti age limit, maharashtra police bharti question paper, maharashtra police bharti 2025 online form date, maharashtra police bharti hall ticket 2026, maharashtra police bharti 2026 date, maharashtra police bharti 2025 pdf download',
    h1: 'Maharashtra Police Bharti Photo & Signature Resize (5 KB – 20 KB)',
    subheading: 'Official 256×64 px signature and 160×212 px photo format with strict 5 KB to 20 KB compression for policerecruitment.mahait.org online application.',
    authority: 'Maharashtra State Police Recruitment Board',
    targetExams: 'Maharashtra Police Constable (Sipahi), Police Constable Driver, SRPF Armed Police Constable, Bandsman, Jail Constable (Karagruh)',
    widthPx: 256,
    heightPx: 64,
    widthCm: 4.5,
    heightCm: 1.5,
    minKb: 5,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ballpoint Pen Only',
    aspectRatioLabel: '4:1 Banner (256×64 px)',
    strictNotice: 'Signatures in CAPITAL or BLOCK LETTERS cause immediate disqualification on the MahaPolice recruitment portal. Use running cursive handwriting in black ink on clean white paper.',
    tips: [
      'Sign horizontally on clean unruled white paper using a dark black ballpoint pen.',
      'Crop cleanly around the signature ensuring it fills 75–85% of the frame without touching the border.',
      'Ensure the final file size is strictly between 5.0 KB and 20.0 KB in JPG format before portal upload.',
      'Enable the Clean White Paper filter to eliminate phone shadow and paper yellowness.'
    ],
    faqs: [
      {
        q: 'What is the required photo and signature size for Maharashtra Police Bharti online form?',
        a: 'On policerecruitment.mahait.org, the applicant photo must be 160 × 212 pixels (5 KB to 20 KB, JPG format) with a clear light background. The signature must be 256 × 64 pixels (5 KB to 20 KB, JPG format) signed with black ink.'
      },
      {
        q: 'What are the ground marks for Maharashtra Police Bharti (Physical Test)?',
        a: 'The physical ground test for Police Constable carries 50 marks total. For Male candidates: 1600m running carries 20 marks, 100m sprint carries 15 marks, and Shot Put carries 15 marks. For Female candidates: 800m running carries 20 marks, 100m sprint carries 15 marks, and Shot Put (4 kg) carries 15 marks. Minimum qualifying mark is 25 out of 50 (50%). Driver (1600m 30 marks + Shot Put 20 marks) and SRPF (5 km run / 100 marks) follow separate rules.'
      },
      {
        q: 'What is the 1600 meter running time and marks chart for Maharashtra Police Bharti?',
        a: 'For male candidates, completing 1600m in 5 minutes 10 seconds or less scores 20 marks; 5m 11s–5m 30s scores 18; 5m 31s–5m 50s scores 16; 5m 51s–6m 10s scores 14; 6m 11s–6m 30s scores 12; 6m 31s–6m 50s scores 10; 6m 51s–7m 10s scores 8; 7m 11s–7m 30s scores 5; and over 7m 30s scores 0 marks (Ex-Servicemen get +2:30 extra).'
      },
      {
        q: 'What is the age limit for Maharashtra Police Bharti 2025 and 2026?',
        a: 'For Open/General category candidates: 18 to 28 years. For Backward classes (OBC, SC, ST, VJNT, SBC, EWS): 18 to 33 years (5 years relaxation). Special relaxations apply for Home Guards, Sportspersons, and Ex-Servicemen.'
      },
      {
        q: 'What is the syllabus for the 100-mark Maharashtra Police written exam?',
        a: 'The written exam consists of 100 multiple-choice questions (100 marks, 90 minutes, no negative marking) across four subjects: Marathi Grammar (25 marks), Mathematics (25 marks), Intellectual Test / Reasoning (25 marks), and General Knowledge & Current Affairs (25 marks).'
      },
      {
        q: 'How to download Maharashtra Police Bharti Hall Ticket 2026?',
        a: 'Log in to policerecruitment.mahait.org using your Application ID and Password/Date of Birth. Click on "Download Hall Ticket / Admit Card" for the Physical Ground Test or Written Examination, and print 2 colored copies.'
      },
      {
        q: 'Why is my Maharashtra Police Bharti signature upload getting rejected?',
        a: 'Common causes: file outside 5–20 KB, wrong pixel ratio (must be 256×64 px JPG), renamed PNG/WEBP file, ALL CAPITAL / BLOCK letters, or dark phone shadows. Sign in black ink on plain unruled white paper and enable Clean White Paper.'
      },
      {
        q: 'Maharashtra Police Bharti 2027 kadhi yenar (latest status)?',
        a: 'As of 29 December 2026, NO new Maharashtra Police Constable advertisement has been published (last drive: 2024–25, 17,471+ seats). Check mahapolice.gov.in for official announcements — we do not invent dates or vacancy counts.'
      }
    ]
  },
  // TNPSC
  {
    slug: 'tnpsc-signature-resize',
    presetId: 'tnpsc',
    pageTitle: 'TNPSC Signature Resize 10 to 20 KB (140x60 px) — Group 4, 2, 1 OTR - SignResize',
    metaDescription: 'Official TNPSC signature resizer. Resize signature to 10 to 20 KB, 140x60 px (3.5x1.5 cm) at 200 DPI in blue/black ink for TNPSC Group 4 VAO, Group 2 & 1 OTR portal.',
    keywords: 'tnpsc signature resize, tnpsc signature 10 to 20 kb, tnpsc group 4 signature size, tnpsc group 2 signature resize, tnpsc signature dimensions 140x60, tamil nadu psc signature resizer, tnpsc otr signature upload',
    h1: 'TNPSC Signature Resize & Compressor (10 KB – 20 KB)',
    subheading: 'Strict 10 KB to 20 KB boundary and 3.5×1.5 cm (140×60 px) dimensions compliant with TNPSC One Time Registration (OTR) and online application portal.',
    authority: 'Tamil Nadu Public Service Commission (TNPSC)',
    targetExams: 'TNPSC Group 1, Group 2 & 2A, Group 4 (VAO, Junior Assistant, Typist), Combined Engineering Services, Forest Apprentice',
    widthPx: 140,
    heightPx: 60,
    widthCm: 3.5,
    heightCm: 1.5,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Blue or Black Ballpoint Pen (Running Handwriting)',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'TNPSC portal rejects files under 10 KB and over 20 KB automatically during upload validation. Signatures in ALL CAPITAL LETTERS are disqualified.',
    relatedTools: ['tnpsc-photo-resize', 'photo-with-name-and-date-maker', 'photo-resizer'],
    tips: [
      'Sign with a bold blue or black ballpoint pen on plain, unruled white paper.',
      'Crop tight with 2 mm margins so the signature occupies 80% of the horizontal 140×60 box.',
      'Keep the file size strictly between 10.0 KB and 19.9 KB in JPG format before uploading to apply.tnpscexams.in.',
      'Avoid typing names in block letters; use your natural running handwriting.'
    ],
    faqs: [
      {
        q: 'What is the official TNPSC signature upload size limit for 2026?',
        a: 'The allowed file size is strictly between 10 KB and 20 KB in JPG/JPEG format, with pixel dimensions of 140 × 60 pixels (approximately 3.5 cm × 1.5 cm).'
      },
      {
        q: 'Which pen color is approved for TNPSC signature upload?',
        a: 'TNPSC accepts both blue and black ballpoint ink on unruled white paper. Signatures using gel pens, glitter pens, or faint pencils are prone to scanner rejection.'
      },
      {
        q: 'Can I sign in capital letters for TNPSC Group 4 or Group 2?',
        a: 'No. TNPSC guidelines explicitly state that signatures in capital or block letters will be rejected. You must sign in natural cursive running handwriting.'
      },
      {
        q: 'Why does the TNPSC portal display an upload error for my signature?',
        a: 'The portal rejects signatures if the file is smaller than 10 KB, exceeds 20 KB, is saved in PNG/PDF format instead of JPG, or deviates from the 7:3 aspect ratio.'
      }
    ]
  },
  {
    slug: 'tnpsc-photo-resize',
    presetId: 'tnpsc-photo',
    pageTitle: 'TNPSC Photo Resize 20 to 50 KB (200x230 px with Name & Date) - SignResize',
    metaDescription: 'Official TNPSC photo resizer for Group 4, 2, 1 & OTR. Resize passport photo to 20 to 50 KB (200x230 px) with mandatory candidate Name and Date of Photo. 100% accepted.',
    keywords: 'tnpsc photo resize, tnpsc photo size 20 to 50 kb, tnpsc photo with name and date, tnpsc photo dimensions 200x230, tnpsc group 4 photo size, tnpsc otr photo upload, tamil nadu psc photo compressor',
    h1: 'TNPSC Photo Resizer with Name & Date (20 KB – 50 KB)',
    subheading: 'Exact 200×230 px (3.5×4.5 cm) dimensions with mandatory candidate Name and Date of Photograph (DOP) printed at bottom for TNPSC One Time Registration (OTR).',
    authority: 'Tamil Nadu Public Service Commission (TNPSC)',
    targetExams: 'TNPSC Group 4 (VAO, Junior Assistant), Group 2 & 2A, Group 1, Combined Technical Services',
    widthPx: 200,
    heightPx: 230,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 20,
    maxKb: 50,
    recommendedKb: 35,
    dpi: 200,
    ink: 'Light/White Background (Name & Date at Bottom)',
    aspectRatioLabel: '200:230 (~3.5×4.5 cm)',
    strictNotice: 'TNPSC mandates that the applicant Name and Date of Photograph must be printed at the bottom of the photo. Plain photos without this stamp are subject to rejection.',
    relatedTools: ['tnpsc-signature-resize', 'photo-with-name-and-date-maker', 'photo-resizer'],
    tips: [
      'Sit straight against a plain white or light-coloured background with both ears visible.',
      'Ensure the candidate name and photo capture date are clearly legible in a white strip at the bottom.',
      'Maintain the compressed file size strictly between 20.0 KB and 49.9 KB in JPG format.',
      'Do not wear caps, hats, or dark tinted sunglasses.'
    ],
    faqs: [
      {
        q: 'What is the official TNPSC photo size requirement for 2026?',
        a: 'The photograph must be formatted to 200 pixels width by 230 pixels height (3.5 cm × 4.5 cm), with a file size strictly between 20 KB and 50 KB in JPG format.'
      },
      {
        q: 'Is candidate Name and Date of Photo mandatory on TNPSC photographs?',
        a: 'Yes. TNPSC Commission instructions mandate that the candidate Name and the Date on which the photo was captured must be printed in clear text in a box at the bottom of the photograph.'
      },
      {
        q: 'How do I add Name and Date to my photo for TNPSC?',
        a: 'You can use our integrated "Add Name & Date" tool above to type your full name and date, which automatically generates an official TNPSC-compliant stamped photo in seconds.'
      },
      {
        q: 'What certificates need to be uploaded on TNPSC OTR and what size?',
        a: 'Community certificate, SSLC marksheet, Degree certificates, and PSTM (Tamil Medium) certificates must be uploaded in PDF format with file size under 200 KB each.'
      }
    ]
  },
  // UP Police SI 2026 (UPPRPB) — corrected from generic Constable page
  {
    slug: 'up-police-signature-resize',
    presetId: 'up-police-si',
    pageTitle: 'UP Police Signature Resize 2026 (SI 140×60 px, 30–50 KB) – SignResize',
    metaDescription: 'UP Police SI 2026 (1,668 posts, closes 4 Jan 2027): photo is live capture in the application form (no upload); resize signature to 140×60 px, 30–50 KB JPG in black ink per PRPB-B-25/2026 paras 5.7–5.8.',
    keywords: 'up police signature resize, up police si signature resize 2026, up police si 30 to 50 kb, uppbpb.gov.in signature 140x60, prpb-b-25/2026',
    h1: 'UP Police SI 2026 Signature Resize (140×60 px, 30–50 KB)',
    subheading: 'Photo is live capture in the application form — no photo file to upload or resize. Resize your signature to 140×60 px, 30–50 KB JPG in black ink (UP Police SI 2026 · 1,668 posts, closes 4 Jan 2027 · PRPB-B-25/2026 paras 5.7–5.8).',
    authority: 'UP Police Recruitment & Promotion Board (UPPRPB)',
    targetExams: 'UP Police Sub-Inspector (SI) 2026 — 1,668 posts, closes 4 Jan 2027 (PRPB-B-25/2026)',
    datesStrip: 'Open UPPRPB windows: SI (1,668 posts) closes 4 Jan 2027 · Constable (2,954 posts) closes 10 Jan 2027 · SI/ASI Conf. (151 posts) closes 17 Jan 2027. Signature 140×60 px, 30–50 KB JPG; photo is live capture.',
    verifiedOn: '2026-12-22',
    sources: [{ label: 'UP Police Recruitment notice PRPB-B-25/2026, paras 5.7–5.8 (uppbpb.gov.in)', url: 'https://uppbpb.gov.in' }],
    relatedTools: ['up-police-constable-photo-signature-resize', 'up-police-si-photo-signature-resize', 'live-webcam-photo-checker', 'make-signature-background-white'],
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
    strictNotice: 'UP Police SI 2026 (PRPB-B-25/2026 paras 5.7–5.8 · 1,668 posts, closes 4 Jan 2027): Photo is live capture in the form — do not prepare or upload a photo file. Signature must be 140×60 px, 30–50 KB JPG in black ink on plain white paper.',
    tips: [
      'Do not prepare or upload a photo file: UP Police SI 2026 captures your photograph live inside the application form.',
      'Sign on clean unruled white paper with a black ink pen and crop closely around the signature.',
      'Export at 140×60 px in JPG format strictly between 30 KB and 50 KB per PRPB-B-25/2026 paras 5.7–5.8.',
      'Use /live-webcam-photo-checker/ only if you want to test camera lighting and background before starting the live capture step.'
    ],
    faqs: [
      {
        q: 'Do I need to upload a photo for UP Police SI 2026?',
        a: 'No. Per UP Police Recruitment notice PRPB-B-25/2026, the photograph is captured live inside the application form — there is no photo file to upload or resize.'
      },
      {
        q: 'What is the signature size and ink rule for UP Police SI 2026?',
        a: 'Per PRPB-B-25/2026 paras 5.7–5.8, the signature must be 140 × 60 pixels in JPG format, between 30 KB and 50 KB, signed in black ink on plain white paper. (Past closed Constable cycles used 5–20 KB signature and a 20–50 KB photo upload, which do not apply to SI 2026.)'
      },
      {
        q: 'When does UP Police SI 2026 close and how many posts are there?',
        a: 'UP Police SI 2026 covers 1,668 posts and closes on 4 Jan 2027. Verify final submission details on uppbpb.gov.in.'
      },
      {
        q: 'UP Police OTR registration kaise kare on uppbpb.gov.in?',
        a: 'Register on the uppbpb.gov.in OTR portal using your active mobile number, email ID, and DigiLocker/Aadhaar verification. Lock your profile only after checking name, DOB, and parent names — OTR is required before applying for SI (4 Jan 2027), Constable (10 Jan 2027), or SI/ASI Confidential (17 Jan 2027).'
      },
      {
        q: 'UP Police live photo upload problem — webcam not capturing clearly?',
        a: 'Sit facing even light against a plain white or light wall without caps, masks, or dark glasses. Allow Camera permissions in Chrome, close background apps using the webcam, or retry from a smartphone browser. Pre-check lighting and centering using SignResize Live Webcam Photo Pre-Check.'
      },
      {
        q: 'What are the UP Police running 4.8 km time, height/chest, fee ₹500, and admit card details?',
        a: 'Constable (2,954 posts): male 4.8 km in 25 min, female 2.4 km in 14 min; height 168 cm (male)/152 cm (female), male chest 79–84 cm; base UR male age 18–22; written exam 300 marks. SI (1,668 posts): male 4.8 km in 28 min, female 2.4 km in 16 min; same height/chest; base age 21–28. Application fee is ₹500 (Gen/OBC/EWS) and ₹400 (SC/ST). Admit card dates are TBA on uppbpb.gov.in, and any pre-exam cut-off figure is only an unofficial estimate — never an official UPPRPB release.'
      }
    ]
  },
  // Sarathi Driving Licence
  {
    slug: 'sarathi-dl-signature-resize',
    presetId: 'sarathi-dl',
    pageTitle: 'Sarathi Driving Licence Signature Resize 10 to 20 KB - SignResize',
    metaDescription: 'Resize signature for Sarathi Parivahan Driving Licence & Learner Licence. Format to 200x100 px (4x2 cm), 10 KB to 20 KB JPG.',
    keywords: 'sarathi signature resize, driving licence signature resize, parivahan signature resize 10 to 20 kb, learner licence signature format, sarathi dl signature size',
    h1: 'Sarathi Driving Licence Signature Resize (10 KB – 20 KB)',
    subheading: 'Compliant with Ministry of Road Transport & Highways (MoRTH) Parivahan Sewa portal for Learner and Driving Licence applications.',
    authority: 'Ministry of Road Transport & Highways (Parivahan)',
    targetExams: 'Learner Licence (LL), Permanent Driving Licence (DL), DL Renewal, Address Change, International Driving Permit',
    widthPx: 200,
    heightPx: 100,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black or Dark Blue Ink',
    aspectRatioLabel: '2:1 (200×100 px)',
    strictNotice: 'The Parivahan portal requires clear, high-contrast signatures strictly between 10 KB and 20 KB in JPEG format.',
    tips: [
      'Sign with a bold black or dark blue pen on plain white paper.',
      'Ensure the final file is between 10 KB and 20 KB.',
      'The Clean Paper filter removes phone shadows for clean printing on the smart card.'
    ],
    relatedTools: ['sarathi-dl-photo-resize', 'resize-signature-to-10kb-20kb', 'photo-resizer'],
    faqs: [
      {
        q: 'What is the signature size for Sarathi Parivahan portal?',
        a: 'The Sarathi portal accepts JPG signatures sized between 10 KB and 20 KB with approximate 2:1 aspect ratio (200 × 100 px).'
      }
    ]
  },
  // Sarathi Driving Licence Photo
  {
    slug: 'sarathi-dl-photo-resize',
    presetId: 'sarathi-photo',
    pageTitle: 'Sarathi Driving Licence Photo Resize 10 to 20 KB (35x45 mm) - SignResize',
    metaDescription: 'Official Sarathi Parivahan photo resize & compressor tool. Resize passport photo to 10 to 20 KB, 35x45 mm (420x540 px) for Learner and Driving Licence on Parivahan Sewa.',
    keywords: 'sarathi photo resize, driving licence photo resize 10 to 20 kb, parivahan photo size 10 to 20 kb, learner licence photo compressor, sarathi dl photo upload',
    h1: 'Sarathi Driving Licence Photo Resize (10 KB – 20 KB)',
    subheading: 'Official 35×45 mm passport photo format compressed strictly between 10 KB and 20 KB adhering to Ministry of Road Transport & Highways (MoRTH) Parivahan portal rules.',
    authority: 'Ministry of Road Transport & Highways (Parivahan)',
    targetExams: 'Learner Licence (LL), Permanent Driving Licence (DL), DL Renewal, Conductor Licence, Commercial DL',
    widthPx: 420,
    heightPx: 540,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Color Photograph',
    aspectRatioLabel: '7:9 (35×45 mm)',
    strictNotice: 'Parivahan Sewa strictly enforces a 10 KB to 20 KB file limit for passport photos. Background must be plain white or off-white with face clearly visible.',
    relatedTools: ['sarathi-dl-signature-resize', 'photo-resizer', 'resize-signature-to-10kb-20kb'],
    tips: [
      'Use a recent color passport photo with clean white background.',
      'Ensure both ears and face are clearly visible without sunglasses or hats.',
      'Check that the downloaded file is strictly between 10.0 KB and 20.0 KB.'
    ],
    faqs: [
      {
        q: 'What is the photo size limit for Sarathi Parivahan portal?',
        a: 'The Sarathi Parivahan portal requires passport photographs to be between 10 KB and 20 KB in JPEG/JPG format with 35 mm × 45 mm proportions.'
      },
      {
        q: 'How do I fix the "Photo and Signature size should be between 10KB to 20KB" error?',
        a: 'Use our calibrated Sarathi photo and signature tools to compress your images into the exact 10–20 KB corridor before uploading.'
      }
    ]
  },
  // Passport Seva
  {
    slug: 'passport-seva-signature-resize',
    presetId: 'passport-seva',
    pageTitle: 'Passport Seva Signature Resize 10 to 100 KB - SignResize',
    metaDescription: 'Resize signature for Passport Seva Kendra (MEA) applications online. Format to 350x150 px (4.5x2 cm), 10 KB to 100 KB JPG.',
    keywords: 'passport seva signature resize, passport signature size 4.5x2 cm, passport application signature format, mea passport signature resizer',
    h1: 'Passport Seva Signature Resize (10 KB – 100 KB)',
    subheading: 'Standard 4.5×2.0 cm dimensions with 10 KB to 100 KB file limits for Ministry of External Affairs Passport Seva Kendra portals.',
    authority: 'Passport Seva Kendra (Ministry of External Affairs)',
    targetExams: 'Fresh Passport, Passport Re-issue, Tatkaal Passport, Police Clearance Certificate (PCC)',
    widthPx: 350,
    heightPx: 150,
    widthCm: 4.5,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 100,
    recommendedKb: 40,
    dpi: 200,
    ink: 'Black or Dark Blue Ink',
    aspectRatioLabel: '350:150 (~4.5×2.0 cm)',
    strictNotice: 'Signatures must be sharp and clear without background smudges or scanner lines, as they are digitally engraved on the passport booklet.',
    tips: [
      'Sign in clear running handwriting inside a 4.5 cm x 2.0 cm light boundary.',
      'A file size between 30 KB and 60 KB provides optimal sharpness.',
      'Check that no characters touch or cross the border.'
    ],
    faqs: [
      {
        q: 'What is the allowed signature size for Indian passport applications?',
        a: 'The Passport Seva portal permits JPG signatures with a file size between 10 KB and 100 KB and dimensions of approximately 4.5 cm × 2.0 cm.'
      }
    ]
  },
  // 1. CLAT
  {
    slug: 'clat-signature-resize',
    presetId: 'clat-law',
    pageTitle: 'CLAT Signature Resize 10 to 50 KB (400x150 px) Online - SignResize',
    metaDescription: 'Resize signature for CLAT UG & PG (Common Law Admission Test). Format to 400x150 px (4x1.5 cm), 10 KB to 50 KB JPG. Consortium of NLUs compliant.',
    keywords: 'clat signature resize, clat signature size 10 to 50 kb, clat signature dimensions 400x150, consortium of nlu signature resize, clat 2026 signature format',
    h1: 'CLAT Signature Resize & Compressor (10 KB – 50 KB)',
    subheading: 'Official 4.0×1.5 cm (400×150 px) aspect ratio with 10 KB to 50 KB file boundaries for the Consortium of National Law Universities portal.',
    authority: 'Consortium of National Law Universities (NLUs)',
    targetExams: 'CLAT UG (5-Year Integrated LLB), CLAT PG (LLM), NLU Admission Portal',
    widthPx: 400,
    heightPx: 150,
    widthCm: 4.0,
    heightCm: 1.5,
    minKb: 10,
    maxKb: 50,
    recommendedKb: 25,
    dpi: 200,
    ink: 'Black or Dark Blue Ink Pen',
    aspectRatioLabel: '8:3 (~400×150 px)',
    strictNotice: 'Signatures in capital letters will be disqualified. Must be candidate’s natural running hand signature in black or blue ink.',
    tips: [
      'Sign with a black or dark blue ballpoint pen on spotless white unruled paper.',
      'Crop closely so the signature fills 75–85% of the frame.',
      'Target around 20–30 KB for crisp rendering on the admit card.'
    ],
    faqs: [
      {
        q: 'What is the required signature size for CLAT 2026?',
        a: 'The Consortium of NLUs specifies a signature file size between 10 KB and 50 KB in JPG or JPEG format, with dimensions around 400 × 150 pixels (4.0 cm × 1.5 cm).'
      },
      {
        q: 'Can I use blue ink for CLAT application?',
        a: 'Yes, either black or dark blue ink on clean white unruled paper is accepted.'
      }
    ]
  },
  // 2. AILET
  {
    slug: 'ailet-signature-resize',
    presetId: 'ailet-law',
    pageTitle: 'AILET Signature Resize 10 to 30 KB (140x60 px) - SignResize',
    metaDescription: 'Resize signature for AILET (All India Law Entrance Test - NLU Delhi). Format to 140x60 px, 10 KB to 30 KB JPG in dark ink.',
    keywords: 'ailet signature resize, ailet signature size 10 to 30 kb, nlu delhi signature format, ailet exam signature resizer',
    h1: 'AILET Signature Resize & Compressor (10 KB – 30 KB)',
    subheading: 'Standard 140×60 px format with strict 10 KB to 30 KB size tolerance for NLU Delhi online admissions.',
    authority: 'National Law University, Delhi (NLU Delhi)',
    targetExams: 'AILET BA LLB (Hons.), AILET LLM, AILET Ph.D.',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 30,
    recommendedKb: 20,
    dpi: 200,
    ink: 'Black or Dark Blue Ink',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'Signatures must be sharp and clear without border shadows. Ensure file size does not exceed 30 KB.',
    tips: [
      'Use dark black or blue ink on plain white paper.',
      'Keep file size strictly between 10 KB and 30 KB.',
      'Enable shadow removal to prevent portal upload rejection.'
    ],
    faqs: [
      {
        q: 'What is the file size limit for AILET signature?',
        a: 'The AILET application portal requires signature images between 10 KB and 30 KB in JPG/JPEG format.'
      }
    ]
  },
  // 3. LSAT—India
  {
    slug: 'lsat-india-signature-resize',
    presetId: 'lsat-india',
    pageTitle: 'LSAT India Legacy Signature Preset - SignResize',
    metaDescription: 'Historical LSAT India signature preset. See the legacy exam notice and links to CLAT and AILET tools for current law admission preparation.',
    keywords: 'lsat india signature resize, lsat signature size, lsac global signature format, lsat exam signature resizer',
    h1: 'LSAT—India Signature Resize & Formatter',
    subheading: 'Historical 400×200 px preset for older LSAT India documents. Confirm current admission requirements with your law school.',
    authority: 'Law School Admission Council (LSAC Global)',
    targetExams: 'Historical LSAT India documents',
    widthPx: 400,
    heightPx: 200,
    widthCm: 4.5,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 100,
    recommendedKb: 40,
    dpi: 200,
    ink: 'Black Ink Only',
    aspectRatioLabel: '2:1 (400×200 px)',
    strictNotice: 'Legacy reference only. This preset does not describe a current LSAT India registration process.',
    tips: [
      'Sign with black pen on unruled paper.',
      'Maintain 2:1 aspect ratio.',
      'Ensure clear contrast for AI biometric identity verification during the online exam.'
    ],
    faqs: [
      {
        q: 'What is the signature format for LSAT—India?',
        a: 'LSAT—India requires a clean JPG/PNG signature under 100 KB with clear contrast on a white background.'
      }
    ]
  },
  // 4. CAT
  {
    slug: 'cat-signature-resize',
    presetId: 'cat-iim',
    pageTitle: 'CAT Signature Resize 10 to 80 KB (80x35 mm) Online - SignResize',
    metaDescription: 'Resize signature for CAT (Common Admission Test - IIMs). Format to 80mm x 35mm (300x132 px), 10 KB to 80 KB JPG. Verified against IIM guidelines.',
    keywords: 'cat signature resize, cat signature size 80x35 mm, cat signature 10 to 80 kb, iim cat signature format, cat exam signature resizer',
    h1: 'CAT (IIMs) Signature Resize & Compressor (10 KB – 80 KB)',
    subheading: 'Official 80 mm × 35 mm (approx. 300×132 px) format with 10 KB to 80 KB compression strictly adhering to Indian Institutes of Management guidelines.',
    authority: 'Indian Institutes of Management (IIMs)',
    targetExams: 'CAT (IIM Ahmedabad, Bangalore, Calcutta, etc.), Non-IIM Member Business Schools, FMS, SPJIMR',
    widthPx: 300,
    heightPx: 132,
    widthCm: 8.0,
    heightCm: 3.5,
    minKb: 10,
    maxKb: 80,
    recommendedKb: 40,
    dpi: 200,
    ink: 'Black or Blue Ink Pen',
    aspectRatioLabel: '80:35 mm (~300×132 px)',
    strictNotice: 'The candidate’s signature must be on clean white unruled paper. Signatures with shadows or grey paper background will lead to application scrutiny.',
    tips: [
      'Draw an 80 mm × 35 mm light boundary and sign comfortably inside.',
      'Sign with a black or blue ballpoint pen in natural cursive handwriting.',
      'Keep file size strictly between 10 KB and 80 KB (around 30–50 KB is ideal).'
    ],
    faqs: [
      {
        q: 'What is the exact signature size for CAT 2026?',
        a: 'CAT brochures mandate dimensions of 80 mm width by 35 mm height (~300 × 132 pixels at 200 DPI) and a file size between 10 KB and 80 KB in JPG or JPEG format.'
      },
      {
        q: 'Can I use black or blue pen for CAT signature?',
        a: 'Yes, IIM guidelines permit either black or blue ink on plain white paper.'
      }
    ]
  },
  // 5. XAT
  {
    slug: 'xat-signature-resize',
    presetId: 'xat-mba',
    pageTitle: 'XAT Signature Resize 10 to 50 KB (140x60 px) - SignResize',
    metaDescription: 'Resize signature for XAT (Xavier Aptitude Test - XLRI). Format to 140x60 px, 10 KB to 50 KB JPG. 100% private client-side processing.',
    keywords: 'xat signature resize, xlri signature size, xat signature 10 to 50 kb, xat exam signature resizer',
    h1: 'XAT Signature Resize & Compressor (10 KB – 50 KB)',
    subheading: 'Standard 140×60 px (4.0×2.0 cm) format with 10 KB to 50 KB file boundaries for XLRI Jamshedpur admissions.',
    authority: 'XLRI Jamshedpur',
    targetExams: 'XAT (XLRI, XIMB, IMT, TAPMI, GIM), Xavier Associate Management Institutes',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 50,
    recommendedKb: 25,
    dpi: 200,
    ink: 'Black or Blue Ink Pen',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'Must be in natural running hand. Signatures in capital letters are strictly prohibited.',
    tips: [
      'Sign on plain white paper with black ink.',
      'Keep the file between 10 KB and 50 KB.',
      'Ensure high contrast so the signature is easily verifiable on exam day.'
    ],
    faqs: [
      {
        q: 'What is the signature dimension for XAT registration?',
        a: 'XAT specifies standard 140 × 60 pixels (~4.0 cm × 2.0 cm) with a file size between 10 KB and 50 KB in JPG format.'
      }
    ]
  },
  // 6. SNAP
  {
    slug: 'snap-signature-resize',
    presetId: 'snap-mba',
    pageTitle: 'SNAP Signature Resize 10 to 50 KB (200x100 px) - SignResize',
    metaDescription: 'Resize signature for SNAP (Symbiosis National Aptitude Test). Format to 200x100 px, 10 KB to 50 KB JPG. Instant & secure.',
    keywords: 'snap signature resize, symbiosis signature size, snap exam signature 10 to 50 kb, snap resizer',
    h1: 'SNAP Signature Resize & Compressor (10 KB – 50 KB)',
    subheading: 'Optimized 200×100 px format with 10 KB to 50 KB bounds for Symbiosis International University exam portal.',
    authority: 'Symbiosis International (Deemed University)',
    targetExams: 'SNAP (SIBM Pune, SCMHRD, SIIB, SICS), Symbiosis Institutes',
    widthPx: 200,
    heightPx: 100,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 50,
    recommendedKb: 25,
    dpi: 200,
    ink: 'Black or Blue Ink',
    aspectRatioLabel: '2:1 (200×100 px)',
    strictNotice: 'Ensure file is strictly between 10 KB and 50 KB in JPG format.',
    tips: [
      'Sign clearly in black or blue ink.',
      'Crop tight around text without clipping strokes.',
      'Use the paper cleaner filter to ensure white background.'
    ],
    faqs: [
      {
        q: 'What is the file size limit for SNAP signature upload?',
        a: 'The allowed file size for SNAP candidate signatures is 10 KB to 50 KB in JPEG/JPG format.'
      }
    ]
  },
  // 7. CMAT / NMAT / MAT
  {
    slug: 'cmat-nmat-signature-resize',
    presetId: 'cmat-nmat-mat',
    pageTitle: 'CMAT, NMAT & MAT Signature Resize 4 to 30 KB - SignResize',
    metaDescription: 'Resize signature for NTA CMAT, NMAT by GMAC, and AIMA MAT. Format to 140x60 px (3.5x1.5 cm), 4 KB to 30 KB JPG in black ink.',
    keywords: 'cmat signature resize, nmat signature resize, aima mat signature format, cmat signature 4 to 30 kb, mba entrance signature resize',
    h1: 'CMAT, NMAT & MAT Signature Resize (4 KB – 30 KB)',
    subheading: 'Exact 3.5×1.5 cm (140×60 px) specifications compliant with NTA CMAT, AIMA MAT, and GMAC NMAT portals.',
    authority: 'NTA / AIMA / GMAC',
    targetExams: 'NTA CMAT, NMAT by GMAC (NMIMS), AIMA MAT (CBT/PBT/IBT), ATMA',
    widthPx: 140,
    heightPx: 60,
    widthCm: 3.5,
    heightCm: 1.5,
    minKb: 4,
    maxKb: 30,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ink Ballpoint Pen Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'NTA CMAT strictly enforces a 4 KB minimum and 30 KB maximum. Running handwriting in black ink only.',
    tips: [
      'Sign with a black ballpoint pen on plain white paper.',
      'Set target size slider between 10 KB and 20 KB to safely satisfy all 3 portals.',
      'Ensure the background is pure white without mobile camera shadows.'
    ],
    faqs: [
      {
        q: 'What is the signature requirement for NTA CMAT?',
        a: 'CMAT requires dimensions of 3.5 cm × 1.5 cm (140 × 60 px) and file size strictly between 4 KB and 30 KB in JPG format.'
      }
    ]
  },
  // 8. KPSC
  {
    slug: 'kpsc-signature-resize',
    presetId: 'kpsc-karnataka',
    pageTitle: 'KPSC Signature Resize 10 to 40 KB (150x50 px) - SignResize',
    metaDescription: 'Resize signature for Karnataka Public Service Commission (KPSC KAS, Group C). Format to 150x50 px (3.5x1.5 cm), 10 KB to 40 KB JPG.',
    keywords: 'kpsc signature resize, karnataka psc signature size 10 to 40 kb, kpsc kas signature format, kpsc group c signature upload',
    h1: 'KPSC Signature Resize & Compressor (10 KB – 40 KB)',
    subheading: 'Official 3.5×1.5 cm (150×50 px) format with 10 KB to 40 KB file tolerance for Karnataka PSC online portal.',
    authority: 'Karnataka Public Service Commission (KPSC)',
    targetExams: 'KPSC Gazetted Probationers (KAS), Group B & C Technical/Non-Technical, PDO, FDA / SDA',
    widthPx: 150,
    heightPx: 50,
    widthCm: 3.5,
    heightCm: 1.5,
    minKb: 10,
    maxKb: 40,
    recommendedKb: 20,
    dpi: 200,
    ink: 'Black Ballpoint Pen Only',
    aspectRatioLabel: '3:1 (~150×50 px)',
    strictNotice: 'KPSC mandates signing with a black ballpoint pen on white paper. Signatures exceeding 40 KB are rejected.',
    tips: [
      'Sign inside a light 3.5 cm x 1.5 cm rectangle on plain white sheet.',
      'Keep file size between 10 KB and 40 KB.',
      'Ensure crisp, dark strokes for biometric matching.'
    ],
    faqs: [
      {
        q: 'What is the signature size for KPSC exams?',
        a: 'KPSC requires a signature size between 10 KB and 40 KB with dimensions of approximately 150 × 50 pixels (3.5 cm × 1.5 cm).'
      }
    ]
  },
  // 9. WBPSC
  {
    slug: 'wbpsc-signature-resize',
    presetId: 'wbpsc-west-bengal',
    pageTitle: 'WBPSC Signature Resize — 10–20 KB · 140×60 px Resizer',
    metaDescription: 'Resize signature for WBPSC (Clerkship, Miscellaneous, WBCS). Format to 140×60 px or 138×59 px, 10–20 KB (up to 100 KB OTR max) JPG in browser privately.',
    keywords: 'wbpsc signature resize, wbpsc miscellaneous signature size, wbpsc signature 10 to 20 kb, wbpsc signature 140x60, wbpsc form fill up photo signature',
    h1: 'WBPSC Signature Resize — 10 KB to 20 KB (140×60 px)',
    subheading: 'Exact 140×60 px / 138×59 px format with 10 KB to 20 KB file bounds (and 100 KB OTR max cap) compliant with WBPSC application and OTR portals.',
    authority: 'West Bengal Public Service Commission (WBPSC)',
    targetExams: 'WBCS (Exe), WBPSC Clerkship, Miscellaneous Services 2026, Food SI, ICDS Supervisor',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black or Dark Blue Ballpoint Ink',
    aspectRatioLabel: '7:3 (~140×60 px / 138×59 px)',
    strictNotice: 'WBPSC application portal validates signature files between 10 KB and 20 KB (up to 100 KB OTR guideline cap). Sign in running cursive handwriting in black or dark blue ink (BLOCK CAPITALS are disqualified).',
    verifiedOn: '2026-11-14',
    guidanceLabel: 'West Bengal Public Service Commission (WBPSC) Upload Norms',
    sources: [
      { label: 'WBPSC Official Guidelines PDF (pscwbapplication.in)', url: 'https://pscwbapplication.in/pdf18/Guidelines-PSC.pdf' },
      { label: 'West Bengal Public Service Commission Official Portal (psc.wb.gov.in)', url: 'https://psc.wb.gov.in/' },
      { label: 'WBPSC Online Application & OTR Engine (wbpsc.ucanapply.com)', url: 'https://wbpsc.ucanapply.com/' }
    ],
    relatedTools: ['wbpsc-photo-signature-resize', 'wbpsc-photo-resize', 'photo-resizer'],
    tips: [
      'Sign in black or dark blue ballpoint ink on spotless white paper in running cursive handwriting.',
      'Signatures written in BLOCK or CAPITAL letters are disqualified by the Commission.',
      'Crop cleanly around the signature text without leaving excessive blank margins.',
      'Ensure the final file size is between 10.0 KB and 20.0 KB (within the 100 KB OTR ceiling).',
      'Upload file in authentic JPG / JPEG format (avoid renaming PNG directly to JPG).'
    ],
    faqs: [
      {
        q: 'What is the allowed signature size for WBCS / WBPSC?',
        a: 'The WBPSC portal accepts signatures sized between 10 KB and 20 KB with pixel dimensions of 140 × 60 pixels or 138 × 59 pixels in JPG format. The official master OTR guideline allows up to 100 KB.'
      },
      {
        q: 'What are the photo dimensions for WBPSC Miscellaneous & Clerkship?',
        a: 'The photograph must be in JPEG format, sized between 20 KB and 100 KB with exact pixel dimensions of 138 × 177 pixels (3.5 × 4.5 cm) against a clean white or light background.'
      },
      {
        q: 'Why does the WBPSC portal show "Invalid dimensions or file size" error?',
        a: 'This occurs if your signature is smaller than 10 KB or larger than 20 KB, or if the pixel width and height deviate from the 140×60 px / 138×59 px standard. Use SignResize to lock within the exact required bounds.'
      }
    ]
  },
  // 9b. WBPSC Photo
  {
    slug: 'wbpsc-photo-resize',
    presetId: 'wbpsc-photo',
    pageTitle: 'WBPSC Photo Resize — 20–100 KB · 138×177 px Resizer',
    metaDescription: 'Resize photograph for WBPSC Clerkship & Miscellaneous 2026. Auto-format to 138×177 px (3.5×4.5 cm), 20–100 KB JPG online privately with instant preview.',
    keywords: 'wbpsc photo resize, wbpsc clerkship photo size, wbpsc photo 20 to 100 kb, wbpsc photo 138x177, wbpsc form fill up photo signature',
    h1: 'WBPSC Photo Resize — 20 KB to 100 KB (138×177 px)',
    subheading: 'Exact 138×177 px (3.5×4.5 cm) format with 20 KB to 100 KB file bounds compliant with WBPSC OTR portal (psc.wb.gov.in & wbpsc.ucanapply.com).',
    authority: 'West Bengal Public Service Commission (WBPSC)',
    targetExams: 'WBCS (Exe), WBPSC Clerkship, Miscellaneous Services 2026, Food SI, ICDS Supervisor',
    widthPx: 138,
    heightPx: 177,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 20,
    maxKb: 100,
    recommendedKb: 50,
    dpi: 200,
    ink: 'Passport Photo (White/Light Background)',
    aspectRatioLabel: '138:177 (~3.5×4.5 cm)',
    strictNotice: 'WBPSC portal validates photographs at 138×177 pixels between 20 KB and 100 KB. Clean white/light background with 75% to 80% face coverage mandatory.',
    verifiedOn: '2026-11-14',
    guidanceLabel: 'West Bengal Public Service Commission (WBPSC) Official Upload Norms',
    sources: [
      { label: 'WBPSC Official Guidelines PDF (pscwbapplication.in)', url: 'https://pscwbapplication.in/pdf18/Guidelines-PSC.pdf' },
      { label: 'West Bengal Public Service Commission Official Portal (psc.wb.gov.in)', url: 'https://psc.wb.gov.in/' },
      { label: 'WBPSC Online Application & OTR Engine (wbpsc.ucanapply.com)', url: 'https://wbpsc.ucanapply.com/' }
    ],
    relatedTools: ['wbpsc-photo-signature-resize', 'wbpsc-signature-resize', 'photo-resizer'],
    tips: [
      'Take or upload a recent color passport photo taken against a clean white or light background.',
      'Ensure the face occupies 75% to 80% of the frame with both ears clearly visible.',
      'Do not wear dark sunglasses, tinted glasses, or caps/hats.',
      'Compress within 30 KB to 80 KB for instantaneous portal acceptance within the 20–100 KB limit.'
    ],
    faqs: [
      {
        q: 'What is the exact photo size for WBPSC Miscellaneous & Clerkship 2026?',
        a: 'The WBPSC portal requires a passport photograph with exact pixel dimensions of 138 × 177 pixels (3.5 cm × 4.5 cm) and file size strictly between 20 KB and 100 KB in JPG/JPEG format.'
      },
      {
        q: 'Can I upload a 200x200 or 240x320 photo to the WBPSC application portal?',
        a: 'No. The WBPSC OTR portal (wbpsc.ucanapply.com) validates pixel dimensions programmatically and rejects photos that do not match the 138×177 px specification with "Invalid Image Dimensions" error. Use SignResize to lock into exact 138×177 px.'
      },
      {
        q: 'What are the photo and signature specifications for WBPSC together?',
        a: 'Photo: 138 × 177 px, 20 KB to 100 KB JPG. Signature: 140 × 60 px (or 138 × 59 px), 10 KB to 20 KB JPG in running cursive handwriting.'
      }
    ]
  },
  // 11. RPSC
  {
    slug: 'rpsc-signature-resize',
    presetId: 'rpsc-ras',
    pageTitle: 'RPSC RAS Signature Resize 10 to 50 KB (280x80 px) - SignResize',
    metaDescription: 'Resize signature for Rajasthan PSC (RPSC RAS, School Lecturer, 2nd Grade). Format to 280x80 px (7x2 cm), 10 KB to 50 KB JPG.',
    keywords: 'rpsc signature resize, rpsc ras signature size 10 to 50 kb, rpsc signature dimensions 280x80, rajasthan psc signature upload, rpsc sso portal signature resizer',
    h1: 'RPSC RAS Signature Resize & Compressor (10 KB – 50 KB)',
    subheading: 'Official 7.0×2.0 cm (280×80 px) dimensions with 10 KB to 50 KB limits for Rajasthan Single Sign On (SSO) and RPSC recruitment.',
    authority: 'Rajasthan Public Service Commission (RPSC)',
    targetExams: 'RPSC RAS / RTS, School Lecturer (1st Grade), Senior Teacher (2nd Grade), SI, Junior Accountant',
    widthPx: 280,
    heightPx: 80,
    widthCm: 7.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 50,
    recommendedKb: 25,
    dpi: 200,
    ink: 'Black or Dark Blue Ink',
    aspectRatioLabel: '7:2 (280×80 px)',
    strictNotice: 'RPSC SSO portal requires a wide 7 cm × 2 cm box (280 × 80 px) with file size between 10 KB and 50 KB.',
    tips: [
      'Draw a light 7 cm x 2 cm rectangle on white paper and sign inside.',
      'Ensure the file size is between 10 KB and 50 KB.',
      'The Clean White Paper filter enhances readability for SSO portal acceptance.'
    ],
    faqs: [
      {
        q: 'What are the signature dimensions for RPSC RAS recruitment?',
        a: 'RPSC specifies dimensions of 7 cm × 2 cm (approximately 280 × 80 pixels) and a file size between 10 KB and 50 KB in JPG format.'
      }
    ]
  },
  // 12. OPSC
  {
    slug: 'opsc-signature-resize',
    presetId: 'opsc-odisha',
    pageTitle: 'OPSC Signature Resize 10 to 25 KB (140x60 px) - SignResize',
    metaDescription: 'Resize signature for Odisha Public Service Commission (OPSC OAS, ASO). Format to 140x60 px (4x2 cm), 10 KB to 25 KB JPG.',
    keywords: 'opsc signature resize, opsc oas signature size 10 to 25 kb, odisha psc signature format, opsc aso signature resizer',
    h1: 'OPSC Signature Resize & Compressor (10 KB – 25 KB)',
    subheading: 'Standard 140×60 px format with strict 10 KB to 25 KB boundaries compliant with Odisha PSC online applications.',
    authority: 'Odisha Public Service Commission (OPSC)',
    targetExams: 'OPSC Odisha Civil Services (OAS, OPS), Assistant Section Officer (ASO), Medical Officers, Assistant Professor',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 25,
    recommendedKb: 18,
    dpi: 200,
    ink: 'Black Ink Ballpoint Pen Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'Signature must be candidate’s natural running hand signature in dark black ink. Must be under 25 KB.',
    tips: [
      'Use a dark black ballpoint pen on plain white paper.',
      'Keep the file between 10 KB and 25 KB.',
      'Avoid ruled lines or shadows across the text.'
    ],
    faqs: [
      {
        q: 'What is the signature file limit for OPSC OAS applications?',
        a: 'OPSC requires signature files to be between 10 KB and 25 KB in JPG format.'
      }
    ]
  },
  // 13. GPSC
  {
    slug: 'gpsc-signature-resize',
    presetId: 'gpsc-ojas',
    pageTitle: 'GPSC OJAS Signature Resize 5 to 20 KB (140x60 px) - SignResize',
    metaDescription: 'Resize signature for Gujarat PSC (GPSC Class 1 & 2, Talati) on OJAS portal. Format to 140x60 px (5x2 cm), strictly 5 to 20 KB JPG.',
    keywords: 'gpsc signature resize, ojas signature size 5 to 20 kb, gujarat psc signature format, ojas gujarat signature resizer',
    h1: 'GPSC OJAS Signature Resize & Compressor (5 KB – 20 KB)',
    subheading: 'Precise 5.0×2.0 cm (140×60 px) format strictly between 5 KB and 20 KB for the Gujarat OJAS recruitment portal.',
    authority: 'Gujarat Public Service Commission (GPSC / OJAS)',
    targetExams: 'GPSC Gujarat Administrative Service Class 1 & 2, Chief Officer, Mamlatdar, State Tax Inspector (STI), DYSO',
    widthPx: 140,
    heightPx: 60,
    widthCm: 5.0,
    heightCm: 2.0,
    minKb: 5,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ink Ballpoint Pen Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'The OJAS portal strictly rejects signature files over 20 KB. Signatures must be in black ink on white paper.',
    tips: [
      'Sign with a black ballpoint pen on white unruled paper.',
      'Ensure the final file is strictly below 20.0 KB and above 5.0 KB.',
      'Crop tight around the signature without borders.'
    ],
    faqs: [
      {
        q: 'What is the maximum file size for GPSC OJAS signature upload?',
        a: 'The OJAS portal enforces a strict maximum file size of 20 KB in JPG format for signatures.'
      }
    ]
  },
  // 14. HPSC & PPSC
  {
    slug: 'hpsc-ppsc-signature-resize',
    presetId: 'hpsc-ppsc',
    pageTitle: 'HPSC & PPSC Signature Resize 10 to 20 KB - SignResize',
    metaDescription: 'Resize signature for Haryana PSC (HCS) & Punjab PSC (PCS). Format to 140x60 px (3.5x1.5 cm), 10 KB to 20 KB JPG in black ink.',
    keywords: 'hpsc signature resize, ppsc signature resize, haryana hcs signature size 10 to 20 kb, punjab psc signature format, hpsc ppsc resizer',
    h1: 'HPSC & PPSC Signature Resize (10 KB – 20 KB)',
    subheading: 'Exact 3.5×1.5 cm (140×60 px) format with strict 10 KB to 20 KB limits for Haryana and Punjab Civil Services.',
    authority: 'Haryana (HPSC) & Punjab (PPSC) Public Service Commissions',
    targetExams: 'HPSC HCS (Ex. Br.), PPSC Punjab Civil Services (PCS), Assistant Professor, Veterinary Surgeon, ADO',
    widthPx: 140,
    heightPx: 60,
    widthCm: 3.5,
    heightCm: 1.5,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ink Ballpoint Pen Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'Both HPSC and PPSC mandate black ink signatures strictly between 10 KB and 20 KB in running handwriting.',
    tips: [
      'Use a fresh black ballpoint pen on clean white unruled paper.',
      'Ensure file size displays between 10.0 KB and 19.9 KB before uploading.',
      'Never use all-caps signatures.'
    ],
    faqs: [
      {
        q: 'What is the signature requirement for HPSC and PPSC?',
        a: 'Dimensions are 140 × 60 pixels (3.5 × 1.5 cm) and file size must be strictly between 10 KB and 20 KB in JPG format.'
      }
    ]
  },
  // 15. AFCAT
  {
    slug: 'afcat-signature-resize',
    presetId: 'afcat-iaf',
    relatedTools: ['afcat-photo-signature-resize', 'afcat-photo-resize', 'nda-signature-resize', 'cds-signature-resize', 'photo-resizer'],
    pageTitle: 'AFCAT Signature Resize 80 to 150 KB — AFCAT 01/2027 | SignResize',
    metaDescription: 'Resize signature for AFCAT 01/2027 online. Strictly 80 KB to 150 KB JPG in black ink on white paper per Para 7.3 (save as Signature.jpg). 100% private.',
    keywords: 'afcat signature resize, afcat signature size 80 to 150 kb, afcat 01/2027 signature format, iaf afcat edcil signature resizer, afcat signature.jpg',
    h1: 'AFCAT Signature Resize & Compressor (80 KB – 150 KB)',
    subheading: 'AFCAT 01/2027 (Para 7.3): Black ink pen on white paper, scan the signature area only, JPG/JPEG strictly 80–150 KB (target ~115 KB). AFCAT specifies no pixel size — save as Signature.jpg.',
    authority: 'Indian Air Force (afcat.edcil.co.in)',
    targetExams: 'AFCAT 01/2027 Flying Branch, Ground Duty (Technical & Non-Technical), Meteorology Branch',
    widthPx: 800,
    heightPx: 320,
    minKb: 80,
    maxKb: 150,
    recommendedKb: 115,
    dpi: 200,
    pixelNote: 'Tool canvas (IAF specifies no pixel/cm dimensions — file size and format only)',
    ink: 'Black Ink Pen on White Paper',
    aspectRatioLabel: 'Not specified by IAF — file size (80–150 KB) and JPG format only',
    guidanceLabel: 'Closed · Applications closed 18 Dec 2026 · Exam 31 Jan 2027',
    datesStrip: 'Closed · Applications closed 18 Dec 2026 (23:30 IST) · Exam 31 Jan 2027 · Tool stays live for next AFCAT cycle (80–150 KB JPG).',
    verifiedOn: '2026-12-29',
    sources: [{ label: 'AFCAT 01/2027 Official Notification (Para 7.3 & Para 7.9 — afcat.edcil.co.in)', url: 'https://afcat.edcil.co.in/' }],
    strictNotice: 'A signature under 80 KB is rejected by the AFCAT portal. Do not over-compress. Sign only by the applicant in black ink on white paper, scan the signature area only, and save as Signature.jpg. Need the photo and thumb impression too? Use our AFCAT 3-in-1 page (/afcat-photo-signature-resize/).',
    tips: [
      'Sign on white paper with a black ink pen and scan the signature area only (not the entire page).',
      'Keep the JPG file size strictly between 80 KB and 150 KB (target ~115 KB) — files under 80 KB are refused.',
      'Save the final file as Signature.jpg before uploading on afcat.edcil.co.in.'
    ],
    faqs: [
      {
        q: 'What is the official AFCAT 01/2027 signature size limit?',
        a: 'Per Para 7.3 & Para 7.9 of the AFCAT 01/2027 notification, the signature must be 80 KB to 150 KB in JPG/JPEG format (no pixel or cm dimensions are specified by IAF).'
      },
      {
        q: 'What happens if my signature is below 80 KB?',
        a: 'It is rejected by the AFCAT portal. Unlike exams that only set a maximum cap, AFCAT enforces an 80 KB minimum floor. This tool brings small files up into the 80–150 KB band.'
      },
      {
        q: 'What should the AFCAT signature file be named?',
        a: 'Save the signature file as Signature.jpg (or .jpeg), as printed in Para 7.3 of the AFCAT 01/2027 notification.'
      },
      {
        q: 'Can I use blue pen for AFCAT signature?',
        a: 'No. AFCAT notifications strictly mandate signing with a black ink pen on plain white paper.'
      },
      {
        q: 'Need the AFCAT photo and thumb impression too?',
        a: 'Use our combined AFCAT 3-in-1 page at /afcat-photo-signature-resize/ to prepare Passport Photograph.jpg (100–200 KB), Signature.jpg (80–150 KB), and Thumb Impression.jpg (50–100 KB).'
      }
    ]
  },
  // 16. CAPF
  {
    slug: 'capf-signature-resize',
    presetId: 'capf-ac',
    pageTitle: 'CAPF (AC) Signature Resize 20 to 300 KB (350x350 px) - SignResize',
    metaDescription: 'Resize signature for UPSC CAPF (Assistant Commandants - BSF, CRPF, CISF, ITBP, SSB). Format to 350x350 px square, 20 KB to 300 KB JPG.',
    keywords: 'capf signature resize, upsc capf signature size 20 to 300 kb, capf ac signature format, bsf crpf cisf signature resizer',
    h1: 'CAPF (AC) Signature Resize & Cropper (20 KB – 300 KB)',
    subheading: 'Square 1:1 ratio (350×350 px) with 20 KB to 300 KB file bounds compliant with UPSC OTR and CAPF (AC) registration.',
    authority: 'Union Public Service Commission (UPSC)',
    targetExams: 'UPSC CAPF (Assistant Commandants) in BSF, CRPF, CISF, ITBP, and SSB',
    widthPx: 350,
    heightPx: 350,
    widthCm: 3.5,
    heightCm: 3.5,
    minKb: 20,
    maxKb: 300,
    recommendedKb: 50,
    dpi: 200,
    ink: 'Black Ballpoint Pen Only',
    aspectRatioLabel: '1:1 Square (350×350 px)',
    strictNotice: 'Follows standard UPSC OTR specifications: 1:1 square aspect ratio (minimum 350×350 px) and 20 KB to 300 KB file size.',
    tips: [
      'Lock aspect ratio to 1:1 square.',
      'Black ink pen on white paper is mandatory.',
      'Aim for 40–80 KB for optimal clarity on the physical admit card.'
    ],
    faqs: [
      {
        q: 'What is the signature requirement for CAPF (AC)?',
        a: 'CAPF (AC) is conducted by UPSC and requires a square 1:1 signature (minimum 350 × 350 pixels) between 20 KB and 300 KB in JPG format.'
      }
    ]
  },
  // 17. Indian Coast Guard
  {
    slug: 'indian-coast-guard-signature-resize',
    presetId: 'indian-coast-guard',
    pageTitle: 'Indian Coast Guard Signature Resize 10 to 50 KB - SignResize',
    metaDescription: 'Resize signature for Indian Coast Guard (Navik GD, Navik DB, Yantrik). Format to 140x60 px (4x2 cm), 10 KB to 50 KB JPG. Fast & private.',
    keywords: 'coast guard signature resize, indian coast guard signature size 10 to 50 kb, navik gd signature format, join indian coast guard signature resizer',
    h1: 'Indian Coast Guard Signature Resize (10 KB – 50 KB)',
    subheading: 'Standard 140×60 px format with 10 KB to 50 KB file boundaries for Join Indian Coast Guard recruitment portal.',
    authority: 'Indian Coast Guard (Ministry of Defence)',
    targetExams: 'Navik (General Duty), Navik (Domestic Branch), Yantrik (Mechanical, Electrical, Electronics)',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 50,
    recommendedKb: 25,
    dpi: 200,
    ink: 'Black or Dark Blue Ink',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'Signatures must be in running handwriting on white paper. Capital letters are strictly disqualified. Save file as Signature.jpg.',
    verifiedOn: '2026-10-18',
    guidanceLabel: 'Join Indian Coast Guard (CGEPT) Official Guidance',
    sources: [
      { label: 'Join Indian Coast Guard Official Portal (joinindiancoastguard.cdac.in)', url: 'https://joinindiancoastguard.cdac.in/' },
      { label: 'CGEPT Detailed Advertisement & Document Upload Guidelines (Clause aa)', url: 'https://joinindiancoastguard.cdac.in/cgept/' },
      { label: 'Ministry of Defence, Government of India (MoD)', url: 'https://mod.gov.in/' }
    ],
    tips: [
      'Sign with a black or dark blue pen in running handwriting on unruled white paper.',
      'Keep signature file size strictly between 10 KB and 50 KB in JPG format (recommended: 25 KB).',
      'Mandatory File Naming: Save signature as Signature.jpg, chalkboard slate photo as Passport_Photograph.jpg, and left thumb impression as Thumb_Impression.jpg.',
      'For Slate Photo: Take a recent color photo holding a black chalkboard/slate in front of chest with your Full Name and Date of Photograph (DD-MM-YYYY) written in white chalk (10–50 KB).',
      'For Left Thumb Impression (LTI): Stamped with black or blue ink on white paper, smudge-free ridges (10–50 KB).',
      'For Certificates & Marksheets: Scanned from ORIGINAL documents only, strictly between 50 KB and 150 KB in JPG/JPEG.'
    ],
    faqs: [
      {
        q: 'What is the signature size for Coast Guard Navik & Yantrik recruitment?',
        a: 'The Indian Coast Guard (CGEPT) portal accepts signature images between 10 KB and 50 KB in JPG/JPEG format, formatted to 140×60 px (~4×2 cm) in running handwriting.'
      },
      {
        q: 'What is the mandatory file naming rule on the Join Indian Coast Guard portal?',
        a: 'The portal requires strict file names: Signature.jpg for signature, Passport_Photograph.jpg for chalkboard slate photo, and Thumb_Impression.jpg for left thumb impression. Generic names with spaces or special characters can cause upload failures.'
      },
      {
        q: 'What is the chalkboard slate photograph requirement for Coast Guard?',
        a: 'Candidates must take a passport-size photo holding a black chalkboard/slate in front of their chest with their Full Name and Date of Photo capture written clearly in white chalk. Both ears must be visible with no spectacles or caps.'
      },
      {
        q: 'What are the specifications for Coast Guard Left Thumb Impression (LTI)?',
        a: 'Left-hand thumb impression must be stamped in blue or black ink on unruled white paper, sized strictly between 10 KB and 50 KB in JPG (recommended 240×240 px, 1:1 ratio) with clear ridge patterns.'
      },
      {
        q: 'What is the file size limit for Coast Guard scanned documents and marksheets?',
        a: 'All educational marksheets (10th, 12th, Engineering Diploma), category certificates, and photo ID proofs must be scanned from ORIGINAL documents and compressed between 50 KB and 150 KB in JPG/JPEG format.'
      }
    ]
  },
  // 17a-1. UPSC NDA I 2027 Signature
  {
    slug: 'nda-signature-resize',
    presetId: 'nda-signature',
    pageTitle: 'NDA I 2027 Signature Resize 20–100 KB (Triple Sign, 394 Posts) — SignResize',
    metaDescription: 'UPSC NDA & NA (I) 2027 (Notice 3/2027-NDA-I, 394 posts, closed 22 Dec 2026 6 PM; exam 11 Apr 2027): resize triple black-ink vertical signature to 20–100 KB JPG (350–500 px), saved as signature.jpg for upsconline.nic.in.',
    keywords: 'nda signature resize, nda 2027 signature size, upsc nda signature resize 20 to 100 kb, nda triple signature upload, upsc nda 1 2027 394 posts, upsconline nda signature.jpg id_card.jpg',
    h1: 'UPSC NDA I 2027 Signature Resizer (20–100 KB)',
    datesStrip: 'Closed · NDA & NA (I) 2027 (Notice 3/2027-NDA-I · 394 Posts) · Applications closed 22 Dec 2026, 6:00 PM · Exam 11 Apr 2027',
    subheading: 'UPSC portal spec: 20–100 KB JPG/JPEG, 350–500 px (the tool uses a 400×400 px square canvas inside that range), per the upsconline.nic.in CAF signature instructions (triple black-ink vertical sheet). Save file as signature.jpg (also prepare photo.jpg and id_card.jpg at 20–200 KB).',
    guidanceLabel: 'Notice 3/2027-NDA-I · 394 Posts',
    verifiedOn: '2026-12-22',
    hidePhysicalSize: true,
    pixelNote: '400×400 px sits cleanly inside UPSC’s required 350–500 px signature width/height bounds.',
    fileSizeNote: 'Preset bounds 20–100 KB (~45 KB target) match UPSC’s portal rule ("Allowed Signature size: 20 KB to 100 KB"). Name the exported file signature.jpg.',
    sources: [
      { label: 'UPSC Online Application Portal Instructions (upsconline.nic.in) · Checked 2 Dec 2026', url: 'https://upsconline.nic.in/' },
      { label: 'UPSC Annual Calendar 2027 (NDA & NA I Notification 2 Dec 2026, Exam 11 Apr 2027)', url: 'https://upsc.gov.in/content/annual-calendar-2027-0' }
    ],
    authority: 'Union Public Service Commission (UPSC)',
    targetExams: 'UPSC NDA & NA (I) & (II) 2027 — Army, Navy & Air Force Wings (Khadakwasla)',
    widthPx: 400,
    heightPx: 400,
    widthCm: 3.5,
    heightCm: 3.5,
    minKb: 20,
    maxKb: 100,
    recommendedKb: 45,
    dpi: 200,
    ink: 'Black Ink Pen on Plain White Unruled Paper',
    aspectRatioLabel: '1:1 Square (400×400 px · within 350–500 px)',
    strictNotice: 'UPSC upsconline.nic.in requires: (1) Triple signature in black ink on clean white unruled paper, 350–500 px, 20–100 KB JPG named signature.jpg; (2) Passport photo 20–200 KB JPG named photo.jpg (+ live capture); (3) Photo ID 20–200 KB JPG named id_card.jpg.',
    relatedTools: ['nda-photo-resize', 'cds-signature-resize', 'upsc-signature-resize'],
    tips: [
      'Name your uploaded files exactly as UPSC requires: signature.jpg for signature, photo.jpg for photograph, and id_card.jpg for Photo ID.',
      'Sign three times vertically (one below the other) in black ink running handwriting on clean unruled white paper (avoid ALL CAPITAL letters or pale gel/blue ink).',
      'Crop neatly into a square 1:1 frame (350–500 px; default 400×400 px keeps all three stacked signatures legible without distortion).',
      'Export as JPG/JPEG between 20 KB and 100 KB (~45 KB recommended) and also prepare your separate 20–200 KB photo (photo.jpg) and Photo ID (id_card.jpg).'
    ],
    faqs: [
      {
        q: 'What is the NDA signature size and exact file name for UPSC NDA I 2027?',
        a: 'UPSC’s portal instructions specify 20 KB to 100 KB JPG/JPEG with height and width between 350 and 500 pixels (SignResize outputs 400×400 px, ~45 KB). You must name the file signature.jpg (and photo.jpg / id_card.jpg for the other two uploads).'
      },
      {
        q: 'Does UPSC NDA require 3 signatures (triple signature) on one paper?',
        a: 'Yes, upsconline.nic.in CAF instructions require candidates to sign three times vertically (one below the other) in black ink on a single clean white sheet and scan/upload all three together as one JPG file named signature.jpg.'
      },
      {
        q: 'Does UPSC NDA also require a Photo ID upload?',
        a: 'Yes. Along with photo.jpg and signature.jpg, the form requires a JPG scan of your valid Photo ID between 20 KB and 200 KB, named id_card.jpg.'
      },
      {
        q: 'Can I use blue ink or capital letters for the NDA signature?',
        a: 'Use a dark black ink pen on unruled white paper in natural running handwriting. Capital/block-letter signatures or faint scans with paper shadows risk scrutiny rejection.'
      },
      {
        q: 'How many posts and applicants are in NDA I 2027?',
        a: 'Notice No. 3/2027-NDA-I notifies 394 provisional posts (370 Men + 24 Women across Army 208, Navy 42, Air Force 120, Naval Academy 24) for the 159th NDA & 121st INAC courses. Recent NDA cycles receive ~5–6 lakh applications; applications closed on 22 Dec 2026, 6:00 PM ahead of the 11 April 2027 exam.'
      },
      {
        q: 'यूपीएससी एनडीए I 2027 (NDA 394 पद) के लिए हस्ताक्षर का साइज क्या होना चाहिए?',
        a: 'upsconline.nic.in पर सफेद बिना लाइन वाले कागज पर काले पेन से ऊपर-नीचे 3 बार हस्ताक्षर करके एक ही फोटो में signature.jpg नाम से सेव करें (350–500 पिक्सल, 20 KB से 100 KB JPG)।'
      }
    ]
  },
  // 17a-2. UPSC NDA I 2027 Photo
  {
    slug: 'nda-photo-resize',
    presetId: 'nda-photo',
    pageTitle: 'NDA I 2027 Photo Resize 20–200 KB (394 Posts, White BG) — SignResize',
    metaDescription: 'UPSC NDA & NA (I) 2027 (Notice 3/2027-NDA-I, 394 posts, closed 22 Dec 2026 6 PM; exam 11 Apr 2027): resize passport photo (20–200 KB JPG, ≥75% face, white BG, photo.jpg) + Live Photo Capture & id_card.jpg guide.',
    keywords: 'nda photo resize, upsc nda photo size 20 to 200 kb, nda 2027 passport photo 350x350 1000x1000, upsc nda 1 2027 394 posts, nda photo white background, nda photo.jpg id_card.jpg',
    h1: 'UPSC NDA I 2027 Photo Resizer (20–200 KB)',
    datesStrip: 'Closed · NDA & NA (I) 2027 (Notice 3/2027-NDA-I · 394 Posts) · Applications closed 22 Dec 2026, 6:00 PM · Exam 11 Apr 2027',
    subheading: 'Confirmed portal spec (20–200 KB JPG/JPEG, white background, face ≥75% of frame; 400×400 px canvas inside 350×350–1000×1000 px framing guides) for upsconline.nic.in upload alongside mandatory live photo capture. Save file as photo.jpg.',
    guidanceLabel: 'Notice 3/2027-NDA-I · 394 Posts',
    verifiedOn: '2026-12-22',
    hidePhysicalSize: true,
    pixelNote: 'UPSC publishes no strict fixed pixel requirement for photo.jpg (popular framing guides recommend 350×350 to 1000×1000 px; 400×400 px frames ≥75% face coverage cleanly).',
    fileSizeNote: 'Preset bounds 20–200 KB (~60 KB target) match UPSC’s portal rule. Name the exported photo file photo.jpg (and your Photo ID scan id_card.jpg, also 20–200 KB).',
    sources: [
      { label: 'UPSC Online Application Portal Instructions (upsconline.nic.in) · Checked 2 Dec 2026', url: 'https://upsconline.nic.in/' },
      { label: 'UPSC Annual Calendar 2027 (NDA & NA I Notification 2 Dec 2026, Exam 11 Apr 2027)', url: 'https://upsc.gov.in/content/annual-calendar-2027-0' }
    ],
    authority: 'Union Public Service Commission (UPSC)',
    targetExams: 'UPSC NDA & NA (I) & (II) 2027 — Army, Navy & Air Force Wings',
    widthPx: 400,
    heightPx: 400,
    widthCm: 3.5,
    heightCm: 3.5,
    minKb: 20,
    maxKb: 200,
    recommendedKb: 60,
    dpi: 200,
    ink: 'Plain White Background (Colour)',
    aspectRatioLabel: '1:1 Square (400×400 px tool canvas)',
    strictNotice: 'UPSC requires exact file names: photo.jpg (20–200 KB JPG, white background, ≥75% face coverage + live capture on portal), signature.jpg (20–100 KB JPG, 350–500 px), and id_card.jpg (Photo ID scan, 20–200 KB JPG).',
    relatedTools: ['nda-signature-resize', 'cds-photo-resize', 'upsc-photo-resize', 'photo-resizer'],
    tips: [
      'Name your uploaded files exactly as UPSC requires: photo.jpg for photograph, signature.jpg for signature, and id_card.jpg for Photo ID (also 20–200 KB JPG).',
      'Ensure your face covers at least three-quarters (≥75%) of the frame against a plain white background with eyes open and both ears visible.',
      'Complete the separate Live Photo Capture step on upsconline.nic.in — the portal photographs you live and matches it against your uploaded photo.jpg.',
      'If your form prompt asks for Name & Date on the uploaded photo, enable the optional Name & Date strip toggle in the editor above.'
    ],
    faqs: [
      {
        q: 'What is the photo size and exact file name for UPSC NDA I 2027?',
        a: 'UPSC requires a colour JPG/JPEG between 20 KB and 200 KB on a plain white background with your face covering at least three-quarters (75%) of the frame (no pixel size is mandated for the photo; SignResize uses 400×400 px). Name the file photo.jpg.'
      },
      {
        q: 'Does UPSC NDA also require a Photo ID upload (id_card.jpg)?',
        a: 'Yes. In addition to photo.jpg (20–200 KB) and signature.jpg (20–100 KB), the NDA form requires a JPG scan of your Photo ID between 20 KB and 200 KB named id_card.jpg.'
      },
      {
        q: 'Does NDA 2027 require Live Photo Capture on the portal?',
        a: 'Yes. UPSC photographs the candidate live via webcam or QR code in the form and matches it against photo.jpg. Keep the same clean appearance and lighting for both.'
      },
      {
        q: 'What is the last date and total vacancies for NDA I 2027?',
        a: 'Applications under Notice No. 3/2027-NDA-I (394 provisional posts: Army 208, Navy 42, Air Force 120, INA 24; 370 Men + 24 Women) closed on 22 December 2026 at 6:00 PM on upsconline.nic.in, ahead of the 11 April 2027 exam (~5–6 lakh applicants last cycles).'
      },
      {
        q: 'यूपीएससी एनडीए I 2027 (NDA 394 पद) के लिए फोटो, लाइव फोटो और ID कार्ड का साइज क्या है?',
        a: 'आवेदन में photo.jpg (20–200 KB JPG, सफेद बैकग्राउंड, चेहरा कम से कम 75%), signature.jpg (20–100 KB, काले पेन से ऊपर-नीचे 3 हस्ताक्षर) और id_card.jpg (20–200 KB JPG) अपलोड करने होंगे, साथ ही फॉर्म में लाइव वेबकैम/QR फोटो भी अनिवार्य है।'
      }
    ]
  },
  // 17a-3. UPSC CDS I 2027 Signature
  {
    slug: 'cds-signature-resize',
    presetId: 'cds-signature',
    pageTitle: 'CDS I 2027 Signature Resize 20–100 KB (Triple Sign, 451 Posts) — SignResize',
    metaDescription: 'UPSC CDS (I) 2027 (Notice 4/2027-CDS-I, 451 posts across IMA, INA, AFA & OTA, closed 22 Dec 2026 6 PM; exam 11 Apr 2027): resize triple black-ink vertical signature to 20–100 KB JPG (350–500 px), saved as signature.jpg.',
    keywords: 'cds signature resize, cds 2027 signature size, upsc cds signature resize 20 to 100 kb, cds triple signature upload, upsc cds 1 2027 451 posts, ima ina afa ota signature.jpg id_card.jpg',
    h1: 'UPSC CDS I 2027 Signature Resizer (20–100 KB)',
    datesStrip: 'Closed · CDS (I) 2027 (Notice 4/2027-CDS-I · 451 Posts) · Applications closed 22 Dec 2026, 6:00 PM · Exam 11 Apr 2027',
    subheading: 'Verified against CDS (I) 2027 Notification (Notif-CDSE-I-27-Engl, NOTE 3 & NOTE 4) and upsconline.nic.in "Photos and Signature" rules: 3 stacked black-ink signatures, 350–500 px (400×400 px canvas), 20–100 KB JPG named signature.jpg.',
    guidanceLabel: 'Notice 4/2027-CDS-I · 451 Posts',
    verifiedOn: '2026-12-22',
    hidePhysicalSize: true,
    pixelNote: 'Notif-CDSE-I-27-Engl NOTE 4 defers pixel & KB bounds to upsconline.nic.in "Photos and Signature" rules (350–500 px square for signature; 400×400 px sits inside this band).',
    fileSizeNote: 'Notif-CDSE-I-27-Engl states no KB cap directly (NOTE 4 points to upsconline portal instructions: 20–100 KB JPG, ~45 KB target). Name the file signature.jpg.',
    sources: [
      { label: 'UPSC CDS (I) 2027 Notification (Notif-CDSE-I-27-Engl · NOTE 2, 3, 4)', url: 'https://upsc.gov.in/' },
      { label: 'UPSC Online Application Portal "Photos and Signature" Instructions (upsconline.nic.in)', url: 'https://upsconline.nic.in/' }
    ],
    authority: 'Union Public Service Commission (UPSC)',
    targetExams: 'UPSC CDS (I) & (II) 2027 — IMA Dehradun, INA Ezhimala, AFA Dundigal, OTA Chennai',
    widthPx: 400,
    heightPx: 400,
    widthCm: 3.5,
    heightCm: 3.5,
    minKb: 20,
    maxKb: 100,
    recommendedKb: 45,
    dpi: 200,
    ink: 'Black Ink Pen on Plain White Unruled Paper',
    aspectRatioLabel: '1:1 Square (400×400 px · within 350–500 px)',
    strictNotice: 'UPSC upsconline.nic.in requires: (1) Triple signature in black ink on clean white unruled paper, 350–500 px, 20–100 KB JPG named signature.jpg; (2) Passport photo 20–200 KB JPG named photo.jpg (+ live capture); (3) Photo ID 20–200 KB JPG named id_card.jpg.',
    relatedTools: ['cds-photo-resize', 'nda-signature-resize', 'upsc-signature-resize'],
    tips: [
      'Name your uploaded files exactly as UPSC requires: signature.jpg for signature, photo.jpg for photograph, and id_card.jpg for Photo ID.',
      'Sign three times vertically (one below the other) in dark black ink on plain unruled white paper (avoid block capital letters or blue/faint ink).',
      'Crop neatly into the 1:1 square frame (350–500 px; default 400×400 px keeps stacked strokes legible).',
      'Export JPG/JPEG between 20 KB and 100 KB (~45 KB target) and prepare your separate 20–200 KB CDS photo (photo.jpg) and Photo ID (id_card.jpg).'
    ],
    faqs: [
      {
        q: 'What is the signature size and exact file name for UPSC CDS I 2027?',
        a: 'UPSC’s portal instructions specify 20 KB to 100 KB JPG/JPEG with height and width between 350 and 500 pixels (SignResize outputs 400×400 px, ~45 KB). Name the uploaded file signature.jpg (and photo.jpg / id_card.jpg for the other two uploads).'
      },
      {
        q: 'Does UPSC CDS require 3 vertical signatures on one sheet?',
        a: 'Yes, upsconline.nic.in Common Application Form instructions require candidates to sign three times vertically on plain white paper and upload one combined JPG image named signature.jpg.'
      },
      {
        q: 'Does UPSC CDS also require a Photo ID upload (id_card.jpg)?',
        a: 'Yes. Along with photo.jpg and signature.jpg, the form requires a JPG scan of your valid Photo ID between 20 KB and 200 KB named id_card.jpg.'
      },
      {
        q: 'How many vacancies and applicants are in UPSC CDS I 2027?',
        a: 'Notice No. 4/2027-CDS-I notifies 451 tentative posts across IMA (100), INA (26), AFA (32), OTA Men (275), and OTA Women (18). Recent CDS cycles receive ~3–4 lakh applications; online submission closed 22 December 2026 at 6:00 PM ahead of the 11 April 2027 exam.'
      },
      {
        q: 'यूपीएससी सीडीएस I 2027 (CDS 451 पद) के लिए हस्ताक्षर का साइज क्या होना चाहिए?',
        a: 'upsconline.nic.in पर सफेद बिना लाइन वाले कागज पर काले पेन से ऊपर-नीचे 3 बार हस्ताक्षर करके एक ही फोटो में signature.jpg नाम से सेव करें (350–500 पिक्सल, 20 KB से 100 KB JPG)।'
      }
    ]
  },
  // 17a-4. UPSC CDS I 2027 Photo
  {
    slug: 'cds-photo-resize',
    presetId: 'cds-photo',
    pageTitle: 'CDS I 2027 Photo Resize 20–200 KB (451 Posts, White BG) — SignResize',
    metaDescription: 'UPSC CDS (I) 2027 (Notice 4/2027-CDS-I, 451 posts for IMA, INA, AFA & OTA, closed 22 Dec 2026 6 PM; exam 11 Apr 2027): resize passport photo (20–200 KB JPG, ≥75% face, photo.jpg) + Live Photo & id_card.jpg guide.',
    keywords: 'cds photo resize, upsc cds photo size 20 to 200 kb, cds 2027 passport photo 350x350 1000x1000, upsc cds 1 2027 451 posts, ima ina afa ota photo resize, cds photo.jpg id_card.jpg',
    h1: 'UPSC CDS I 2027 Photo Resizer (20–200 KB)',
    datesStrip: 'Closed · CDS (I) 2027 (Notice 4/2027-CDS-I · 451 Posts) · Applications closed 22 Dec 2026, 6:00 PM · Exam 11 Apr 2027',
    subheading: 'Verified against CDS (I) 2027 Notification (Notif-CDSE-I-27-Engl, NOTE 2 & NOTE 4) and upsconline.nic.in "Photos and Signature" rules: 20–200 KB JPG, white background, ≥75% face (400×400 px canvas inside 350×350–1000×1000 px guides), plus live webcam/QR capture. Save as photo.jpg.',
    guidanceLabel: 'Notice 4/2027-CDS-I · 451 Posts',
    verifiedOn: '2026-12-22',
    hidePhysicalSize: true,
    pixelNote: 'Notif-CDSE-I-27-Engl NOTE 4 points to upsconline.nic.in instructions (no fixed photo pixels in PDF; framing guides cite 350×350 to 1000×1000 px, and 400×400 px frames ≥75% face cleanly).',
    fileSizeNote: 'Notif-CDSE-I-27-Engl states no KB cap directly (NOTE 4 points to upsconline portal instructions: 20–200 KB JPG, ~60 KB target). Name photo.jpg (and Photo ID id_card.jpg, 20–200 KB).',
    sources: [
      { label: 'UPSC CDS (I) 2027 Notification (Notif-CDSE-I-27-Engl · NOTE 2, 3, 4)', url: 'https://upsc.gov.in/' },
      { label: 'UPSC Online Application Portal "Photos and Signature" Instructions (upsconline.nic.in)', url: 'https://upsconline.nic.in/' }
    ],
    authority: 'Union Public Service Commission (UPSC)',
    targetExams: 'UPSC CDS (I) & (II) 2027 — IMA Dehradun, INA Ezhimala, AFA Dundigal, OTA Chennai',
    widthPx: 400,
    heightPx: 400,
    widthCm: 3.5,
    heightCm: 3.5,
    minKb: 20,
    maxKb: 200,
    recommendedKb: 60,
    dpi: 200,
    ink: 'Plain White Background (Colour)',
    aspectRatioLabel: '1:1 Square (400×400 px tool canvas)',
    strictNotice: 'UPSC requires exact file names: photo.jpg (20–200 KB JPG, white background, ≥75% face coverage + live capture on portal), signature.jpg (20–100 KB JPG, 350–500 px), and id_card.jpg (Photo ID scan, 20–200 KB JPG).',
    relatedTools: ['cds-signature-resize', 'nda-photo-resize', 'upsc-photo-resize', 'photo-resizer'],
    tips: [
      'Name your uploaded files exactly as UPSC requires: photo.jpg for photograph, signature.jpg for signature, and id_card.jpg for Photo ID (also 20–200 KB JPG).',
      'Frame your face to cover at least three-quarters (≥75%) of the photo against a plain white background with both ears visible.',
      'Complete the separate Live Photo Capture step on upsconline.nic.in — the portal photographs you live and matches it against your uploaded photo.jpg.',
      'Toggle the optional Name & Date strip only if your form prompt requests it below the photo.'
    ],
    faqs: [
      {
        q: 'What is the photo size and exact file name for UPSC CDS I 2027?',
        a: 'UPSC requires a colour JPG/JPEG between 20 KB and 200 KB on a plain white background with your face covering at least three-quarters (75%) of the frame (no pixel size is mandated for the photo; SignResize uses 400×400 px). Name the file photo.jpg.'
      },
      {
        q: 'Does UPSC CDS also require a Photo ID upload (id_card.jpg)?',
        a: 'Yes. Along with photo.jpg (20–200 KB) and signature.jpg (20–100 KB), the CDS form requires a JPG scan of your valid Photo ID between 20 KB and 200 KB named id_card.jpg.'
      },
      {
        q: 'Can I reuse the same resized photo for CDS IMA, INA, AFA, and OTA?',
        a: 'Yes — all four CDS academies share one common UPSC CDS application and identical upload rules on upsconline.nic.in.'
      },
      {
        q: 'What is the last date and total seats for CDS I 2027?',
        a: 'Applications under Notice No. 4/2027-CDS-I (451 provisional vacancies: IMA 100, INA 26, AFA 32, OTA Men 275, OTA Women 18) closed on 22 December 2026 at 6:00 PM on upsconline.nic.in ahead of the 11 April 2027 exam (~3–4 lakh applicants last cycles).'
      },
      {
        q: 'यूपीएससी सीडीएस I 2027 (CDS 451 पद) के लिए फोटो, लाइव फोटो और ID कार्ड का साइज क्या है?',
        a: 'आवेदन में photo.jpg (20–200 KB JPG, सफेद बैकग्राउंड, चेहरा ≥75%), signature.jpg (20–100 KB, काले पेन से ऊपर-नीचे 3 हस्ताक्षर) और id_card.jpg (20–200 KB JPG) अपलोड करने होंगे, साथ ही फॉर्म में लाइव वेबकैम/QR फोटो भी अनिवार्य है।'
      }
    ]
  },
  // 17b. NICL AO (Scale I)
  {
    slug: 'nicl-ao-signature-resize',
    presetId: 'nicl-ao',
    pageTitle: 'NICL AO & Assistant Signature, Photo & Declaration Resize - SignResize',
    metaDescription: 'Resize signature, passport photo, left thumb impression, and handwritten declaration for NICL Assistant & AO 2026. 100% compliant with official IBPS/NICL portal specs.',
    keywords: 'nicl assistant recruitment 2026, nicl assistant signature resize, nicl assistant photo resize, nicl assistant handwritten declaration resize, nicl ao signature resize, nicl ao photo resize, nicl assistant thumb impression size, national insurance assistant photo size',
    h1: 'NICL AO & Assistant Signature, Photo & Declaration Resizer',
    subheading: 'Official 140×60 px signature (10–20 KB), 200×230 px photo (20–50 KB), 240×240 px thumb (20–50 KB), and 800×400 px handwritten declaration (50–100 KB) for National Insurance Company Limited (NICL Assistant & AO) recruitment.',
    authority: 'National Insurance Company Limited (NICL / IBPS)',
    targetExams: 'NICL Assistant (Class III), NICL AO (Scale I Generalist & Specialists), NIACL AO, UIIC Assistant, OICL AO, LIC Assistant',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ballpoint Ink Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'Signatures and Handwritten Declarations in CAPITAL / BLOCK LETTERS will be rejected by the NICL / IBPS online scrutiny system. Both must be in candidate\'s own natural running handwriting in black ink.',
    verifiedOn: '2026-10-16',
    guidanceLabel: 'NICL AO (IBPS Portal) Official Upload Guidance',
    sources: [
      { label: 'NICL AO Official Online Application Portal (ibpsreg.ibps.in/niiclsep26/)', url: 'https://ibpsreg.ibps.in/niiclsep26/' },
      { label: 'National Insurance Company Limited Official Portal (nationalinsurance.nic.co.in)', url: 'https://nationalinsurance.nic.co.in/' }
    ],
    relatedTools: ['ibps-handwritten-declaration-resize', 'ibps-thumb-impression-resize', 'photo-resizer', 'document-resizer', 'resize-signature-to-10kb-20kb'],
    tips: [
      'Sign with a black ballpoint pen on plain white paper in running handwriting (never use capital letters).',
      'For Passport Photograph: 200×230 pixels, 20 KB to 50 KB JPG with a plain light or white background.',
      'For Left Thumb Impression (LTI): 240×240 pixels (3×3 cm), 20 KB to 50 KB JPG stamped with black or blue ink pad.',
      'For Handwritten Declaration: Write the exact IBPS/NICL declaration text in black ink on white paper, sized strictly between 50 KB and 100 KB JPG (800×400 pixels). Declarations in capital letters or typed font are disqualified.'
    ],
    faqs: [
      {
        q: 'What is the exact signature size for NICL AO recruitment?',
        a: 'The NICL AO portal mandates a signature between 10 KB and 20 KB in JPG format, with pixel dimensions of 140×60 px (4×2 cm) signed in black ink. Capital letters are strictly rejected.'
      },
      {
        q: 'What is the required wording for NICL AO Handwritten Declaration?',
        a: 'The official text is: "I, _______ (Name of the candidate), hereby declare that all the information submitted by me in the application form is correct, true and valid. I will present the supporting documents as and when required." It must be written by hand in black ink (no block letters) and sized between 50 KB and 100 KB.'
      },
      {
        q: 'What are the photo dimensions and file size for NICL AO 2026?',
        a: 'NICL AO requires a recent color passport photograph of 200×230 pixels (3.5×4.5 cm) with a file size between 20 KB and 50 KB in JPG format against a light/white background.'
      },
      {
        q: 'What is the Left Thumb Impression specification for NICL AO?',
        a: 'The left thumb impression must be stamped in black or blue ink on white paper, sized 240×240 pixels (3×3 cm) with a file size of 20 KB to 50 KB in JPG format.'
      }
    ]
  },
  // 18. Agniveer
  {
    slug: 'agniveer-signature-resize',
    presetId: 'agniveer-recruitment',
    pageTitle: 'Agniveer Signature Resize 5 to 20 KB (Army, Navy, Air Force) - SignResize',
    metaDescription: 'Resize signature for Agniveer Recruitment (Join Indian Army, Navy, Air Force Agnipath). Format to 160x100 px (4.5x3 cm), strictly 5 to 20 KB JPG.',
    keywords: 'agniveer signature resize, join indian army signature size 5 to 20 kb, agnipath signature format, agniveer vayu signature resize, agniveer navy signature upload',
    h1: 'Agniveer Recruitment Signature Resize (5 KB – 20 KB)',
    subheading: 'Official 4.5×3.0 cm (160×100 px) format with strict 5 KB to 20 KB limits compliant with Join Indian Army & Agnipath portals.',
    authority: 'Ministry of Defence (Join Indian Army / Agnipath)',
    targetExams: 'Agniveer General Duty (GD), Agniveer Technical, Agniveer Clerk / Store Keeper, Agniveer Tradesmen, Agniveervayu, Agniveer Navy SSR / MR',
    widthPx: 160,
    heightPx: 100,
    widthCm: 4.5,
    heightCm: 3.0,
    minKb: 5,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ink Ballpoint Pen Only',
    aspectRatioLabel: '16:10 (~160×100 px)',
    strictNotice: 'Join Indian Army portal strictly enforces file size between 5.0 KB and 20.0 KB in JPG format. Files outside this range cause instant upload rejection.',
    tips: [
      'Sign in dark black ink on plain white unruled paper.',
      'Ensure the final file displays between 5.0 KB and 19.9 KB.',
      'Crop cleanly around your signature so lines remain thick and legible.'
    ],
    faqs: [
      {
        q: 'What is the signature size for Join Indian Army Agniveer registration?',
        a: 'The Join Indian Army portal requires a signature image between 5 KB and 20 KB in JPG/JPEG format, with dimensions around 160 × 100 pixels.'
      },
      {
        q: 'Can I upload a signature with blue ink for Agniveer recruitment?',
        a: 'Army recruiting guidelines mandate signing with a black ballpoint pen on plain white unruled paper for high scanner contrast.'
      }
    ]
  },
  // 19. CTET
  {
    slug: 'ctet-signature-resize',
    presetId: 'ctet-exam',
    pageTitle: 'CTET Signature Resize 4 to 30 KB (3.5x1.5 cm) Online - SignResize',
    metaDescription: 'Resize signature for CTET (Central Teacher Eligibility Test - CBSE). Format to 140x60 px (3.5x1.5 cm), strictly 4 KB to 30 KB JPG in black ink.',
    keywords: 'ctet signature resize, ctet signature size 4 to 30 kb, cbse ctet signature format, ctet 2026 signature resizer, teacher eligibility test signature upload',
    h1: 'CTET Signature Resize & Compressor (4 KB – 30 KB)',
    subheading: 'Official 3.5×1.5 cm (140×60 px) specifications with strict 4 KB to 30 KB file bounds compliant with CBSE CTET online applications.',
    authority: 'Central Board of Secondary Education (CBSE)',
    targetExams: 'CTET Paper 1 (Class I to V), CTET Paper 2 (Class VI to VIII), KVS / NVS Teacher Recruitment Eligibility',
    widthPx: 140,
    heightPx: 60,
    widthCm: 3.5,
    heightCm: 1.5,
    minKb: 4,
    maxKb: 30,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ballpoint Pen Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'CBSE guidelines declare that signatures in CAPITAL / BLOCK LETTERS will be rejected. Signatures must be in running natural handwriting.',
    relatedTools: ['ctet-photo-resize', 'state-tet-signature-resize', 'photo-resizer'],
    tips: [
      'Sign with a black ballpoint pen on spotless white paper.',
      'Strictly maintain file size between 4.0 KB and 30.0 KB.',
      'Crop tight around text so signature fills 75% of the frame.'
    ],
    faqs: [
      {
        q: 'What is the signature requirement for CTET 2026?',
        a: 'CBSE CTET specifies dimensions of 3.5 cm width by 1.5 cm height (~140 × 60 pixels) and a file size strictly between 4 KB and 30 KB in JPG format.'
      },
      {
        q: 'Does CTET accept blue ink signatures?',
        a: 'CBSE instructions strongly recommend signing with a black ink ballpoint pen to prevent scanning rejection.'
      }
    ]
  },
  // 20. State TETs
  {
    slug: 'state-tet-signature-resize',
    presetId: 'state-tet',
    pageTitle: 'State TET Signature Resize 10 to 50 KB (UPTET, MAHATET, REET) - SignResize',
    metaDescription: 'Resize signature for State Teacher Eligibility Tests (UPTET, MAHATET, REET, KTET, TNTET). Format to 140x60 px (3.5x1.5 cm), 10 KB to 50 KB JPG.',
    keywords: 'state tet signature resize, uptet signature size, mahatet signature format, reet signature resize 10 to 50 kb, ktet signature resizer',
    h1: 'State TET Signature Resize (UPTET, MAHATET, REET, KTET)',
    subheading: 'Universal 3.5×1.5 cm (140×60 px) format with 10 KB to 50 KB bounds for state-level teacher eligibility tests nationwide.',
    authority: 'State Education & Examination Regulatory Boards',
    targetExams: 'UPTET (UP), MAHATET (Maharashtra), REET (Rajasthan), KTET (Kerala), TNTET (Tamil Nadu), HTET (Haryana), OTET (Odisha)',
    widthPx: 140,
    heightPx: 60,
    widthCm: 3.5,
    heightCm: 1.5,
    minKb: 10,
    maxKb: 50,
    recommendedKb: 20,
    dpi: 200,
    ink: 'Black Ballpoint Pen Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'Must be candidate’s natural running cursive handwriting on white paper. Keep file size between 10 KB and 50 KB.',
    tips: [
      'Draw signature in dark black ink on unruled white paper.',
      'Target between 15 KB and 30 KB to satisfy all state TET portals.',
      'Check that the text remains crisp and legible.'
    ],
    faqs: [
      {
        q: 'What is the signature format for REET and UPTET?',
        a: 'Standard dimensions are 3.5 cm × 1.5 cm (140 × 60 px) with file size between 10 KB and 50 KB in JPG format.'
      }
    ]
  },
  // 21. UGC-NET
  {
    slug: 'ugc-net-signature-resize',
    presetId: 'ugc-net-csir',
    pageTitle: 'UGC-NET & CSIR NET Signature Resize 4 to 30 KB - SignResize',
    metaDescription: 'Resize signature for UGC-NET and CSIR UGC-NET (NTA). Format to 140x60 px (3.5x1.5 cm), 4 KB to 30 KB JPG in running black ink.',
    keywords: 'ugc net signature resize, csir net signature size 4 to 30 kb, nta ugc net signature format, jrf signature upload, assistant professor signature resizer',
    h1: 'UGC-NET & CSIR NET Signature Resize (4 KB – 30 KB)',
    subheading: 'Strict 4 KB to 30 KB file bounds and 3.5×1.5 cm (140×60 px) format compliant with National Testing Agency UGC-NET portals.',
    authority: 'National Testing Agency (NTA)',
    targetExams: 'UGC-NET (for JRF & Assistant Professorship), CSIR UGC-NET (Chemical, Earth, Life, Mathematical & Physical Sciences)',
    widthPx: 140,
    heightPx: 60,
    widthCm: 3.5,
    heightCm: 1.5,
    minKb: 4,
    maxKb: 30,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ink Ballpoint Pen Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'NTA strictly rejects signatures written in capital letters or signed by someone else on behalf of candidate. Running handwriting only.',
    tips: [
      'Sign with a black ballpoint pen on plain white unruled paper.',
      'Keep the file size strictly between 4.0 KB and 30.0 KB.',
      'Enable shadow removal to eliminate uneven phone photo lighting.'
    ],
    faqs: [
      {
        q: 'What is the signature requirement for UGC-NET 2026?',
        a: 'NTA specifies dimensions of 3.5 cm × 1.5 cm (~140 × 60 pixels) and a file size strictly between 4 KB and 30 KB in JPG format.'
      }
    ]
  },
  // 22. RBI
  {
    slug: 'rbi-signature-resize',
    presetId: 'rbi-grade-b',
    pageTitle: 'RBI Grade B & Assistant Signature Resize 10 to 20 KB - SignResize',
    metaDescription: 'Resize signature for Reserve Bank of India (RBI Grade B Officer & RBI Assistant). Format to 140x60 px (4x2 cm), strictly 10 to 20 KB JPG.',
    keywords: 'rbi signature resize, rbi grade b signature size 10 to 20 kb, rbi assistant signature format, reserve bank of india signature resizer',
    h1: 'RBI Grade B & Assistant Signature Resize (10 KB – 20 KB)',
    subheading: 'Exact 140×60 px (4.0×2.0 cm) format with strict 10 KB to 20 KB limits matching Reserve Bank of India Services Board guidelines.',
    authority: 'Reserve Bank of India (RBI Services Board)',
    targetExams: 'RBI Grade B (General, DEPR, DSIM), RBI Assistant, RBI Officers in Grade A',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ink Ballpoint Pen Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    guidanceLabel: 'Closed · RBI Grade A closed 24 Dec 2026 (18:00 IST)',
    datesStrip: 'Closed · RBI Grade A 2026 (RBISB/DA/03/2026-27) closed 24 Dec 2026 at 6:00 PM IST · Exam 18 Jan 2027 · Live for RBI Grade B, Assistant & future drives (10–20 KB JPG).',
    strictNotice: 'Status: RBI Grade A 2026 (Advt. RBISB/DA/03/2026-27) closed on 24 Dec 2026 at 6:00 PM — check opportunities.rbi.org.in for any edit/correction window notice (exam 18 Jan 2027). This tool stays live for RBI Grade B, RBI Assistant & future RBI drives. Signatures in capital letters are rejected; black ink only.',
    verifiedOn: '2026-12-29',
    tips: [
      'Sign strictly with a black ballpoint pen on spotless white paper.',
      'Ensure the final file size is between 10.0 KB and 19.9 KB.',
      'Do not compress using lossy external tools that blur edges; our engine maintains vector-sharp text.'
    ],
    faqs: [
      {
        q: 'Is the RBI Grade A 2026 application window still open?',
        a: 'No. RBI Grade A (General Cadre, Advt. RBISB/DA/03/2026-27) closed on 24 December 2026 at 6:00 PM. Check opportunities.rbi.org.in for any edit/correction window updates before the 18 Jan 2027 online exam.'
      },
      {
        q: 'What is the signature size for RBI Grade B / Grade A application?',
        a: 'The RBI portal requires a signature image of 140 × 60 pixels (4 cm × 2 cm) strictly between 10 KB and 20 KB in JPG format.'
      }
    ]
  },
  // 23. SEBI & NABARD
  {
    slug: 'sebi-nabard-signature-resize',
    presetId: 'sebi-nabard-sidbi',
    pageTitle: 'SEBI Grade A, NABARD & SIDBI Signature Resize 10 to 20 KB - SignResize',
    metaDescription: 'Resize signature for SEBI Grade A, NABARD Grade A/B, and SIDBI Officer exams. Format to 140x60 px (4x2 cm), strictly 10 to 20 KB JPG.',
    keywords: 'sebi signature resize, sebi grade a signature size 10 to 20 kb, nabard signature format, sidbi signature resizer, regulator exam signature upload',
    h1: 'SEBI Grade A, NABARD & SIDBI Signature Resize',
    subheading: 'Standard regulatory banking format (140×60 px / 4.0×2.0 cm) with dual-boundary 10 KB to 20 KB compression.',
    authority: 'Financial Regulatory Bodies (SEBI / NABARD / SIDBI)',
    targetExams: 'SEBI Grade A (Assistant Manager), NABARD Grade A & B (RDBS/Rajbhasha), SIDBI Grade A Assistant Manager, IFSCA',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ballpoint Pen Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'Candidates must sign in natural cursive running handwriting in black ink only. Signatures in block letters are rejected.',
    tips: [
      'Use a fresh black ballpoint pen on unruled white sheet.',
      'Maintain the file size strictly between 10.0 KB and 19.9 KB.',
      'Check that strokes are dark and legible.'
    ],
    faqs: [
      {
        q: 'What are the signature specifications for SEBI Grade A and NABARD?',
        a: 'Both regulatory bodies follow the IBPS examination pattern requiring 140 × 60 pixels with a file size strictly between 10 KB and 20 KB in JPG format.'
      }
    ]
  },
  // 24. LIC
  {
    slug: 'lic-signature-resize',
    presetId: 'lic-aao-ado',
    pageTitle: 'LIC AAO & ADO Signature Resize 10 to 20 KB (140x60 px) - SignResize',
    metaDescription: 'Resize signature for Life Insurance Corporation of India (LIC AAO, ADO, HFL). Format to 140x60 px (4x2 cm), 10 to 20 KB JPG in black ink.',
    keywords: 'lic signature resize, lic aao signature size 10 to 20 kb, lic ado signature format, lic exam signature resizer, life insurance corporation signature upload',
    h1: 'LIC AAO & ADO Signature Resize & Compressor (10 KB – 20 KB)',
    subheading: 'Official 140×60 px format with strict 10 KB to 20 KB file bounds verified against Life Insurance Corporation guidelines.',
    authority: 'Life Insurance Corporation of India (LIC)',
    targetExams: 'LIC AAO (Generalist/IT/Chartered Accountant), LIC ADO (Apprentice Development Officer), LIC HFL, GIC Re',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ballpoint Pen Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'Signatures in CAPITAL LETTERS will NOT be accepted by LIC. Must be signed with a black ballpoint pen.',
    tips: [
      'Sign only with a black ink ballpoint pen on plain white paper.',
      'Ensure the final file size is between 10.0 KB and 19.9 KB.',
      'Clean background shadows for immediate acceptance.'
    ],
    faqs: [
      {
        q: 'What is the signature requirement for LIC AAO and ADO recruitment?',
        a: 'LIC specifies dimensions of 140 × 60 pixels (~4.0 cm × 2.0 cm) and a file size strictly between 10 KB and 20 KB in JPG format.'
      }
    ]
  },
  // 25. ISRO & DRDO
  {
    slug: 'isro-drdo-signature-resize',
    presetId: 'isro-drdo',
    pageTitle: 'ISRO & DRDO Signature Resize 10 to 40 KB Online - SignResize',
    metaDescription: 'Resize signature for ISRO (ICRB Scientist/Engineer) & DRDO (CEPTAM / RAC). Format to 150x80 px (4x2 cm), 10 KB to 40 KB JPG. 100% private.',
    keywords: 'isro signature resize, drdo signature size 10 to 40 kb, isro icrb signature format, drdo ceptam signature resizer, drdo rac signature upload',
    h1: 'ISRO (ICRB) & DRDO (CEPTAM) Signature Resize (10 KB – 40 KB)',
    subheading: 'Official 150×80 px (4.0×2.0 cm) dimensions with 10 KB to 40 KB tolerance for ISRO ICRB and DRDO RAC / CEPTAM portals.',
    authority: 'ISRO (ICRB) & DRDO (CEPTAM / RAC)',
    targetExams: 'ISRO ICRB Scientist/Engineer \'SC\', Technical Assistant, DRDO CEPTAM (Senior Technical Assistant, Tech A), DRDO RAC Scientist B',
    widthPx: 150,
    heightPx: 80,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 40,
    recommendedKb: 20,
    dpi: 200,
    ink: 'Black or Dark Blue Ink',
    aspectRatioLabel: '15:8 (~150×80 px)',
    strictNotice: 'High-contrast clean scan on unruled white paper. Must be under 40 KB for successful upload.',
    tips: [
      'Sign with dark black or blue ink on unruled white paper.',
      'Maintain the file size between 10 KB and 40 KB.',
      'Crop cleanly around the signature frame.'
    ],
    faqs: [
      {
        q: 'What is the signature size for ISRO and DRDO online applications?',
        a: 'Both ISRO and DRDO portals accept signature images between 10 KB and 40 KB in JPG/JPEG format with approximate dimensions of 150 × 80 pixels.'
      }
    ]
  },
  // PAN Card Photo
  {
    slug: 'pan-card-photo-resize',
    presetId: 'pan-card-photo-nsdl',
    pageTitle: 'PAN Card Photo Resize 200 DPI (3.5x2.5 cm, <50 KB) - SignResize',
    metaDescription: 'Resize and crop applicant photograph for PAN Card NSDL (Protean) & UTIITSL. Format to 213x213 px (3.5x2.5 cm) at 200 DPI, under 50 KB JPG.',
    keywords: 'pan card photo resize, nsdl photo resize 200 dpi, utiitsl photo size, pan card photo 3.5x2.5 cm, pan photo compressor under 50 kb',
    h1: 'PAN Card Photo Resize (NSDL & UTIITSL 200 DPI)',
    subheading: 'Official 200 DPI resolution, 3.5×2.5 cm (213×213 px) dimensions, compressed under 50 KB for Protean (NSDL) and UTIITSL portals.',
    authority: 'Income Tax Department (NSDL Protean / UTIITSL)',
    targetExams: 'New PAN Card (Form 49A), PAN Card Correction / Photo Change, Minor to Major PAN Card Update',
    widthPx: 213,
    heightPx: 213,
    widthCm: 3.5,
    heightCm: 2.5,
    minKb: 10,
    maxKb: 50,
    recommendedKb: 30,
    dpi: 200,
    ink: 'Color Photograph',
    aspectRatioLabel: '1:1 Square (213×213 px)',
    strictNotice: 'NSDL and UTIITSL require color passport photographs scanned at 200 DPI, strictly under 50 KB with a clear white background.',
    tips: [
      'Use a recent color passport photo with clear front-facing view.',
      'Ensure the background is clean white or light-colored without patterns.',
      'Keep file size between 10 KB and 50 KB.'
    ],
    faqs: [
      {
        q: 'What is the photo size requirement for NSDL PAN card application?',
        a: 'NSDL requires a color passport photo scanned at 200 DPI, with dimensions of 3.5 cm × 2.5 cm (~213 × 213 pixels) and file size under 50 KB in JPG format.'
      }
    ]
  },
  // UTI Photo Crop Tool
  {
    slug: 'uti-photo-crop-tool',
    presetId: 'uti-photo-crop',
    pageTitle: 'UTI Photo Crop Tool & Resizer (213x213 px, 300 DPI, <30 KB) - SignResize',
    metaDescription: 'Free online UTI photo crop tool for UTIITSL PAN Card applications. Crop photo to exact 213x213 pixels, set 300 DPI resolution, and compress under 30 KB JPG. 100% private browser processing.',
    keywords: 'uti photo crop tool, uti pan crop tool, uti crop tool, utiitsl photo resizer, pan card photo resize 213x213, utiitsl photo size 300 dpi, uti photo resize under 30 kb, pan crop tool',
    h1: 'UTI Photo Crop Tool (UTIITSL 213×213 px, 300 DPI)',
    subheading: 'Official UTIITSL PAN Card photo cropping and resizing utility. Exactly 213×213 pixels at 300 DPI resolution, compressed strictly under 30 KB.',
    authority: 'UTIITSL (UTI Infrastructure Technology And Services Limited)',
    targetExams: 'UTIITSL PAN Card (Form 49A), UTI PAN Correction / CSF Request, Minor to Major PAN, Instant e-PAN Reprint',
    widthPx: 213,
    heightPx: 213,
    widthCm: 2.5,
    heightCm: 2.5,
    minKb: 10,
    maxKb: 30,
    recommendedKb: 25,
    dpi: 300,
    ink: 'Color Passport Photograph',
    aspectRatioLabel: '1:1 Square (213 × 213 px)',
    strictNotice: 'UTIITSL strictly enforces 213×213 pixel dimensions and file size under 30 KB. Images over 30 KB or with incorrect pixel dimensions trigger upload rejection.',
    tips: [
      'Align applicant head and shoulders centered inside the 1:1 square cropping box.',
      'UTIITSL portal requires file size strictly under 30 KB (10 KB to 30 KB).',
      '300 DPI resolution is encoded into the file header for automated scanner validation.',
      'Use a clean white or light background without glares or harsh facial shadows.'
    ],
    faqs: [
      {
        q: 'What are the official photo specifications for UTI PAN card portal?',
        a: 'The UTIITSL portal requires applicant photos to be 213 × 213 pixels, 300 DPI resolution, and between 10 KB and 30 KB in JPEG/JPG format.'
      },
      {
        q: 'Why does the UTIITSL portal show "Invalid Photo Size" error?',
        a: 'UTIITSL checks both dimensions (213x213) and file size (<30 KB). Even an image of 214x214 px or 31 KB is rejected. This tool locks the exact 213×213 pixel boundary and guarantees the file stays under 30 KB.'
      },
      {
        q: 'What is the signature requirement for UTI PAN card?',
        a: 'UTIITSL requires signatures to be 400 × 200 pixels (4.5 × 2.0 cm) scanned at 600 DPI in black ink, with file weight under 60 KB.'
      },
      {
        q: 'Is my photograph uploaded to your server?',
        a: 'No. SignResize processes images 100% locally in your browser memory using HTML5 Canvas. Your photograph never leaves your device.'
      }
    ]
  },
  // 1. APPSC Signature Resize
  {
    slug: 'appsc-signature-resize',
    presetId: 'appsc-preset',
    pageTitle: 'APPSC Signature Resize 10 to 30 KB (140×60 px) — Andhra Pradesh',
    metaDescription: 'Resize signature for Andhra Pradesh APPSC OTPR & Group 1 (Notif. 07/2026). Official 3.5 × 1.5 cm JPG under 30 KB max (no official min or px); 140×60 px prep preset.',
    keywords: 'appsc signature resize, appsc signature resize 10 to 30 kb, appsc signature size, appsc otpr signature upload, appsc group 1 07/2026 signature, andhra pradesh psc signature resizer',
    h1: 'APPSC Signature Resize (Under 30 KB, 140×60 px) — Andhra Pradesh',
    datesStrip: 'Rolling applications: APPSC Group 1 (Notif. 07/2026) & Departmental Tests cycles · Confirm live OTPR & upload rules on psc.ap.gov.in.',
    subheading: 'Official psc.ap.gov.in rule: 3.5 × 1.5 cm JPEG under 30 KB max only (no official minimum or pixel size). Default 140×60 px prep canvas (1–29 KB cap, ~20 KB target) for Andhra Pradesh Group 1, Group 2, Departmental Tests & OTPR.',
    authority: 'Andhra Pradesh Public Service Commission (APPSC)',
    targetExams: 'APPSC Group 1 (Notif. 07/2026), APPSC Group 2, Departmental Tests, Group 4, AEE, Andhra Pradesh OTPR',
    widthPx: 140,
    heightPx: 60,
    widthCm: 3.5,
    heightCm: 1.5,
    minKb: 1,
    maxKb: 29,
    recommendedKb: 20,
    dpi: 200,
    ink: 'Check your application instructions (black/dark pen on white paper)',
    aspectRatioLabel: '7:3 (~140×60 px)',
    guidanceLabel: 'Andhra Pradesh APPSC · Notif. 07/2026 & OTPR',
    verifiedOn: '2026-12-07',
    physicalSizeNote: '3.5 × 1.5 cm is from the official Andhra Pradesh APPSC OTPR form; the pixel canvas and DPI are editable tool defaults.',
    pixelNote: 'No official pixel dimension is published by APPSC; 140 × 60 px is an editable preparation canvas.',
    fileSizeNote: 'Official ceiling is under 30 KB max only (no official minimum KB). Preset sets a 29 KB cap (~20 KB recommended, 1–29 KB range) so exports stay safely below 30 KB.',
    sources: [
      { label: 'APPSC Official Portal & Active Notifications (psc.ap.gov.in — Group 1 Notif. 07/2026 & Departmental Tests)', url: 'https://psc.ap.gov.in/' },
      { label: 'Andhra Pradesh APPSC Other Employees OTPR Registration Form', url: 'https://otpr-psc.ap.gov.in/OTPRForms/OtherEmployeesOneTimeProfileRegistrationForm' }
    ],
    relatedTools: ['photo-resizer', 'tspsc-signature-resize'],
    strictNotice: 'The Andhra Pradesh APPSC portal (psc.ap.gov.in) specifies a separate 3.5 × 1.5 cm JPG/JPEG signature under 30 KB maximum only. There is no official minimum KB (10 KB is not an official floor) and no official pixel size. Do not upload 20–50 KB files (over 30 KB is rejected).',
    tips: [
      'Sign naturally in running handwriting inside a 3.5 cm × 1.5 cm box on plain, unruled white paper (avoid ALL CAPITAL letters or initials).',
      'Crop closely to remove excess white margins and shadows, keeping every signature stroke legible.',
      'Export a JPG/JPEG strictly under 30 KB (15–25 KB works cleanly; APPSC publishes no official minimum KB and 20–50 KB ranges exceed the 30 KB ceiling).',
      'Check Group 1 (Notif. 07/2026), Departmental Tests, or OTPR rules on psc.ap.gov.in and prepare your separate 3.5 × 4.5 cm photo (<50 KB).'
    ],
    faqs: [
      {
        q: 'What is the APPSC signature size?',
        a: 'For Andhra Pradesh APPSC (psc.ap.gov.in), including Group 1 (Notif. 07/2026), Departmental Tests, and OTPR, the official signature rule is 3.5 × 1.5 cm in JPG/JPEG format with a maximum size under 30 KB. APPSC sets no official minimum KB limit and no official pixel size; 140 × 60 px and ~20 KB (1–29 KB) are practical tool settings safely below 30 KB.'
      },
      {
        q: 'Is 10 KB minimum or 20–50 KB required for APPSC signature upload?',
        a: 'No. The official Andhra Pradesh APPSC guidance sets only a 30 KB maximum ceiling (under 30 KB) and 3.5 × 1.5 cm size. A 10 KB minimum is not an official APPSC requirement, and 20–50 KB is an incorrect range from third-party tools that exceeds the 30 KB limit and fails portal upload. Keep your JPG legible and strictly under 30 KB.'
      },
      {
        q: 'What is the APPSC signature size in pixels (is 140×60 px official)?',
        a: 'APPSC does not specify an official pixel width or height — only 3.5 × 1.5 cm physical dimensions and under 30 KB JPG/JPEG. SignResize defaults to 140 × 60 px (a 7:3 aspect ratio matching 3.5 × 1.5 cm) as an editable canvas, and you can adjust pixel or cm dimensions if your application specifies otherwise.'
      },
      {
        q: 'What is the APPSC photo size for OTPR and Group 1 (Notif. 07/2026)?',
        a: 'The cited Andhra Pradesh APPSC OTPR form specifies a separate passport photograph measuring 3.5 × 4.5 cm in JPG/JPEG format under 50 KB (with candidate name and photo date where prompted). Your name and the date the photo was taken should be printed on the photo by the studio. To prepare the photo and signature together, use the APPSC Photo & Signature Resize page (/appsc-photo-signature-resize/).'
      },
      {
        q: 'Is Andhra Pradesh APPSC the same as Arunachal Pradesh APPSC or Telangana TGPSC?',
        a: 'No. This tool is specifically for the Andhra Pradesh Public Service Commission (psc.ap.gov.in — Group 1, Group 2, Departmental Tests, and OTPR). Telangana PSC uses tgpsc.gov.in (see our dedicated TGPSC / TSPSC signature resizer), and Arunachal Pradesh PSC (appsc.gov.in) is a separate commission.'
      },
      {
        q: 'Which pen ink is required for APPSC OTPR signature upload?',
        a: 'Sign in running handwriting on clean, unruled white paper using a black or dark ink ballpoint pen for crisp contrast under 30 KB compression, and confirm any specific ink instruction shown in your active APPSC application.'
      }
    ]
  },
  // 2. TSPSC / TGPSC Signature Resize
  {
    slug: 'tspsc-signature-resize',
    presetId: 'tspsc-preset',
    pageTitle: 'TSPSC Signature Resize 10 to 30 KB (140x60 px, 3.5x1.5 cm) - SignResize',
    metaDescription: 'Official TSPSC / TGPSC signature resize tool. Resize signature to 10 to 30 KB, 140x60 px (3.5x1.5 cm) for Telangana Public Service Commission (Group 1, 2, 3, 4, OTR).',
    keywords: 'tspsc signature resize, tgpsc signature size 10 to 30 kb, telangana psc otr signature upload, tspsc group 1 2 signature resizer',
    h1: 'TSPSC / TGPSC Signature Resize (10 KB – 30 KB)',
    subheading: 'Official 140×60 px (3.5×1.5 cm) dimensions and 10–30 KB file size limits for Telangana Public Service Commission (TGPSC OTR).',
    authority: 'Telangana Public Service Commission (TGPSC / TSPSC)',
    targetExams: 'TGPSC Group 1, Group 2, Group 3, Group 4, Assistant Executive Engineer, VRO, TSPSC OTR Registration',
    widthPx: 140,
    heightPx: 60,
    widthCm: 3.5,
    heightCm: 1.5,
    minKb: 10,
    maxKb: 30,
    recommendedKb: 20,
    dpi: 200,
    ink: 'Black Ballpoint Ink Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'TGPSC/TSPSC requires running handwriting in black ink on plain white sheet. Signatures with shadows or ruled paper lines will be rejected.',
    tips: [
      'Ensure the background is spotless white with high contrast.',
      'Do not write full name in capital letters; use running signature.',
      'Check that file size displays between 10 KB and 30 KB before submitting.'
    ],
    faqs: [
      {
        q: 'What is the required signature size for TSPSC / TGPSC OTR?',
        a: 'TGPSC / TSPSC requires 140 × 60 px (3.5 cm × 1.5 cm) dimensions and 10 KB to 30 KB file size in JPG/JPEG format.'
      }
    ]
  },
  // 3. APSC Signature Resize
  {
    slug: 'apsc-signature-resize',
    presetId: 'apsc-preset',
    pageTitle: 'APSC Signature Resize 10 to 50 KB (140x60 px, 4x2 cm) - SignResize',
    metaDescription: 'Free APSC Assam signature resizer & cropper. Format signature to 140x60 px (4x2 cm), 10 to 50 KB file size for Assam Public Service Commission (CCE, JE, Inspector).',
    keywords: 'apsc signature resize, apsc cce signature size, apsc signature 10 to 50 kb, assam psc signature crop, apsc recruitment upload',
    h1: 'APSC Assam Signature Resize (10 KB – 50 KB)',
    subheading: 'Precise 140×60 px (4.0×2.0 cm) dimensions and 10–50 KB dual-boundary compression adhering to Assam Public Service Commission guidelines.',
    authority: 'Assam Public Service Commission (APSC)',
    targetExams: 'APSC CCE (Combined Competitive Exam), Junior Engineer, Forest Ranger, Inspector of Taxes, APSC Recruitment',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 50,
    recommendedKb: 25,
    dpi: 200,
    ink: 'Black Ballpoint Ink Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'APSC portal requires black ink signature on white background, strictly between 10 KB and 50 KB.',
    tips: [
      'Use dark black ink on plain white paper.',
      'Enable the Clean White Paper filter to eliminate shadows.',
      'Verify the file size is under 50 KB.'
    ],
    faqs: [
      {
        q: 'What is the signature file limit for APSC CCE Assam?',
        a: 'The APSC application portal requires signature images between 10 KB and 50 KB in JPG or JPEG format.'
      }
    ]
  },
  // 4. DSSSB Signature Resize
  {
    slug: 'dsssb-signature-resize',
    presetId: 'dsssb-preset',
    pageTitle: 'DSSSB Signature Resize 10 to 40 KB (140x110 px) - SignResize',
    metaDescription: 'DSSSB signature resize & crop tool for Advt 06/2026 (JE & MTS). Resize your black-ink signature to 140x110 px, 10 to 40 KB JPG for the DSSSB OARS portal.',
    keywords: 'dsssb signature resize, dsssb signature size 140x110, dsssb oars signature upload, delhi subordinate signature compressor 40 kb',
    h1: 'DSSSB Signature Resize (140×110 px, 10 KB – 40 KB)',
    datesStrip: 'DSSSB Advt 06/2026 · JE (Electrical, post code 809/26) & MTS (810/26) · Apply by 11 Dec 2026',
    hidePhysicalSize: true,
    subheading: 'Official 140×110 px dimensions and 10–40 KB file size limits for Delhi Subordinate Services Selection Board (DSSSB OARS).',
    authority: 'Delhi Subordinate Services Selection Board (DSSSB)',
    targetExams: 'DSSSB Advt 06/2026 Junior Engineer (Electrical) & MTS, plus PRT, TGT, PGT, Junior Assistant, Nursing Officer and DASS Grade-IV',
    widthPx: 140,
    heightPx: 110,
    widthCm: 3.5,
    heightCm: 2.75,
    minKb: 10,
    maxKb: 40,
    recommendedKb: 25,
    dpi: 200,
    ink: 'Dark Black Ink Only',
    aspectRatioLabel: '14:11 (140×110 px)',
    strictNotice: 'DSSSB OARS portal requires a specific 140×110 pixel resolution in dark black ink. File size must not exceed 40 KB.',
    relatedTools: ['dsssb-photo-resize', 'photo-resizer', 'resize-signature-to-10kb-20kb'],
    tips: [
      'Sign on plain white paper with a black pen, leaving a little space around the signature.',
      'Crop neatly to the edges of the box.',
      'Ensure the final file size is between 10 KB and 40 KB.'
    ],
    faqs: [
      {
        q: 'What is the official DSSSB signature resolution and size?',
        a: 'DSSSB OARS specifies 140 pixels wide by 110 pixels high and a file size between 10 KB and 40 KB in JPG format.'
      }
    ]
  },
  // 5. India Post GDS Photo Resize
  {
    slug: 'india-post-gds-photo-resize',
    presetId: 'india-post-gds-photo',
    pageTitle: 'India Post GDS Photo Resize 20 to 50 KB (200x230 px) - SignResize',
    metaDescription: 'Official India Post GDS photo & signature resize tool. Resize passport photo to 200x230 px (20 to 50 KB) and signature to 10 to 20 KB for Gramin Dak Sevak online portal.',
    keywords: 'india post gds photo resize, gds photo size 20 to 50 kb, india post gds signature resize, gramin dak sevak photo compressor 200x230',
    h1: 'India Post GDS Photo & Signature Resize (200×230 px)',
    subheading: 'Official 200×230 px dimensions and 20–50 KB dual-boundary compression for Department of Posts India Post GDS Online Engagement.',
    authority: 'Department of Posts (India Post GDS Online)',
    targetExams: 'India Post GDS (Branch Postmaster - BPM, Assistant Branch Postmaster - ABPM, Dak Sevak)',
    widthPx: 200,
    heightPx: 230,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 20,
    maxKb: 50,
    recommendedKb: 35,
    dpi: 200,
    ink: 'Color Photograph',
    aspectRatioLabel: '20:23 (200×230 px)',
    strictNotice: 'India Post GDS portal requires a clear recent color passport photograph (200×230 px, 20–50 KB) with white background.',
    tips: [
      'Use a recent color photo with eyes open and face clearly visible.',
      'Ensure the background is clean white or light grey.',
      'Keep the file size between 20.0 KB and 50.0 KB.'
    ],
    faqs: [
      {
        q: 'What is the photo dimension and file size for India Post GDS?',
        a: 'India Post GDS requires photo dimensions of 200 × 230 pixels with file size strictly between 20 KB and 50 KB in JPG/JPEG format.'
      },
      {
        q: 'What is the signature requirement for India Post GDS?',
        a: 'Signature must be 140 × 60 pixels, between 10 KB and 20 KB, in JPG format.'
      }
    ]
  },
  // 6. Kerala PSC Photo Resize
  {
    slug: 'kerala-psc-photo-resize',
    presetId: 'kerala-psc-photo',
    pageTitle: 'Kerala PSC Photo Resize 150x200 px (Name & Date, 20-30 KB) - SignResize',
    metaDescription: 'Kerala PSC Thulasi OTR photo resize tool. Format photo to 150x200 px (3.5x4.5 cm) with candidate name and date printed at bottom, 20 to 30 KB JPG.',
    keywords: 'kerala psc photo resize, kerala psc thulasi photo size 150x200, kerala psc name and date on photo, kerala psc photo compressor 20 to 30 kb',
    h1: 'Kerala PSC Thulasi Photo Resize (150×200 px with Name & Date)',
    subheading: 'Official 150×200 px (3.5×4.5 cm) photo formatting with candidate name & date text stamp, 20–30 KB for Kerala PSC Thulasi One Time Registration.',
    authority: 'Kerala Public Service Commission (KPSC Thulasi OTR)',
    targetExams: 'Kerala PSC LDC, KAS, Police Constable, Fireman, Village Extension Officer, Kerala PSC Thulasi Portal',
    widthPx: 150,
    heightPx: 200,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 20,
    maxKb: 30,
    recommendedKb: 25,
    dpi: 200,
    ink: 'Color Photo with Name/Date',
    aspectRatioLabel: '3:4 (150×200 px)',
    strictNotice: 'Kerala PSC Thulasi strictly mandates candidate name and date of photo taken printed in black font on a white strip at the bottom of the photo.',
    relatedTools: ['kerala-psc-signature-resize', 'photo-resizer', 'resize-signature-to-10kb-20kb'],
    tips: [
      'Enter your full name and recent photo date in the Name & Date on Photo section.',
      'Ensure the background is light colored or white.',
      'File size must strictly sit between 20.0 KB and 30.0 KB.'
    ],
    faqs: [
      {
        q: 'Is candidate name and date mandatory on Kerala PSC photo?',
        a: 'Yes. Kerala PSC guidelines strictly require the candidate name and date of photograph taken printed in a white box at the bottom of the image.'
      },
      {
        q: 'What is the exact photo resolution for Kerala PSC Thulasi OTR?',
        a: 'Dimensions must be 150 pixels width by 200 pixels height (3.5 cm × 4.5 cm), with file size between 20 KB and 30 KB.'
      }
    ]
  },
  // 7. MPPSC Signature Resize
  {
    slug: 'mppsc-signature-resize',
    presetId: 'mppsc-preset',
    pageTitle: 'MPPSC Signature Resize 10 to 50 KB (200x100 px, 5x2.5 cm) - SignResize',
    metaDescription: 'Official MPPSC signature resize & compressor tool. Resize signature to 200x100 px (5x2.5 cm), 10 to 50 KB for Madhya Pradesh Public Service Commission portal.',
    keywords: 'mppsc signature resize, mppsc signature size 10 to 50 kb, mppsc state service exam signature, mp psc signature compressor',
    h1: 'MPPSC Signature Resize & Cropper (10 KB – 50 KB)',
    subheading: 'Official 200×100 px (5.0×2.5 cm) dimensions and 10–50 KB file size limits for Madhya Pradesh Public Service Commission (mppsc.mp.gov.in).',
    authority: 'Madhya Pradesh Public Service Commission (MPPSC)',
    targetExams: 'MPPSC State Service Exam (SSE), State Forest Service (SFS), Assistant Professor, MPPSC Recruitment',
    widthPx: 200,
    heightPx: 100,
    widthCm: 5.0,
    heightCm: 2.5,
    minKb: 10,
    maxKb: 50,
    recommendedKb: 25,
    dpi: 200,
    ink: 'Black Ballpoint Ink Only',
    aspectRatioLabel: '2:1 (200×100 px)',
    strictNotice: 'MPPSC requires clear black ink running signature on clean white paper. No blur or heavy shadows allowed.',
    tips: [
      'Sign with black pen inside a 5.0 cm × 2.5 cm rectangle.',
      'Crop tight to maintain 2:1 aspect ratio.',
      'Check file size is under 50 KB.'
    ],
    faqs: [
      {
        q: 'What is the signature dimension for MPPSC online application?',
        a: 'MPPSC specifies signature dimensions of 200 × 100 pixels (5.0 cm × 2.5 cm) and file size between 10 KB and 50 KB in JPG/JPEG format.'
      }
    ]
  },
  // 8. OSSSC Signature Resize
  {
    slug: 'osssc-signature-resize',
    presetId: 'osssc-preset',
    pageTitle: 'OSSSC Signature Resize 10 to 20 KB (140x60 px, 3.5x1.5 cm) - SignResize',
    metaDescription: 'Free OSSSC signature resize tool. Resize signature to 10 to 20 KB, 140x60 px for Odisha Sub-ordinate Staff Selection Commission (CRE, RI, ARI, Amin).',
    keywords: 'osssc signature resize, osssc signature size 10 to 20 kb, osssc cre signature upload, odisha subordinate signature compressor',
    h1: 'OSSSC Signature Resize & Compressor (10 KB – 20 KB)',
    subheading: 'Official 140×60 px dimensions and 10–20 KB dual-boundary compression for Odisha Sub-ordinate Staff Selection Commission (osssc.gov.in).',
    authority: 'Odisha Sub-ordinate Staff Selection Commission (OSSSC)',
    targetExams: 'OSSSC Combined Recruitment Exam (CRE), RI, ARI, Amin, ICDS Supervisor, Junior Assistant, Panchayat Executive Officer (PEO)',
    widthPx: 140,
    heightPx: 60,
    widthCm: 3.5,
    heightCm: 1.5,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ballpoint Ink Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'OSSSC mandates signature between 10 KB and 20 KB. Signatures in capital letters will be summarily rejected.',
    tips: [
      'Sign in running handwriting with black ballpoint ink on plain white paper.',
      'Use the Clean White Paper filter to remove paper texture and darkness.',
      'Confirm the file size is between 10.0 KB and 19.9 KB.'
    ],
    faqs: [
      {
        q: 'What is the signature file size limit for OSSSC applications?',
        a: 'The OSSSC portal requires signature files strictly between 10 KB and 20 KB in JPG or JPEG format.'
      }
    ]
  },
  // ─── NEW HIGH-PRIORITY PAGES — October 2026 Surge ───────────────────────────
  // 1. RRB ALP & Technician Signature
  {
    slug: 'rrb-alp-signature-resize',
    presetId: 'rrb-alp-technician',
    pageTitle: 'RRB ALP Signature Resize 10 to 20 KB (140x60 px) 2026 - SignResize',
    metaDescription: 'Resize signature for RRB ALP & Technician Grade 3 recruitment 2026 online. Format to 140x60 px (4x2 cm), 10 KB to 20 KB JPG for Railway Recruitment Board ALP/Technician portal. Free & private.',
    keywords: 'rrb alp signature resize, rrb alp signature size 10 to 20 kb, rrb alp signature 140x60, rrb technician signature resize, railway alp signature resizer, rrb alp technician 2026 apply online, rrb alp signature format',
    h1: 'RRB ALP & Technician Signature Resize (10 KB – 20 KB)',
    subheading: 'Official 140×60 px (4.0×2.0 cm) dimensions with strict 10 KB to 20 KB bounds for Railway Recruitment Board ALP & Technician Grade 3 portals (CEN 05/2024 & 06/2026).',
    authority: 'Railway Recruitment Board (RRB)',
    targetExams: 'RRB ALP (Assistant Loco Pilot) CEN 05/2024, RRB Technician Grade 3, RRB ALP 2026 CEN 06/2026',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ballpoint Ink Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'Railway Recruitment Boards strictly reject signatures in CAPITAL LETTERS or any unnatural handwriting. Sign in running cursive script.',
    tips: [
      'Sign with a dense black ballpoint pen on clean, spotless unruled white paper.',
      'Crop tightly so the signature fills 75–85% of the frame without clipping edges.',
      'Use the Clean White Paper filter to remove mobile camera shadows and yellow tint.',
      'Verify the downloaded file is strictly between 10.0 KB and 19.9 KB before portal upload.'
    ],
    faqs: [
      {
        q: 'What is the RRB ALP signature size for 2026 recruitment?',
        a: 'The official RRB ALP & Technician signature size is 140 pixels wide by 60 pixels tall (approximately 4.0 cm × 2.0 cm) with a file size strictly between 10 KB and 20 KB in JPG/JPEG format.'
      },
      {
        q: 'Is the RRB ALP signature size the same as RRB NTPC?',
        a: 'Yes. RRB ALP, RRB NTPC, RRB Group D, and RRB JE all follow the same Railway Recruitment Board standard: 140×60 px, 10 KB to 20 KB, JPG format, black ink on white paper.'
      },
      {
        q: 'Can I use blue ink for RRB ALP signature?',
        a: 'RRB notifications strongly prefer black ink on plain white paper for all recruitment including ALP. Blue ink signatures with low contrast often face scrutiny and may be rejected during document verification.'
      },
      {
        q: 'What happens if my RRB ALP signature is over 20 KB?',
        a: 'The RRB online application portal will block the upload if the file exceeds 20 KB. Use SignResize to compress your signature precisely to 14–19 KB for a safe upload margin.'
      }
    ]
  },
  // 2. SSC GD Constable Signature
  {
    slug: 'ssc-gd-signature-resize',
    presetId: 'ssc-gd-constable',
    pageTitle: 'SSC GD Constable Signature Resize 10 to 20 KB (140x60 px) 2026 - SignResize',
    metaDescription: 'Resize signature for SSC GD Constable 2026 recruitment online. Format to 140x60 px, 10 to 20 KB JPG for BSF, CISF, CRPF, SSB, ITBP, AR, and SSF portals. Free, instant, 100% private.',
    keywords: 'ssc gd signature resize, ssc gd constable signature size, ssc gd signature 10 to 20 kb, ssc gd signature 140x60, ssc gd constable 2026 apply online, ssc gd signature format 2026, bsf cisf signature resize',
    h1: 'SSC GD Constable Signature Resize (10 KB – 20 KB)',
    subheading: 'Official 140×60 px (4.0×2.0 cm) dimensions with strict 10–20 KB SSC portal compliance for GD Constable recruitment in BSF, CISF, CRPF, SSB, ITBP, AR, and SSF.',
    authority: 'Staff Selection Commission (SSC)',
    targetExams: 'SSC GD Constable (BSF, CISF, CRPF, SSB, ITBP, AR, SSF, NCB), SSC GD 2026 Recruitment',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ballpoint Ink Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'SSC strictly rejects signatures written in CAPITAL LETTERS or BLOCK LETTERS for GD Constable applications. Signature must be in natural running cursive handwriting.',
    tips: [
      'Use a black ballpoint pen on clean, unruled white paper — not a gel or ink pen that smudges.',
      'Keep the signature consistent with your Class 10 admit card or school records.',
      'Apply the Clean White Paper filter to remove any shadow or phone camera light artifact.',
      'Ensure file size is between 10.0 KB and 19.9 KB — the SSC portal validates on upload.'
    ],
    faqs: [
      {
        q: 'What is the official SSC GD Constable signature size for 2026?',
        a: 'The official SSC GD Constable signature requirements are: 140 pixels wide × 60 pixels tall (4.0 cm × 2.0 cm), file size strictly between 10 KB and 20 KB, in JPG/JPEG format with a white background.'
      },
      {
        q: 'Is the SSC GD signature size different from SSC CGL?',
        a: 'No. SSC GD Constable and SSC CGL both use the same Staff Selection Commission portal standard: 140×60 px, 10 KB to 20 KB, JPG, black ink, no capital letters. The SSC uses one unified document upload module.'
      },
      {
        q: 'Which forces are covered under SSC GD Constable recruitment?',
        a: 'SSC GD Constable recruitment covers Border Security Force (BSF), Central Industrial Security Force (CISF), Central Reserve Police Force (CRPF), Sashastra Seema Bal (SSB), Indo-Tibetan Border Police (ITBP), Assam Rifles (AR), Secretariat Security Force (SSF), and Narcotics Control Bureau (NCB).'
      },
      {
        q: 'What if I accidentally upload a capital letters signature for SSC GD?',
        a: 'SSC\'s automated system flags capital-letter signatures during document verification. Candidates may be disqualified at the scrutiny stage, even after clearing the CBE and PET. Always sign in natural running handwriting.'
      }
    ]
  },
  // 3. SSC CHSL Signature
  {
    slug: 'ssc-chsl-signature-resize',
    presetId: 'ssc-chsl',
    pageTitle: 'SSC CHSL Signature Size 10 to 20 KB (709x236 px) 2026 - SignResize',
    metaDescription: 'Resize and compress signature for SSC CHSL 2026 online. Format to 10–20 KB JPG (6.0x2.0 cm / 709x236 px at 300 DPI) per Paras 9.4–9.6 of the official notice for ssc.gov.in.',
    keywords: 'ssc chsl signature size, ssc chsl signature resize, ssc chsl signature 10 to 20 kb, ssc chsl signature 709x236, ssc chsl signature 6x2 cm, ssc chsl 2026 signature format, ssc chsl live photo',
    h1: 'SSC CHSL 2026 Signature Resize & Upload Guide (10 KB – 20 KB)',
    subheading: 'Official 10 KB to 20 KB JPG/JPEG bounds (6.0×2.0 cm / 709×236 px at 300 DPI) verified against the SSC CHSL 2026 Notice (Paras 9.4–9.6). Note: Photo is captured live in the portal.',
    authority: 'Staff Selection Commission (SSC)',
    targetExams: 'SSC CHSL 2026 (Combined Higher Secondary 10+2 Level Examination — Tier 1 & Tier 2)',
    guidanceLabel: 'CHSL 2026 Notice Verified',
    verifiedOn: '2026-11-23',
    widthPx: 709,
    heightPx: 236,
    widthCm: 6.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 300,
    ink: 'Black Ballpoint Ink (Unruled White Paper)',
    aspectRatioLabel: '3:1 (709×236 px / 6.0×2.0 cm)',
    strictNotice: 'SSC CHSL mandates candidate signature in natural running cursive handwriting (10–20 KB JPG). Signatures in ALL CAPITAL / BLOCK letters or blurry scans are rejected. Candidate photograph is captured live via real-time camera/app inside the portal.',
    tips: [
      'Sign with a black or dark blue ballpoint pen on plain, unruled white printer paper. Avoid gel pens that bleed through.',
      'Use natural running cursive handwriting — never sign in all-capital or detached block letters.',
      'Crop tightly on the 709×236 px canvas to ensure full stroke clarity on admit cards and verification sheets.',
      'Compress to exactly 14–18 KB for a safe margin within the 10.0 KB to 20.0 KB portal corridor.'
    ],
    faqs: [
      {
        q: 'What is the official signature size for SSC CHSL 2026?',
        a: 'Per Paragraph 9.6 of the official SSC CHSL 2026 Notice, the scanned signature must be in JPG/JPEG format, strictly between 10 KB and 20 KB, with physical dimensions of about 6.0 cm (width) × 2.0 cm (height) (709 × 236 px at 300 DPI).'
      },
      {
        q: 'Why does the CHSL notice mention both 6.0 × 2.0 cm and 4.0 × 2.0 cm?',
        a: 'The main notice text (Paragraph 9.6) specifies about 6.0 cm (width) × 2.0 cm (height), while Annexure IV lists 4.0 cm × 2.0 cm. Because the SSC OTR portal only checks that the file is in JPG/JPEG format and strictly between 10.0 KB and 20.0 KB, both dimensions pass. SignResize uses the primary 709 × 236 px canvas (3:1 ratio at 300 DPI) for maximum clarity and stroke sharpness.'
      },
      {
        q: 'Do I need to upload a scanned passport photo for SSC CHSL 2026?',
        a: 'No. The SSC CHSL 2026 application mandates real-time live photograph capture via webcam or the official MySSC mobile app. Pre-saved passport photo uploads are not accepted. Only the handwritten signature is uploaded as a 10–20 KB JPG file.'
      },
      {
        q: 'Can I sign in CAPITAL or BLOCK letters for SSC CHSL?',
        a: 'No. The SSC notice explicitly warns that signatures in capital or block letters are invalid and will cause disqualification during scrutiny or document verification. Sign in natural running cursive handwriting.'
      },
      {
        q: 'What pen ink should I use for SSC CHSL signature?',
        a: 'Sign with a black or dark blue ballpoint pen on plain, unruled white printer paper. Avoid gel pens or textured paper to prevent ink bleeding or scanner contrast issues.'
      },
      {
        q: 'What happens if my CHSL signature file size is 9.5 KB or 21 KB?',
        a: 'The SSC application portal validator automatically blocks the upload if the file is below 10.0 KB or exceeds 20.0 KB. SignResize compresses your signature safely within the 14–18 KB corridor.'
      },
      {
        q: 'Can I reuse my SSC CGL or MTS signature for SSC CHSL?',
        a: 'Yes, provided your signature file is a crisp 10–20 KB JPG in running cursive handwriting and was captured under good contrast on white paper. All SSC exams (CGL, CHSL, MTS, GD, CPO) share the same 10–20 KB OTR signature gateway.'
      }
    ]
  },
  // 4. NEET UG Photo Resize
  {
    slug: 'neet-photo-resize',
    presetId: 'neet-ug-photo',
    pageTitle: 'NEET Photo Resize 10 to 200 KB (3.5x4.5 cm) Online 2026 - SignResize',
    metaDescription: 'Resize NEET UG & PG photo for NTA portal online. Format passport photo to 3.5x4.5 cm (400x500 px), 10 KB to 200 KB JPG with white background, name & date printed. Free & instant.',
    keywords: 'neet photo resize, neet ug photo size 10 to 200 kb, neet 2026 photo resize, nta neet photo dimensions, neet photo resizer online, neet ug photo 3.5x4.5 cm, neet photo with name and date, neet photo compressor',
    h1: 'NEET Photo Resize & Compressor (10 KB – 200 KB)',
    subheading: 'Official 3.5×4.5 cm passport-style photo with white background, 10 KB to 200 KB bounds, and name+date printing — fully compliant with the NTA NEET UG & PG portal.',
    authority: 'National Testing Agency (NTA)',
    targetExams: 'NEET UG 2026, NEET PG 2026, NEET SS, NTA CUET, JEE Main (Photo), JEE Advanced',
    widthPx: 400,
    heightPx: 500,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 10,
    maxKb: 200,
    recommendedKb: 50,
    dpi: 200,
    ink: 'Any (Passport Photo)',
    aspectRatioLabel: '4:5 (3.5×4.5 cm)',
    strictNotice: 'NTA NEET requires the candidate\'s name and photo-taken date to be clearly printed below the photograph. Photo must have 80% face coverage with both ears visible and a pure white background.',
    tips: [
      'Use a plain white background; avoid studio backgrounds, patterns, or coloured backdrops.',
      'Ensure both ears are visible and the face covers at least 80% of the photo frame.',
      'Print candidate name and date of photo in English below the image before scanning or clicking.',
      'Compress to 40–80 KB for optimal clarity well within the 200 KB ceiling.'
    ],
    faqs: [
      {
        q: 'What is the official NEET photo size for 2026 NTA portal?',
        a: 'The NTA NEET portal requires a passport-style photograph of 3.5 cm × 4.5 cm (approximately 400 × 500 pixels at 200 DPI), with a file size between 10 KB and 200 KB in JPG/JPEG format and a white background.'
      },
      {
        q: 'Is candidate name and date required on NEET photo?',
        a: 'Yes. NTA NEET guidelines require the candidate\'s name and the date the photo was taken to be clearly written/printed in English at the bottom of the passport photograph before uploading. Absence of this information can lead to form rejection.'
      },
      {
        q: 'Can I upload a coloured-background photo for NEET?',
        a: 'No. The NTA NEET portal mandates a pure white background for the passport photograph. Photos with studio gradients, coloured walls, or patterned backdrops will be rejected during scrutiny.'
      },
      {
        q: 'What is the NEET photo size in KB and pixels?',
        a: 'NEET photo must be 10 KB to 200 KB (JPG format) and ideally 400 × 500 pixels or a similar 4:5 ratio crop matching the 3.5 × 4.5 cm physical size at 200 DPI.'
      }
    ]
  },
  // 5. RRB Group D Photo Resize
  {
    slug: 'rrb-group-d-photo-resize',
    presetId: 'rrb-group-d-photo',
    pageTitle: 'RRB Group D Photo Resize 30 to 70 KB (3.5x4.5 cm) Online 2026 - SignResize',
    metaDescription: 'Resize passport photo for RRB Group D (Level 1) recruitment 2026. Format to 3.5x4.5 cm (240x320 px), 30 KB to 70 KB JPG with white background for Railway Recruitment Board portal. Free & instant.',
    keywords: 'rrb group d photo resize, rrb group d photo size 30 to 70 kb, rrb group d photo 3.5x4.5 cm, rrb group d photo dimensions 2026, railway group d photo resizer, rrc group d photo format, rrb group d photo compressor',
    h1: 'RRB Group D Photo Resize & Compressor (30 KB – 70 KB)',
    subheading: 'Official 3.5×4.5 cm (240×320 px) colour passport photo with white background and 30–70 KB size range — fully compliant with Railway Recruitment Board (RRC) Level 1 Group D portal.',
    authority: 'Railway Recruitment Board / Railway Recruitment Cell (RRB / RRC)',
    targetExams: 'RRB Group D (Level 1 Posts) — Track Maintainer Grade IV, Helper, Assistant Pointsman, Gateman, Porter, Hospital Attendant',
    widthPx: 240,
    heightPx: 320,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 30,
    maxKb: 70,
    recommendedKb: 50,
    dpi: 200,
    ink: 'Any (Passport Photo)',
    aspectRatioLabel: '3:4 (3.5×4.5 cm)',
    strictNotice: 'RRB Group D portal rejects photographs with tinted spectacles, headgear (except for religious reasons), or dark/patterned backgrounds. Photograph must have a white or light grey background.',
    tips: [
      'Take the photo in bright, even indoor or outdoor daylight — avoid flash as it creates shadows.',
      'Wear formal or semi-formal attire; avoid caps, hats, or heavy jewellery.',
      'Keep the photo background white or very light grey — patterned walls and studio backdrops are rejected.',
      'Compress to 45–65 KB for comfortable clearance within the 30–70 KB portal limit.'
    ],
    faqs: [
      {
        q: 'What is the photo size for RRB Group D 2026 application?',
        a: 'The RRB Group D (Level 1) portal requires a colour passport photograph of 3.5 cm × 4.5 cm (approximately 240 × 320 pixels), with a file size between 30 KB and 70 KB in JPG/JPEG format.'
      },
      {
        q: 'Can I use a selfie as my RRB Group D application photo?',
        a: 'RRB guidelines require a clear passport-style photograph with a white or light background taken in good lighting conditions. While professional studio photos are preferred, a good-quality selfie with a plain white background and proper framing can be acceptable if it meets all technical specs.'
      },
      {
        q: 'Should I wear spectacles in the RRB Group D photo?',
        a: 'RRB strongly advises candidates not to wear spectacles (especially tinted/sunglasses) in the passport photograph. If you wear prescription glasses for vision, check the specific notification, but the standard guidance is to photograph without glasses for consistency with biometric verification.'
      },
      {
        q: 'Is the RRB Group D photo size same as RRB NTPC and ALP?',
        a: 'The photo size is the same: 3.5 × 4.5 cm, 30–70 KB, JPG. However, Group D applications are handled through RRC (Railway Recruitment Cell) rather than RRB, though the document upload portal follows the same technical specifications.'
      }
    ]
  },
  // ─── BATCH 2: Week 2 October 2026 Pages ──────────────────────────────────────
  // 1. CTET Photo Resize
  {
    slug: 'ctet-photo-resize',
    presetId: 'ctet-photo',
    pageTitle: 'CTET Photo Resize 10 to 100 KB (3.5x4.5 cm) December 2026 - SignResize',
    metaDescription: 'Resize CTET photo for December 2026 exam online. Format passport photo to 3.5x4.5 cm, 10 KB to 100 KB JPG with white background for CBSE CTET portal (ctet.nic.in). Free & instant.',
    keywords: 'ctet photo resize, ctet photo size 10 to 100 kb, ctet 2026 photo resize, cbse ctet photo dimensions, ctet photo resizer online, ctet december 2026 photo size, ctet photo 3.5x4.5 cm, ctet photo and signature resize',
    h1: 'CTET Photo Resize & Compressor (10 KB – 100 KB)',
    subheading: 'Official 3.5×4.5 cm passport-style photo with white background and 10–100 KB bounds — fully compliant with the CBSE CTET portal for December 2026 exam.',
    authority: 'Central Board of Secondary Education (CBSE)',
    targetExams: 'CTET December 2026 (Paper I & Paper II), CTET July/September 2026',
    widthPx: 280,
    heightPx: 360,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 10,
    maxKb: 100,
    recommendedKb: 40,
    dpi: 200,
    ink: 'Any (Passport Photo)',
    aspectRatioLabel: '7:9 (3.5×4.5 cm)',
    strictNotice: 'CTET requires a recent passport-size photograph (taken within the last 6 months) with a white or light-coloured background. The photograph must be without dark glasses and in formal attire.',
    relatedTools: ['ctet-signature-resize', 'photo-resizer'],
    tips: [
      'Use a plain white or off-white background — no patterns, colours, or studio gradients.',
      'The photograph must have been taken within the last 6 months from the application date.',
      'Ensure the face is clearly visible, front-facing, with no headgear (except for religious reasons).',
      'Compress to 30–80 KB for optimal portal acceptance within the 10–100 KB range.'
    ],
    faqs: [
      {
        q: 'What is the official CTET photo size for December 2026 exam?',
        a: 'CBSE CTET requires a passport-size photograph of 3.5 cm × 4.5 cm, with a file size between 10 KB and 100 KB in JPG/JPEG format. The photo must have a white or light-coloured background.'
      },
      {
        q: 'What are the CTET photo and signature specifications together?',
        a: 'CTET photo: 3.5 × 4.5 cm, 10–100 KB JPG. CTET signature: 3.5 × 1.5 cm (140 × 60 px), 3–30 KB JPG in black ink running handwriting. Use our CTET Signature Resize tool for the signature.'
      },
      {
        q: 'Is CTET photo the same as NTA NEET photo size?',
        a: 'Both are passport size (3.5×4.5 cm), but the file size ranges differ slightly: CTET allows 10–100 KB while NEET allows 10–200 KB. The CTET portal is managed by CBSE (ctet.nic.in) while NEET is managed by NTA (neet.nta.nic.in).'
      },
      {
        q: 'Can I use an old photograph for CTET 2026 December application?',
        a: 'No. CBSE CTET guidelines require the photograph to have been taken within the last 6 months from the date of application. Using an old photograph can lead to identity mismatch issues at the examination centre.'
      }
    ]
  },
  // 3. SBI PO Signature
  {
    slug: 'sbi-po-signature-resize',
    presetId: 'sbi-po',
    pageTitle: 'SBI PO Signature Resize 10 to 20 KB (140x60 px) 2026 - SignResize',
    metaDescription: 'Resize signature for SBI PO (Probationary Officer) recruitment 2026 online. Format to 140x60 px, 10 to 20 KB JPG for SBI PO portal (sbi.co.in/careers). Free, instant, 100% private.',
    keywords: 'sbi po signature resize, sbi po signature size 10 to 20 kb, sbi po signature 140x60, sbi po 2026 apply online, sbi probationary officer signature format, sbi po signature resize online, state bank signature resize',
    h1: 'SBI PO Signature Resize & Compressor (10 KB – 20 KB)',
    subheading: 'Exact 140×60 px (4.0×2.0 cm) dimensions with 10–20 KB dual-boundary compression for State Bank of India Probationary Officer recruitment portal.',
    authority: 'State Bank of India (SBI)',
    targetExams: 'SBI PO (Probationary Officer) 2026, SBI Management Executive 2026',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ballpoint Ink Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'SBI PO portal mandates running cursive handwriting. Signatures in CAPITAL LETTERS or unnatural styles are rejected during document verification stage.',
    tips: [
      'Sign using a fresh black ballpoint pen on unruled white paper — avoid using a gel or ink pen.',
      'Keep the signature consistent with your bank account signature and identity proofs.',
      'Crop tightly to 140×60 px so the signature fills 75–85% of the image area.',
      'Target 13–18 KB file size for comfortable margin within the 10–20 KB portal limit.'
    ],
    faqs: [
      {
        q: 'What is the SBI PO signature size for 2026 recruitment?',
        a: 'The SBI PO portal requires a handwritten signature of 140 × 60 pixels (4.0 cm × 2.0 cm) in JPG/JPEG format, with a file size strictly between 10 KB and 20 KB and a white background.'
      },
      {
        q: 'Is SBI PO signature size different from SBI Clerk?',
        a: 'No. SBI PO and SBI Clerk both use the same State Bank recruitment portal with identical document upload standards: 140×60 px, 10–20 KB JPG, black ink on white paper.'
      },
      {
        q: 'What is the SBI PO photo size for application?',
        a: 'SBI PO requires a passport-size photo of 3.5 × 4.5 cm (240 × 320 px), between 20 KB and 50 KB in JPG format, with a white or light background taken within the past 3 months.'
      },
      {
        q: 'How many stages are there in the SBI PO 2026 selection process?',
        a: 'SBI PO selection involves 3 stages: Phase I (Preliminary Exam - 100 marks, 1 hour), Phase II (Main Exam - 250 marks + 50 marks Descriptive), and Phase III (Group Exercise + Personal Interview). Document upload is required at the application stage.'
      }
    ]
  },
  // 4. SBI Clerk Signature
  {
    slug: 'sbi-clerk-signature-resize',
    presetId: 'sbi-clerk',
    pageTitle: 'SBI Clerk Signature Resize 10 to 20 KB (140x60 px) | SignResize',
    metaDescription: 'Resize signature for SBI Clerk (Junior Associate) recruitment 2026 online. Format to 140x60 px, 10 to 20 KB JPG in running black ink for SBI portal. Free & private.',
    keywords: 'sbi clerk signature resize, sbi clerk signature size 10 to 20 kb, sbi clerk signature format 2026, sbi junior associate signature resize, sbi clerk 2026 apply online, sbi clerk signature 140x60, state bank clerk signature',
    h1: 'SBI Clerk Signature Resize & Compressor (10 KB – 20 KB)',
    subheading: 'Official 140×60 px (4.0×2.0 cm) signature with strict 10–20 KB bounds for State Bank of India Junior Associate (Clerk) recruitment 2026.',
    authority: 'State Bank of India (SBI)',
    targetExams: 'SBI Clerk (Junior Associate, Customer Support & Sales) 2026, SBI PO, SBI SO',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ballpoint Ink Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'SBI Clerk portal rejects signatures in CAPITAL / BLOCK LETTERS. Natural running handwriting is mandatory. Black ballpoint ink is strictly enforced by portal OCR.',
    tips: [
      'Sign with a black ballpoint pen — the same style as your bank passbook/Aadhaar signature.',
      'Photograph on spotless white unruled paper in good lighting with no shadows.',
      'Compress to exactly 13–18 KB for safe margin within the 10–20 KB portal bound.',
      'Ensure the file downloads as JPG (not PNG or WEBP) — the SBI portal only accepts JPG.'
    ],
    faqs: [
      {
        q: 'What is the SBI Clerk signature size for 2026?',
        a: 'SBI Clerk signature must be 140 × 60 pixels (4.0 cm × 2.0 cm), file size between 10 KB and 20 KB, in JPG/JPEG format with black ink on a white background.'
      },
      {
        q: 'Can SBI Clerk candidates upload a digital signature?',
        a: 'No. SBI requires a handwritten (physical) signature on white paper, photographed/scanned, and uploaded as a JPG. Digital signatures created on screens are not accepted for government bank recruitment portals.'
      },
      {
        q: 'What are the other 3 mandatory digital uploads for SBI Clerk?',
        a: 'In addition to the 10–20 KB signature, candidates must upload a 20–50 KB passport photo (200×230 px), a 20–50 KB left thumb impression (240×240 px), and a 50–100 KB handwritten declaration (800×400 px).'
      },
      {
        q: 'Is there a negative marking in SBI Clerk Prelims 2026?',
        a: 'Yes. SBI Clerk Preliminary Exam has a negative marking of 0.25 marks for each wrong answer. There are NO sectional cutoffs; selection is based on overall aggregate merit.'
      }
    ],
    relatedTools: ['sbi-clerk-photo-resize', 'sbi-clerk-thumb-impression-resize', 'sbi-clerk-handwritten-declaration-resize', 'sbi-signature-resize']
  },
  // 4b. SBI Clerk Photo
  {
    slug: 'sbi-clerk-photo-resize',
    presetId: 'sbi-clerk-photo',
    pageTitle: 'SBI Clerk Photo Resize: 20–50 KB (200×230 px) | SignResize',
    metaDescription: 'Resize and crop passport photo for SBI Clerk (Junior Associate) 2026 online. Preferred 200×230 px (3.5×4.5 cm), 20 to 50 KB JPG with light background. Free & private.',
    keywords: 'sbi clerk photo resize, sbi clerk photo size, sbi clerk photo resizer, sbi image resizer, sbi photo size 20 to 50 kb, sbi photo resizer, sbi junior associate photo format, sbi photo and signature size converter',
    h1: 'SBI Clerk Photo Resize & Crop Tool (20 KB – 50 KB)',
    subheading: 'Preferred 200×230 px passport photo setting with 20–50 KB bounds for State Bank of India Junior Associate application portal.',
    authority: 'State Bank of India (SBI)',
    targetExams: 'SBI Clerk (Junior Associate, Customer Support & Sales) 2026, SBI PO, SBI SO',
    widthPx: 200,
    heightPx: 230,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 20,
    maxKb: 50,
    recommendedKb: 35,
    dpi: 200,
    ink: 'Light / Pure White Background',
    aspectRatioLabel: '3.5:4.5 (~200×230 px)',
    guidanceLabel: 'SBI Junior Associate guidance',
    verifiedOn: '2026-11-07',
    pixelNote: 'SBI describes 200 × 230 pixels as preferred; check your application notice.',
    physicalSizeNote: 'The photo size is 3.5 × 4.5 cm; pixel dimensions are preferred, not an exact conversion.',
    sources: [{ label: 'SBI Junior Associate photo and signature FAQ', url: 'https://sbi.co.in/web/careers/junior-associate' }],
    strictNotice: 'SBI portal requires a recent colored passport photograph taken against a light or pure white background within 3 months. Caps and dark spectacles are not allowed; religious headwear may be worn if it does not cover the face.',
    tips: [
      'Ensure your face occupies 75% to 80% of the image frame with both ears visible.',
      'Take the photo against a plain white wall or background in even, natural lighting.',
      'Do not wear tinted glasses or hats; religious headwear is allowed if it does not cover the face.',
      'Compress to 30–45 KB to safely sit inside the 20 KB to 50 KB limit.'
    ],
    faqs: [
      {
        q: 'What is the SBI Clerk photo size for 2026 application?',
        a: 'SBI lists 200 × 230 pixels as the preferred photo dimensions (photo size 3.5 cm × 4.5 cm) in JPG/JPEG format, with a file size strictly between 20.0 KB and 50.0 KB on a light or white background.'
      },
      {
        q: 'Are spectacles allowed in the SBI Clerk passport photo?',
        a: 'Everyday prescription spectacles are allowed only if there is zero glare or flash reflection on the lenses and the eyes are clearly visible. Tinted glasses, sunglasses, or thick frames that obscure eye features are strictly prohibited.'
      },
      {
        q: 'What other documents must be uploaded for SBI Clerk?',
        a: 'Candidates must upload 4 items: Passport Photo (20–50 KB), Signature in black ink (10–20 KB, 140×60 px), Left Thumb Impression (20–50 KB, 240×240 px), and Handwritten Declaration (50–100 KB, 800×400 px).'
      },
      {
        q: 'Why does the SBI portal reject my photo file?',
        a: 'Common reasons include file size outside 20–50 KB bounds, saving in PNG/WEBP format instead of JPG, dark or patterned backgrounds, and uneven shadows across the face.'
      }
    ],
    relatedTools: ['sbi-clerk-signature-resize', 'sbi-clerk-thumb-impression-resize', 'sbi-clerk-handwritten-declaration-resize', 'photo-resizer']
  },
  // 5. Rajasthan Police Signature (SSO verified)
  {
    slug: 'rajasthan-police-signature-resize',
    presetId: 'rajasthan-police-sig',
    pageTitle: 'Rajasthan Police Constable Signature Resize 20 to 50 KB (SSO Portal) – SignResize',
    metaDescription: 'Resize signature for Rajasthan Police Constable via SSO Portal (sso.rajasthan.gov.in). Format to 280×80 px, 20–50 KB JPG in black/dark blue ink. Free & private.',
    keywords: 'rajasthan police signature resize, rajasthan police constable signature size, rajasthan sso signature 20 to 50 kb, police.rajasthan.gov.in signature format, raj police signature resize online',
    h1: 'Rajasthan Police Signature Resize (SSO · 20–50 KB)',
    subheading: 'Standard 280×80 px, 20–50 KB JPG signature preset for Rajasthan Police Constable applications via SSO Rajasthan (sso.rajasthan.gov.in) — switch tabs above for Photo (50–100 KB).',
    authority: 'Rajasthan Police / SSO Portal (sso.rajasthan.gov.in)',
    targetExams: 'Rajasthan Police Constable (District Police, RAC/MBC, Telecom, Driver)',
    widthPx: 280,
    heightPx: 80,
    widthCm: 3.5,
    heightCm: 1.5,
    minKb: 20,
    maxKb: 50,
    recommendedKb: 35,
    dpi: 200,
    ink: 'Black or Dark Blue Ballpoint Ink',
    aspectRatioLabel: '7:2 (280×80 px)',
    relatedTools: ['rajasthan-police-constable-photo-signature-resize', 'rajasthan-police-photo-resize', 'make-signature-background-white'],
    strictNotice: 'SSO Rajasthan (sso.rajasthan.gov.in) typically enforces 20–50 KB JPG for signatures and 50–100 KB JPG for photos (older templates occasionally used 10–20 KB / 20–50 KB). Sign in running handwriting (no ALL CAPS) and confirm the live upload prompt.',
    tips: [
      'Sign in running cursive handwriting with black or dark blue ballpoint ink on plain white unruled paper.',
      'Target 30–40 KB JPG so your file stays safely inside the 20–50 KB SSO portal limit.',
      'Use Clean White Paper filter to remove mobile camera shadows or yellowish tint.',
      'Switch to the SSO Photo tab above to resize your photo (350×450 px, 50–100 KB).'
    ],
    faqs: [
      {
        q: 'What is the Rajasthan Police signature size on SSO Rajasthan?',
        a: 'Rajasthan Police applications via sso.rajasthan.gov.in typically require a JPG signature between 20 KB and 50 KB (280 × 80 px default), signed in black or dark blue ink on plain white paper. If a specific sub-portal asks for 10–20 KB, adjust the KB slider directly.'
      },
      {
        q: 'What is the Rajasthan Police Constable photo size?',
        a: 'Standard SSO Rajasthan requirement for passport photo is 50 KB to 100 KB JPG (350 × 450 px / 3.5 × 4.5 cm) against a plain white or light background.'
      },
      {
        q: 'Where are Rajasthan Police Constable official notifications published?',
        a: 'All official notifications are published on police.rajasthan.gov.in and applications are submitted through sso.rajasthan.gov.in.'
      }
    ]
  },
  // 6. Rajasthan Police Photo (SSO verified)
  {
    slug: 'rajasthan-police-photo-resize',
    presetId: 'rajasthan-police-photo',
    pageTitle: 'Rajasthan Police Photo Resize 50 to 100 KB (SSO Portal · 350×450 px) – SignResize',
    metaDescription: 'Resize passport photo for Rajasthan Police Constable via SSO Portal (sso.rajasthan.gov.in) to 350×450 px, 50–100 KB JPG with plain white background.',
    keywords: 'rajasthan police photo resize, rajasthan police constable photo size, rajasthan sso photo 50 to 100 kb, police.rajasthan.gov.in photo size, raj police photo resizer online',
    h1: 'Rajasthan Police Photo Resize (SSO · 50–100 KB)',
    subheading: 'Standard 350×450 px (3.5×4.5 cm), 50–100 KB JPG passport photo preset for Rajasthan Police Constable via SSO Rajasthan (sso.rajasthan.gov.in).',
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
    ink: 'Any (Plain White / Light Background)',
    aspectRatioLabel: '7:9 (3.5×4.5 cm)',
    relatedTools: ['rajasthan-police-constable-photo-signature-resize', 'rajasthan-police-signature-resize', 'background-remover'],
    strictNotice: 'Standard SSO Rajasthan (sso.rajasthan.gov.in) photo limit is 50–100 KB JPG (white/light plain background, recent, no caps/dark glasses). If your live screen requests 20–50 KB instead, adjust the target KB slider inside the tool.',
    tips: [
      'Take a recent color passport photograph in bright, even light against a plain white or light wall.',
      'Face should fill ~60–70% of the frame with both ears clearly visible; no caps or dark glasses.',
      'Target 65–85 KB JPG so your file clears the 50–100 KB SSO portal validation easily.',
      'Switch to the SSO Signature tab above to prepare your signature (280×80 px, 20–50 KB).'
    ],
    faqs: [
      {
        q: 'What is the photo size for Rajasthan Police Constable on SSO portal?',
        a: 'SSO Rajasthan (sso.rajasthan.gov.in) typically requires a recent passport-size color JPG photograph of 350 × 450 px (3.5 × 4.5 cm) strictly between 50 KB and 100 KB with a plain white or light background.'
      },
      {
        q: 'What is the Rajasthan Police 5 km running time and height/chest?',
        a: 'Male 5 km run: 25 minutes; Female 5 km run: 35 minutes (Ex-servicemen / Sahariya TSP: 30 minutes). Height: 168 cm male (160 cm Sahariya) and 152 cm female. Male chest: 81–86 cm (5 cm expansion). Full guide: /blog/rajasthan-police-constable-5km-running-height-chest-syllabus-sso-photo-guide/.'
      },
      {
        q: 'Is Rajasthan Police photo size the same as RPSC?',
        a: 'The standard passport photo size (3.5×4.5 cm) is used by both RPRB and RPSC, but specific KB limits and exact portal requirements may vary. Always check the official notification for the exact specifications of each recruitment cycle.'
      }
    ]
  },
  // 7. Bihar Police Signature (CSBC corrected)
  {
    slug: 'bihar-police-signature-resize',
    presetId: 'bihar-police-sig',
    pageTitle: 'Bihar Police Constable Signature Resize 15 to 25 KB (CSBC Hindi & EN) – SignResize',
    metaDescription: 'Resize Hindi & English signatures for CSBC Bihar Police Constable (csbc.bihar.gov.in). Format to 140×60 px, 15 to 25 KB JPG in black or blue ink. Free, instant, 100% private.',
    keywords: 'bihar police signature resize, bihar police constable signature size, csbc signature resize, bihar police hindi english signature 15 to 25 kb, csbc.bihar.gov.in signature format, bihar police bharti signature',
    h1: 'Bihar Police Constable Signature Resize (CSBC · 15–25 KB)',
    subheading: 'CSBC Bihar Police Constable (csbc.bihar.gov.in) requires two separate signatures — Hindi & English — typically 15–25 KB JPG (140×60 px) in black or blue ink on plain white paper.',
    authority: 'Central Selection Board of Constable (CSBC)',
    targetExams: 'Bihar Police Constable (CSBC Sipahi) — Hindi & English Signature Uploads',
    widthPx: 140,
    heightPx: 60,
    widthCm: 3.5,
    heightCm: 1.5,
    minKb: 15,
    maxKb: 25,
    recommendedKb: 20,
    dpi: 200,
    ink: 'Black or Blue Ink on Plain White Paper',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'Authority correction: Bihar Police Constable is conducted by CSBC (csbc.bihar.gov.in), not BPSSC (BPSSC conducts SI/Daroga). CSBC requires BOTH a Hindi signature and an English signature as separate JPG files, typically 15–25 KB each — confirm the exact KB band on your live form.',
    relatedTools: ['bihar-police-constable-photo-signature-resize', 'bihar-police-photo-resize', 'make-signature-background-white'],
    tips: [
      'Prepare two separate files: one signature in Hindi (Devanagari running hand) and one in English (no block capitals).',
      'Sign with a black or blue ballpoint pen on plain unruled white paper and crop closely around the strokes.',
      'Target 18–22 KB JPG so both files stay comfortably inside the 15–25 KB CSBC limit.',
      'Enable the Clean White Paper filter to remove phone shadows or yellow tint before uploading.'
    ],
    faqs: [
      {
        q: 'What is the CSBC Bihar Police Constable signature size (Hindi & English)?',
        a: 'CSBC Bihar Police Constable (csbc.bihar.gov.in) requires two separate JPG signature uploads — one in English and one in Hindi — typically between 15 KB and 25 KB each (140 × 60 px / 3.5 × 1.5 cm proportion), signed in black or blue ink on plain white paper.'
      },
      {
        q: 'Who conducts Bihar Police Constable — CSBC or BPSSC?',
        a: 'Central Selection Board of Constable (CSBC, csbc.bihar.gov.in) conducts Bihar Police Constable (Sipahi) recruitment. BPSSC (bpssc.bihar.gov.in) conducts Sub-Inspector (SI/Daroga) and equivalent officer-level recruitments.'
      },
      {
        q: 'What is the Bihar Police Constable photo size for CSBC?',
        a: 'Recent CSBC Constable applications typically require a color passport photo between 15 KB and 25 KB JPG (some older notices mention up to 50 KB) with a plain white/light background, taken within 2 months. Always check your live form prompt.'
      },
      {
        q: 'Can I use blue ink for Bihar Police Constable signatures?',
        a: 'Yes. CSBC accepts clear black or blue ballpoint ink on plain white paper, provided both Hindi and English signatures are crisp, legible, and in natural running handwriting (not capital block letters).'
      }
    ]
  },
  // 8. Bihar Police Photo (CSBC corrected)
  {
    slug: 'bihar-police-photo-resize',
    presetId: 'bihar-police-photo',
    pageTitle: 'Bihar Police Constable Photo Resize 15 to 25 KB (CSBC · 3.5×4.5 cm) – SignResize',
    metaDescription: 'Resize passport photo for CSBC Bihar Police Constable (csbc.bihar.gov.in) to 15–25 KB JPG (3.5×4.5 cm, white background). Editable target KB for older 20–50 KB or BPSSC SI forms.',
    keywords: 'bihar police photo resize, bihar police constable photo size, csbc photo resize 15 to 25 kb, bihar police photo 3.5x4.5, csbc.bihar.gov.in photo upload, bihar police photo resizer online',
    h1: 'Bihar Police Constable Photo Resize (CSBC · 15–25 KB)',
    subheading: 'CSBC Bihar Police Constable (csbc.bihar.gov.in) passport photo preset: 200×230 px (3.5×4.5 cm), 15–25 KB JPG, plain white/light background, taken within the last 2 months.',
    authority: 'Central Selection Board of Constable (CSBC)',
    targetExams: 'Bihar Police Constable (CSBC Sipahi) — Editable for BPSSC SI / older 20–50 KB cycles',
    widthPx: 200,
    heightPx: 230,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 15,
    maxKb: 25,
    recommendedKb: 20,
    dpi: 200,
    ink: 'Color Passport Photo',
    aspectRatioLabel: '20:23 (3.5×4.5 cm)',
    strictNotice: 'CSBC (csbc.bihar.gov.in) conducts Bihar Police Constable (not BPSSC). Standard CSBC Constable photo size is 15–25 KB JPG (some older notices/cycles allow up to 50 KB; BPSSC SI often allows 20–100 KB). Use the KB slider if your live form shows a different range.',
    relatedTools: ['bihar-police-constable-photo-signature-resize', 'bihar-police-signature-resize', 'background-remover'],
    tips: [
      'Use a recent color photograph (taken within the last 2 months) against a plain white or light background.',
      'Look directly at the camera with both ears visible; do not wear caps, dark glasses, or tinted spectacles.',
      'Target 18–22 KB JPG to pass the strict 15–25 KB CSBC Constable check cleanly.',
      'Remember CSBC also requires TWO separate signatures (Hindi & English, 15–25 KB each) — switch tabs above or use our combined tool.'
    ],
    faqs: [
      {
        q: 'What is the CSBC Bihar Police Constable photo size in KB?',
        a: 'CSBC (csbc.bihar.gov.in) typically requires a recent color passport photograph between 15 KB and 25 KB in JPG format on a plain white/light background. Some older or separate Bihar notices allow up to 50 KB (or 20–100 KB for BPSSC SI), so verify the exact upload box prompt.'
      },
      {
        q: 'What are the Bihar Police Constable height (165 cm) and chest requirements?',
        a: 'Height: 165 cm for General/BC males, 160 cm for EBC/SC/ST males, and 155 cm for all female candidates. Chest (male only): 81–86 cm for Gen/BC and 79–84 cm for SC/ST (minimum 5 cm expansion). Minimum weight for females is 48 kg.'
      },
      {
        q: 'What is the age limit for Bihar Police Constable?',
        a: 'General (UR) male & female: 18–25 years; BC/EBC male: 18–27 years; BC/EBC female: 18–28 years; SC/ST male & female: 18–30 years (with Bihar Home Guard and reserved relaxations per official CSBC notification).'
      },
      {
        q: 'Where can I check the full 100-mark physical test (PET) scoring chart?',
        a: 'See our bilingual EN/HI Bihar Police Constable Physical Test Marks Guide linked in the related articles for the complete Running (50 marks), Shot Put/Gola Fek (25 marks), and High Jump (25 marks) table.'
      }
    ]
  },
  // 9. MP Police Signature
  {
    slug: 'mp-police-signature-resize',
    presetId: 'mp-police-sig',
    pageTitle: 'MP Police Constable Signature & Photo Resize (MPESB · 10–20 KB) – SignResize',
    metaDescription: 'Resize MP Police Constable signature (140×60 px, 10–20 KB JPG, black ink) & photo (240×320 px, 20–50 KB) for MPESB (esb.mp.gov.in). Includes MPESB combined template (30–200 KB) rules.',
    keywords: 'mp police signature resize, mp police constable signature size, mpesb signature resize 2026, mp police signature 10 to 20 kb, madhya pradesh police signature format, vyapam police signature resize, esb.mp.gov.in photo signature',
    h1: 'MP Police Signature & Photo Resize (MPESB · 10–20 KB)',
    subheading: '140×60 px (10–20 KB JPG) black-ink signature preset for MP Police Constable via MPESB (esb.mp.gov.in, formerly MPPEB/Vyapam) — switch tabs above for Photo (20–50 KB).',
    authority: 'MPESB (formerly MPPEB / Vyapam)',
    targetExams: 'MP Police Constable (GD / SAF / Radio), MP Police SI — esb.mp.gov.in',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ink Only (Running Hand)',
    aspectRatioLabel: '7:3 (~140×60 px)',
    relatedTools: ['mp-police-photo-resize', 'make-signature-background-white', 'photo-with-name-and-date-maker'],
    strictNotice: 'MPESB (esb.mp.gov.in) rejects ALL CAPITAL / block-letter signatures. Sign in natural running handwriting with black ink on plain white paper. When uploading the combined MPESB template sheet (Photo + Signature + Declaration), the full template file limit is 30–200 KB JPG.',
    tips: [
      'Sign in natural running handwriting with black ballpoint ink on white unruled paper.',
      'Export individual signatures at 140×60 px, strictly between 10 KB and 20 KB JPG.',
      'For the MPESB combined template (Photo with Name & Date slate + Signature + Handwritten Declaration), keep the combined JPG between 30 KB and 200 KB.',
      'Apply Clean White Paper filter to remove phone shadows before uploading.'
    ],
    faqs: [
      {
        q: 'What is the MP Police Constable photo and signature size for MPESB (esb.mp.gov.in)?',
        a: 'Individual signature: 140 × 60 px, 10–20 KB JPG in black ink (no capital letters). Individual passport photo: 3.5 × 4.5 cm (240 × 320 px), 20–50 KB JPG, plain white background with name & date slate (≤3 months old). Combined MPESB template sheet (Photo + Signature + Declaration): 30–200 KB JPG.'
      },
      {
        q: 'Is MP Police recruitment conducted by MPESB or MPPEB/Vyapam?',
        a: 'It is conducted by the Madhya Pradesh Employees Selection Board (MPESB, esb.mp.gov.in), formerly named MPPEB / Vyapam.'
      },
      {
        q: 'What are the MP Police Constable height, chest, and 800m running time?',
        a: 'Height: 168 cm (male Gen/OBC/SC), 160 cm (male ST), 155 cm (all females). Male chest: 81–86 cm Gen/OBC/SC (76–81 cm ST; 5 cm expansion). PET (100 marks added to merit): 800m run (40 marks), Long Jump (30 marks), Shot Put (30 marks — 7.26 kg male / 4 kg female). Full chart: /blog/mp-police-constable-2026-vacancy-syllabus-physical-chart-salary/.'
      },
      {
        q: 'What is the MP Police Constable salary and written syllabus?',
        a: 'Written CBT: 100 MCQs (100 marks, 120 min, zero negative marking) — GK & Reasoning (40), Intellectual/Mental Ability (30), Science & Arithmetic (30). Pay scale: Level 4 (₹19,500–₹62,000), starting stipend rule during probation (70%/80%/90% basic pay per MP govt rules).'
      }
    ]
  },
  // 10. MP Police Photo
  {
    slug: 'mp-police-photo-resize',
    presetId: 'mp-police-photo',
    pageTitle: 'MP Police Constable Photo & Signature Resize (MPESB · 20–50 KB) – SignResize',
    metaDescription: 'Resize MP Police Constable photo (240×320 px, 20–50 KB JPG, white background + name/date slate) & signature (140×60 px, 10–20 KB) for MPESB (esb.mp.gov.in).',
    keywords: 'mp police photo resize, mp police constable photo size, mpesb photo resize, mp police photo 20 to 50 kb, mp police slate photo, esb.mp.gov.in photo size, vyapam police photo size',
    h1: 'MP Police Photo & Signature Resize (MPESB · 20–50 KB)',
    subheading: '3.5×4.5 cm (240×320 px, 20–50 KB JPG) passport photo preset for MPESB (esb.mp.gov.in) — switch tabs above for Signature (10–20 KB).',
    authority: 'MPESB (formerly MPPEB / Vyapam)',
    targetExams: 'MP Police Constable (GD / SAF / Radio), MP Police SI — esb.mp.gov.in',
    widthPx: 240,
    heightPx: 320,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 20,
    maxKb: 50,
    recommendedKb: 35,
    dpi: 200,
    ink: 'Any (Plain White Background)',
    aspectRatioLabel: '3:4 (3.5×4.5 cm)',
    relatedTools: ['mp-police-signature-resize', 'photo-with-name-and-date-maker', 'background-remover'],
    strictNotice: 'MPESB (esb.mp.gov.in) requires a recent photo (within 3 months) on a plain white background displaying a slate/strip with your full name and photo date (DOP). No caps, masks, or dark glasses. Combined template sheet (Photo + Sign + Declaration) limit is 30–200 KB JPG.',
    tips: [
      'Use bright, even lighting against a plain white or very light background — both ears clearly visible.',
      'Include a clear slate/strip showing your full name and date of photograph (within 3 months).',
      'Compress individual photos to 25–45 KB (inside 20–50 KB JPG). For the combined MPESB template sheet, keep the JPG between 30–200 KB.',
      'Switch to the MPESB Signature tab above to resize your black-ink signature (140×60 px, 10–20 KB).'
    ],
    faqs: [
      {
        q: 'What is the photo size for MP Police Constable on MPESB (esb.mp.gov.in)?',
        a: 'Individual passport photo: 3.5 × 4.5 cm (240 × 320 px), 20–50 KB JPG, plain white background, taken within 3 months with name & date slate. Combined MPESB template (Photo + Signature + Declaration): 30–200 KB JPG.'
      },
      {
        q: 'What is the MP Police Constable 800m running time and physical chart (100 marks)?',
        a: 'MP Police Constable PET carries 100 marks added directly to the 100-mark written CBT (200 total): 800m run (40 marks — 1 attempt; male full 40 ≤124.2 s, female full 40 ≤176 s), Long Jump (30 marks — 3 attempts), and Shot Put (30 marks — 3 attempts, 7.26 kg male / 4 kg female).'
      },
      {
        q: 'What is the MP Police Constable height, chest, and salary?',
        a: 'Height: 168 cm male Gen/OBC/SC (160 cm ST) and 155 cm all females. Male chest: 81–86 cm Gen/OBC/SC (76–81 cm ST, min 5 cm expansion). Basic pay scale: ₹19,500–₹62,000 (Level 4, 7th CPC) with MP govt probation stipend rules (70%/80%/90%).'
      },
      {
        q: 'Where do I check MP Police Constable vacancy updates and notifications?',
        a: 'All official MP Police Constable notifications, rulebooks, exam calendars, and admit cards are published exclusively on esb.mp.gov.in (MPESB).'
      }
    ]
  },
  {
    slug: 'teletalk-photo-signature-resize',
    presetId: 'teletalk-bd',
    pageTitle: 'Teletalk Photo & Signature Resizer 300x300 (100 KB) Online - SignResize',
    metaDescription: 'Free Teletalk Bangladesh photo and signature resizer tool. Resize photo to 300x300 px (100 KB) and signature to 300x80 px (60 KB) for Teletalk All Jobs (alljobs.teletalk.com.bd), BCS (BPSC), and NTRCA recruitment portals.',
    keywords: 'teletalk photo resizer 300x300, teletalk signature resizer 300x80, teletalk photo resizer 100kb, bpsc photo resizer bangladesh, ntrca photo resizer, alljobs teletalk photo size editor',
    h1: 'Teletalk Bangladesh Photo & Signature Resizer (300×300 / 300×80)',
    subheading: 'Official 300×300 px (100 KB max) photo and 300×80 px (60 KB max) signature presets compliant with Teletalk All Jobs, BPSC (BCS), and NTRCA recruitment portals in Bangladesh. রঙিন ছবি ৩০০×৩০০ পিক্সেল (সর্বোচ্চ ১০০ KB) ও স্বাক্ষর ৩০০×৮০ পিক্সেল (সর্বোচ্চ ৬০ KB)।',
    authority: 'Teletalk Bangladesh & BPSC (alljobs.teletalk.com.bd)',
    targetExams: 'Teletalk All Jobs Portal, DGME Medical MBBS/BDS Admission, Jahangirnagar University (JU), Jagannath University (JnU), BCS (Bangladesh Public Service Commission), NTRCA, Primary School Assistant Teacher, Railway Bangladesh',
    widthPx: 300,
    heightPx: 300,
    widthCm: 3.5,
    heightCm: 3.5,
    minKb: 10,
    maxKb: 100,
    recommendedKb: 60,
    dpi: 200,
    ink: 'Black / Dark Blue Ink',
    aspectRatioLabel: '1:1 (300×300 px)',
    strictNotice: 'Teletalk portals strictly reject photos not matching 300×300 pixels (100 KB max) or signatures not matching 300×80 pixels (60 KB max). Color photos only — greyscale, black-and-white, or inverted selfie scans are rejected by alljobs.teletalk.com.bd.',
    admissionSeason: {
      id: 'november-2026-admissions',
      badge: '2026–27 Admission Windows',
      heading: 'November 2026 admission season',
      intro: 'Major Bangladesh university and medical admissions opening in November 2026 are listed below. Teletalk-powered admissions use 300×300 px photos (≤100 KB) and 300×80 px signatures (≤60 KB), while Dhaka University and Rajshahi University run their own portals with distinct portrait specs.',
      items: [
        {
          name: 'DGME Medical (MBBS & BDS 2026–27)',
          window: 'Circular delayed beyond 15–18 November 2026 estimate · Awaited on dgme.teletalk.com.bd · Tentative test 18 December 2026',
          specNote: 'dgme.teletalk.com.bd — Teletalk standard 300×300 px photo (10–100 KB) & 300×80 px signature (5–60 KB). Verify once 2026-27 DGME circular publishes.',
          href: '/bd/medical-admission-photo-resizer/',
          ctaLabel: 'Open Medical Admission Resizer'
        },
        {
          name: 'Jahangirnagar University (JU 2026–27)',
          window: 'Applications 22 November (10 AM) – 15 December 2026 (11:59 PM) · 1,848 seats',
          specNote: 'admission.juniv.edu — 300×300 px colour photo (≤100 KB JPG) & 300×80 px signature (≤60 KB JPG). Admit card from 25 December 2026.',
          href: '/bd/ju-admission-photo-signature-resizer/',
          ctaLabel: 'Open JU Admission Resizer'
        },
        {
          name: 'Agricultural Cluster (ACAS 2026–27)',
          window: 'Applications 25 November – 15 December 2026 · 3,795 seats · Test 2 January 2027',
          specNote: 'acas.edu.bd — passport colour JPG photo up to 50 KB (face & ears visible; 300×300 px tool default).',
          href: '/bd/agri-cluster-photo-resizer/',
          ctaLabel: 'Open Agri Cluster Resizer'
        },
        {
          name: 'Jagannath University (JnU 2026–27)',
          window: 'Applications 15 November – 10 December 2026',
          specNote: 'Teletalk-linked admission flow — standard 300×300 px photo (≤100 KB) & 300×80 px signature (≤60 KB); confirm on the live 15 Nov notice.',
          href: '/bd/',
          ctaLabel: 'Open Bangladesh Directory'
        },
        {
          name: 'Dhaka University (DU 2026–27)',
          window: 'Applications 11 November (12 PM) – 25 November 2026 (11:59 PM)',
          specNote: 'admission.eis.du.ac.bd (university portal, not Teletalk) — requires a portrait photo of at least 450×550 px and at least 20 KB (preset: 450×550 px, 30–200 KB) in JPG with a plain white background, rather than Teletalk 300×300 px standard.'
        },
        {
          name: 'Rajshahi University (RU 2026–27)',
          window: 'Applications 15 November (12 PM) – 30 November 2026 (11:59 AM)',
          specNote: 'admission.ru.ac.bd (university portal, not Teletalk) — requires 300×400 px color JPG photo (≤100 KB) plus selfie capture via the RU Admission app.'
        }
      ]
    },
    tips: [
      'Ensure photograph resolution is exactly 300×300 pixels and file size is under 100 KB.',
      'Signature must be exactly 300×80 pixels with maximum file size of 60 KB.',
      'Use a clean white background for both photograph and signature scans.',
      'Save as JPG/JPEG format before uploading to alljobs.teletalk.com.bd.'
    ],
    faqs: [
      {
        q: 'What is the official Teletalk Bangladesh photo size for 2026?',
        a: 'Teletalk Bangladesh mandates a photograph dimension of 300 × 300 pixels with a file size not exceeding 100 KB in JPG/JPEG format.'
      },
      {
        q: 'What is the official Teletalk signature size limit?',
        a: 'The signature must be strictly 300 × 80 pixels in width by height, with a file size not exceeding 60 KB.'
      },
      {
        q: 'Which Bangladesh government job portals use Teletalk photo standards?',
        a: 'Almost 90%+ of Bangladesh government job application portals, including Teletalk All Jobs (alljobs.teletalk.com.bd), BPSC (BCS Exam), NTRCA, and Directorate of Primary Education use these exact specifications.'
      },
      {
        q: 'Which November 2026 Bangladesh admissions use Teletalk 300×300 and 300×80 upload rules?',
        a: 'DGME Medical MBBS/BDS Admission (test 18 December 2026 on dgme.teletalk.com.bd), Jahangirnagar University (JU, 22 November–15 December 2026 on admission.juniv.edu), and Jagannath University (JnU, through 10 December 2026) follow the 300×300 px photo (≤100 KB) and 300×80 px signature (≤60 KB) JPG format. Dhaka University (admission.eis.du.ac.bd) and Rajshahi University (admission.ru.ac.bd, 300×400 px) use separate university portals.'
      },
      {
        q: 'টেলিটক অনলাইন আবেদনে ছবি ও স্বাক্ষরের মাপ কত? (What are Teletalk photo and signature sizes in Bangla?)',
        a: 'টেলিটক অল জবস (alljobs.teletalk.com.bd), বিসিএস (BPSC), প্রাথমিক সহকারী শিক্ষক ও এনটিআরসিএ পোর্টালে রঙিন ছবির মাপ ৩০০ × ৩০০ পিক্সেল (সর্বোচ্চ ১০০ KB) এবং স্বাক্ষরের মাপ ৩০০ × ৮০ পিক্সেল (সর্বোচ্চ ৬০ KB) হতে হবে। উভয় ফাইল JPG/JPEG ফরম্যাটে হতে হবে।'
      },
      {
        q: 'টেলিটক পোর্টালে "Photo dimensions must be 300x300 pixels" ইরর দেখালে কী করবেন?',
        a: 'টেলিটক সার্ভার স্বয়ংক্রিয়ভাবে ইনপুট ছবির পিক্সেল পরীক্ষা করে। ১ পিক্সেল কম বা বেশি (যেমন ২৯৯×২৯৯ বা ৩০১×৩০০) হলেও ফাইল বাতিল হয়। SignResize টুল ব্যবহার করলে স্বয়ংক্রিয়ভাবে সঠিক ৩০০×৩০০ এবং ৩০০×৮০ পিক্সেলে লক হয়ে ফাইল ডাউনলোড হবে, যা প্রথমবারেই গৃহীত হবে।'
      }
    ]
  },
  {
    slug: 'ppsc-signature-resize',
    presetId: 'ppsc-pk',
    pageTitle: 'PPSC Photo Resize 25 KB (200×230 px) Online - SignResize',
    metaDescription: 'Free PPSC Pakistan photo resizer tool. Format your photo to 200×230 px and strictly under 25 KB JPG for Punjab Public Service Commission (PPSC), SPSC, KPPSC & BPSC photo-only portals.',
    keywords: 'ppsc photo resizer 25kb, ppsc image resizer 200x230, ppsc pakistan photo size, ppsc online application photo crop',
    h1: 'PPSC Pakistan Photo Resizer (≤ 25 KB)',
    subheading: 'Calibrated 200×230 px photograph preset (≤25 KB JPG) for PPSC Punjab Public Service Commission, SPSC, KPPSC & BPSC online recruitment portals (photo upload only).',
    authority: 'Punjab Public Service Commission (PPSC Pakistan)',
    targetExams: 'PPSC Lecturer, PPSC Educator, SPSC, KPPSC, BPSC Pakistan Photo-Only Portals',
    widthPx: 200,
    heightPx: 230,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 5,
    maxKb: 25,
    recommendedKb: 18,
    dpi: 200,
    ink: 'Plain Light Blue or White Background',
    aspectRatioLabel: '200×230 px (≤ 25 KB)',
    strictNotice: 'PPSC and Pakistan provincial PSC portals are photo-only uploads (no signature image upload) and automatically reject any photograph exceeding 25 KB.',
    tips: [
      'Ensure the resulting JPG photo is 24.9 KB or less before uploading to ppsc.gop.pk.',
      'Photograph must feature a light blue or plain white background.',
      'PPSC online recruitment forms require your photograph only — no signature scan is uploaded.'
    ],
    faqs: [
      {
        q: 'What is the maximum file size for PPSC Pakistan photo upload?',
        a: 'PPSC Pakistan strictly enforces a maximum file size of 25 KB in JPG format for candidate photograph uploads.'
      },
      {
        q: 'Does PPSC require a signature image upload too?',
        a: 'No — PPSC and Pakistani provincial/federal PSC portals (FPSC, KPPSC, SPSC, BPSC) require a photograph upload only.'
      },
      {
        q: 'What are the required dimensions for PPSC photo?',
        a: 'The standard dimensions for PPSC photograph are 200 pixels width by 230 pixels height.'
      }
    ]
  },
  {
    slug: 'fpsc-photo-resize',
    presetId: 'fpsc-pk',
    pageTitle: 'FPSC Photo Resize 30 KB (200×230 px) Online - SignResize',
    metaDescription: 'FPSC Pakistan photo resizer tool. Compress photo to under 30 KB (200×230 px JPG) for Federal Public Service Commission (FPSC) CSS and General Recruitment photo-only portals.',
    keywords: 'fpsc photo resizer 30kb, fpsc css photo size editor, fpsc online application photo resizer, federal public service commission photo size',
    h1: 'FPSC Pakistan Photo Resizer (≤ 30 KB)',
    subheading: 'Exact 200×230 px passport photo preset with 30 KB JPG cap for FPSC CSS Competitive Exam and Federal General Recruitment portals (photo upload only).',
    authority: 'Federal Public Service Commission (FPSC Pakistan)',
    targetExams: 'FPSC CSS Competitive Exam, FPSC General Recruitment, Federal Ministry Jobs, NTS Federal',
    widthPx: 200,
    heightPx: 230,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 5,
    maxKb: 30,
    recommendedKb: 22,
    dpi: 200,
    ink: 'Black / Blue Ink',
    aspectRatioLabel: '200×230 px (≤ 30 KB)',
    strictNotice: 'FPSC online portal requires photos under 30 KB and signatures under 25 KB in JPG format.',
    tips: [
      'Crop tight around head and shoulders for CSS application.',
      'Ensure background is plain light blue or white.'
    ],
    faqs: [
      {
        q: 'What is the FPSC photo size requirement for CSS exam?',
        a: 'FPSC requires a photograph under 30 KB with approximate dimensions of 200 × 230 pixels.'
      }
    ]
  },
  {
    slug: 'prc-photo-signature-resize-philippines',
    presetId: 'prc-ph',
    pageTitle: 'PRC LERIS 2×2 Photo Requirements 2027 — Online vs Printed Rules | SignResize',
    metaDescription: 'Free PRC LERIS 2×2 photo resizer (600×600 px, ≤100 KB JPG) for 2027 board exams (LET Mar/Sep, PNLE Nursing, Engineering). Online vs printed passport + name tag rules; AI-generated photos disapproved.',
    keywords: 'prc leris 2x2 photo requirements 2027, prc photo size white background collared, prc ai generated photo disapproved, prc online vs printed petition photo name tag, let pnle engineering 2027 photo',
    h1: 'PRC LERIS 2×2 Photo Resizer & Requirements (2027 Board Exams)',
    subheading: 'Resize your real, unfiltered 2×2 inch (600×600 px, ≤100 KB JPG) photo for PRC LERIS online applications — plain white background, collared attire, no glasses/sleeveless, within 6 months, and NO name tag online.',
    authority: 'Professional Regulation Commission (PRC LERIS Philippines)',
    targetExams: '2027 PRC Board Exams: LET (Mar/Sep), PNLE Nursing (May/Nov), Civil/Electrical/Electronics/Mechanical Engineering',
    widthPx: 600,
    heightPx: 600,
    widthCm: 5.08,
    heightCm: 5.08,
    minKb: 10,
    maxKb: 100,
    recommendedKb: 50,
    dpi: 300,
    ink: 'Black Ink Only',
    aspectRatioLabel: '1:1 (2×2 inches / 600×600 px)',
    strictNotice: 'AI-generated or heavily filtered photos are grounds for disapproval. Online LERIS requires a real 2×2 JPG (plain white, collared, no glasses/sleeveless, within 6 months, NO name tag). Printed petitions require a passport-size photo with a complete name tag.',
    tips: [
      'Online LERIS upload: 2×2 in (600×600 px) JPG, plain white background, collared shirt/blouse, no sleeveless tops or eyeglasses, taken within 6 months, NO name tag.',
      'Printed petitions & registration forms: bring passport-size colour photo with complete name tag (First Name, Middle Initial, Last Name) as instructed on your checklist.',
      'Never upload AI-generated portraits, face-swaps, or virtual-attire edits — PRC evaluators treat altered facial features as grounds for disapproval.'
    ],
    faqs: [
      {
        q: 'What is the official PRC LERIS online photo size for 2027 board exams?',
        a: 'PRC LERIS requires a real, unfiltered 2×2 inch square JPG (600 × 600 pixels, ≤100 KB) on a plain white background, taken within the last 6 months, wearing collared attire with no glasses, no sleeveless tops, and NO name tag.'
      },
      {
        q: 'Are AI-generated photos or digital outfit edits allowed on PRC LERIS?',
        a: 'No. AI-generated portraits, face-swaps, virtual collars, and heavy beauty filters alter facial features and are grounds for application disapproval on PRC LERIS.'
      },
      {
        q: 'Do I need a name tag on my PRC online photo or only on printed petitions?',
        a: 'Do NOT put a name tag on your online LERIS 2×2 photo. For printed petitions, oathtaking, or initial registration forms that explicitly request one, attach a passport-size photo with a complete name tag (First Name, Middle Initial, Last Name).'
      }
    ]
  },
  {
    slug: 'lok-sewa-photo-resize-nepal',
    presetId: 'loksewa-np',
    pageTitle: 'Lok Sewa Aayog Photo Resizer Nepal (Tool Default ≤50 KB) - SignResize',
    metaDescription: 'Free Lok Sewa Aayog photo resizer for Nepal PSC & e-Passport forms. Tool default 35×45 mm (350×450 px, ≤50 KB JPG) where PSC notices publish no single official pixel/KB spec.',
    keywords: 'lok sewa aayog photo resizer nepal, nepal passport photo size resizer 50kb, public service commission nepal photo size, e-passport nepal photo editor',
    h1: 'Lok Sewa Aayog Nepal Photo & Signature Resizer (Tool Default ≤ 50 KB)',
    subheading: 'Tool default preset (35×45 mm / 350×450 px, ≤50 KB JPG) for Public Service Commission Nepal (Lok Sewa Aayog) and e-Passport forms. Note: Nepal PSC notices state no single official pixel/KB spec. For TSC Teaching Licence (75–200 KB), use the dedicated TSC tool.',
    authority: 'Lok Sewa Aayog (Public Service Commission Nepal)',
    targetExams: 'Lok Sewa Kharidar, NaSu, Section Officer, Nepal e-Passport Pre-Enrollment',
    relatedTools: ['pradesh-lok-sewa-photo-resize', 'nepal-telecom-photo-signature-resize', 'nea-photo-signature-resize'],
    widthPx: 350,
    heightPx: 450,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 10,
    maxKb: 50,
    recommendedKb: 35,
    dpi: 200,
    ink: 'Black Ink',
    aspectRatioLabel: '3.5×4.5 cm (Tool Default ≤ 50 KB)',
    strictNotice: 'Tool Default Notice: Nepal PSC notices publish NO single official pixel or KB spec (guides commonly cite ~300×350 px / ≤200 KB, while conservative defaults target ≤50 KB JPG). Always follow any size shown on your live psc.gov.np upload box.',
    tips: [
      'Use this 350×450 px / ≤50 KB JPG tool default when your PSC notice does not specify an exact KB cap — it satisfies both strict ≤50 KB portals and ≤200 KB / ≤500 KB provincial portals.',
      'Plain light background required.'
    ],
    faqs: [
      {
        q: 'Does Lok Sewa Aayog Nepal publish a single official pixel or KB size?',
        a: 'No — Nepal PSC notices generally do not state a single universal pixel/KB rule (~300×350 px / ≤200 KB values circulating online are guide conventions, and provincial PPSC portals allow up to 500 KB). SignResize labels 350×450 px / ≤50 KB JPG as a safe tool default.'
      }
    ]
  },
  {
    slug: 'rrb-ntpc-signature-resize',
    presetId: 'rrb-ntpc',
    pageTitle: 'RRB NTPC & Station Master Signature Size 30–49 KB | SignResize',
    metaDescription: 'Prepare an RRB NTPC or Station Master signature as a 30–49 KB JPG/JPEG, at least 140×60 px, in black ink on white paper. Confirm your active CEN before upload.',
    keywords: 'rrb ntpc signature resize, rrb station master signature size, rrb station master signature size in kb, station master signature size, rrb ntpc station master signature size, rrb signature 30 to 49 kb',
    h1: 'RRB NTPC & Station Master Signature Resizer (30–49 KB)',
    subheading: 'Prepare a JPG/JPEG signature between 30 KB and 49 KB, at least 140×60 px. Use black ink on white paper and check the instructions for your active CEN.',
    authority: 'Railway Recruitment Boards (RRB)',
    targetExams: 'RRB NTPC Graduate and Undergraduate posts; RRB Station Master CEN 08/2026 (separate recruitment notice)',
    widthPx: 280,
    heightPx: 160,
    widthCm: 0,
    heightCm: 0,
    minKb: 30,
    maxKb: 49,
    recommendedKb: 40,
    dpi: 200,
    ink: 'Black Ballpoint Pen Only (Running Handwriting)',
    aspectRatioLabel: '7:4 preparation canvas; 140×60 px minimum',
    strictNotice: 'Use JPG/JPEG between 30 KB and 49 KB and meet the minimum 140×60 px requirement. Sign in running handwriting with black ink on white paper. Confirm the active CEN before upload.',
    relatedTools: ['rrb-signature-resize', 'rrb-alp-signature-resize', 'rrb-group-d-photo-resize', 'photo-resizer'],
    tips: [
      'Sign with a black ballpoint pen on plain, unruled white paper. Do not use gel pens or blue ink.',
      'Crop tightly around the signature strokes leaving small margins so the signature fills 80% of the box.',
      'Verify the exported JPG/JPEG is between 30 KB and 49 KB and at least 140×60 px; confirm the active CEN before uploading.',
      'Do not submit signatures in ALL CAPS or initials only; sign in your natural cursive hand.'
    ],
    faqs: [
      {
        q: 'What is the required signature size for RRB NTPC?',
        a: 'For the reviewed RRB NTPC CENs, use JPG/JPEG between 30 KB and 49 KB, at least 140 × 60 pixels, in black ink on white paper, centred in the 35 × 20 mm box specified by those notices.'
      },
      {
        q: 'What is the signature size for RRB Station Master CEN 08/2026?',
        a: 'Use JPG/JPEG between 30 KB and 49 KB, at least 140 × 60 pixels, in black ink on white paper, centred in the 50 × 20 mm box. Station Master CEN 08/2026 is a separate recruitment notice.'
      },
      {
        q: 'Why does the RRB portal reject signatures smaller than 30 KB?',
        a: 'The reviewed RRB NTPC guidance sets a 30 KB lower bound. Check the complete 30–49 KB range and other upload requirements in your active CEN.'
      },
      {
        q: 'Can I upload a saved photo file for RRB NTPC?',
        a: 'Recent RRB application notices utilize a live webcam capture system inside the portal to take your real-time photograph. However, offline verification, admit card printouts, and attendance sheets still require a physical 35×45 mm passport photograph.'
      },
      {
        q: 'Can I sign in capital letters for RRB exams?',
        a: 'No. Signatures in capital or block letters are strictly prohibited by Railway Recruitment Boards and will result in instant application rejection.'
      }
    ]
  },
  {
    slug: 'upsssc-pet-signature-resize',
    presetId: 'upsssc-pet',
    pageTitle: 'UPSSSC PET Signature Resize 30 to 50 KB (with Hindi Name) Online - SignResize',
    metaDescription: 'Free UPSSSC PET signature resizer. Format signature to 3.5x1.75 cm (350x175 px) and 30 to 50 KB JPG with official Hindi name placement rule for UPSSSC PET, Lekhpal, and VDO portals.',
    keywords: 'upsssc pet signature resize, upsssc signature resize 30 to 50 kb, upsssc pet signature format in hindi, upsssc signature in hindi and english, upsssc lekhpal signature size, upsssc photo and signature resize, upsssc otr signature',
    h1: 'UPSSSC PET Signature Resizer (30 KB – 50 KB)',
    subheading: 'Official 3.5×1.75 cm (350×175 px) format with dual-boundary 30 KB to 50 KB compression and mandatory English running signature + Hindi name format compliant with UPSSSC OTR guidelines.',
    authority: 'Uttar Pradesh Subordinate Services Selection Commission (UPSSSC)',
    targetExams: 'UPSSSC PET 2025/2026, Rajasva Lekhpal, VDO (Gram Vikas Adhikari), Junior Assistant, Forest Guard, Tubewell Operator, UPSSSC OTR',
    widthPx: 350,
    heightPx: 175,
    widthCm: 3.5,
    heightCm: 1.75,
    minKb: 30,
    maxKb: 50,
    recommendedKb: 40,
    dpi: 200,
    ink: 'Black or Blue Ink (English Sign + Hindi Name)',
    aspectRatioLabel: '2:1 (350×175 px / 3.5×1.75 cm)',
    strictNotice: 'CRITICAL UPSSSC RULE: You must sign in running handwriting in English AND clearly write your full name in HINDI (देवनागरी) directly below the signature inside the same 3.5×1.75 cm frame.',
    relatedTools: ['upsssc-pet-photo-resize', 'upsssc-je-photo-signature-resize', 'upsssc-inter-level-photo-signature-resize', 'uppsc-signature-resize'],
    tips: [
      'Draw a 3.5 cm × 1.75 cm box on plain white paper. Sign in running English at the top half, and write your full legal name in Hindi script directly underneath.',
      'Sign with a clear black or dark blue ballpoint pen; avoid faint strokes or smudged ink.',
      'Ensure the cropped image contains both the English signature and the Hindi full name.',
      'Download JPG and check that the resulting file size sits securely between 30.0 KB and 49.9 KB.'
    ],
    faqs: [
      {
        q: 'What is the special signature requirement for UPSSSC PET?',
        a: 'UPSSSC mandates that the uploaded signature image must contain the candidate\'s regular running cursive signature at the top, followed by their full name clearly written in Hindi script (देवनागरी लिपि) directly underneath within a single 3.5 × 1.75 cm box.'
      },
      {
        q: 'What is the official UPSSSC PET signature size in KB?',
        a: 'The UPSSSC portal strictly requires the signature image to be between 30 KB and 50 KB in JPG or JPEG format, with dimensions of approximately 3.5 cm in width by 1.75 cm in height (350 × 175 px).'
      },
      {
        q: 'What is the photograph size for UPSSSC PET?',
        a: 'The photograph must be 3.5 cm × 4.5 cm (approx 240 × 320 px) with a file size between 50 KB and 100 KB on a plain white or light background.'
      },
      {
        q: 'Will UPSSSC reject signatures written only in English?',
        a: 'Yes, UPSSSC notification guidelines explicitly state that failure to write the candidate\'s name in Hindi below the signature is grounds for application scrutiny or cancellation.'
      }
    ]
  },
  // UPSSSC Junior Engineer (JE) Mechanical & Electrical Mains
  {
    slug: 'upsssc-je-photo-signature-resize',
    presetId: 'upsssc-pet',
    pageTitle: 'UPSSSC JE Photo and Signature Resize 2026 - OTR & Mains Rules - SignResize',
    metaDescription: 'Resize photo (50–100 KB) and signature with Hindi name (30–50 KB) for UPSSSC JE Mechanical (Advt 08-Exam/2024) & JE Electrical (Advt 09-Exam/2024). Understand PET-2025 OTR carry-over rules.',
    keywords: 'upsssc je photo signature resize, upsssc je signature size 30 to 50 kb, upsssc je mechanical photo resize, upsssc je electrical signature format, upsssc je mains photo upload, upsssc otr signature hindi name',
    h1: 'UPSSSC JE Photo & Signature Resize Guide (OTR & Mains)',
    datesStrip: 'JE Mechanical (Advt 08/2024, 1,156 posts): apply by 25 Nov 2026 (correction till 4 Dec) · JE Electrical (Advt 09/2024, 380 posts): apply by 27 Nov 2026 (correction till 4 Dec).',
    subheading: 'Official specifications for UPSSSC JE Mechanical & Electrical Mains. Understand how PET-2025 carries over your photo and signature, and format fresh files for UPSSSC OTR registration.',
    guidanceLabel: '2026 JE Notices Verified',
    verifiedOn: '2026-11-24',
    sources: [
      { label: 'UPSSSC JE Mechanical Advt. 08-Exam/2024', url: 'https://upsssc.gov.in/' },
      { label: 'UPSSSC JE Electrical Advt. 09-Exam/2024', url: 'https://upsssc.gov.in/' }
    ],
    pixelNote: 'Taller 2:1 preparation canvas (350×175 px / 3.5×1.75 cm) allowing ample vertical space for English signature strokes plus your full name in Hindi directly below.',
    authority: 'Uttar Pradesh Subordinate Services Selection Commission (UPSSSC)',
    targetExams: 'UPSSSC JE Mechanical (Advt 08-Exam/2024), UPSSSC JE Electrical (Advt 09-Exam/2024), JE Civil Mains, UPSSSC OTR',
    widthPx: 350,
    heightPx: 175,
    widthCm: 3.5,
    heightCm: 1.75,
    minKb: 30,
    maxKb: 50,
    recommendedKb: 40,
    dpi: 200,
    ink: 'Black or Blue Ink (Signature + Hindi Name Below)',
    aspectRatioLabel: '2:1 (350×175 px)',
    strictNotice: 'UPSSSC Mains applications carry over your existing PET-2025/OTR photo and signature. If registering for OTR, signatures must include your full name in Hindi underneath, and photos must be within 6 months old (50–100 KB). No corrections are allowed after OTR submission.',
    relatedTools: ['upsssc-pet-photo-resize', 'upsssc-inter-level-photo-signature-resize', 'upsssc-pet-signature-resize', 'uppsc-ro-aro-photo-signature-resize'],
    tips: [
      'In the Mains application form, log in with your PET-2025 registration number. Your photo and signature are carried over automatically from your existing OTR database profile.',
      'If preparing files for UPSSSC One Time Registration (OTR), write your full name clearly in Hindi (देवनागरी) directly underneath your English signature.',
      'Sign with dark blue or black ink on plain unruled white paper; avoid all-capital English signatures.',
      'The signature image must be strictly between 30.0 KB and 50.0 KB in JPG format (our 350×175 px canvas targets ~40 KB).'
    ],
    faqs: [
      {
        q: 'Do I need to upload a fresh photo and signature for UPSSSC JE Mains 2026?',
        a: 'No. The UPSSSC JE Mechanical (Advt 08/2024) and JE Electrical (Advt 09/2024) application forms authenticate via your PET-2025 registration number and automatically carry over your previously submitted photograph and signature from your UPSSSC OTR profile. There is no file upload field in the Mains form unless your OTR data is incomplete.'
      },
      {
        q: 'Can I change or update my photo and signature during the UPSSSC JE correction window?',
        a: 'The UPSSSC JE correction window (open till 4 December 2026) allows updating exam-specific eligibility details, category, and fee details, but does not allow modifying the primary identity photo or signature fetched from your locked OTR record.'
      },
      {
        q: 'What is the required signature format for UPSSSC OTR registration?',
        a: 'The signature must be an image strictly between 30 KB and 50 KB in JPG/JPEG format (3.5 × 1.75 cm / 350 × 175 px). The candidate must sign at the top in running cursive handwriting, and write their full legal name clearly in Hindi script (देवनागरी लिपि) directly below the signature inside the same box.'
      },
      {
        q: 'What are the UPSSSC OTR photograph dimensions and file size?',
        a: 'The photograph must be a recent colour passport photo (not older than 6 months) against a plain white or light grey background, measuring 3.5 × 4.5 cm (240 × 320 px) with file size strictly between 50 KB and 100 KB.'
      },
      {
        q: 'What happens if a UPSSSC signature is signed in CAPITAL LETTERS?',
        a: 'Signatures in ALL CAPITAL / BLOCK letters or lacking the candidate\'s handwritten name in Hindi underneath are treated as defective and cause rejection during document verification. Always sign in running cursive.'
      }
    ]
  },
  // UPSSSC 12th / Inter Level Combined Mains
  {
    slug: 'upsssc-inter-level-photo-signature-resize',
    presetId: 'upsssc-pet',
    pageTitle: 'UPSSSC Inter Level Photo and Signature Resize 2026 - 12th Mains Rules - SignResize',
    metaDescription: 'Resize photo (50–100 KB) and signature with Hindi name (30–50 KB) for UPSSSC Inter Level Mains (Advt 10-Exam/2024, 1,784 posts). Complete OTR carry-over and deadline guide.',
    keywords: 'upsssc inter level photo signature resize, upsssc 12th mains signature format, upsssc advt 10 exam 2024 photo size, upsssc inter level signature in hindi, upsssc otr photo signature rules',
    h1: 'UPSSSC Inter Level Photo & Signature Resize (12th Mains & OTR)',
    datesStrip: 'UPSSSC Inter Level Mains (Advt 10/2024, 1,784 posts): apply by 1 Dec 2026 · Correction window open till 8 Dec 2026.',
    subheading: 'Official upload specifications for UPSSSC Combined Inter-Level (10+2) Mains (Junior Assistant, Clerk & Typist). Understand PET score validation, OTR carry-over, and permanent registration rules.',
    guidanceLabel: 'Advt 10/2024 Verified',
    verifiedOn: '2026-11-24',
    sources: [
      { label: 'UPSSSC Inter Level Advt. 10-Exam/2024', url: 'https://upsssc.gov.in/' },
      { label: 'UPSSSC Official Portal (upsssc.gov.in)', url: 'https://upsssc.gov.in/' }
    ],
    pixelNote: 'Taller 2:1 preparation canvas (350×175 px / 3.5×1.75 cm) allowing ample vertical space for English signature strokes plus your full name in Hindi directly below.',
    authority: 'Uttar Pradesh Subordinate Services Selection Commission (UPSSSC)',
    targetExams: 'UPSSSC Inter-Level Combined Mains (Advt 10-Exam/2024), Junior Assistant, Clerk, Typist, UPSSSC OTR',
    widthPx: 350,
    heightPx: 175,
    widthCm: 3.5,
    heightCm: 1.75,
    minKb: 30,
    maxKb: 50,
    recommendedKb: 40,
    dpi: 200,
    ink: 'Black or Blue Ink (Signature + Hindi Name Below)',
    aspectRatioLabel: '2:1 (350×175 px)',
    strictNotice: 'UPSSSC Inter-Level Mains (Advt 10-Exam/2024) carries over your photograph and signature from your PET-2025/OTR record. If registering a new OTR, signatures missing candidate full name in Hindi underneath or photos under 50 KB are rejected permanently without correction.',
    relatedTools: ['upsssc-pet-photo-resize', 'upsssc-je-photo-signature-resize', 'upsssc-pet-signature-resize', 'bssc-signature-resize'],
    tips: [
      'The 12th Inter-Level Mains form authenticates through your PET-2025 scorecard and displays your carried-over photo and signature on the confirmation screen.',
      'For OTR registration, ensure your signature file includes your running English signature on top and full legal name written in Hindi script below within a single box.',
      'Check that the signature file is strictly between 30 KB and 50 KB JPG, and passport photo is strictly between 50 KB and 100 KB JPG.',
      'Because OTR details become permanent once submitted, verify clarity and spelling before locking your UPSSSC OTR.'
    ],
    faqs: [
      {
        q: 'Why doesn\'t the UPSSSC Inter Level Mains form have an upload photo/signature button?',
        a: 'Because UPSSSC Mains recruitments are strictly based on the Preliminary Eligibility Test (PET). When you enter your PET-2025 registration number and DOB, the system automatically pulls your verified photograph and signature from your existing OTR database record.'
      },
      {
        q: 'What is the last date to apply and make corrections for UPSSSC Inter Level Mains 2026?',
        a: 'For Advt. 10-Exam/2024 (1,784 posts), the last date to register and pay application fees is 1 December 2026. The online correction window remains open until 8 December 2026.'
      },
      {
        q: 'Can I replace my photo or signature during the Inter Level correction window (till 8 Dec)?',
        a: 'No. The correction window allows candidates to modify qualifying education details, category certificates, or gender, but does not permit changing the photo or signature attached to your permanent UPSSSC OTR profile.'
      },
      {
        q: 'What is the signature requirement for UPSSSC OTR and upcoming 2027 exams?',
        a: 'Sign with a black or dark blue ballpoint pen on plain white paper. Write your full name in Hindi (देवनागरी) directly below the signature. The scanned image must be in JPG format, between 30 KB and 50 KB, and follow a 3.5 × 1.75 cm (350 × 175 px) ratio.'
      },
      {
        q: 'What is the photo size requirement for UPSSSC OTR?',
        a: 'The photograph must be a recent colour passport photo (taken within the last 6 months) against a white or light grey background, sized between 50 KB and 100 KB in JPG format (3.5 × 4.5 cm / 240 × 320 px).'
      }
    ]
  },
  {
    slug: 'gujarat-police-photo-signature-resize',
    presetId: 'gujarat-police-photo',
    pageTitle: 'OJAS Photo Resizer 15 KB — Gujarat Police Bharti (LRD & PSI) Photo Signature Resize',
    metaDescription: 'Free OJAS 15 KB photo & signature resizer for Gujarat Police Bharti (Constable LRD, PSI & Jail Sepoy). Photo 3.6×5 cm (142×197 / 425×591 px) & Signature 7.5×2.5 cm (295×98 / 886×295 px) under 15 KB JPG. 2026 window closed 16 Dec 2026; tool ready for next cycle & OJAS forms.',
    keywords: 'ojas photo resizer 15kb, gujarat police bharti photo signature resize, gujarat police constable psi photo signature size, ojas photo 142x197 425x591, ojas signature 295x98 886x295, ojas photo signature size 15 kb, gprb 202627/1-4, ગુજરાત પોલીસ ભરતી ફોટો સાઇઝ',
    h1: 'OJAS 15 KB Photo & Signature Resizer — Gujarat Police Bharti (LRD & PSI)',
    subheading: '2026 GPRB window closed on 16 Dec 2026 (next-cycle & OJAS prep tool). Resize Photo to 3.6×5.0 cm (142×197 px @ 100 DPI / 425×591 px @ 300 DPI) & Signature to 7.5×2.5 cm (295×98 px @ 100 DPI / 886×295 px @ 300 DPI) — each strictly under 15 KB (≤14.5 KB JPG target).',
    authority: 'Gujarat Police Recruitment Board (GPRB / OJAS)',
    targetExams: 'Gujarat Police Lokrakshak Constable (LRD), PSI, Jail Sepoy, SRPF & Technical Cadre (2026 Advt 202627/1–4 closed 16 Dec 2026; reusable for upcoming OJAS cycles)',
    widthPx: 425,
    heightPx: 591,
    widthCm: 3.6,
    heightCm: 5.0,
    minKb: 1,
    maxKb: 14.5,
    recommendedKb: 12,
    dpi: 300,
    pixelNote: '425×591 px @ 300 DPI (same ratio as 142×197 px @ 100 DPI)',
    ink: 'Dark Blue or Black Ink on Plain White Paper',
    aspectRatioLabel: 'Photo 3.6×5.0 cm (142×197 / 425×591 px) · Sign 7.5×2.5 cm (295×98 / 886×295 px)',
    strictNotice: 'Status: 2026 GPRB application window (Advt 202627/1–4) closed on 16 December 2026. This tool stays live for the next cycle and other OJAS forms. OJAS accepts only JPG files strictly under 15 KB — our compressor targets ≤14,500 bytes (same 3.6×5.0 cm ratio as 142×197 px and 7.5×2.5 cm ratio as 295×98 px).',
    verifiedOn: '2026-12-24',
    sources: [
      { label: 'GPRB Advertisements 202627/1–4 & police.gujarat.gov.in', url: 'https://police.gujarat.gov.in' },
      { label: 'OJAS Gujarat Upload Instructions (ojas.gujarat.gov.in)', url: 'https://ojas.gujarat.gov.in' }
    ],
    relatedTools: ['gpsc-signature-resize', 'photo-resizer', 'document-resizer'],
    tips: [
      'Photograph must be 3.6 × 5.0 cm (142 × 197 px @ 100 DPI or 425 × 591 px @ 300 DPI), JPG format, strictly under 15 KB (target ≤ 14.5 KB) on a plain white background.',
      'Signature must be 7.5 × 2.5 cm (295 × 98 px @ 100 DPI or 886 × 295 px @ 300 DPI), JPG format, strictly under 15 KB signed in dark blue or black ink on unruled white paper.',
      'Do not use 30–100 KB presets — OJAS enforces a hard 15 KB ceiling and rejects files ≥ 15 KB.',
      '2026 cycle status: Advt 202627/1–4 (13,152 posts) closed on 16 Dec 2026; re-check the next official notification before uploading.',
      'OJAS accepts JPG/JPEG only. PNG, WebP, and HEIC files are automatically converted.'
    ],
    faqs: [
      {
        q: 'Is the Gujarat Police 2026 application window still open?',
        a: 'No. The GPRB 2026 recruitment drive (Advt 202627/1–4, 13,152 posts) closed on 16 December 2026 on OJAS. Keep this page bookmarked for the next Gujarat Police Bharti cycle or other OJAS forms that use the same <15 KB upload rules.'
      },
      {
        q: 'What is the photo size for Gujarat Police OJAS (Constable & PSI)?',
        a: 'JPG format, strictly under 15 KB, 3.6 × 5.0 cm (142 × 197 px at 100 DPI / 425 × 591 px at 300 DPI — same portrait ratio), recent colour photo on a white background.'
      },
      {
        q: 'What is the signature size for Gujarat Police OJAS?',
        a: 'JPG format, strictly under 15 KB, 7.5 × 2.5 cm (295 × 98 px at 100 DPI / 886 × 295 px at 300 DPI — same wide ratio), signed in dark blue or black ink on plain white paper.'
      },
      {
        q: 'Why do 30–100 KB photo/signature files fail on OJAS?',
        a: 'OJAS enforces a strict under-15 KB ceiling on both uploads. Generic resizers that output 200×250 px at 30–100 KB exceed this limit and trigger upload errors. SignResize targets ≤14.5 KB (14,500 bytes) so every file passes.'
      },
      {
        q: 'Do 142×197 px / 295×98 px sizes match 425×591 px / 886×295 px on OJAS?',
        a: 'Yes — they are the exact same physical ratio (3.6 × 5.0 cm photo and 7.5 × 2.5 cm signature). 142×197 px and 295×98 px are 100 DPI equivalents, while 425×591 px and 886×295 px are 300 DPI equivalents. OJAS validates JPG format and strictly under 15 KB file size.'
      },
      {
        q: 'How do I fix an OJAS photo or signature upload error?',
        a: 'Check three things: (1) file size is strictly under 15 KB (ideally 10–14.5 KB), (2) file format is .jpg/.jpeg (not PNG/HEIC), and (3) aspect ratio matches 3.6×5.0 cm for photo or 7.5×2.5 cm for signature.'
      },
      {
        q: 'Does Jail Sepoy, SRPF, and PSI use the same OJAS upload size?',
        a: 'Yes. All cadres in the GPRB 2026 drive—Lokrakshak (12,752 incl. SRPF 3,107 and Jail Sepoy 280), PSI (241, Advt 202627/4), and Technical (159)—shared the same <15 KB OJAS photo and signature rules.'
      },
      {
        q: 'Is the signature allowed in any ink colour?',
        a: 'Use dark blue or black ink. Red and green ink signatures are not accepted in the OJAS instructions.'
      },
      {
        q: 'Gujarat Police Bharti (OJAS) mate photo ane signature ni exact size shu chhe?',
        a: 'OJAS par photo 3.6 × 5.0 cm (142×197 px @ 100 DPI athva 425×591 px @ 300 DPI) ane signature 7.5 × 2.5 cm (295×98 px @ 100 DPI athva 886×295 px @ 300 DPI) JPG format ma strictly 15 KB thi ochhi (≤14.5 KB) hovi joie.'
      },
      {
        q: 'ગુજરાત પોલીસ ભરતી (OJAS) માટે ફોટો અને સહીની સાચી સાઇઝ કેટલી છે?',
        a: 'ગુજરાત પોલીસ (LRD, PSI, SRPF અને જેલ સિપાઈ) માટે OJAS પર ફોટો 3.6 × 5.0 સેમી (142×197 / 425×591 px) અને સહી 7.5 × 2.5 સેમી (295×98 / 886×295 px) JPG ફોર્મેટમાં ૧૫ KB થી ઓછી (≤14.5 KB) હોવી જરૂરી છે.'
      },
      {
        q: 'OJAS પર ફોટો ૧૫ KB થી ઓછો (15 KB under) કેવી રીતે કરવો?',
        a: 'SignResize માં ફોટો અથવા સહી અપલોડ કરો — અમારું ટૂલ આપમેળે ઇમેજને 3.6×5.0 સેમી અથવા 7.5×2.5 સેમીમાં ક્રોપ કરીને ૧૪.૫ KB થી ઓછી (OJAS 15 KB લિમિટમાં) JPG ફાઇલ બનાવે છે.'
      },
      {
        q: 'What is the Gujarat Police LRD running distance and time (PET)?',
        a: 'In the qualifying Physical Efficiency Test (PET): Male candidates run 5,000 m (5 km) in 25 minutes; Female candidates run 1,600 m (1.6 km) in 9 minutes 30 seconds; Ex-Servicemen run 2,400 m in 12 minutes 30 seconds. Confirm any revised timing rules in the next official GPRB advertisement.'
      },
      {
        q: 'What are the Gujarat Police PSI and LRD height and chest requirements (PST)?',
        a: 'Height: Male General/Others 165 cm (162 cm for Gujarat ST); Female General/Others 155 cm (150 cm for Gujarat ST). Chest (Male only): 79 cm unexpanded and 84 cm expanded (minimum 5 cm expansion).'
      },
      {
        q: 'When is the next Gujarat Police Bharti 2027 notification expected?',
        a: 'The 2026 GPRB drive (Advt 202627/1–4, 13,152 posts) closed on 16 December 2026. No official date or vacancy count has been announced for a 2027 cycle yet — monitor ojas.gujarat.gov.in and police.gujarat.gov.in directly.'
      }
    ]
  },
  {
    slug: 'rssb-je-photo-signature-resize',
    presetId: 'rssb-je-signature',
    pageTitle: 'RSSB JE Photo, Signature & Thumb Resize 2026 (1,909 Posts) — 20–50 KB',
    metaDescription: 'RSSB JE (JEN) Advt 10/2026 (1,909 posts, closes 17 Dec 2026): OTR captures photo live, while you resize dual Hindi+English Signature & Left Thumb to 560×160 px (280×80–560×160), 20–50 KB JPG.',
    keywords: 'rssb je photo signature resize, rssb je signature resize, rssb jen thumb impression, rssb jen signature size 20 to 50 kb, rsmssb je photo signature 240x320 480x640, rssb signature 280x80 560x160, rssb junior engineer 1909 posts, sso rajasthan otr signature format',
    h1: 'RSSB JE (JEN) 2026 — Signature, Thumb & OTR Photo Guide',
    subheading: 'Official Rajasthan Staff Selection Board (RSSB / RSMSSB) JEN Advt 10/2026 (1,909 posts): 560×160 px (280×80–560×160 px, 7×2 cm box), strictly 20–50 KB JPG for dual Hindi/English Signature & Left Thumb, plus Live OTR webcam photo rules.',
    authority: 'Rajasthan Staff Selection Board (RSSB / RSMSSB)',
    targetExams: 'RSSB Junior Engineer (JEN) 2026 Advt 10/2026 (Civil 1,320, Electrical 340, Mechanical 249 — Total 1,909 posts)',
    widthPx: 560,
    heightPx: 160,
    widthCm: 7.0,
    heightCm: 2.0,
    minKb: 20,
    maxKb: 50,
    recommendedKb: 35,
    dpi: 200,
    pixelNote: 'Range 280×80 to 560×160 px',
    ink: 'Dark Blue or Black Ink (Hindi & English stacked)',
    aspectRatioLabel: '7:2 (560×160 px)',
    strictNotice: 'RSSB requires BOTH Hindi and English signatures in ONE single image inside a 7×2 cm box. Files under 20 KB or over 50 KB are rejected by the SSO portal. Photo is captured LIVE in OTR (no static photo upload for Advt 10/2026).',
    verifiedOn: '2026-12-07',
    sources: [
      { label: 'RSSB Advt 10/2026 & OTR Upload Instructions', url: 'https://rssb.rajasthan.gov.in' }
    ],
    relatedTools: ['rajasthan-police-signature-resize', 'rajasthan-police-photo-resize', 'document-resizer', 'photo-resizer'],
    tips: [
      'Sign in BOTH Hindi and English inside a 7 × 2 cm box on white paper in one single image file.',
      'Ensure file size stays within 20 KB to 50 KB JPG. Files below 20 KB are auto-padded by our tool to pass portal validation.',
      'Left thumb impression must also be inside a 7 × 2 cm box, 560 × 160 px (range 280×80–560×160 px), 20–50 KB JPG.',
      'Photograph is NOT uploaded as a file for Advt 10/2026 — it is captured live inside the Rajasthan SSO OTR portal (only legacy OTR KYC fallbacks use 240×320–480×640 px JPG).'
    ],
    faqs: [
      {
        q: 'What is the photo size for RSSB JE 2026 (and why do some sites list 240×320–480×640 px / 50–100 KB)?',
        a: 'Under Advt 10/2026, RSSB captures your photograph live inside the One Time Registration (OTR) webcam step on the SSO portal and fetches it into the form automatically. Older RSSB static-photo forms used 3.5×4.5 cm (240×320 to 480×640 px, 50–100 KB or 20–50 KB JPG), which you only need if your SSO OTR KYC fallback asks for a static upload.'
      },
      {
        q: 'What is the signature size for RSSB JE 2026?',
        a: 'Sign in Hindi and English (stacked in one image) inside a 7 × 2 cm box on white paper and upload one JPG of 560 × 160 px (accepted range 280×80 to 560×160 px), strictly 20–50 KB.'
      },
      {
        q: 'What is the thumb impression size for RSSB JE 2026?',
        a: 'Left thumb impression (right thumb only if left is unavailable) stamped inside a 7 × 2 cm box, JPG format, 560 × 160 px (280×80–560×160 px), strictly 20–50 KB — matching the signature dimensions.'
      },
      {
        q: 'I am one of the 47,476 candidates who applied in the August window (874 posts). Should I apply again?',
        a: 'No. The window reopened from 18 November to 17 December 2026 only because vacancies increased from 874 to 1,909 posts (adding UDH, LSG, RSAMB, and revised PWD/PHED posts). Earlier applications remain valid; use the free Department Preference modification window from 22–31 December 2026 instead.'
      },
      {
        q: 'Can I change my photo, signature, or department preference after submitting?',
        a: 'Photo, signature, and left thumb impression are permanently locked on submission. Standard form corrections (₹300) close 3 days after the deadline (20 December 2026), while the free Department Preference update window runs 22–31 December 2026.'
      },
      {
        q: 'What is the last date for RSSB JE 2026?',
        a: '17 December 2026, 11:59 PM, on sso.rajasthan.gov.in. The combined examination for all 1,909 posts is proposed for 3–5 February 2027.'
      },
      {
        q: 'आरएसएसबी जेईएन (RSSB JE 2026) में फोटो, हस्ताक्षर और अंगूठे का साइज कितना होना चाहिए?',
        a: 'Advt 10/2026 में फोटो SSO OTR के वेबकैम से लाइव कैप्चर होती है। हस्ताक्षर (हिंदी और अंग्रेजी दोनों एक ही 7×2 सेमी बॉक्स में) और बाएं अंगूठे का निशान दोनों JPG फॉर्मेट में 560×160 पिक्सल (न्यूनतम 280×80 से 560×160 px) और 20 KB से 50 KB के बीच होने चाहिए।'
      },
      {
        q: 'मैंने पहले 874 पदों वाले चरण में आवेदन कर दिया था, क्या 1,909 पदों के लिए दोबारा फॉर्म भरना होगा?',
        a: 'नहीं। पहले चरण के 47,476 आवेदकों का फॉर्म मान्य है। नए जुड़े विभागों के लिए आप 22 से 31 दिसंबर 2026 के बीच निःशुल्क Department Preference संशोधन विंडो में अपनी प्राथमिकताएं अपडेट कर सकते हैं।'
      }
    ]
  },
  {
    slug: 'bssc-signature-resize',
    presetId: 'bssc-inter-level',
    pageTitle: 'BSSC Signature Resize 10 to 20 KB (Hindi & English) Online - SignResize',
    metaDescription: 'Free BSSC signature resizer for Bihar 2nd Inter-Level & 4th CGL. Resize Hindi and English signatures to 10 to 20 KB (140x60 px / 3.5x1.5 cm) JPG format for bssc.bihar.gov.in.',
    keywords: 'bssc signature resize, bssc inter level signature resize, bssc signature size 10 to 20 kb, bssc hindi signature size, bssc english signature size, bssc cgl signature resize, bihar ssc signature format, bssc photo resize',
    h1: 'BSSC Signature Resizer (10 KB – 20 KB)',
    subheading: 'Calibrated 140×60 px (3.5×1.5 cm) dual-language signature engine with strict 10 KB to 20 KB compression for Bihar Staff Selection Commission portals.',
    authority: 'Bihar Staff Selection Commission (BSSC)',
    targetExams: 'BSSC 2nd Inter-Level Combined Competitive Exam (Advt 02/2023), BSSC 4th CGL, Revenue Employee (Rajasva Karamchari), Panchayat Secretary, LDC, Office Attendant',
    widthPx: 140,
    heightPx: 60,
    widthCm: 3.5,
    heightCm: 1.5,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black or Blue Ballpoint Pen',
    aspectRatioLabel: '7:3 (~3.5×1.5 cm)',
    strictNotice: 'BSSC mandates uploading TWO SEPARATE signature files: one in running English handwriting and one in clear Hindi script (देवनागरी). Both must be strictly between 10 KB and 20 KB.',
    relatedTools: ['bssc-photo-resize', 'bpsc-signature-resize', 'bihar-police-signature-resize', 'photo-resizer'],
    tips: [
      'Write your signature once in running English and once in Hindi on a blank white sheet.',
      'Crop them into two separate image files using SignResize to get exact 10–20 KB outputs for both.',
      'Use black or dark blue ballpoint pen with bold strokes so the letters remain sharp after compression.',
      'Verify that both files are under 20 KB and above 10 KB before final upload on bssc.bihar.gov.in.'
    ],
    faqs: [
      {
        q: 'Does BSSC require both Hindi and English signatures?',
        a: 'Yes. The Bihar Staff Selection Commission (BSSC) online application form contains two separate upload fields: one for "Signature in English" and one for "Signature in Hindi". Both are mandatory.'
      },
      {
        q: 'What is the required signature size for BSSC Inter-Level exam?',
        a: 'The BSSC portal requires each signature to be in JPG/JPEG format, with dimensions of 140 × 60 pixels (3.5 × 1.5 cm) and a file size strictly between 10 KB and 20 KB.'
      },
      {
        q: 'What is the photo requirement for BSSC Inter-Level?',
        a: 'The photograph must be a recent passport photo (3.5 × 4.5 cm) between 20 KB and 50 KB with a white or light background, showing clear facial features without caps or dark glasses.'
      },
      {
        q: 'Can I write my BSSC English signature in capital letters?',
        a: 'No. Just like central and state commissions, BSSC automatically rejects capital/block letter signatures. It must be in natural cursive handwriting.'
      }
    ]
  },
  {
    slug: 'cuet-signature-resize',
    presetId: 'cuet-ug',
    pageTitle: 'CUET Signature Resize 10 to 50 KB (NTA) Online - SignResize',
    metaDescription: 'Free CUET signature resize & compressor tool. Format signature to 10 to 50 KB (140x60 px / 3.5x1.5 cm) for NTA CUET UG and CUET PG central university admission portals.',
    keywords: 'cuet signature resize, cuet signature size 10 to 50 kb, cuet photo and signature size 2026, nta cuet signature resizer, cuet ug signature dimensions, cuet pg signature resize, cuet photo resize 10 to 200 kb',
    h1: 'CUET Signature Resizer (10 KB – 50 KB)',
    subheading: 'Official National Testing Agency standards: 140×60 px format with precise 10 KB to 50 KB dual-boundary compression for CUET UG and CUET PG applicants.',
    authority: 'National Testing Agency (NTA)',
    targetExams: 'CUET UG 2026, CUET PG 2026, Delhi University (DU), BHU, JNU, Jamia Millia Islamia, Allahabad University, Central & State Universities',
    widthPx: 140,
    heightPx: 60,
    widthCm: 3.5,
    heightCm: 1.5,
    minKb: 10,
    maxKb: 50,
    recommendedKb: 25,
    dpi: 200,
    ink: 'Black or Dark Blue Ink Pen',
    aspectRatioLabel: '7:3 (~3.5×1.5 cm)',
    strictNotice: 'Signatures in CAPITAL LETTERS or initials only are invalid. NTA portals reject signature files smaller than 10 KB or larger than 50 KB.',
    relatedTools: ['cuet-pg-photo-signature-resize', 'cuet-photo-resize', 'nta-neet-jee-signature-resize', 'neet-photo-resize', 'photo-resizer'],
    tips: [
      'Sign inside a 3.5×1.5 cm rectangle on pure white paper using a dark blue or black pen.',
      'Crop cleanly around the strokes without chopping off the top or bottom loops.',
      'Ensure the output file size is strictly between 10.0 KB and 49.9 KB.',
      'For the CUET photograph: use a recent color photo against a white background with 80% face coverage (10–200 KB).'
    ],
    faqs: [
      {
        q: 'What is the official CUET signature size for 2026?',
        a: 'The National Testing Agency (NTA) mandates that the CUET signature file must be in JPG/JPEG format, with dimensions of 140 × 60 pixels (3.5 × 1.5 cm) and a file size between 10 KB and 50 KB.'
      },
      {
        q: 'What is the required CUET photograph size and background?',
        a: 'CUET photograph must be between 10 KB and 200 KB in JPG format. NTA rules strictly require a plain white background with 80% face coverage showing forehead, chin, and both ears clearly.'
      },
      {
        q: 'Can I upload a signature signed with a ballpoint pen for CUET?',
        a: 'Yes, a black or dark blue ballpoint pen on unruled white paper is recommended because it provides clear contrast for automated biometric verification.'
      },
      {
        q: 'Why does the NTA portal reject my signature?',
        a: 'Common reasons include: file size under 10 KB or over 50 KB, dark shadowy paper background, signature written in all caps, or blurry mobile photo capture.'
      }
    ]
  },
  {
    slug: 'ssc-mts-signature-resize',
    presetId: 'ssc-mts',
    pageTitle: 'SSC MTS Signature Resize 10 to 20 KB (140x60 px) Online - SignResize',
    metaDescription: 'Free SSC MTS signature resizer & compressor. Format signature to 10 to 20 KB, 140x60 px (4x2 cm) at 200 DPI for SSC Multi-Tasking Staff & Havaldar applications on ssc.gov.in.',
    keywords: 'ssc mts signature resize, ssc mts signature size 10 to 20 kb, ssc mts signature dimensions, ssc havaldar signature resizer, ssc mts photo and signature size 2026, ssc mts photo resize, ssc gov in signature compressor',
    h1: 'SSC MTS & Havaldar Signature Resizer (10 KB – 20 KB)',
    subheading: 'Official Staff Selection Commission 140×60 px format strictly compressed between 10 KB and 20 KB with black ink cursive handwriting compliance.',
    authority: 'Staff Selection Commission (SSC)',
    targetExams: 'SSC MTS (Multi-Tasking Non-Technical Staff), Havaldar in CBIC and CBN, SSC MTS 2025/2026 Recruitment',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ballpoint Pen Only (No Capital Letters)',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'Signatures in CAPITAL / BLOCK LETTERS will be rejected automatically. Live webcam photo capture is mandatory on ssc.gov.in.',
    relatedTools: ['ssc-signature-resize', 'ssc-cgl-signature-resize', 'ssc-chsl-signature-resize', 'ssc-photo-resize'],
    tips: [
      'Use a fresh black ballpoint pen on plain, unruled white paper.',
      'Crop tight around your signature so it fills 75–85% of the horizontal frame.',
      'Ensure the final file size displays strictly between 10.0 KB and 19.9 KB.',
      'For the live photo on ssc.gov.in: sit facing direct soft lighting against a plain white wall; remove all spectacles and caps.'
    ],
    faqs: [
      {
        q: 'What is the required signature size for SSC MTS 2026?',
        a: 'The SSC MTS signature must be in JPG/JPEG format, with dimensions of 140 × 60 pixels (4.0 cm × 2.0 cm) and a file size strictly between 10 KB and 20 KB.'
      },
      {
        q: 'Can I upload a saved photo for SSC MTS on ssc.gov.in?',
        a: 'No. On the new official portal (ssc.gov.in), the Staff Selection Commission requires candidates to capture a live photograph in real-time using their webcam or the official MySSC app.'
      },
      {
        q: 'Why does SSC reject blue ink signatures?',
        a: 'SSC guidelines specifically prescribe black ballpoint ink on plain white paper. Blue ink signatures can fade or lose contrast during monochrome scanning at examination centres.'
      },
      {
        q: 'Is signing in capital letters allowed in SSC MTS?',
        a: 'No. Signatures written in capital or block letters are automatically disqualified as per official SSC notification guidelines.'
      }
    ]
  },
  {
    slug: 'india-post-gds-signature-resize',
    presetId: 'india-post-gds-signature',
    pageTitle: 'India Post GDS Signature Resize 10 to 20 KB (140x60 px) Online - SignResize',
    metaDescription: 'Free India Post GDS signature resize tool. Compress signature to 10 to 20 KB, 140x60 px (4x2 cm) at 200 DPI for Gramin Dak Sevak (BPM, ABPM, Dak Sevak) online portal.',
    keywords: 'india post gds signature resize, gds signature size 10 to 20 kb, india post gds photo and signature size 2026, gds online engagement signature resizer, gramin dak sevak signature dimensions, indiapostgdsonline signature compressor',
    h1: 'India Post GDS Signature Resizer (10 KB – 20 KB)',
    subheading: 'Official Department of Posts format: 140×60 px (4.0×2.0 cm) signature strictly calibrated between 10 KB to 20 KB at 200 DPI for GDS Online Engagement.',
    authority: 'Department of Posts (India Post GDS Online)',
    targetExams: 'India Post GDS (Branch Postmaster - BPM, Assistant Branch Postmaster - ABPM, Dak Sevak), All Postal Circles',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black or Dark Blue Ballpoint Ink',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'Department of Posts portal enforces strict 10 KB minimum and 20 KB maximum bounds for signature files. Uploads failing these limits will trigger an error.',
    relatedTools: ['india-post-gds-photo-resize', 'photo-resizer', 'resize-signature-to-10kb-20kb'],
    tips: [
      'Sign with a black or dark blue pen on unruled spotless white paper.',
      'Crop closely to eliminate paper shadows, maintaining the 140×60 pixel aspect ratio.',
      'Ensure the final file is between 10 KB and 20 KB in JPG format.',
      'For the GDS photo: format to 200×230 px and strictly 20 KB to 50 KB using the companion photo tool.'
    ],
    faqs: [
      {
        q: 'What is the required signature size for India Post GDS 2026?',
        a: 'The official India Post GDS portal requires a scanned signature in JPG/JPEG format, with dimensions of 140 × 60 pixels (4.0 cm × 2.0 cm) and a file size strictly between 10 KB and 20 KB at 200 DPI.'
      },
      {
        q: 'What is the required photo size for India Post GDS?',
        a: 'The photograph must be in JPG format, with dimensions of 200 × 230 pixels and a file size strictly between 20 KB and 50 KB on a clear white or light background.'
      },
      {
        q: 'Can I upload a signature in PNG format for GDS?',
        a: 'No. The GDS Online Engagement portal only accepts JPG or JPEG formats. PNG files will be rejected.'
      },
      {
        q: 'Why was my GDS signature rejected?',
        a: 'Common reasons include file size outside the 10–20 KB range, illegible signature, phone shadows on paper, or signing in block capital letters.'
      }
    ]
  },
  // Intelligence Bureau (IB ACIO) Signature
  {
    slug: 'ib-acio-signature-resize',
    presetId: 'ib-acio',
    pageTitle: 'IB ACIO Signature Resize 10 to 50 KB (140x60 px) Online - SignResize',
    metaDescription: 'Official Intelligence Bureau ACIO Grade-II signature resizer & cropper. Format signature to 10 to 50 KB, 140x60 px (4x2 cm) at 200 DPI for MHA IB ACIO portal.',
    keywords: 'ib acio signature resize, ib acio signature size 10 to 50 kb, intelligence bureau acio signature resizer, mha ib acio photo and signature 2026, ib acio online form signature upload',
    h1: 'IB ACIO Signature Resizer & Compressor (10 KB – 50 KB)',
    subheading: 'Official Ministry of Home Affairs format: 140×60 px (4.0×2.0 cm) signature strictly calibrated between 10 KB to 50 KB for IB ACIO-II/Executive recruitment.',
    authority: 'Ministry of Home Affairs (MHA / Intelligence Bureau)',
    targetExams: 'IB ACIO Grade-II / Executive, IB SA / MT (Security Assistant), Intelligence Bureau Recruitment',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 50,
    recommendedKb: 25,
    dpi: 200,
    ink: 'Dark Black Ballpoint Ink Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'Signatures in capital or block letters will be disqualified by MHA. The signature must be in natural cursive handwriting on plain white paper.',
    relatedTools: ['ib-acio-photo-resize', 'photo-resizer', 'resize-signature-to-10kb-20kb'],
    tips: [
      'Sign with a black ballpoint pen on plain white paper.',
      'Crop tight around the signature strokes, eliminating dark edges.',
      'Ensure the final file size is strictly between 10 KB and 50 KB in JPG format.',
      'Check the preview on the MHA application portal before final fee payment.'
    ],
    faqs: [
      {
        q: 'What is the signature size for IB ACIO Grade-II recruitment?',
        a: 'The MHA IB ACIO application portal requires scanned signatures in JPG/JPEG format, sized between 10 KB and 50 KB with 140 × 60 pixel resolution.'
      },
      {
        q: 'Can I use blue ink for the IB ACIO signature?',
        a: 'No. Ministry of Home Affairs guidelines specify black ink only on clear white paper. Signatures with blue ink or low contrast may be rejected.'
      }
    ]
  },
  // Intelligence Bureau (IB ACIO) Photo
  {
    slug: 'ib-acio-photo-resize',
    presetId: 'ib-acio-photo',
    pageTitle: 'IB ACIO Photo Resize 20 to 50 KB (35x45 mm) Online - SignResize',
    metaDescription: 'Free IB ACIO photo resizer & compressor. Format passport photo to 20 to 50 KB, 35x45 mm (200x230 px) with clean white background for MHA Intelligence Bureau online portal.',
    keywords: 'ib acio photo resize, ib acio photo size 20 to 50 kb, intelligence bureau passport photo resizer, ib acio photo dimensions, mha ib photo upload 2026',
    h1: 'IB ACIO Photo Resizer (20 KB – 50 KB)',
    subheading: 'Official 35×45 mm passport photo format compressed strictly between 20 KB and 50 KB adhering to Intelligence Bureau (MHA) recruitment portal rules.',
    authority: 'Ministry of Home Affairs (MHA / Intelligence Bureau)',
    targetExams: 'IB ACIO Grade-II / Executive, IB Security Assistant, Multi-Tasking Staff (MHA)',
    widthPx: 200,
    heightPx: 230,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 20,
    maxKb: 50,
    recommendedKb: 35,
    dpi: 200,
    ink: 'Color Photograph',
    aspectRatioLabel: '20:23 (35×45 mm)',
    strictNotice: 'Photograph must be recent (taken within 12 weeks) against a light/white background. Caps, goggles, or heavy shadows on face will lead to application cancellation.',
    relatedTools: ['ib-acio-signature-resize', 'photo-resizer', 'resize-signature-to-10kb-20kb'],
    tips: [
      'Use a recent color passport photo with clean white background.',
      'Face should cover 70-80% of the image area looking directly at the camera.',
      'Ensure the final file size is strictly between 20 KB and 50 KB in JPG format.'
    ],
    faqs: [
      {
        q: 'What is the official photo size for IB ACIO 2026?',
        a: 'The official IB ACIO portal requires a color passport photo with dimensions of 35 mm × 45 mm (approx 200 × 230 pixels) and a file size strictly between 20 KB and 50 KB in JPG format.'
      },
      {
        q: 'Can spectacles be worn in the IB ACIO photo?',
        a: 'Clear prescription glasses are allowed only if eyes are visible and there is no glare/reflection on the lenses. Tinted or dark glasses are strictly prohibited.'
      }
    ]
  },
  // CUET UG / PG Photo
  {
    slug: 'cuet-photo-resize',
    presetId: 'cuet-ug-photo',
    pageTitle: 'CUET Photo Resize 10 to 200 KB (200x230 px) Online - SignResize',
    metaDescription: 'Official CUET UG/PG photo resizer & compressor. Format passport photo to 10 to 200 KB, 200x230 px (35x45 mm) with 80% face coverage & white background for NTA CUET portal.',
    keywords: 'cuet photo resize, cuet photo size 10 to 200 kb, nta cuet photo resizer, cuet ug photo dimensions, cuet passport photo upload 2026',
    h1: 'CUET Photo Resizer & Compressor (10 KB – 200 KB)',
    subheading: 'Official National Testing Agency specifications: 200×230 px (35×45 mm) passport photo with 80% face coverage strictly calibrated between 10 KB to 200 KB.',
    authority: 'National Testing Agency (NTA)',
    targetExams: 'CUET UG, CUET PG, Central Universities Common Entrance Test',
    widthPx: 200,
    heightPx: 230,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 10,
    maxKb: 200,
    recommendedKb: 50,
    dpi: 200,
    ink: 'Color Photograph (White Background)',
    aspectRatioLabel: '20:23 (35×45 mm)',
    strictNotice: 'NTA mandates 80% face coverage against a clean white background. Masks, dark glasses, or polaroid photos will lead to immediate rejection.',
    relatedTools: ['cuet-pg-photo-signature-resize', 'cuet-signature-resize', 'photo-resizer', 'resize-signature-to-10kb-20kb'],
    tips: [
      'Take photo facing direct soft light against a clean white wall.',
      'Ensure 80% face coverage showing forehead, nose, chin and both ears clearly.',
      'Check that the final downloaded file is securely between 10 KB and 200 KB.'
    ],
    faqs: [
      {
        q: 'What is the required photo size for CUET 2026?',
        a: 'NTA specifies that CUET passport photographs must be in JPG format, with dimensions of approx 200 × 230 pixels (3.5 × 4.5 cm) and a file size between 10 KB and 200 KB.'
      },
      {
        q: 'Does CUET require name and date printed on the photo?',
        a: 'While name and date printing is strictly mandatory for NEET, CUET guidelines state it is preferable but not strictly mandatory. However, plain white background with 80% face coverage is mandatory.'
      }
    ]
  },
  // UPSSSC PET Photo
  {
    slug: 'upsssc-pet-photo-resize',
    presetId: 'upsssc-pet-photo',
    pageTitle: 'UPSSSC PET Photo Resize 50 to 100 KB (3.5x4.5 cm) Online - SignResize',
    metaDescription: 'Free UPSSSC PET photo resizer. Format passport photo to 3.5x4.5 cm (240x320 px), strictly 50 to 100 KB JPG on plain white or light grey background for upsssc.gov.in.',
    keywords: 'upsssc pet photo resize, upsssc photo size 50 to 100 kb, upsssc pet photo resizer, upsssc photo dimensions, upsssc photo upload 2026',
    h1: 'UPSSSC PET Photo Resizer (50 KB – 100 KB)',
    subheading: 'Official UPSSSC standards: 3.5×4.5 cm (240×320 px) passport photo strictly compressed between 50 KB and 100 KB with clean white background.',
    authority: 'Uttar Pradesh Subordinate Services Selection Commission (UPSSSC)',
    targetExams: 'UPSSSC Preliminary Eligibility Test (PET), Lekhpal, VDO, Junior Assistant',
    widthPx: 240,
    heightPx: 320,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 50,
    maxKb: 100,
    recommendedKb: 75,
    dpi: 200,
    ink: 'Color Photograph',
    aspectRatioLabel: '3:4 (3.5×4.5 cm)',
    strictNotice: 'UPSSSC strictly enforces the 50 KB minimum bound. Files below 50 KB are rejected by the portal. SignResize automatically maintains compliance.',
    relatedTools: ['upsssc-pet-signature-resize', 'upsssc-je-photo-signature-resize', 'photo-resizer', 'resize-signature-to-10kb-20kb'],
    tips: [
      'Use a recent colour passport photo with plain white or light grey background.',
      'Ensure file size is strictly between 50 KB and 100 KB in JPG format.',
      'Do not wear caps, mufflers, or tinted glasses.'
    ],
    faqs: [
      {
        q: 'What is the required photo size for UPSSSC PET?',
        a: 'The UPSSSC online portal requires candidate photos in JPG format, sized strictly between 50 KB and 100 KB with 3.5 × 4.5 cm (240 × 320 px) dimensions.'
      },
      {
        q: 'Why was my UPSSSC photo rejected for being under 50 KB?',
        a: 'The UPSSSC portal enforces a hard minimum size limit of 50 KB to prevent blurry, low-resolution uploads. SignResize automatically pads and compresses your photo so it never falls below 50 KB.'
      }
    ]
  },
  // BSSC Inter-Level Photo
  {
    slug: 'bssc-photo-resize',
    presetId: 'bssc-photo',
    pageTitle: 'BSSC Photo Resize 20 to 50 KB (200x230 px) Online - SignResize',
    metaDescription: 'Free BSSC Inter-Level passport photo resizer. Format photo to 20 to 50 KB, 200x230 px (3.5x4.5 cm) JPG with clear white/light background for bssc.bihar.gov.in.',
    keywords: 'bssc photo resize, bssc inter level photo size 20 to 50 kb, bssc photo resizer, bssc photo dimensions, bihar ssc photo upload 2026',
    h1: 'BSSC Inter-Level Photo Resizer (20 KB – 50 KB)',
    subheading: 'Calibrated 200×230 px (35×45 mm) passport photo compressor strictly adhering to Bihar Staff Selection Commission portal guidelines.',
    authority: 'Bihar Staff Selection Commission (BSSC)',
    targetExams: 'BSSC 2nd Inter-Level Combined Competitive Exam, BSSC 4th CGL, Revenue Employee, Panchayat Secretary',
    widthPx: 200,
    heightPx: 230,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 20,
    maxKb: 50,
    recommendedKb: 35,
    dpi: 200,
    ink: 'Color Photograph',
    aspectRatioLabel: '20:23 (35×45 mm)',
    strictNotice: 'Front view of face with both ears clearly visible on a plain light background. Caps or sunglasses are strictly prohibited.',
    relatedTools: ['bssc-signature-resize', 'photo-resizer', 'resize-signature-to-10kb-20kb'],
    tips: [
      'Take passport photo against a plain, light-colored background.',
      'Ensure eyes and ears are clearly visible without glare on lenses.',
      'File size must strictly sit between 20 KB and 50 KB.'
    ],
    faqs: [
      {
        q: 'What is the official photo size for BSSC Inter-Level recruitment?',
        a: 'BSSC requires passport photos to be in JPG format, sized between 20 KB and 50 KB with dimensions of 200 × 230 pixels (approx 3.5 × 4.5 cm).'
      }
    ]
  },
  // DSSSB Postcard Photo
  {
    slug: 'dsssb-photo-resize',
    presetId: 'dsssb-photo',
    pageTitle: 'DSSSB Postcard Photo Resize 50 to 300 KB (480x672 px, 5x7 Inch) - SignResize',
    metaDescription: 'Free DSSSB OARS postcard photo resizer for Advt 06/2026 (JE & MTS): 480x672 px (5x7 inch at 96 dpi), 50 to 300 KB JPG, white background with both ears visible.',
    keywords: 'dsssb photo resize, dsssb postcard photo size 50 to 300 kb, dsssb 480x672 photo resize, dsssb 5x7 postcard photo, dsssb je mts photo size, dsssb photo dimensions, dsssb oars photo upload 2026',
    h1: 'DSSSB Postcard Photo Resizer (50 KB – 300 KB)',
    datesStrip: 'DSSSB Advt 06/2026 · JE (Electrical, post code 809/26) & MTS (810/26) · Apply by 11 Dec 2026',
    subheading: 'DSSSB OARS postcard photo: 480×672 px (5×7 inch at 96 dpi), JPG between 50 KB and 300 KB, white background showing face and both ears.',
    authority: 'Delhi Subordinate Services Selection Board (DSSSB)',
    targetExams: 'DSSSB Advt 06/2026 Junior Engineer (Electrical) & MTS, plus PRT, TGT, PGT, Non-Teaching and Nursing Officer recruitment',
    widthPx: 480,
    heightPx: 672,
    widthCm: 12.7,
    heightCm: 17.78,
    minKb: 50,
    maxKb: 300,
    recommendedKb: 150,
    dpi: 96,
    ink: 'Color Postcard Photograph',
    aspectRatioLabel: '5:7 Postcard (480×672 px)',
    strictNotice: 'DSSSB requires a postcard-size photograph (480×672 px, 5×7 inch at 96 dpi) showing the candidate\'s upper body with both ears completely visible against a white background.',
    relatedTools: ['dsssb-signature-resize', 'photo-resizer', 'resize-signature-to-10kb-20kb'],
    tips: [
      'DSSSB asks for a postcard-size photo (480×672 px, 5×7 inch at 96 dpi), not regular passport size.',
      'Both ears, neck and upper shoulders must be clearly visible against a white background.',
      'Output size must be between 50 KB and 300 KB in JPG format.'
    ],
    faqs: [
      {
        q: 'What size is the DSSSB postcard photo?',
        a: 'DSSSB OARS asks for a coloured postcard-size photograph of 480 × 672 pixels at 96 dpi, which is 5 × 7 inches. It is larger than a passport photo, so crop to show your face, both ears and upper shoulders on a white background.'
      },
      {
        q: 'What is the required file size for DSSSB postcard photo?',
        a: 'The file size must be strictly between 50 KB and 300 KB in JPG/JPEG format.'
      }
    ]
  },
  // Kerala PSC Signature
  {
    slug: 'kerala-psc-signature-resize',
    presetId: 'kerala-psc-signature',
    pageTitle: 'Kerala PSC Signature Resize 150x100 px (under 30 KB) Online - SignResize',
    metaDescription: 'Official Kerala PSC Thulasi OTR signature resizer & cropper. Format signature to 150x100 px (3.5x1.5 cm) and under 30 KB JPG in black/blue ink for thulasi.psc.kerala.gov.in.',
    keywords: 'kerala psc signature resize, kerala psc thulasi signature size, kerala psc signature 150x100, thulasi otr signature resizer, kerala psc signature upload 2026',
    h1: 'Kerala PSC Signature Resizer (10 KB – 30 KB)',
    subheading: 'Official Kerala Public Service Commission Thulasi OTR standard: 150×100 px (3.5×1.5 cm) signature strictly under 30 KB in JPG format.',
    authority: 'Kerala Public Service Commission (Thulasi OTR)',
    targetExams: 'Kerala PSC (KAS, Secretariat Assistant, Police Constable, LDC, VFA, University Assistant)',
    widthPx: 150,
    heightPx: 100,
    widthCm: 3.5,
    heightCm: 1.5,
    minKb: 10,
    maxKb: 30,
    recommendedKb: 20,
    dpi: 200,
    ink: 'Black or Blue Ballpoint Ink',
    aspectRatioLabel: '3:2 (150×100 px)',
    strictNotice: 'Kerala PSC Thulasi OTR rejects signatures over 30 KB or in capital letters. Signatures must be in running natural handwriting on white paper.',
    relatedTools: ['kerala-psc-photo-resize', 'photo-resizer', 'resize-signature-to-10kb-20kb'],
    tips: [
      'Sign with a black or dark blue ballpoint pen on plain white paper.',
      'Crop tightly to 150×100 pixels keeping strokes sharp and bold.',
      'Ensure the final file size is strictly under 30 KB (between 10 KB and 30 KB).'
    ],
    faqs: [
      {
        q: 'What is the official signature size for Kerala PSC Thulasi OTR?',
        a: 'Kerala PSC specifies that scanned signatures must have dimensions of 150 pixels width by 100 pixels height and a file size not exceeding 30 KB (strictly between 10 KB and 30 KB) in JPG format.'
      },
      {
        q: 'Can I upload a signature with name underneath for Kerala PSC?',
        a: 'No. Unlike Kerala PSC photographs which require candidate name and date printed at the bottom, the signature file should only contain your authentic signature without any extra text.'
      }
    ]
  },
  // Railway RRB Photo
  {
    slug: 'rrb-photo-resize',
    presetId: 'rrb-photo',
    pageTitle: 'RRB Photo Resize 20 to 50 KB (3.5x4.5 cm) Online - SignResize',
    metaDescription: 'Free Railway RRB photo resizer for RRB NTPC, ALP, Technician, and Group D. Format passport photo to 3.5x4.5 cm (240x320 px) and 20 to 50 KB JPG with plain light background.',
    keywords: 'rrb photo resize, rrb photo size 20 to 50 kb, rrb ntpc photo resize, rrb alp photo size, rrb group d photo resizer, railway recruitment board photo upload 2026',
    h1: 'Railway RRB Photo Resizer (20 KB – 50 KB)',
    subheading: 'Official Railway Recruitment Board specifications: 3.5×4.5 cm (240×320 px) passport photo calibrated between 20 KB and 50 KB for CEN recruitments.',
    authority: 'Railway Recruitment Boards (RRB)',
    targetExams: 'RRB NTPC, RRB ALP, RRB Technician, RRB Group D (Level 1), RRB JE',
    widthPx: 240,
    heightPx: 320,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 20,
    maxKb: 50,
    recommendedKb: 35,
    dpi: 200,
    ink: 'Color Photograph',
    aspectRatioLabel: '3.5:4.5 (240×320 px)',
    strictNotice: 'Color photograph taken against a light/white background. Spectacles with dark or tinted lenses and caps are strictly prohibited.',
    relatedTools: ['rrb-signature-resize', 'rrb-ntpc-signature-resize', 'rrb-alp-signature-resize', 'photo-resizer'],
    tips: [
      'Take photo in clear lighting facing forward with both ears visible.',
      'Background must be plain light or white without shadows.',
      'Final file must be in JPG format sized strictly between 20 KB and 50 KB.'
    ],
    faqs: [
      {
        q: 'What is the required passport photo size for Railway RRB exams?',
        a: 'Railway Recruitment Boards require a color passport photograph with dimensions of 3.5 × 4.5 cm (240 × 320 px) and a file size strictly between 20 KB and 50 KB in JPG/JPEG format.'
      }
    ]
  },
  // RRB JE Signature
  {
    slug: 'rrb-je-signature-resize',
    presetId: 'rrb-je',
    pageTitle: 'RRB JE Signature Resize 10 to 20 KB (140x60 px) 2026 - SignResize',
    metaDescription: 'Resize signature for RRB JE (Junior Engineer & DMS) CEN 03/2024 online. Format to 140x60 px, 10 KB to 20 KB JPG with black ink on white paper for RRB portal. Free & 100% private.',
    keywords: 'rrb je signature resize, rrb je signature size 10 to 20 kb, rrb je signature 140x60, railway junior engineer signature crop, rrb je cen 03 2024 signature format, rrb je apply online 2026',
    h1: 'RRB JE Signature Resize & Compressor (10 KB – 20 KB)',
    subheading: 'Official 140×60 px (4.0×2.0 cm) dimensions and strict 10 KB to 20 KB limits for Railway Recruitment Board Junior Engineer (CEN 03/2024) portal.',
    authority: 'Railway Recruitment Board (RRB)',
    targetExams: 'RRB JE (Junior Engineer - Civil, Mechanical, Electrical, Electronics), Depot Material Superintendent (DMS), Chemical & Metallurgical Assistant (CMA)',
    widthPx: 140,
    heightPx: 60,
    widthCm: 4.0,
    heightCm: 2.0,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black Ballpoint Ink Only',
    aspectRatioLabel: '7:3 (~140×60 px)',
    strictNotice: 'RRB strictly rejects signatures written in BLOCK/CAPITAL LETTERS. Sign in natural running cursive handwriting on unruled white paper with black ballpoint ink.',
    relatedTools: ['rrb-je-photo-resize', 'rrb-signature-resize', 'rrb-alp-signature-resize', 'resize-signature-to-10kb-20kb'],
    tips: [
      'Sign with a black ballpoint pen on clean, spotless unruled white paper.',
      'Maintain running cursive handwriting — never write your full name in capital letters.',
      'Crop tightly to ensure the signature fills 75–85% of the frame without cutting strokes.',
      'Verify that the final downloaded JPG is strictly between 10.0 KB and 19.9 KB.'
    ],
    faqs: [
      {
        q: 'What is the RRB JE signature size requirement for CEN 03/2024?',
        a: 'The official RRB JE signature size is 140 pixels wide by 60 pixels tall (approximately 4.0 cm × 2.0 cm), file size between 10 KB and 20 KB in JPG/JPEG format, signed in black ink on white paper.'
      },
      {
        q: 'Can I use blue ink for the RRB JE signature?',
        a: 'Railway Recruitment Boards strongly recommend black ballpoint ink on clean white paper. Low contrast blue ink signatures may get flagged or rejected during document verification.'
      },
      {
        q: 'What if my RRB JE signature is above 20 KB or below 10 KB?',
        a: 'The RRB portal has automated validation filters and will reject files under 10 KB or over 20 KB. SignResize compresses your signature precisely into the 14–19 KB safe zone.'
      }
    ]
  },
  // RRB JE Photo
  {
    slug: 'rrb-je-photo-resize',
    presetId: 'rrb-je-photo',
    pageTitle: 'RRB JE Photo Resize 30 to 70 KB (3.5x4.5 cm) Online 2026 - SignResize',
    metaDescription: 'Resize passport photo for RRB JE (Junior Engineer & DMS) CEN 03/2024. Format to 3.5x4.5 cm (240x320 px), 30 KB to 70 KB JPG with plain white background for RRB portal. Free & instant.',
    keywords: 'rrb je photo resize, rrb je photo size 30 to 70 kb, rrb junior engineer photo 3.5x4.5 cm, rrb je photo compressor online, rrb apply photo format cen 03 2024',
    h1: 'RRB JE Photo Resize & Compressor (30 KB – 70 KB)',
    subheading: 'Official 3.5×4.5 cm (240×320 px) colour passport photograph with plain white background and 30–70 KB bounds for Railway Recruitment Board Junior Engineer (CEN 03/2024) portal.',
    authority: 'Railway Recruitment Board (RRB)',
    targetExams: 'RRB JE (Junior Engineer - Mechanical, Civil, Electrical, Signal & Telecom), DMS, CMA Recruitment (CEN 03/2024)',
    widthPx: 240,
    heightPx: 320,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 30,
    maxKb: 70,
    recommendedKb: 50,
    dpi: 200,
    ink: 'Any (Passport Photo)',
    aspectRatioLabel: '3:4 (3.5×4.5 cm)',
    strictNotice: 'RRB requires a clear colour passport photo with a plain white or light grey background taken within the last 6 months. Sunglasses, tinted spectacles, and caps are strictly prohibited.',
    relatedTools: ['rrb-je-signature-resize', 'rrb-photo-resize', 'photo-resizer', 'rrb-alp-signature-resize'],
    tips: [
      'Take the photograph in clear, even light facing straight forward with both ears visible.',
      'Ensure the background is pure white or light grey with no textures or shadows.',
      'Do not wear caps, hats, or tinted sunglasses (regular prescription glasses without reflection are allowed).',
      'Download JPG file and verify the file size is strictly between 30 KB and 70 KB.'
    ],
    faqs: [
      {
        q: 'What is the passport photo size for RRB JE CEN 03/2024?',
        a: 'The RRB JE application portal requires a recent color passport photograph of 3.5 cm × 4.5 cm (approximately 240 × 320 pixels), with file size strictly between 30 KB and 70 KB in JPG/JPEG format.'
      },
      {
        q: 'Can I upload a selfie for RRB JE online application?',
        a: 'Selfies taken from unusual angles or with casual backgrounds are commonly rejected by RRB portal validators. Use a front-facing, passport-style photo with a plain white background.'
      },
      {
        q: 'Does RRB JE photo require candidate name and date printed on it?',
        a: 'No. Unlike UPSC or NEET, RRB JE (CEN 03/2024) does not mandate printing your name and date on the passport photo, though the photo must be recently taken.'
      }
    ]
  },
  // BPSC Signature (General / CCE)
  {
    slug: 'bpsc-signature-resize',
    presetId: 'bpsc',
    pageTitle: 'BPSC Signature Resize 220x100 (10 to 25 KB) Online 2026 - SignResize',
    metaDescription: 'Resize signature for BPSC (Bihar Public Service Commission) 70th/71st CCE and teacher recruitment online. Format to 220x100 px, 10 KB to 25 KB JPG in Hindi and English. Free & instant.',
    keywords: 'bpsc signature resize, bpsc signature size 220x100, bpsc photo and signature resize online, bpsc cce signature format, onlinebpsc bihar gov in signature resize, bpsc signature 10 to 20 kb',
    h1: 'BPSC Signature Resize & Compressor (220×100 px, 10–25 KB)',
    subheading: 'Official 220×100 pixel dimensions and 10 KB to 25 KB JPG limits for Bihar Public Service Commission (BPSC 70th/71st CCE & State exams) application portal.',
    authority: 'Bihar Public Service Commission (BPSC)',
    targetExams: 'BPSC Combined Competitive Examination (CCE 70th / 71st), BPSC Assistant Engineer, Head Teacher, Bihar Administrative Service',
    widthPx: 220,
    heightPx: 100,
    widthCm: 5.5,
    heightCm: 2.5,
    minKb: 10,
    maxKb: 25,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black or Blue Ink',
    aspectRatioLabel: '11:5 (~220×100 px)',
    strictNotice: 'The BPSC online portal (onlinebpsc.bihar.gov.in) strictly requires separate uploads for Hindi Signature and English Signature. Signatures in CAPITAL / BLOCK LETTERS will lead to rejection.',
    relatedTools: ['bpsc-tre-hindi-signature-resize', 'bpsc-tre-english-signature-resize', 'resize-signature-to-10kb-20kb', 'uppsc-signature-resize'],
    tips: [
      'BPSC portal requires both English and Hindi signatures in separate upload slots.',
      'Crop your signature tightly within 220×100 pixels with clear white background.',
      'Use clean black or dark blue ink on spotless unruled white paper.',
      'Ensure the exported JPG file is between 10 KB and 20 KB (max 25 KB).'
    ],
    faqs: [
      {
        q: 'What is the official BPSC signature size and dimension?',
        a: 'According to official BPSC guidelines on onlinebpsc.bihar.gov.in, signatures must be exactly 220 pixels in width and 100 pixels in height, with a file size between 10 KB and 25 KB (strictly recommended under 20 KB) in JPG/JPEG format.'
      },
      {
        q: 'Does BPSC require both Hindi and English signatures?',
        a: 'Yes. The Bihar Public Service Commission portal provides two distinct upload slots: "Signature in Hindi" and "Signature in English". You must upload both to complete your application.'
      },
      {
        q: 'Can I write my BPSC English signature in block capital letters?',
        a: 'No. BPSC strictly prohibits signatures in block or capital letters. Signatures must be in your natural running cursive handwriting.'
      }
    ]
  },
  // BPSC TRE Hindi Signature
  {
    slug: 'bpsc-tre-hindi-signature-resize',
    presetId: 'bpsc-tre-hindi-sign',
    pageTitle: 'BPSC TRE Hindi Signature Resize 220x100 (10 to 20 KB) 2026 - SignResize',
    metaDescription: 'Resize Hindi signature for BPSC TRE 3.0 / 4.0 Teacher Recruitment online. Format to 220x100 px, strictly 10 KB to 20 KB JPG in Devanagari script for onlinebpsc. Free & instant.',
    keywords: 'bpsc tre hindi signature resize, bpsc teacher hindi sign resize, bpsc hindi signature 220x100, bihar teacher hindi signature 10 to 20 kb, onlinebpsc hindi signature format, bpsc tre 4 signature',
    h1: 'BPSC TRE Hindi Signature Resize & Compressor (हिंदी हस्ताक्षर)',
    subheading: 'Official 220×100 px dimensions and strict 10 KB to 20 KB limits in Devanagari script for BPSC Teacher Recruitment Examination (TRE 3.0 & 4.0) portal.',
    authority: 'Bihar Public Service Commission (BPSC TRE)',
    targetExams: 'BPSC TRE 3.0, BPSC TRE 4.0 Primary Teacher (PRT 1-5), Middle School (TGT 6-8), Secondary & Higher Secondary (PGT 9-12), Headmaster Recruitment',
    widthPx: 220,
    heightPx: 100,
    widthCm: 5.5,
    heightCm: 2.5,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black or Blue Ink (Devanagari Script)',
    aspectRatioLabel: '11:5 (~220×100 px)',
    strictNotice: 'Upload only your signature in Hindi (Devanagari script) into the "Signature in Hindi" slot on onlinebpsc.bihar.gov.in. Uploading an English signature in this slot will result in rejection during scrutiny.',
    relatedTools: ['bpsc-tre-english-signature-resize', 'bpsc-signature-resize', 'ctet-signature-resize', 'resize-signature-to-10kb-20kb'],
    tips: [
      'Write your signature clearly in Devanagari script (देवनागरी लिपि) with black or blue pen.',
      'Use clean unruled white printer paper without shadows or background tint.',
      'Set aspect ratio to 220×100 px so the text fits cleanly across the canvas.',
      'Ensure the final JPG file size is strictly between 10 KB and 20 KB.'
    ],
    faqs: [
      {
        q: 'What is the required Hindi signature size for BPSC TRE?',
        a: 'For BPSC TRE (Teacher Recruitment), the Hindi signature must be 220 pixels wide by 100 pixels high, in JPG/JPEG format, with a file size strictly between 10 KB and 20 KB.'
      },
      {
        q: 'Can I type my Hindi name with a computer font for BPSC TRE?',
        a: 'No. The signature must be handwritten by the candidate in Devanagari script using a black or blue pen, then scanned or photographed and cropped.'
      },
      {
        q: 'What happens if I mix up Hindi and English signatures on the BPSC portal?',
        a: 'If you upload your English signature in the Hindi slot or vice versa, your application form will have a mismatch and may be rejected during document verification. SignResize lets you crop and download both separately with clear filenames.'
      }
    ]
  },
  // BPSC TRE English Signature
  {
    slug: 'bpsc-tre-english-signature-resize',
    presetId: 'bpsc-tre-english-sign',
    pageTitle: 'BPSC TRE English Signature Resize 220x100 (10 to 20 KB) 2026 - SignResize',
    metaDescription: 'Resize English signature for BPSC TRE 3.0 / 4.0 Teacher Recruitment online. Format to 220x100 px, strictly 10 KB to 20 KB JPG in running cursive handwriting for onlinebpsc. Free & secure.',
    keywords: 'bpsc tre english signature resize, bpsc teacher english sign resize, bpsc english signature 220x100, bihar teacher english signature 10 to 20 kb, onlinebpsc english signature format, bpsc tre 4 signature',
    h1: 'BPSC TRE English Signature Resize & Compressor (अंग्रेजी हस्ताक्षर)',
    subheading: 'Official 220×100 px dimensions and strict 10 KB to 20 KB bounds in running cursive handwriting for BPSC Teacher Recruitment Examination (TRE 3.0 & 4.0) portal.',
    authority: 'Bihar Public Service Commission (BPSC TRE)',
    targetExams: 'BPSC TRE 3.0, BPSC TRE 4.0 Primary Teacher (PRT 1-5), Middle School (TGT 6-8), Secondary & Higher Secondary (PGT 9-12), Head Teacher',
    widthPx: 220,
    heightPx: 100,
    widthCm: 5.5,
    heightCm: 2.5,
    minKb: 10,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Black or Blue Ink (Running Handwriting)',
    aspectRatioLabel: '11:5 (~220×100 px)',
    strictNotice: 'Capital/block letters in English signature are strictly rejected by BPSC. Sign in natural cursive running handwriting on unruled white paper and upload into the "Signature in English" slot.',
    relatedTools: ['bpsc-tre-hindi-signature-resize', 'bpsc-signature-resize', 'ctet-signature-resize', 'resize-signature-to-10kb-20kb'],
    tips: [
      'Sign in running cursive handwriting using a black or blue ballpoint pen.',
      'Never write your name in all capital letters (e.g., "RAHUL KUMAR" is invalid).',
      'Crop to exact 220×100 pixels with unruled white paper background.',
      'Keep file size between 10 KB and 20 KB JPG for 100% acceptance on onlinebpsc portal.'
    ],
    faqs: [
      {
        q: 'What is the required English signature size for BPSC TRE?',
        a: 'For BPSC TRE (Teacher Recruitment), the English signature must be 220 pixels wide by 100 pixels high, in JPG/JPEG format, with a file size strictly between 10 KB and 20 KB.'
      },
      {
        q: 'Can I use capital letters for my English signature on BPSC portal?',
        a: 'No. BPSC guidelines specifically declare that signatures written in block letters or capital letters will be rejected. You must sign in natural running script.'
      },
      {
        q: 'Where do I upload the English signature on onlinebpsc.bihar.gov.in?',
        a: 'On the BPSC application page, navigate to the "Upload Signature in English" section. Upload your 220×100 px JPG file generated by SignResize.'
      }
    ]
  },
  // West Bengal Police Signature
  {
    slug: 'wb-police-signature-resize',
    presetId: 'wb-police-signature',
    pageTitle: 'WB Police Signature Resize 5 to 20 KB (138x59 px) Online 2026 - SignResize',
    metaDescription: 'Resize signature for West Bengal Police (Constable, Lady Constable, SI) & Kolkata Police recruitment online. Format to 138x59 px, 5 KB to 20 KB JPG for prb.wb.gov.in. Free & instant.',
    keywords: 'wb police signature resize, wbp constable signature size 5 to 20 kb, wb police signature 138x59, kolkata police signature resize, west bengal police recruitment board prb wb gov in sign, wbp lady constable signature crop',
    h1: 'West Bengal Police Signature Resize & Compressor (5 KB – 20 KB)',
    subheading: 'Official 138×59 px (3.5×1.5 cm) dimensions and strict 5 KB to 20 KB file bounds for WBPRB West Bengal Police Constable, Lady Constable & Kolkata Police SI portal.',
    authority: 'West Bengal Police Recruitment Board (WBPRB)',
    targetExams: 'West Bengal Police (WBP) Constable, Lady Constable, Sub-Inspector (SI), Kolkata Police Constable, Wireless Operator, Jail Warder',
    widthPx: 138,
    heightPx: 59,
    widthCm: 3.5,
    heightCm: 1.5,
    minKb: 5,
    maxKb: 20,
    recommendedKb: 12,
    dpi: 200,
    ink: 'Black Ink Only',
    aspectRatioLabel: '138:59 (~3.5×1.5 cm)',
    strictNotice: 'WBPRB strictly rejects signatures written in CAPITAL/BLOCK letters or in faint ink. Sign in running cursive handwriting using a black ballpoint pen on plain white unruled paper.',
    relatedTools: ['wb-police-photo-resize', 'wbpsc-signature-resize', 'resize-signature-to-10kb-20kb', 'bihar-police-signature-resize'],
    tips: [
      'Sign with a black ballpoint pen on unruled spotless white paper.',
      'Write in natural cursive running handwriting — do not write your name in capital letters.',
      'Crop strictly to 138×59 pixels without cutting off any strokes.',
      'Verify that the exported file size is strictly between 5 KB and 20 KB in JPG format.'
    ],
    faqs: [
      {
        q: 'What is the signature size for West Bengal Police (WBP) recruitment 2026?',
        a: 'The official WBPRB requirement is 138 pixels wide by 59 pixels high (approx 3.5 cm × 1.5 cm) with file size strictly between 5 KB and 20 KB in JPG/JPEG format.'
      },
      {
        q: 'Can I use blue ink for the WB Police signature?',
        a: 'WBPRB guidelines mandate black ballpoint ink on clean white paper. Blue or gel ink signatures can appear washed out after scanning and risk rejection.'
      },
      {
        q: 'Is Kolkata Police signature format identical to West Bengal Police?',
        a: 'Yes. Both West Bengal Police and Kolkata Police recruitments are conducted by WBPRB (prb.wb.gov.in). Note: older templates and SignResize default to 138×59 px (5–20 KB JPG), while some newer WBPRB instructions show 140×80 px (10–30 KB JPG). Always confirm the live upload screen and adjust the KB/pixel controls if prompted.'
      },
      {
        q: 'Are there any marks for WB Police Constable PMT / PET?',
        a: 'No. PMT (height 167 cm male / 160 cm female; male chest 78–83 cm) and PET (1600m run in 6m 30s male / 800m in 4m female) are strictly qualifying with zero marks. Final merit is based on the Written Exam (85 marks, −0.25 negative) + Interview (15 marks) = 100 marks.'
      }
    ]
  },
  // West Bengal Police Photo
  {
    slug: 'wb-police-photo-resize',
    presetId: 'wb-police-photo',
    pageTitle: 'WB Police Photo Resize 10 to 50 KB (138x177 px) Online 2026 - SignResize',
    metaDescription: 'Resize passport photo for West Bengal Police Constable & SI recruitment 2026. Format to 138x177 px (3.5x4.5 cm), strictly 10 KB to 50 KB JPG with white background for prb.wb.gov.in. Free.',
    keywords: 'wb police photo resize, wbp constable photo size 10 to 50 kb, wb police photo 138x177, kolkata police photo resize, west bengal police recruitment board photo format, wbp photo compressor online',
    h1: 'West Bengal Police Photo Resize & Compressor (10 KB – 50 KB)',
    subheading: 'Official 138×177 px (3.5×4.5 cm) passport photo with white background and strict 10 KB to 50 KB bounds for WBPRB West Bengal Police & Kolkata Police portal.',
    authority: 'West Bengal Police Recruitment Board (WBPRB)',
    targetExams: 'West Bengal Police (WBP) Constable, Lady Constable, Sub-Inspector (SI), Kolkata Police Constable, Assistant Sub-Inspector (ASI)',
    widthPx: 138,
    heightPx: 177,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 10,
    maxKb: 50,
    recommendedKb: 30,
    dpi: 200,
    ink: 'Any (Passport Photo)',
    aspectRatioLabel: '138:177 (~3.5×4.5 cm)',
    strictNotice: 'WBPRB strictly mandates a recent color passport photograph taken within 3 months with a clean white or very light background. Photos with dark backgrounds, caps, tinted glasses, or covering face will be rejected.',
    relatedTools: ['wb-police-signature-resize', 'wbpsc-photo-resize', 'photo-resizer', 'bihar-police-photo-resize'],
    tips: [
      'Use a front-facing colour photograph with face covering 70–80% of the frame.',
      'Ensure a clear white background with even lighting on both cheeks.',
      'Do not wear caps, hats, dark sunglasses, or tinted lenses.',
      'Ensure the saved JPG file is strictly between 10 KB and 50 KB (WBPRB rejects files under 10 KB or above 50 KB).'
    ],
    faqs: [
      {
        q: 'What is the photo size for West Bengal Police (WBP) Constable application?',
        a: 'WBPRB specifies a photograph size of 138 pixels wide by 177 pixels high (approximately 3.5 cm × 4.5 cm), with file size strictly between 10 KB and 50 KB in JPG/JPEG format.'
      },
      {
        q: 'How does WB Police photo requirements differ from WBPSC photo?',
        a: 'While both use 138×177 pixel dimensions, WB Police allows a 10 KB to 50 KB file size range, whereas WBPSC enforces a 20 KB to 100 KB range. SignResize tailors the compression specifically for each portal.'
      },
      {
        q: 'Can I wear glasses in the West Bengal Police photograph?',
        a: 'Clear prescription glasses without glare or reflection are permitted. Sunglasses, tinted glasses, or frames that obscure the eyes or eyebrows are strictly prohibited.'
      },
      {
        q: 'What is the WB Police Constable photo size conflict (138×177 vs 200×240 px)?',
        a: 'Many WB guides and WBPSC portals use 138×177 px (10–50 KB JPG), while newer WBPRB Constable instructions sometimes show 200×240 px (10–50 KB JPG). Keep your file inside 10–50 KB JPG and verify exact pixel bounds on the live prb.wb.gov.in upload box.'
      },
      {
        q: 'What is the WB Police Constable written syllabus, running 1600m time, and vacancy benchmark?',
        a: 'Single objective written exam (85 marks, 60 min, −0.25 negative): GA/GK (25), Elementary Maths (25), Reasoning (25), English (10) + Interview (15 marks) = 100 marks total. PET running (qualifying only): Male 1600m in 6m 30s, Female 800m in 4m. Recent benchmark drive covered 11,749+ posts; check prb.wb.gov.in for active/new notices.'
      }
    ]
  },
  // NTA JEE Main Signature
  {
    slug: 'jee-main-signature-resize',
    presetId: 'jee-main-signature',
    pageTitle: 'JEE Main 2027 Session 2 Signature Resize (10–100 KB, 3.5×1.5 cm) – SignResize',
    metaDescription: 'Resize signature for NTA JEE Main 2027 Session 2 (5 Jan–3 Feb 2027, exam 2–7 Apr) to JPG/JPEG strictly between 10 KB and 100 KB per Information Bulletin pp. 8–9. Includes Photo tab & under-10 KB fix.',
    keywords: 'jee main 2027 session 2 signature resize, jee main signature size 10 to 100 kb, jee main signature 3.5x1.5 cm, nta jee signature compressor, jee main online application signature format, jee main 2027 signature resizer, jee main signature under 10 kb fix',
    h1: 'NTA JEE Main 2027 Session 2 Signature Resize & Compressor (10 KB – 100 KB)',
    datesStrip: 'Session 1 closed · JEE Main 2027 Session 2 registration: 5 Jan – 3 Feb 2027 (11:50 PM) · Late fee 4–7 Feb · Correction 8–10 Feb · Exam 2–7 Apr 2027. Session 1 candidates reuse the same application number.',
    subheading: 'Official 10 KB to 100 KB JPG/JPEG bounds verified against the NTA JEE (Main) 2027 Information Bulletin (Pages 8–9). Uses our recommended 275×118 px (3.5×1.5 cm) preparation canvas — not a bulletin-mandated pixel limit.',
    guidanceLabel: '2027 Bulletin Verified (pp. 8–9)',
    verifiedOn: '2026-12-22',
    sources: [
      { label: 'NTA JEE (Main) 2027 Information Bulletin (Pages 6, 8–10)', url: 'https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/10/202610241890224107.pdf' },
      { label: 'NTA JEE (Main) 2027 Official Portal (jeemain.nta.nic.in)', url: 'https://jeemain.nta.nic.in/' }
    ],
    pixelNote: 'Recommended output canvas (not official bulletin limit): 275×118 px (3.5×1.5 cm at 200 DPI). The 2027 Information Bulletin mandates only 10 KB to 100 KB JPG/JPEG — no fixed pixel dimensions.',
    authority: 'National Testing Agency (NTA)',
    targetExams: 'JEE Main 2027 Session 2 (5 Jan–3 Feb 2027, Exam 2–7 Apr 2027), B.Tech/B.E. (Paper 1), B.Arch (Paper 2A), B.Planning (Paper 2B)',
    widthPx: 275,
    heightPx: 118,
    widthCm: 3.5,
    heightCm: 1.5,
    minKb: 10,
    maxKb: 100,
    recommendedKb: 25,
    dpi: 200,
    ink: 'Black or Dark Blue Ink (Unruled White Paper)',
    aspectRatioLabel: '7:3 (recommended 275×118 px)',
    strictNotice: 'Checked 2026-12-22 (Bulletin pp. 8–9): Signature must be JPG/JPEG strictly between 10 KB and 100 KB. Watch out for the under-10 KB minimum trap (old 4–9 KB files fail validation!). No CAPITAL/BLOCK letters. Mandatory live webcam photo capture + DigiLocker/Aadhaar e-KYC also apply during form submission.',
    relatedTools: ['jee-main-photo-signature-resize', 'jee-main-photo-resize', 'live-webcam-photo-checker', 'document-resizer', 'make-signature-background-white'],
    tips: [
      'Sign cleanly on spotless unruled white printer paper using black or dark blue ink in natural running handwriting (avoid all-capital/block letters).',
      'Under-10 KB rejection fix: if your cropped signature drops below 10 KB, increase quality or switch the target KB to ~25–40 KB — never upload a 5–9 KB file from older guides.',
      'Use the Photo tab above (10–200 KB JPG) or our combined /jee-main-photo-signature-resize/ hub to prepare both files together before Session 2 opens on 5 Jan 2027.',
      'Already registered in Session 1? Log in with the same Application Number — do not create a duplicate registration.'
    ],
    faqs: [
      {
        q: 'What is the signature size for JEE Main 2027 Session 2?',
        a: 'Per the NTA JEE (Main) 2027 Information Bulletin (Pages 8–9), the scanned signature must be clearly legible in JPG/JPEG format strictly between 10 KB and 100 KB. No pixel dimension is mandated by the bulletin; SignResize outputs a recommended 275×118 px (3.5×1.5 cm at 200 DPI) canvas targeting ~25 KB.'
      },
      {
        q: 'What are the JEE Main 2027 Session 2 registration, late fee, correction, and exam dates?',
        a: 'Session 1 is closed. Session 2 registration runs from 5 January to 3 February 2027 (11:50 PM), late fee window 4–7 February 2027, correction window 8–10 February 2027, and exam dates 2–7 April 2027 on jeemain.nta.nic.in.'
      },
      {
        q: 'Do Session 1 candidates need a new application number for Session 2?',
        a: 'No. Candidates who applied for Session 1 must log in using their existing Application Number and Password to opt for Session 2 (select paper, city preferences, and pay fee) rather than creating a new account.'
      },
      {
        q: 'Why was my JEE Main signature rejected as "under 10 KB"?',
        a: 'Pre-2025 cycles allowed 4–30 KB signatures. The 2027 Bulletin enforces a strict 10 KB minimum (10–100 KB JPG/JPEG). Any file of 4–9 KB is rejected automatically by jeemain.nta.nic.in. Target 25–40 KB in SignResize to pass comfortably with crisp ink strokes.'
      },
      {
        q: 'Is live photo capture mandatory for JEE Main 2027 Session 2?',
        a: 'Yes. In addition to uploading the 10–200 KB recent colour passport photo (80% face, both ears visible, white background), NTA requires mandatory real-time live webcam/QR photo capture and Aadhaar/DigiLocker identity verification inside the form.'
      },
      {
        q: 'What is the Class 10 certificate PDF size limit for JEE Main 2027?',
        a: 'Upload your scanned Class 10 certificate/marksheet as a clearly readable PDF strictly between 50 KB and 300 KB. Use our Document PDF Resizer if your PDF exceeds 300 KB.'
      }
    ]
  },
  // NTA JEE Main Photo
  {
    slug: 'jee-main-photo-resize',
    presetId: 'jee-main-photo',
    pageTitle: 'JEE Main 2027 Session 2 Photo Resize (10–200 KB, White Bg) – SignResize',
    metaDescription: 'Resize passport photo for NTA JEE Main 2027 Session 2 (5 Jan–3 Feb 2027, correction 8–10 Feb, exam 2–7 Apr) to 10–200 KB colour JPG with 80% face coverage, ears visible & white background (Bulletin pp. 8–9).',
    keywords: 'jee main 2027 session 2 photo resize, jee main photo size 10 to 200 kb, jee main photo resize online 2027, nta jee main photo compressor online, jee main live photo capture, jee main photo white background',
    h1: 'NTA JEE Main 2027 Session 2 Photo Resize & Compressor (10 KB – 200 KB)',
    datesStrip: 'Session 1 closed · JEE Main 2027 Session 2 registration: 5 Jan – 3 Feb 2027 (11:50 PM) · Late fee 4–7 Feb · Correction 8–10 Feb · Exam 2–7 Apr 2027. Session 1 candidates reuse the same application number.',
    subheading: 'Recent colour passport photograph (10 KB to 200 KB JPG/JPEG, 80% face with both ears visible, plain white background) verified against Bulletin pp. 8–9 — plus mandatory live webcam/QR photo capture guidance.',
    guidanceLabel: '2027 Bulletin Verified (pp. 8–9)',
    verifiedOn: '2026-12-22',
    sources: [
      { label: 'NTA JEE (Main) 2027 Information Bulletin (Pages 6, 8–10)', url: 'https://cdnbbsr.s3waas.gov.in/s3f8e59f4b2fe7c5705bf878bbd494ccdf/uploads/2026/10/202610241890224107.pdf' },
      { label: 'NTA JEE (Main) 2027 Official Portal (jeemain.nta.nic.in)', url: 'https://jeemain.nta.nic.in/' }
    ],
    pixelNote: 'Recommended output canvas (not official bulletin limit): 300×400 px (3.5×4.5 cm aspect ratio). The 2027 Information Bulletin specifies only 10 KB to 200 KB colour JPG/JPEG with 80% face visibility — no fixed pixel dimensions.',
    authority: 'National Testing Agency (NTA)',
    targetExams: 'JEE Main 2027 Session 2 (5 Jan–3 Feb 2027, Exam 2–7 Apr 2027 — B.E./B.Tech, B.Arch, B.Planning), JEE Advanced, JoSAA Counselling',
    widthPx: 300,
    heightPx: 400,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 10,
    maxKb: 200,
    recommendedKb: 50,
    dpi: 200,
    ink: 'Recent Colour Photograph (White Background)',
    aspectRatioLabel: '3:4 (recommended 300×400 px)',
    strictNotice: 'Checked 2026-12-22 (Bulletin pp. 8–9): Upload a recent colour JPG/JPEG (10–200 KB, 80% face, both ears visible, no mask, plain white background). Real-time live webcam/QR photo capture is MANDATORY inside the form — complete DigiLocker/Aadhaar e-KYC smoothly under matching lighting.',
    relatedTools: ['jee-main-photo-signature-resize', 'jee-main-signature-resize', 'live-webcam-photo-checker', 'document-resizer', 'neet-photo-resize'],
    tips: [
      'Use a recent colour photograph showing 80% face coverage with both ears clearly visible, no mask, no cap, and no tinted spectacles.',
      'Background must be pure plain white with even shadowless lighting — use our Background Remover if your wall is dim or patterned.',
      'Complete the mandatory Live Photograph capture via webcam or mobile QR code inside jeemain.nta.nic.in under the same lighting; test framing first with our Live Webcam Photo Checker.',
      'Use DigiLocker / Aadhaar e-KYC details matching your Class 10 certificate (PDF 50–300 KB) to avoid mismatch flags.',
      'Switch to the Signature tab above (10–100 KB JPG) or open our combined /jee-main-photo-signature-resize/ hub to prepare both files in one go.'
    ],
    faqs: [
      {
        q: 'What is the photograph size requirement for JEE Main 2027 Session 2?',
        a: 'Per the NTA JEE (Main) 2027 Information Bulletin (Pages 8–9), the scanned passport photograph must be a recent colour JPG/JPEG strictly between 10 KB and 200 KB with 80% face coverage (including both ears, without mask) against a plain white background. No fixed pixel dimension is mandated.'
      },
      {
        q: 'What are the JEE Main 2027 Session 2 dates (registration, late fee, correction, exam)?',
        a: 'Session 1 is closed. Session 2 registration opens 5 January and closes 3 February 2027 (11:50 PM), late fee window 4–7 February 2027, correction window 8–10 February 2027, and Session 2 exam dates are 2–7 April 2027.'
      },
      {
        q: 'Do Session 1 candidates upload a new photo or reuse their application number?',
        a: 'Session 1 candidates log in with their existing Application Number and Password for Session 2 — do not create a duplicate registration. Only replace your photo if flagged during scrutiny or the correction window (8–10 Feb 2027).'
      },
      {
        q: 'How does the mandatory live photo capture and DigiLocker/re-KYC work?',
        a: 'During form submission, jeemain.nta.nic.in requires a live webcam or smartphone QR photo capture compared biometrically against your uploaded passport photo and Aadhaar/DigiLocker identity record. Sit facing bright front light against a plain white wall with both ears visible.'
      },
      {
        q: 'Is candidate name and date mandatory on the JEE Main 2027 photograph?',
        a: 'No. Unlike NEET UG, the JEE (Main) 2027 Information Bulletin does not require printing your name and photo date on the image.'
      },
      {
        q: 'What is the Class 10 certificate PDF size for JEE Main 2027?',
        a: 'Upload your scanned Class 10 certificate/marksheet as a clearly readable PDF file strictly between 50 KB and 300 KB. Use our Document PDF Resizer if needed.'
      }
    ]
  },
  // IBPS & SBI Left Thumb Impression
  {
    slug: 'ibps-thumb-impression-resize',
    presetId: 'ibps-thumb-impression',
    pageTitle: 'IBPS Left Thumb Impression Resize 20 to 50 KB (240x240 px) - SignResize',
    metaDescription: 'Resize and compress Left Thumb Impression (LTI) for IBPS PO, Clerk, RRB, SO & SBI exams online. Exact 240x240 px (3x3 cm), strictly 20 KB to 50 KB JPG. Free & instant.',
    keywords: 'ibps thumb impression resize, ibps thumb impression size 20 to 50 kb, ibps lti resize, sbi thumb impression resize, ibps left thumb impression 240x240, banking thumb impression compressor online',
    h1: 'IBPS Left Thumb Impression Resize & Compressor (20 KB – 50 KB)',
    subheading: 'Official 240×240 px (3.0×3.0 cm) square format with strict 20 KB to 50 KB bounds for IBPS PO, Clerk, RRB, and SBI recruitment portals.',
    authority: 'Institute of Banking Personnel Selection (IBPS & SBI)',
    targetExams: 'IBPS PO (CRP PO/MT), IBPS Clerk, IBPS RRB (Scale I, II, III & Office Assistant), IBPS SO, SBI PO, SBI Clerk (Junior Associate), RBI Assistant',
    widthPx: 240,
    heightPx: 240,
    widthCm: 3.0,
    heightCm: 3.0,
    minKb: 20,
    maxKb: 50,
    recommendedKb: 35,
    dpi: 200,
    ink: 'Black or Blue Ink',
    aspectRatioLabel: '1:1 (240×240 px)',
    verifiedOn: '2026-11-14',
    sources: [{ label: 'IBPS Online Application Upload Guidelines (Annexure III)', url: 'https://www.ibps.in/' }],
    strictNotice: 'The IBPS online portal (ibpsonline.ibps.in) will reject any file below 20 KB or above 50 KB. Use candidate\'s Left Thumb Impression on spotless white unruled paper with blue or black stamp pad ink.',
    relatedTools: ['ibps-photo-signature-resize', 'ibps-handwritten-declaration-resize', 'ibps-signature-resize', 'thumb-impression-resize'],
    tips: [
      'Clean your left thumb with soap and let it dry completely before stamping.',
      'Dab gently on a blue or black stamp pad — avoid heavy pressure to prevent ink smudges.',
      'Crop strictly to 240×240 pixels (1:1 square ratio) centered on the ridge pattern.',
      'Verify that the exported file is strictly between 20 KB and 50 KB in JPG format.'
    ],
    faqs: [
      {
        q: 'What is the Left Thumb Impression (LTI) size requirement for IBPS and SBI?',
        a: 'IBPS and SBI mandate a Left Thumb Impression of exactly 240 × 240 pixels (3 cm × 3 cm), with file size strictly between 20 KB and 50 KB in JPG/JPEG format.'
      },
      {
        q: 'Why did the IBPS portal reject my thumb impression?',
        a: 'The most common reason is file size under 20 KB. While many exams allow 10 KB, IBPS strictly enforces a minimum of 20 KB. SignResize locks your export into the 25–45 KB safe zone.'
      },
      {
        q: 'Which ink should I use for IBPS left thumb impression?',
        a: 'Blue or black stamp pad ink on clean unruled white paper. Ensure the dermatoglyphic ridges are clearly visible without blurry ink pools.'
      }
    ]
  },
  // IBPS & SBI Handwritten Declaration
  {
    slug: 'ibps-handwritten-declaration-resize',
    presetId: 'ibps-handwritten-declaration',
    pageTitle: 'IBPS Handwritten Declaration Resize 50 to 100 KB (800x400 px) - SignResize',
    metaDescription: 'Resize and format Handwritten Declaration for IBPS PO, Clerk, RRB & SBI online. Exact 800x400 px (10x5 cm), strictly 50 KB to 100 KB JPG in running English hand. Free.',
    keywords: 'ibps handwritten declaration resize, ibps declaration size 50 to 100 kb, ibps declaration 800x400, sbi handwritten declaration resize, ibps handwritten declaration text 2026, banking declaration compressor',
    h1: 'IBPS Handwritten Declaration Resize & Compressor (50 KB – 100 KB)',
    subheading: 'Official 800×400 px (10.0×5.0 cm, 2:1 ratio) format and strict 50 KB to 100 KB bounds in candidate\'s own running handwriting for IBPS & SBI portal.',
    authority: 'Institute of Banking Personnel Selection (IBPS & SBI)',
    targetExams: 'IBPS PO (CRP PO/MT), IBPS Clerk, IBPS RRB (Officer & Assistant), IBPS SO, SBI PO, SBI Clerk (Junior Associates), RBI Grade B, NICL/NIACL',
    widthPx: 800,
    heightPx: 400,
    widthCm: 10.0,
    heightCm: 5.0,
    minKb: 50,
    maxKb: 100,
    recommendedKb: 75,
    dpi: 200,
    ink: 'Black Ink Only (English Handwriting)',
    aspectRatioLabel: '2:1 (~800×400 px)',
    verifiedOn: '2026-11-14',
    sources: [{ label: 'IBPS CRP PO/MT-XVI Detailed Notification (Annexure III)', url: 'https://www.ibps.in/' }],
    strictNotice: 'IBPS and SBI strictly reject Handwritten Declarations written in CAPITAL / BLOCK LETTERS, typed fonts, or written by anyone other than the candidate. Must be in candidate\'s own natural running cursive handwriting in black ink.',
    relatedTools: ['ibps-photo-signature-resize', 'ibps-thumb-impression-resize', 'ibps-signature-resize', 'resize-signature-to-10kb-20kb'],
    tips: [
      'Write the official declaration text in clear running handwriting using a black ballpoint pen on unruled white paper.',
      'Never write in block or capital letters — doing so results in immediate application cancellation.',
      'Scan or photograph straight-on without shadows or angles, and crop to 800×400 px (2:1 ratio).',
      'Ensure exported JPG file size is strictly between 50.0 KB and 100.0 KB.'
    ],
    faqs: [
      {
        q: 'What is the required text for IBPS and SBI Handwritten Declaration?',
        a: 'The official text is: "I, _______ (Name of the candidate), hereby declare that all the information submitted by me in the application form is correct, true and valid. I will present the supporting documents as and when required."'
      },
      {
        q: 'What is the file size and dimension for IBPS Handwritten Declaration?',
        a: 'The dimensions are 800 × 400 pixels (10 cm × 5 cm, 2:1 ratio) with file size strictly between 50 KB and 100 KB in JPG/JPEG format.'
      },
      {
        q: 'Can I write the IBPS declaration in blue ink or capital letters?',
        a: 'No. IBPS and SBI guidelines strictly specify BLACK INK on white paper. Furthermore, declarations written in capital letters will NOT be accepted.'
      }
    ]
  },
  {
    slug: 'pradesh-lok-sewa-photo-resize',
    presetId: 'pradesh-loksewa-photo-np',
    pageTitle: 'Pradesh Lok Sewa Photo & Signature Resize Nepal 2026',
    metaDescription: 'Free Pradesh Lok Sewa Aayog photo & signature resizer for Gandaki (closes 17 Nov) and Karnali PPSC (153 posts, closes 30 Nov). Matches verified ≤500 KB JPG/PNG portal limits.',
    keywords: 'pradesh lok sewa photo size, gandaki lok sewa photo resize, karnali ppsc photo size, ppsc nepal signature resize',
    h1: 'Pradesh Lok Sewa Aayog Photo and Signature Resizer',
    subheading: 'Resize your passport photo and handwritten signature in JPG for Provincial Public Service Commission portals (Gandaki, Karnali, Lumbini, Koshi, Madhesh, Bagmati, Sudurpashchim).',
    authority: 'Provincial Public Service Commissions (Nepal)',
    targetExams: 'Gandaki PPSC 7th Level (Notice 169/2083-84), Karnali PPSC 4th Level (Notice 30/2083-84), Lumbini & Provincial PPSC rounds',
    widthPx: 350,
    heightPx: 450,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 20,
    maxKb: 200,
    recommendedKb: 120,
    dpi: 200,
    ink: 'Plain light background / dark ink on white paper',
    aspectRatioLabel: '3.5×4.5 cm · ≤500 KB provincial limit',
    strictNotice: 'Live Gandaki (onlineppsc.gandaki.gov.np) and Karnali (ppsconline.karnali.gov.np) portals cap photo, signature, and citizenship uploads at ≤500 KB (JPG/PNG; supporting documents PDF ≤500 KB). Preset defaults to ≤200 KB JPG so it satisfies both provincial caps and federal <200 KB guides.',
    relatedTools: ['lok-sewa-photo-resize-nepal', 'nepal-telecom-photo-signature-resize', 'nea-photo-signature-resize'],
    tips: [
      'Use JPG or PNG under 500 KB on Gandaki and Karnali PPSC candidate profiles (this preset keeps photo ≤200 KB and signature ≤100 KB).',
      'Always verify document upload formats (JPG for citizenship, PDF ≤500 KB for academic/inclusive certificates) inside your active notice.'
    ],
    faqs: [
      { q: 'What is the photo size for Pradesh Lok Sewa Aayog?', a: 'Live portal checks on Gandaki (onlineppsc.gandaki.gov.np) and Karnali (ppsconline.karnali.gov.np) enforce a maximum of 500 KB in JPG or PNG format for photographs and signatures. Preparing a crisp 3.5×4.5 cm JPG under 200 KB works cleanly on provincial portals and matches federal Lok Sewa guides.' }
    ]
  },
  {
    slug: 'nepal-telecom-photo-signature-resize',
    presetId: 'ntc-photo-np',
    pageTitle: 'Nepal Telecom Photo & Signature Resize (≤200 KB) 2026',
    metaDescription: 'Official Nepal Telecom (NTC) Notice 06/2083-84 photo & signature resizer. Strictly 100–200 KB .JPG per file (≤200 KB cap) for recruit.ntc.net.np before the 19 Nov 2026 deadline.',
    keywords: 'nepal telecom photo size, ntc vacancy 2083 photo resize, recruit.ntc.net.np signature size, ntc 200 kb photo',
    h1: 'Nepal Telecom (NTC) Photo and Signature Resizer',
    subheading: 'Prepare your recent passport photo and signature in .JPG strictly between 100 KB and 200 KB for Nepal Telecom Notice 06/2083-84 on recruit.ntc.net.np (regular deadline 19 Nov 2026).',
    authority: 'Nepal Telecom (Nepal Doorsanchar Company Limited)',
    targetExams: 'NTC Open & Inclusive Notice 06/2083-84 (80 posts, Levels 3–9)',
    widthPx: 350,
    heightPx: 450,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 100,
    maxKb: 200,
    recommendedKb: 165,
    dpi: 200,
    ink: 'Recent front-facing photo / dark ink signature on white paper',
    aspectRatioLabel: '3.5×4.5 cm · 100–200 KB (≤200 KB)',
    strictNotice: 'NTC Online Form Manual 2083 states uploaded photos and documents must not be below 100 KB or above 200 KB (100–200 KB), and FAQ specifies .JPG for photo, signature, and citizenship scans.',
    relatedTools: ['nea-photo-signature-resize', 'pradesh-lok-sewa-photo-resize', 'lok-sewa-photo-resize-nepal'],
    tips: [
      'Keep every uploaded JPG file between 100 KB and 200 KB (NTC manual advises keeping reduced photos ≥150 KB so A4 prints remain readable).'
    ],
    faqs: [
      { q: 'What is the photo size for Nepal Telecom vacancy?', a: 'Per the official NTC Online Form Manual 2083 and FAQ, photos, signatures, and citizenship scans must be uploaded in .JPG format strictly between 100 KB and 200 KB (never under 100 KB and never over 200 KB).' }
    ]
  },
  {
    slug: 'nea-photo-signature-resize',
    presetId: 'nea-photo-np',
    pageTitle: 'NEA Photo & Signature Resize — Nepal Electricity 2026',
    metaDescription: 'Free Nepal Electricity Authority (NEA) 2083/2026 photo & signature resizer for career.nea.org.np. Format recent both-ears-visible JPG passport photo & signature before 26 Nov 2026.',
    keywords: 'nea photo size nepal, career.nea.org.np photo resize, nepal electricity authority vacancy 2083 signature, nea both ears visible photo',
    h1: 'NEA (Nepal Electricity Authority) Photo and Signature Resizer',
    subheading: 'Crop and export a recent passport-size JPG photo with both ears clearly visible (दुवै कान देखिने) and scanned signature for NEA 2083 open competition before 26 Nov 2026.',
    authority: 'Nepal Electricity Authority (NEA)',
    targetExams: 'NEA Open Competition 2083 (Officer Levels 10, 8, 7 & Assistant Level 5)',
    widthPx: 350,
    heightPx: 450,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 20,
    maxKb: 200,
    recommendedKb: 80,
    dpi: 200,
    ink: 'Both ears visible · plain background / dark ink signature',
    aspectRatioLabel: '3.5×4.5 cm passport JPG (editable KB)',
    strictNotice: 'NEA Official Notice 2083/07/20 Point 19(क) mandates a recent passport photo with both ears visible, signature, and citizenship in JPG format; numeric KB/pixel caps are not printed in the notice.',
    relatedTools: ['nepal-telecom-photo-signature-resize', 'pradesh-lok-sewa-photo-resize', 'lok-sewa-photo-resize-nepal'],
    tips: [
      'Ensure both ears and full face are unobstructed without glasses glare, and keep hair behind your ears before cropping.'
    ],
    faqs: [
      { q: 'What is the photo size for NEA vacancy?', a: 'The official NEA 2083 notice mandates a recent passport-size JPG photo showing both ears clearly (दुवै कान देखिने) without publishing a numeric KB or pixel cap. Exporting a crisp 3.5×4.5 cm JPG around 50–150 KB keeps uploads fast on career.nea.org.np.' }
    ]
  },
  {
    slug: 'nrb-photo-signature-resize',
    presetId: 'nrb-photo-np',
    pageTitle: 'Nepal Rastra Bank Photo & Signature Resize 2026 — NRB Vacancy 2083 | SignResize',
    metaDescription: 'Resize photo and signature for Nepal Rastra Bank (NRB) Vacancy 2083 (Ads 11–15/2083, 61 posts) on jobs.nrb.org.np. Prepared to Nepal federal pattern (≤50 KB). Free, private, in-browser.',
    keywords: 'nrb photo resize, nepal rastra bank signature size, jobs.nrb.org.np photo upload, nrb vacancy 2083 photo size, nrb assistant director photo signature',
    h1: 'Nepal Rastra Bank (NRB) Photo and Signature Resizer',
    subheading: 'Resize photo and signature for Nepal Rastra Bank Vacancy 2083 (61 posts, Ads 11–15/2083) on jobs.nrb.org.np before 3 Dec 2026 (double fee 10 Dec). Prepared to Nepal federal pattern (≤50 KB).',
    authority: 'Nepal Rastra Bank (NRB)',
    targetExams: 'Nepal Rastra Bank Open Competition 2083 (Ads 11–15/2083, 61 Posts)',
    widthPx: 350,
    heightPx: 450,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 10,
    maxKb: 50,
    recommendedKb: 35,
    dpi: 200,
    ink: 'Passport colour portrait / dark ink signature on clean white paper',
    aspectRatioLabel: '3.5×4.5 cm (Prepared to Federal ≤50 KB Pattern)',
    strictNotice: "Prepared to the Nepal federal upload pattern (≤50 KB) — NRB's notice sets no file size; if the portal shows a different limit, use the portal's figure.",
    relatedTools: ['nea-photo-signature-resize', 'nepal-telecom-photo-signature-resize', 'lok-sewa-photo-resize-nepal'],
    tips: [
      'Prepare your photo and signature to the lightweight federal pattern (≤50 KB JPG) for instant acceptance on jobs.nrb.org.np.'
    ],
    faqs: [
      { q: 'What is the photo and signature size for Nepal Rastra Bank (NRB) vacancy?', a: "The official NRB 2083 notice (Kartik 27) requires a recent passport-size photo and signature scan, but specifies no numeric KB or pixel limits in print. SignResize prepares both files to Nepal's federal Lok Sewa pattern (≤50 KB JPG). If the active jobs.nrb.org.np form displays a specific limit during upload, follow the portal's displayed number." }
    ]
  },
  {
    slug: 'university-entrance-photo-resize',
    presetId: 'ku-entrance-photo-np',
    pageTitle: 'Nepal University Entrance Photo Resize 2026 (KU & PU)',
    metaDescription: 'Free photo resizer for Nepal university entrances: Kathmandu University (≤500 KB, 50–60% face coverage) & Purbanchal University BE/B.Arch (exact 51×51 mm JPG/PNG).',
    keywords: 'kathmandu university photo size, ku apply photo 500 kb, purbanchal university photo 51x51 mm, nepal entrance photo resize',
    h1: 'University Entrance Photo Resizer — Nepal',
    subheading: 'Format admission and entrance photos for Kathmandu University (≤500 KB, light plain background, 50–60% face coverage) and Purbanchal University BE/B.Arch (51×51 mm square JPG/PNG).',
    authority: 'Nepali Universities (KU SoE · Purbanchal FoE · TU)',
    targetExams: 'Kathmandu University SoE Admission (apply.ku.edu.np) & Purbanchal University FoE BE/B.Arch Re-Entrance (entrance.puexam.edu.np)',
    widthPx: 350,
    heightPx: 450,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 30,
    maxKb: 500,
    recommendedKb: 250,
    dpi: 200,
    ink: 'Light plain background',
    aspectRatioLabel: '3.5×4.5 cm (KU ≤500 KB) · 51×51 mm (PU)',
    strictNotice: 'Switch between Kathmandu University (≤500 KB, 50–60% face coverage) and Purbanchal University (51×51 mm square digital colour JPG/PNG) presets before cropping.',
    relatedTools: ['lok-sewa-photo-resize-nepal', 'pradesh-lok-sewa-photo-resize', 'driving-license-photo-resize'],
    tips: [
      'Confirm your active university portal preset: KU requires 50–60% face framing under 500 KB, while Purbanchal Engineering mandates a 51×51 mm square image.'
    ],
    faqs: [
      { q: 'What photo size do Nepali universities ask for entrance forms?', a: 'Kathmandu University specifies a recent colour photo on a light plain background with 50–60% face coverage and file size ≤500 KB, whereas Purbanchal University Engineering requires a 51×51 mm square colour photo in JPG/JPEG/PNG.' }
    ]
  },
  {
    slug: 'driving-license-photo-resize',
    presetId: 'driving-license-np',
    pageTitle: 'Nepal Driving License Photo Resize Online — eDLVRS',
    metaDescription: 'Free Nepal Driving License (eDLVRS) photo resizer for provincial transport portals. Prepare clean light-background JPGs under the live ≤1 MB portal image cap.',
    keywords: 'nepal driving license photo size, edlvrs photo resize, driving license nepal photo kb, edlvrs bagmati gandaki photo',
    h1: 'Driving License Application Photo Resizer — Nepal',
    subheading: 'Prepare a clean passport-size JPG photo for Nepal provincial eDLVRS online driving license portals (National ID required; live biometrics are captured separately at the Transport Office).',
    authority: 'Provincial Transport Management Offices (eDLVRS Nepal)',
    targetExams: 'Nepal Driving License Online Application & Renewal via provincial eDLVRS portals',
    widthPx: 350,
    heightPx: 450,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 20,
    maxKb: 500,
    recommendedKb: 150,
    dpi: 200,
    ink: 'Plain white or light background',
    aspectRatioLabel: '3.5×4.5 cm · ≤1 MB eDLVRS image limit',
    strictNotice: 'Live provincial eDLVRS portals enforce ≤1 MB (JPG/PNG) on image uploads and link applicants via National ID (NID). Official driving licence biometrics (photo & signature) are captured in person at the office.',
    relatedTools: ['lok-sewa-photo-resize-nepal', 'university-entrance-photo-resize', 'pradesh-lok-sewa-photo-resize'],
    tips: [
      'Keep your uploaded photo or citizenship image well under 1 MB in JPG/PNG format and verify National ID (NID) readiness before applying.'
    ],
    faqs: [
      { q: 'What is the photo size for Nepal driving license online application?', a: 'Live provincial eDLVRS portals cap image uploads at 1 MB in JPG or PNG format (2 MB for general PDF/image documents) and link applicant identity via National ID (NID), while live biometric photos and signatures are captured in person at the Transport Office.' }
    ]
  },
  {
    slug: 'maharashtra-police-photo-resize',
    presetId: 'maharashtra-police-photo',
    pageTitle: 'Maharashtra Police Bharti Photo Resize 5 to 20 KB (160x212 px) - SignResize',
    metaDescription: 'Resize passport photo for Maharashtra Police Bharti 2026 online. Exact 160x212 px, strictly 5 KB to 20 KB JPG for policerecruitment.mahait.org Constable, Driver & SRPF forms.',
    keywords: 'maharashtra police photo resize, maharashtra police bharti photo size, mahapolice photo 160x212, maharashtra police photo 5 to 20 kb, mahait police photo resizer',
    h1: 'Maharashtra Police Bharti Photo Resize & Compressor (5 KB – 20 KB)',
    subheading: 'Official 160×212 px passport photograph format with strict 5 KB to 20 KB compression for policerecruitment.mahait.org Police Constable, Driver & SRPF applications.',
    authority: 'Maharashtra State Police Recruitment Board',
    targetExams: 'Maharashtra Police Constable (Sipahi), Police Constable Driver, SRPF Armed Police Constable, Bandsman, Jail Constable',
    widthPx: 160,
    heightPx: 212,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 5,
    maxKb: 20,
    recommendedKb: 15,
    dpi: 200,
    ink: 'Plain White / Light Background',
    aspectRatioLabel: '160×212 px (5–20 KB)',
    verifiedOn: '2026-12-24',
    guidanceLabel: 'Checked 2026-12-24 · policerecruitment.mahait.org unreachable; verify active notice',
    sources: [
      { label: 'Maharashtra Police Official Site (mahapolice.gov.in)', url: 'https://www.mahapolice.gov.in/' },
      { label: 'Maharashtra Police Recruitment Portal (MahaIT)', url: 'https://policerecruitment2025.mahait.org/' }
    ],
    strictNotice: 'MahaIT portal strictly rejects photos outside 5 KB to 20 KB or with dark/patterned backgrounds, sunglasses, or caps. Use a recent color passport photo with 75–80% face visibility.',
    relatedTools: ['maharashtra-police-bharti-photo-signature-resize', 'maharashtra-police-signature-resize', 'mpsc-signature-resize', 'photo-resizer', 'admit-card-photo-print-sheet'],
    tips: [
      'Take a recent color passport photograph against a plain white or light-colored background.',
      'Crop to 160×212 px keeping both ears visible and eyes looking straight at the camera.',
      'Ensure the final JPG file is strictly between 5.0 KB and 20.0 KB before uploading to MahaIT.',
      'Do not wear caps, hats, or dark/tinted spectacles.'
    ],
    faqs: [
      {
        q: 'What is the Maharashtra Police Bharti photo size in pixels and KB?',
        a: 'The MahaIT portal requires a passport-size color photograph of 160 × 212 pixels in JPG/JPEG format with a file size strictly between 5 KB and 20 KB.'
      },
      {
        q: 'What is the signature size for Maharashtra Police Bharti?',
        a: 'The signature must be 256 × 64 pixels in JPG format, strictly between 5 KB and 20 KB, signed with black ink on plain white paper. Use our Maharashtra Police Signature Resizer for the matching signature file.'
      },
      {
        q: 'Why is my Maharashtra Police Bharti photo upload rejected?',
        a: 'Portals reject photos outside 5–20 KB, non-JPG files (PNG/WEBP/HEIC renamed to .jpg), wrong dimensions (must be 160×212 px), dark/patterned backgrounds, caps, or tinted spectacles.'
      },
      {
        q: 'Maharashtra Police Bharti 2027 kadhi yenar (status)?',
        a: 'As of 29 December 2026, NO new Maharashtra Police Constable advertisement has been published (last drive: 2024–25, 17,471+ seats). Monitor mahapolice.gov.in directly — we never invent release dates or post counts.'
      }
    ]
  },
  {
    slug: 'ssc-gd-photo-resize',
    presetId: 'ssc-gd-photo',
    pageTitle: 'SSC GD Photo Resize 20 to 50 KB (240x320 px) & Live Capture Guide - SignResize',
    metaDescription: 'Prepare SSC GD Constable 2027 photo (20–50 KB, 3.5x4.5 cm / 240x320 px) & live webcam OTR capture guide. Also resize your SSC GD signature (10–20 KB) privately.',
    keywords: 'ssc gd photo resize, ssc gd photo size 20 to 50 kb, ssc gd constable photo resizer, ssc gd live photo capture, ssc gd photo 3.5x4.5 cm, ssc gd signature resize',
    h1: 'SSC GD Constable Photo Resize & Live Capture Guide (20 KB – 50 KB)',
    subheading: 'Standard 3.5×4.5 cm (240×320 px, 20–50 KB JPG) photo preparation plus ssc.gov.in OTR live webcam capture rules for SSC GD Constable 2027.',
    authority: 'Staff Selection Commission (SSC)',
    targetExams: 'SSC GD Constable (BSF, CISF, CRPF, SSB, ITBP, AR, SSF, NCB)',
    widthPx: 240,
    heightPx: 320,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 20,
    maxKb: 50,
    recommendedKb: 35,
    dpi: 200,
    ink: 'Plain White / Light Background',
    aspectRatioLabel: '7:9 (~3.5×4.5 cm)',
    verifiedOn: '2026-12-07',
    sources: [{ label: 'Staff Selection Commission Official Portal (ssc.gov.in)', url: 'https://ssc.gov.in/' }],
    strictNotice: 'Recent SSC GD cycles on ssc.gov.in capture your photograph live via webcam or the MySSC app (no spectacles, no caps, plain light wall). For uploaded photo slots or OTR/admit card prep, keep 20–50 KB JPG (3.5×4.5 cm) and ensure your signature is 10–20 KB.',
    relatedTools: ['ssc-gd-signature-resize', 'live-webcam-photo-checker', 'ssc-photo-resize', 'ssc-signature-resize'],
    tips: [
      'Remove spectacles and caps completely — SSC AI scrutiny rejects any lens glare or headwear.',
      'Stand against a plain white or light wall in even front lighting for live capture or photo upload.',
      'Pair your photo with a 10–20 KB cursive signature using our SSC GD Signature Resizer.'
    ],
    faqs: [
      {
        q: 'Does SSC GD 2027 require live photo capture or file upload?',
        a: 'On the new ssc.gov.in portal, SSC GD uses live webcam / MySSC app photo capture during the online form. Use our Live Webcam Photo Checker to verify lighting and framing before submitting, and prepare your 10–20 KB signature upload separately.'
      },
      {
        q: 'What are the SSC GD photo dimensions and KB limits when uploading?',
        a: 'Standard SSC passport photo specifications are 3.5 cm × 4.5 cm (240 × 320 px) in JPG format between 20 KB and 50 KB with a plain white or light background.'
      }
    ]
  },
  {
    slug: 'sbi-sco-photo-signature-resize',
    presetId: 'sbi-sco-photo',
    pageTitle: 'SBI SCO Photo & Signature Resize 2026 — Advt 31 & 32 (20–50 KB) | SignResize',
    metaDescription: 'Resize photo (200×230 px, 20–50 KB), signature (140×60 px, 10–20 KB), left thumb (240×240 px) and handwritten declaration for SBI Specialist Cadre Officer Advt CRPD/SCO/2026-27/31 & 32.',
    keywords: 'sbi sco photo signature resize, sbi specialist cadre officer photo size, sbi so photo signature size 2026, sbi data scientist apply photo size, sbi rajbhasha adhikari photo signature, crpd/sco/2026-27/31, crpd/sco/2026-27/32',
    h1: 'SBI SCO Photo & Signature Resizer (Specialist Cadre Officer 2026)',
    subheading: 'Official upload sizes from SBI Advt CRPD/SCO/2026-27/31 (Data Scientist, closes 10 Dec) and /32 (Rajbhasha Adhikari, closes 20 Dec): photo 200×230 px at 20–50 KB and signature 140×60 px at 10–20 KB, JPG.',
    authority: 'State Bank of India (SBI) — CRPD',
    targetExams: 'SBI Specialist Cadre Officers: Advt CRPD/SCO/2026-27/31 (Chief Manager, Manager & Deputy Manager — Data Scientist, 20 posts) and CRPD/SCO/2026-27/32 (Rajbhasha Adhikari, 21 posts)',
    widthPx: 200,
    heightPx: 230,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 20,
    maxKb: 50,
    recommendedKb: 35,
    dpi: 200,
    ink: 'Photo: light/white background · Signature: black ink on white paper',
    aspectRatioLabel: 'Photo 200×230 px / Sign 140×60 px',
    strictNotice: 'The SBI SCO form will not register your application until the photo, signature, left-hand thumb impression and hand-written declaration are all uploaded as specified. Signatures in CAPITAL LETTERS are not accepted. A live photo is also captured by webcam or phone during registration.',
    verifiedOn: '2026-12-09',
    sources: [
      { label: 'SBI Advt CRPD/SCO/2026-27/31 (Section H, How to Upload Documents)', url: 'https://sbi.bank.in/documents/77530/57941334/20112026_Final_ADV_CRPD_SCO_2026-27_31.pdf/30ed8874-9669-c1eb-17bd-e8e4dfe534bb?t=1795161793708' },
      { label: 'SBI Advt CRPD/SCO/2026-27/32 (Rajbhasha Adhikari)', url: 'https://sbi.bank.in/documents/77530/57941334/30112026_Detail_+ADV_CRPD_SCO_2026_27_32.pdf/d805baf5-13d7-3374-429c-f72596f259b1?t=1796019459598' },
      { label: 'SBI Careers — Current Openings', url: 'https://sbi.bank.in/web/careers/current-openings' }
    ],
    relatedTools: ['sbi-sco-data-scientist-photo-signature-resize', 'sbi-clerk-thumb-impression-resize', 'sbi-clerk-handwritten-declaration-resize', 'sbi-po-photo-resize', 'sbi-signature-resize'],
    tips: [
      'Photo: recent colour passport-style picture, 200 × 230 px (preferred), JPG between 20 KB and 50 KB, light or white background.',
      'Signature: sign on white paper with a black ink pen, 140 × 60 px (preferred), JPG between 10 KB and 20 KB. Do not sign in CAPITAL LETTERS.',
      'Left-hand thumb impression: black or blue ink on white paper, 240 × 240 px at 200 DPI (3 × 3 cm), JPG 20–50 KB.',
      'Hand-written declaration: in English, black ink on white paper, 800 × 400 px at 200 DPI (10 × 5 cm), JPG 50–100 KB. No CAPITAL LETTERS.',
      'Other documents (resume, ID, certificates) must be A4 PDFs no larger than 500 KB each.'
    ],
    faqs: [
      {
        q: 'What is the photo size for SBI SCO 2026 (Advt 31 and 32)?',
        a: 'A recent colour passport-style photo in JPG/JPEG, 200 × 230 pixels (preferred), with a file size between 20 KB and 50 KB, taken against a light-coloured, preferably white, background. Both CRPD/SCO/2026-27/31 and /32 give the same photo rule.'
      },
      {
        q: 'What is the signature size for SBI Specialist Cadre Officer applications?',
        a: 'JPG/JPEG, 140 × 60 pixels (preferred), between 10 KB and 20 KB. Sign on white paper with a black ink pen. Signatures in CAPITAL LETTERS are not accepted.'
      },
      {
        q: 'What are the thumb impression and declaration sizes for SBI SCO?',
        a: 'Left-hand thumb impression: 240 × 240 px at 200 DPI (3 × 3 cm), JPG 20–50 KB, black or blue ink on white paper. Hand-written declaration (Advt 31, Section H): 800 × 400 px at 200 DPI (10 × 5 cm), JPG 50–100 KB, written in English with black ink. Use the thumb and declaration tools linked on this page.'
      },
      {
        q: 'When do the SBI SCO Advt 31 and 32 applications close?',
        a: 'Advt CRPD/SCO/2026-27/31 (Data Scientist posts) is open 20 Nov – 10 Dec 2026. Advt CRPD/SCO/2026-27/32 (Rajbhasha Adhikari, 21 posts) is open 30 Nov – 20 Dec 2026. Check sbi.bank.in/web/careers for any extension or active dates on other SCO notices.'
      },
      {
        q: 'What is the closing date for SBI SCO Advt CRPD/SCO/2026-27/28 (Security)?',
        a: 'The extended closing date for SBI SCO Advt CRPD/SCO/2026-27/28 (Manager & Deputy Manager — Security, 60 posts) is confirmed as 12 Dec 2026 (online registration & fee payment; application print closes 27 Dec 2026).'
      },
      {
        q: 'Do I need to upload a live photo as well?',
        a: 'Yes. In addition to the scanned photograph, SBI SCO registration captures a live photo through your webcam or mobile phone. Use the same light background and look straight at the camera.'
      },
      {
        q: 'What size should my resume and certificates be?',
        a: 'All documents other than the photograph and signature must be PDFs on A4 pages, each no larger than 500 KB. If a scan is bigger, lower the scanner DPI or colour depth.'
      }
    ]
  },
  {
    slug: 'sbi-sco-data-scientist-photo-signature-resize',
    presetId: 'sbi-sco-data-scientist-photo',
    pageTitle: 'SBI SCO Data Scientist Photo, Signature & Thumb Resize 2026 — Advt 31 | SignResize',
    metaDescription: 'Resize photo (200×230 px, 20–50 KB JPG), signature (140×60 px, 10–20 KB) and left thumb impression (240×240 px, 20–50 KB) for SBI Specialist Cadre Officers — Data Scientist (Advt CRPD/SCO/2026-27/31, 20 posts).',
    keywords: 'sbi sco data scientist photo signature resize, sbi data scientist photo size 2026, sbi specialist cadre officer data scientist upload size, crpd/sco/2026-27/31, sbi sco thumb impression size',
    h1: 'SBI SCO Data Scientist Photo, Signature & Thumb Resizer (2026)',
    subheading: 'Official specs for SBI Specialist Cadre Officers — Data Scientist (Advt CRPD/SCO/2026-27/31, 20 posts, window 20 Nov – 10 Dec 2026): Photo 200×230 px (20–50 KB JPG), Signature 140×60 px (10–20 KB), Left Thumb 240×240 px (20–50 KB).',
    authority: 'State Bank of India (SBI) — CRPD',
    targetExams: 'SBI Specialist Cadre Officers — Data Scientist (Advt CRPD/SCO/2026-27/31, 20 posts: Chief Manager, Manager & Deputy Manager — Data Scientist)',
    widthPx: 200,
    heightPx: 230,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 20,
    maxKb: 50,
    recommendedKb: 35,
    dpi: 200,
    ink: 'Photo: light/white background · Signature: black ink on white paper · Thumb: black/blue ink',
    aspectRatioLabel: 'Photo 200×230 · Sign 140×60 · Thumb 240×240 px',
    strictNotice: 'Application window: 20 Nov – 10 Dec 2026 (20 posts). SBI CRPD rejects signatures in CAPITAL LETTERS. Upload Photo (200×230 px, 20–50 KB JPG), Signature (140×60 px, 10–20 KB JPG), Left Thumb Impression (240×240 px, 20–50 KB JPG), and Handwritten Declaration (800×400 px, 50–100 KB JPG).',
    verifiedOn: '2026-12-10',
    sources: [
      { label: 'SBI Advt CRPD/SCO/2026-27/31 (Section H, How to Upload Documents)', url: 'https://sbi.bank.in/documents/77530/57941334/20112026_Final_ADV_CRPD_SCO_2026-27_31.pdf/30ed8874-9669-c1eb-17bd-e8e4dfe534bb?t=1795161793708' },
      { label: 'SBI Careers — Current Openings', url: 'https://sbi.bank.in/web/careers/current-openings' }
    ],
    relatedTools: ['sbi-sco-photo-signature-resize', 'sbi-signature-resize', 'sbi-clerk-thumb-impression-resize', 'sbi-clerk-handwritten-declaration-resize'],
    tips: [
      'Photo: recent colour passport-style picture, 200 × 230 px (preferred), 20–50 KB JPG against a light or white background.',
      'Signature: black ink on white paper, 140 × 60 px (preferred), 10–20 KB JPG. Do not sign in CAPITAL LETTERS.',
      'Left-hand thumb impression: black or blue ink on white paper, 240 × 240 px at 200 DPI (3 × 3 cm), 20–50 KB JPG.',
      'Hand-written declaration: in English, black ink on white paper, 800 × 400 px at 200 DPI (10 × 5 cm), 50–100 KB JPG.',
      'Supporting documents (resume, ID proof, qualification & experience certificates) must be A4 PDFs up to 500 KB each.'
    ],
    faqs: [
      {
        q: 'What are the exact upload dimensions for SBI SCO Data Scientist (Advt CRPD/SCO/2026-27/31)?',
        a: 'Per Section H of Advt CRPD/SCO/2026-27/31 (20 posts): Photograph 200 × 230 px (20–50 KB JPG), Signature 140 × 60 px (10–20 KB JPG), and Left Thumb Impression 240 × 240 px at 200 DPI (20–50 KB JPG).'
      },
      {
        q: 'What is the application window and vacancy count for SBI SCO Data Scientist?',
        a: 'The online application window for SBI Specialist Cadre Officers — Data Scientist (Advt CRPD/SCO/2026-27/31) is 20 Nov 2026 to 10 Dec 2026 for 20 posts across Chief Manager, Manager, and Deputy Manager cadres.'
      },
      {
        q: 'Are signatures in CAPITAL LETTERS accepted on the SBI SCO portal?',
        a: 'No. State Bank of India strictly rejects signatures written in CAPITAL / BLOCK LETTERS. Sign in running cursive handwriting using black ink on plain white paper.'
      },
      {
        q: 'How do I resize the left thumb impression and handwritten declaration for Advt 31?',
        a: 'Use the SBI Left Thumb (240 × 240 px, 20–50 KB JPG) and Handwritten Declaration (800 × 400 px, 50–100 KB JPG) tools linked in the Banking Document Suite above.'
      }
    ]
  },
  {
    slug: 'rrc-nr-apprentice-photo-signature-resize',
    presetId: 'rrc-nr-apprentice-photo',
    pageTitle: 'Northern Railway Act Apprentice Photo, Signature & Thumb Resize (10–50 KB) | SignResize',
    metaDescription: 'Resize photo, signature, and left thumb impression (10–50 KB JPG) for Northern Railway Act Apprentice (RRC/NR/03/2026, 4,651 training slots, closes 11 Dec 2026 at 23:59 on rrcnr.org).',
    keywords: 'northern railway act apprentice photo signature resize, rrc nr apprentice photo size 10 to 50 kb, rrcnr.org photo resize, rrc nr 03 2026 apprentice thumb impression size, railway apprentice document resize',
    h1: 'Northern Railway Act Apprentice Photo, Signature & Thumb Resizer (2026)',
    subheading: 'Official upload specs for RRC Northern Railway Act Apprentice (RRC/NR/03/2026, 4,651 training slots, closes 11 Dec 2026 at 23:59): Photo, Signature & Left Thumb Impression strictly 10–50 KB JPG on rrcnr.org.',
    authority: 'Railway Recruitment Cell (RRC) — Northern Railway',
    targetExams: 'Northern Railway Act Apprentice (Notification RRC/NR/03/2026/Act Apprentice — 4,651 Training Slots across LKO, DLI, UMB, FZR, MB & Jammu)',
    widthPx: 350,
    heightPx: 450,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 10,
    maxKb: 50,
    recommendedKb: 30,
    dpi: 200,
    ink: 'Photo: clear colour portrait · Signature & LTI: black or blue ink on white paper',
    aspectRatioLabel: 'Photo 350×450 · Sign 140×60 · Thumb 240×240 px (editable)',
    hidePhysicalSize: true,
    strictNotice: 'Indian Railways Apprenticeship (not a PSC exam) — closes 11 Dec 2026 (23:59). Notification RRC/NR/03/2026 requires Photo, Signature, and Left Thumb Impression in JPG strictly between 10 KB and 50 KB each. Exact pixel dimensions are not mandated in the notice text; signatures in CAPITAL LETTERS are rejected.',
    verifiedOn: '2026-12-10',
    sources: [
      { label: 'RRC Northern Railway Official Portal (rrcnr.org — Notification RRC/NR/03/2026)', url: 'https://www.rrcnr.org/' }
    ],
    relatedTools: ['rrb-photo-resize', 'rrb-signature-resize', 'make-signature-background-white', 'photo-resizer'],
    tips: [
      'Photograph: recent colour passport photo in JPG strictly 10–50 KB (no caps, goggles, or masks; 350×450 px working canvas).',
      'Signature: black or blue ink on plain white paper, 10–50 KB JPG. Do not sign in CAPITAL LETTERS.',
      'Left Thumb Impression (LTI): clear impression on plain white paper, 10–50 KB JPG.',
      'Supporting certificates: keep 10th marksheet/DOB proof, ITI consolidated/semester marksheets, NCVT/SCVT NTC, and category/PwBD certificates legible (commonly ≤200–500 KB per live rrcnr.org prompt).',
      'Selection is purely merit-based (average of Class 10th ≥50% + ITI NCVT/SCVT marks) — no written exam or interview.'
    ],
    faqs: [
      {
        q: 'What is the photo, signature, and left thumb size for Northern Railway Act Apprentice 2026?',
        a: 'Per Notification No. RRC/NR/03/2026/Act Apprentice on rrcnr.org, your Photograph, Signature, and Left Thumb Impression must each be in JPG/JPEG format strictly between 10 KB and 50 KB. Exact pixel dimensions are not mandated in the notice text.'
      },
      {
        q: 'When is the last date to apply for Northern Railway Act Apprentice (RRC/NR/03/2026)?',
        a: 'Online applications run from 11 November 2026 to 11 December 2026 (up to 23:59 Hrs) for 4,651 training slots across Lucknow, Delhi, Ambala, Firozpur, Moradabad, and Jammu divisions.'
      },
      {
        q: 'Are signatures in CAPITAL LETTERS accepted on rrcnr.org?',
        a: 'No. Signatures written in CAPITAL / BLOCK LETTERS are rejected. Sign in running handwriting using dark blue or black ink on plain white paper.'
      },
      {
        q: 'Is there any written exam for Northern Railway Act Apprentice?',
        a: 'No. This is an Indian Railways apprenticeship under the Apprentices Act, 1961 (not a PSC exam). Selection is strictly merit-based on the average of Class 10th (minimum 50% marks) and ITI (NCVT/SCVT) marks.'
      },
      {
        q: 'Which supporting certificates are needed on rrcnr.org?',
        a: 'Keep clear scans of your Class 10th marksheet & certificate (DOB proof), ITI semester/consolidated marksheets, NCVT/SCVT National Trade Certificate, and SC/ST/OBC-NCL/EWS/PwBD certificate (if applicable) within the size limit shown on the live rrcnr.org upload screen (typically ≤200–500 KB).'
      }
    ]
  },
  {
    slug: 'asrb-technical-assistant-photo-signature-resize',
    presetId: 'asrb-t3-t4-photo',
    pageTitle: 'ASRB Technical Assistant T-3 / T-4 Photo & Signature Resize (≤200 KB) | SignResize',
    metaDescription: 'Resize photo (≤200 KB JPG), signature (≤100 KB JPG), and certificates (≤100 KB) for ASRB Technical Assistant (T-3) & Sr. Technical Assistant (T-4) 2026 (1,393 posts, closes 17 Dec on asrb.gov.in).',
    keywords: 'asrb technical assistant photo signature resize, asrb t-3 t-4 photo size 200 kb, asrb sr technical assistant signature 100 kb, asrb.gov.in upload guidelines, icar technical assistant 2026',
    h1: 'ASRB Technical Assistant (T-3 / T-4) Photo & Signature Resizer 2026',
    subheading: 'ICAR / ASRB Combined Exam 2026 (File No. 2(2)/2025-Exam, 1,393 posts: T-3 1,254 + T-4 139 · closes 17 Dec 2026 at 11:59 PM): Photo ≤200 KB JPG, Signature ≤100 KB JPG, Certificates ≤100 KB.',
    authority: 'Agricultural Scientists Recruitment Board (ASRB / ICAR)',
    targetExams: 'ASRB Technical Assistant (T-3 · 1,254 posts) & Senior Technical Assistant (T-4 · 139 posts) — Centralized Combined Exam 2026 (1,393 posts)',
    widthPx: 350,
    heightPx: 450,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 10,
    maxKb: 200,
    recommendedKb: 80,
    dpi: 200,
    ink: 'Photo: plain white background, no spectacles · Signature: black or blue ink on white paper',
    aspectRatioLabel: 'Photo ≤200 KB · Sign ≤100 KB · Docs ≤100 KB (editable)',
    hidePhysicalSize: true,
    strictNotice: 'ASRB File No. 2(2)/2025-Exam closes 17 Dec 2026 (11:59 PM; correction 18–20 Dec 2026). Photo max 200 KB JPG (white background, face ≥2/3rd, no spectacles); Signature & Certificates max 100 KB JPG each. Exact pixel dimensions are not mandated in the notice text.',
    verifiedOn: '2026-12-10',
    sources: [
      { label: 'ASRB Official Portal (asrb.gov.in — File No. 2(2)/2025-Exam)', url: 'https://asrb.gov.in/' }
    ],
    relatedTools: ['photo-resizer', 'make-signature-background-white', 'upsc-photo-resize', 'upsc-signature-resize'],
    tips: [
      'Photograph: recent colour passport photo in JPG/JPEG ≤200 KB on a plain white background, face covering ≥2/3rd of frame, without spectacles.',
      'Signature: black or blue ink on plain white paper in JPG/JPEG ≤100 KB (running handwriting; avoid CAPITAL letters).',
      'Supporting Certificates: keep degree, DOB, and category certificate scans ≤100 KB each in JPG/JPEG (or PDF if prompted on the live form).',
      'Application window: 18 Nov – 17 Dec 2026 (11:59 PM), with correction window 18–20 Dec 2026 and tentative Prelims in Feb 2027.'
    ],
    faqs: [
      {
        q: 'What is the photo, signature, and document size for ASRB Technical Assistant T-3 / T-4?',
        a: 'Per ASRB 2026 upload guidelines on asrb.gov.in, the photograph must be ≤200 KB (JPG/JPEG, plain white background, no spectacles, face ≥2/3rd), while the signature and each supporting certificate must be ≤100 KB in JPG/JPEG.'
      },
      {
        q: 'How many vacancies are in ASRB T-3 & T-4 2026 and when does it close?',
        a: 'ASRB File No. 2(2)/2025-Exam covers 1,393 posts across ICAR institutes and KVKs (1,254 Technical Assistant T-3 + 139 Sr. Technical Assistant T-4). Online applications close on 17 December 2026 (11:59 PM), with corrections open 18–20 December 2026.'
      },
      {
        q: 'Does ASRB mandate exact pixel dimensions for T-3 / T-4 photos?',
        a: 'No strict pixel dimensions are mandated in the notice text; the portal enforces the 200 KB (photo) and 100 KB (signature/certificates) ceilings. SignResize uses standard 350×450 px and 140×60 px working canvases that you can adjust anytime.'
      }
    ]
  },
  {
    slug: 'sbi-po-photo-resize',
    presetId: 'sbi-po-photo',
    pageTitle: 'SBI PO Photo Resize: 20–50 KB (200×230 px) | SignResize',
    metaDescription: 'Resize and crop passport photo for SBI PO 2026–27 online. Preferred 200×230 px (3.5×4.5 cm), strictly 20 to 50 KB JPG with light background. Free & private.',
    keywords: 'sbi po photo resize, sbi po photo size 20 to 50 kb, sbi po photo 200x230, sbi probationary officer photo resizer, sbi po signature resize',
    h1: 'SBI PO Photo Resize & Crop Tool (20 KB – 50 KB)',
    subheading: 'Preferred 200×230 px (3.5×4.5 cm) passport photo format with strict 20–50 KB compression for State Bank of India Probationary Officer (PO) applications.',
    authority: 'State Bank of India (SBI)',
    targetExams: 'SBI Probationary Officer (PO) 2026–27, SBI SO, SBI Clerk',
    widthPx: 200,
    heightPx: 230,
    widthCm: 3.5,
    heightCm: 4.5,
    minKb: 20,
    maxKb: 50,
    recommendedKb: 35,
    dpi: 200,
    ink: 'Plain White / Light Background',
    aspectRatioLabel: '3.5:4.5 (~200×230 px)',
    verifiedOn: '2026-12-07',
    sources: [{ label: 'SBI Careers Portal', url: 'https://sbi.co.in/web/careers/' }],
    strictNotice: 'SBI PO requires a recent color passport photo (200×230 px preferred, 20–50 KB JPG) against a light or pure white background. Caps, hats, and dark spectacles are strictly prohibited.',
    relatedTools: ['sbi-po-signature-resize', 'sbi-clerk-thumb-impression-resize', 'sbi-clerk-handwritten-declaration-resize', 'sbi-clerk-photo-resize'],
    tips: [
      'Ensure your face covers 75–80% of the frame with both ears visible.',
      'Use a plain white or light-colored background without shadows.',
      'Target 30–45 KB JPG so the file passes SBI\'s 20–50 KB check cleanly.'
    ],
    faqs: [
      {
        q: 'What is the SBI PO photo size in KB and pixels?',
        a: 'SBI PO requires a color passport photograph of 200 × 230 pixels (3.5 × 4.5 cm) in JPG/JPEG format with file size strictly between 20 KB and 50 KB.'
      },
      {
        q: 'What other files are needed for SBI PO online form?',
        a: 'Along with the 20–50 KB photo, SBI PO requires a black-ink signature (10–20 KB, 140×60 px), Left Thumb Impression (20–50 KB, 240×240 px), and Handwritten Declaration (50–100 KB, 800×400 px).'
      }
    ]
  },
  {
    slug: 'sbi-clerk-thumb-impression-resize',
    presetId: 'sbi-clerk-thumb-impression',
    pageTitle: 'SBI Clerk Left Thumb Impression Resize 20 to 50 KB (240x240 px) - SignResize',
    metaDescription: 'Resize and compress Left Thumb Impression (LTI) for SBI Clerk (Junior Associate) & SBI PO online. Exact 240x240 px (3x3 cm), strictly 20 to 50 KB JPG.',
    keywords: 'sbi clerk thumb impression resize, sbi thumb impression size 20 to 50 kb, sbi lti resize 240x240, sbi po thumb impression resize, sbi junior associate lti',
    h1: 'SBI Clerk Left Thumb Impression Resize (20 KB – 50 KB)',
    subheading: 'Official 240×240 px (3.0×3.0 cm) square format with strict 20 KB to 50 KB bounds for SBI Clerk (Junior Associate) and SBI PO portals.',
    authority: 'State Bank of India (SBI)',
    targetExams: 'SBI Clerk (Junior Associate), SBI PO, SBI SO, IBPS Clerk & PO',
    widthPx: 240,
    heightPx: 240,
    widthCm: 3.0,
    heightCm: 3.0,
    minKb: 20,
    maxKb: 50,
    recommendedKb: 35,
    dpi: 200,
    ink: 'Black or Blue Stamp Pad Ink',
    aspectRatioLabel: '1:1 (240×240 px)',
    verifiedOn: '2026-12-07',
    sources: [{ label: 'SBI Junior Associate Upload Guidelines', url: 'https://sbi.co.in/web/careers/junior-associate' }],
    strictNotice: 'SBI strictly rejects Left Thumb Impressions below 20 KB or above 50 KB. Stamp your left thumb cleanly on white unruled paper with black or blue ink so ridges are clearly visible.',
    relatedTools: ['sbi-clerk-photo-resize', 'sbi-clerk-signature-resize', 'sbi-clerk-handwritten-declaration-resize', 'ibps-thumb-impression-resize'],
    tips: [
      'Wash and dry your left thumb before pressing onto a blue or black stamp pad.',
      'Press lightly on plain white unruled paper to avoid smudged ridges.',
      'Crop to 240×240 px (1:1 square) and keep file size between 20 KB and 50 KB JPG.'
    ],
    faqs: [
      {
        q: 'What is the Left Thumb Impression size for SBI Clerk and SBI PO?',
        a: 'SBI requires a Left Thumb Impression of 240 × 240 pixels (3 × 3 cm) in JPG/JPEG format with file size strictly between 20 KB and 50 KB.'
      }
    ]
  },
  {
    slug: 'sbi-clerk-handwritten-declaration-resize',
    presetId: 'sbi-clerk-handwritten-declaration',
    pageTitle: 'SBI Clerk Handwritten Declaration Resize 50 to 100 KB (800x400 px) - SignResize',
    metaDescription: 'Resize Handwritten Declaration for SBI Clerk (Junior Associate) & SBI PO online. Exact 800x400 px (10x5 cm), strictly 50 to 100 KB JPG in black ink.',
    keywords: 'sbi clerk handwritten declaration resize, sbi declaration size 50 to 100 kb, sbi declaration 800x400, sbi po handwritten declaration resize, sbi junior associate declaration',
    h1: 'SBI Clerk Handwritten Declaration Resize (50 KB – 100 KB)',
    subheading: 'Official 800×400 px (10.0×5.0 cm, 2:1 ratio) format and strict 50 KB to 100 KB bounds in candidate\'s own running English handwriting for SBI portals.',
    authority: 'State Bank of India (SBI)',
    targetExams: 'SBI Clerk (Junior Associate), SBI PO, SBI SO, IBPS Clerk & PO',
    widthPx: 800,
    heightPx: 400,
    widthCm: 10.0,
    heightCm: 5.0,
    minKb: 50,
    maxKb: 100,
    recommendedKb: 75,
    dpi: 200,
    ink: 'Black Ink Only (English Running Hand)',
    aspectRatioLabel: '2:1 (800×400 px)',
    verifiedOn: '2026-12-07',
    sources: [{ label: 'SBI Junior Associate Upload Guidelines', url: 'https://sbi.co.in/web/careers/junior-associate' }],
    strictNotice: 'SBI rejects Handwritten Declarations written in CAPITAL / BLOCK letters, typed text, or written by another person. Must be written in your own natural running English handwriting in black ink.',
    relatedTools: ['sbi-clerk-photo-resize', 'sbi-clerk-signature-resize', 'sbi-clerk-thumb-impression-resize', 'ibps-handwritten-declaration-resize'],
    tips: [
      'Write the official SBI declaration text in English running handwriting with black ink on plain white paper.',
      'Never use ALL CAPS / BLOCK letters.',
      'Crop to 800×400 px (2:1 ratio) and export between 50 KB and 100 KB JPG.'
    ],
    faqs: [
      {
        q: 'What is the file size and dimension for SBI Clerk Handwritten Declaration?',
        a: 'The SBI Clerk Handwritten Declaration must be 800 × 400 pixels (10 × 5 cm) in JPG/JPEG format with a file size strictly between 50 KB and 100 KB.'
      }
    ]
  },
  {
    slug: 'afcat-photo-resize',
    presetId: 'afcat-photo',
    pageTitle: 'AFCAT 01/2027 Photo Resize 100 to 200 KB — SignResize',
    metaDescription: 'Resize passport photo for IAF AFCAT 01/2027 online. Strictly 100 KB to 200 KB JPG on plain light background per Para 7.3 (save as Passport Photograph.jpg).',
    keywords: 'afcat photo resize, afcat 01/2027 photo size 100 to 200 kb, afcat photo resizer, afcat.edcil.co.in photo format, afcat signature resize',
    h1: 'AFCAT 01/2027 Photo Resize & Compressor (100 KB – 200 KB)',
    subheading: 'Official Indian Air Force (afcat.edcil.co.in) passport photo specification: strictly 100 KB to 200 KB JPG (target ~150 KB) on a light background. No pixel/cm size specified — save as Passport Photograph.jpg.',
    authority: 'Indian Air Force (afcat.edcil.co.in)',
    targetExams: 'AFCAT 01/2027 Flying Branch, Ground Duty (Technical & Non-Technical), NCC Special Entry',
    widthPx: 500,
    heightPx: 650,
    minKb: 100,
    maxKb: 200,
    recommendedKb: 150,
    dpi: 200,
    pixelNote: 'Tool canvas (IAF specifies no pixel/cm dimensions — file size and format only)',
    ink: 'Plain Light Background',
    aspectRatioLabel: 'Not specified by IAF — file size (100–200 KB) and JPG format only',
    verifiedOn: '2026-12-07',
    sources: [{ label: 'AFCAT 01/2027 Notification (Para 7.3 & Para 7.9 — afcat.edcil.co.in)', url: 'https://afcat.edcil.co.in/' }],
    strictNotice: 'AFCAT (afcat.edcil.co.in) enforces a strict 100 KB minimum floor and 200 KB maximum ceiling (files under 100 KB are refused). Para 7.9 §10.4 also captures a live candidate image via your device camera inside the portal. Need all three uploads? Use /afcat-photo-signature-resize/.',
    relatedTools: ['afcat-photo-signature-resize', 'afcat-signature-resize', 'nda-photo-resize', 'cds-photo-resize', 'live-webcam-photo-checker'],
    tips: [
      'Ensure your photo file size is strictly between 100 KB and 200 KB JPG — files under 100 KB are rejected.',
      'Use a recent passport-size colour photo looking straight at the camera against a light background.',
      'Save the final file as Passport Photograph.jpg.'
    ],
    faqs: [
      {
        q: 'What is the official AFCAT 01/2027 photo size in KB?',
        a: 'Per Para 7.3 of the AFCAT 01/2027 notification, the passport photograph must be 100 KB to 200 KB in JPG/JPEG format (no pixel or cm size is specified).'
      },
      {
        q: 'Why did afcat.edcil.co.in reject my 40 KB photo?',
        a: 'Unlike SSC or IBPS (which cap photos at 50 KB), AFCAT enforces a 100 KB minimum floor. SignResize targets ~150 KB (100–200 KB) so your file passes immediately.'
      }
    ]
  }
];

// Focused, source-backed guidance overrides the historical shared exam entries.
export const EXAM_PAGES_DATA: ExamPageInfo[] = [
  ...BASE_EXAM_PAGES_DATA.map(page => ({ ...page, ...EXAM_PAGE_UPDATES[page.slug], ...GUIDANCE_PAGE_UPDATES[page.slug] })),
  ...FOCUSED_EXAM_PAGES.map(page => ({ ...page, ...GUIDANCE_PAGE_UPDATES[page.slug] })),
];
