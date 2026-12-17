import type { APIRoute } from 'astro';
import { EXAM_PRESETS, PHOTO_PRESETS, DOCUMENT_PRESETS } from '../data/examPresets';
import { EXAM_PAGES_DATA } from '../data/examPagesData';
import { BLOG_POSTS } from '../data/blogPostsData';
import { PAN_INDIA_GOV_JOBS } from '../data/governmentJobsData';

const CORE_TOOLS = [
  {
    type: 'guide', id: 'ctet-2022-archive', slug: 'ctet-photo-signature-size-2022',
    title: 'CTET Photo and Signature Size 2022 — Historical Reference',
    shortCode: 'CTET 2022', desc: 'December 2022 bulletin: photo 10–100 KB, signature 3–30 KB; not a current application notice.',
    url: '/ctet-photo-signature-size-2022/', category: 'Exam Guides', badge: 'ARCHIVE',
    keywords: 'ctet photo signature size 2022 december historical bulletin',
  },
  ...[
    ['background-remover', 'Signature Background Remover', 'Remove paper shadows; download a transparent PNG or white JPG'],
    ['photo-background-remover', 'Photo Background Remover', 'Remove a portrait background; choose white, transparent or custom colour'],
    ['make-signature-background-white', 'Make Signature Background White', 'Clean paper lighting and export a white signature JPG'],
  ].map(([slug, title, desc]) => ({ type: 'tool', id: `tool-${slug}`, slug, title, shortCode: title, desc, url: `/${slug}/`, category: 'Background Tools', badge: 'TOOL', keywords: `${title} ${desc}` })),
  ...[
    ['photo-with-name-and-date-maker', 'Photo with Name and Date Maker', 'Add a name and photograph date strip; export a 20–50 KB JPG'],
    ['admit-card-photo-print-sheet', 'Admit Card Photo Print Sheet', 'Eight 35 × 45 mm passport photos on a 6 × 4 inch PDF sheet'],
    ['handwritten-declaration-resizer', 'Handwritten Declaration Resizer', 'Declaration wording reference, scan checklist, and 50–100 KB JPG preset'],
    ['live-webcam-photo-checker', 'Live Webcam Photo Pre-Check', 'Check camera access, lighting, and face framing privately'],
    ['rrb-ntpc-undergraduate-document-guide', 'RRB NTPC Undergraduate Document Checklist', 'CEN 07/2026 Class 12 marksheet, category certificate, photo and signature checklist'],
  ].map(([slug, title, desc]) => ({ type: 'tool', id: `tool-${slug}`, slug, title, shortCode: title, desc, url: `/${slug}/`, category: 'Exam Day Toolkit', badge: 'NEW', keywords: `${title} ${desc}` })),
  {
    type: 'tool',
    id: 'mock-mpsc-combined',
    slug: 'mock-test/mpsc-combined',
    title: 'MPSC Combined Prelims Mock Test (Group B & C) — Marathi',
    shortCode: 'MPSC Mock',
    desc: 'Free 100-question MPSC Group B & C prelims mock in Marathi and English, 60 minutes, −0.25 negative marking',
    url: '/mock-test/mpsc-combined/',
    category: 'Mock Tests',
    badge: 'NEW',
    keywords: 'mpsc mock test marathi mpsc combined prelims group b group c psi sti aso sarav chachani सराव चाचणी एमपीएससी',
  },
  {
    type: 'tool',
    id: 'mock-upsc-prelims',
    slug: 'mock-test/upsc-prelims',
    title: 'UPSC Prelims GS Paper I Mock Test — English & Hindi',
    shortCode: 'UPSC Mock',
    desc: 'Free 100-question UPSC Civil Services Prelims GS Paper I mock, 2 hours, 200 marks, −0.67 negative marking, official 2024 cut-off comparison',
    url: '/mock-test/upsc-prelims/',
    category: 'Mock Tests',
    badge: 'NEW',
    keywords: 'upsc prelims mock test free ias mock test gs paper 1 civil services prelims test series hindi यूपीएससी मॉक टेस्ट प्रारंभिक परीक्षा',
  },
  {
    type: 'tool',
    id: 'tool-signature-resizer',
    slug: '',
    title: 'Signature Resizer (10–20 KB, 140x60 px)',
    shortCode: 'Sign Resize',
    desc: 'Dual-boundary 10–20 KB image compression & clean background remover',
    url: '/#tool-workspace',
    category: 'Core Resizer',
    badge: 'FLAGSHIP',
    keywords: 'signature resizer 10 to 20 kb signature compressor crop sign convert resize sign signature maker'
  },
  {
    type: 'tool',
    id: 'tool-ssc-cgl-resizer',
    slug: 'ssc-cgl-signature-resize',
    title: 'SSC CGL Photo & Signature Size 2026 Resizer',
    shortCode: 'SSC CGL Tool',
    desc: 'CGL 2026: 10–20 KB signature JPEG, live photo capture and a source-notice dimension conflict to check',
    url: '/ssc-cgl-signature-resize/',
    category: 'Govt Exam',
    badge: 'POPULAR',
    keywords: 'ssc cgl photo and signature size 2026 ssc cgl signature resize ssc cgl signature 10 to 20 kb ssc photo resize ssc cgl photo size'
  },
  {
    type: 'tool',
    id: 'tool-photo-resizer',
    slug: 'photo-resizer',
    title: 'Passport Photo Resizer (3.5x4.5 cm / 20–50 KB)',
    shortCode: 'Photo Resize',
    desc: 'Crop, resize & compress passport size photos for central & state recruitment exams',
    url: '/photo-resizer/',
    category: 'Core Resizer',
    badge: 'POPULAR',
    keywords: 'photo resizer passport photo resize 20 to 50 kb 3.5x4.5 cm passport photo cropper face compressor'
  },
  {
    type: 'tool',
    id: 'tool-doc-resizer',
    slug: 'document-resizer',
    title: 'Document & Marksheet Resizer (100–300 KB)',
    shortCode: 'Doc Resize',
    desc: 'Compress 10th marksheet, caste certificate, degree, and domicile to official portal limits',
    url: '/document-resizer/',
    category: 'Core Resizer',
    badge: 'UTILITY',
    keywords: 'document resizer marksheet resize 10th marksheet compress degree certificate domicile 100 to 300 kb'
  },
  {
    type: 'tool',
    id: 'tool-compress-kb',
    slug: 'compress-image-to-kb',
    title: 'Compress Image to Specific KB (Custom Target)',
    shortCode: 'Compress KB',
    desc: 'Precise binary-search image compression to any exact target size (e.g., 20 KB, 50 KB, 100 KB)',
    url: '/compress-image-to-kb/',
    category: 'Core Resizer',
    badge: 'PRECISION',
    keywords: 'compress image to kb reduce image size kb compressor reduce photo size in kb exact kb converter'
  },
  {
    type: 'tool',
    id: 'tool-signature-creator',
    slug: 'signature-creator',
    title: 'Online Signature Creator (Touch & Pen Canvas)',
    shortCode: 'Sign Creator',
    desc: 'Draw smooth, pressure-sensitive digital signatures directly on your screen or mobile phone',
    url: '/signature-generator/',
    category: 'Signature Suite',
    badge: 'CREATIVE',
    keywords: 'signature creator online signature maker draw signature digital signature pad smooth sign maker'
  },
  {
    type: 'tool',
    id: 'tool-signature-generator',
    slug: 'signature-generator',
    title: 'Signature Generator (40+ Cursive Fonts)',
    shortCode: 'Sign Generator',
    desc: 'Generate stylish signature styles from your typed name with SVG export & transparent backgrounds',
    url: '/signature-generator/',
    category: 'Signature Suite',
    badge: 'GENERATOR',
    keywords: 'signature generator style signature name to signature cursive font signature electronic sign maker'
  },
  {
    type: 'tool',
    id: 'tool-electronic-signature',
    slug: 'electronic-signature',
    title: 'Electronic Signature Tool (Audit Trail & PDF Sign)',
    shortCode: 'E-Sign PDF',
    desc: 'Sign PDF contracts, application forms, declarations with cryptographic SHA-256 hash stamp',
    url: '/electronic-signature/',
    category: 'Signature Suite',
    badge: 'ENTERPRISE',
    keywords: 'electronic signature pdf signer sign pdf online digital document sign legally valid electronic sign'
  },
  {
    type: 'tool',
    id: 'tool-thumb-impression',
    slug: 'thumb-impression-resize',
    title: 'Left Thumb Impression Resizer (10–50 KB)',
    shortCode: 'Thumb Resize',
    desc: 'Crop and compress biometric left thumb impressions for IBPS, SSC, and state exam portals',
    url: '/thumb-impression-resize/',
    category: 'Biometric Tool',
    badge: 'BANKING',
    keywords: 'thumb impression resize lti resize ibps thumb size ssc thumb compressor biometric thumb upload'
  },
  {
    type: 'tool',
    id: 'tool-gov-jobs',
    slug: 'government-jobs',
    title: 'Pan-India Government Jobs Directory (2026 Active Vacancies)',
    shortCode: 'Govt Jobs',
    desc: 'Live verified directory of 50+ central & state recruitment notifications with direct photo/sign specs',
    url: '/government-jobs/',
    category: 'Job Directory',
    badge: 'LIVE 2026',
    keywords: 'government jobs sarkari naukri 2026 ssc vacancies railway jobs bank recruitment upsc notifications'
  },
  {
    type: 'tool',
    id: 'tool-blog-home',
    slug: 'blog',
    title: 'Exam Preparation Guides & Documentation Blog',
    shortCode: 'Blog & FAQs',
    desc: 'Authoritative study roadmaps, exam syllabus blueprints, and step-by-step document upload tutorials',
    url: '/blog/',
    category: 'Editorial',
    badge: 'KNOWLEDGE',
    keywords: 'exam blog ssc preparation tips upsc study plan rrb cutoffs photo rejection fixes exam study guides'
  }
];

const presetSlugMap = new Map([
  ['ssc-general', 'ssc-signature-resize'],
  ['ssc-cgl', 'ssc-cgl-signature-resize'],
  ['ssc-cgl-photo', 'ssc-photo-resize'],
  ['upsc-civil-services', 'upsc-signature-resize'],
  ['upsc-photo', 'upsc-photo-resize'],
  ['ssc-photo', 'ssc-photo-resize'],
  ['rrb-railway', 'rrb-signature-resize'],
  ['ibps-sbi', 'ibps-signature-resize'],
  ['pan-card-nsdl', 'pan-card-signature-resize'],
  ['gate-jam', 'gate-signature-resize'],
  ['gate-photo', 'gate-photo-resize'],
  ['iit-jam', 'iit-jam-signature-resize'],
  ['iit-jam-photo', 'iit-jam-photo-resize'],
  ['iit-jam-2026', 'iit-jam-signature-resize'],
  ['thumb-impression-general', 'thumb-impression-resize'],
  ['nta-neet-jee', 'nta-neet-jee-signature-resize'],
  ['uppsc', 'uppsc-ro-aro-photo-signature-resize'],
  ['uppsc-ro-aro-signature', 'uppsc-ro-aro-photo-signature-resize'],
  ['uppsc-ro-aro-photo', 'uppsc-ro-aro-photo-signature-resize'],
  ['uppsc-ro-aro-photo-signature', 'uppsc-ro-aro-photo-signature-resize'],
  ['uppsc-ro-aro-thumb', 'uppsc-ro-aro-photo-signature-resize'],
  ['uppsc-pcs-j-photo', 'uppsc-pcs-j-photo-signature-resize'],
  ['upsc-direct-recruitment-photo', 'upsc-signature-resize'],
  ['upsc-direct-recruitment-signature', 'upsc-signature-resize'],
  ['uppsc-pcs-j-signature', 'uppsc-pcs-j-photo-signature-resize'],
  ['bpsc', 'bpsc-signature-resize'],
  ['mpsc', 'mpsc-signature-resize'],
  ['maharashtra-police', 'maharashtra-police-signature-resize'],
  ['tnpsc', 'tnpsc-signature-resize'],
  ['tnpsc-photo', 'tnpsc-photo-resize'],
  ['up-police', 'up-police-signature-resize'],
  ['sarathi-dl', 'sarathi-dl-signature-resize'],
  ['passport-seva', 'passport-seva-signature-resize'],
  ['clat-law', 'clat-signature-resize'],
  ['ailet-law', 'ailet-signature-resize'],
  ['lsat-india', 'lsat-india-signature-resize'],
  ['cat-iim', 'cat-signature-resize'],
  ['xat-mba', 'xat-signature-resize'],
  ['snap-mba', 'snap-signature-resize'],
  ['cmat-nmat-mat', 'cmat-nmat-signature-resize'],
  ['kpsc-karnataka', 'kpsc-signature-resize'],
  ['wbpsc-west-bengal', 'wbpsc-photo-signature-resize'],
  ['wbpsc-photo-signature', 'wbpsc-photo-signature-resize'],
  ['wbpsc-signature', 'wbpsc-signature-resize'],
  ['wbpsc-signature-138x59', 'wbpsc-signature-resize'],
  ['wbpsc-photo', 'wbpsc-photo-resize'],
  ['appsc-preset', 'appsc-signature-resize'],
  ['appsc-photo', 'appsc-photo-signature-resize'],
  ['appsc-photo-signature', 'appsc-photo-signature-resize'],
  ['tspsc-preset', 'tspsc-signature-resize'],
  ['apsc-preset', 'apsc-signature-resize'],
  ['dsssb-preset', 'dsssb-signature-resize'],
  ['mppsc-preset', 'mppsc-signature-resize'],
  ['osssc-preset', 'osssc-signature-resize'],
  ['osssc-radiographer-photo', 'osssc-photo-resizer'],
  ['rpsc-ras', 'rpsc-signature-resize'],
  ['opsc-odisha', 'opsc-signature-resize'],
  ['gpsc-ojas', 'gpsc-signature-resize'],
  ['hpsc-ppsc', 'hpsc-ppsc-signature-resize'],
  ['afcat-iaf', 'afcat-signature-resize'],
  ['nda-signature', 'nda-signature-resize'],
  ['nda-photo', 'nda-photo-resize'],
  ['cds-signature', 'cds-signature-resize'],
  ['cds-photo', 'cds-photo-resize'],
  ['capf-ac', 'capf-signature-resize'],
  ['indian-coast-guard', 'indian-coast-guard-signature-resize'],
  ['agniveer-recruitment', 'agniveer-signature-resize'],
  ['ctet-exam', 'ctet-signature-resize'],
  ['uptet-photo', 'uptet-photo-resize'],
  ['uptet-signature', 'uptet-signature-resize'],
  ['state-tet', 'state-tet-signature-resize'],
  ['ugc-net-csir', 'ugc-net-signature-resize'],
  ['rbi-grade-b', 'rbi-signature-resize'],
  ['sebi-nabard-sidbi', 'sebi-nabard-signature-resize'],
  ['lic-aao-ado', 'lic-signature-resize'],
  ['isro-drdo', 'isro-drdo-signature-resize'],
  ['pan-card-photo-nsdl', 'pan-card-photo-resize'],
  ['uti-photo-crop', 'uti-photo-crop-tool'],
  ['uti-signature-crop', 'uti-photo-crop-tool'],
  ['india-post-gds-photo', 'india-post-gds-photo-resize'],
  ['kerala-psc-photo', 'kerala-psc-photo-resize'],
  ['neet-photo', 'neet-photo-resize'],
  ['neet-ug-photo', 'neet-photo-resize'],
  ['ctet-photo', 'ctet-photo-resize'],
  ['rrb-group-d-photo', 'rrb-group-d-photo-resize'],
  ['bihar-police-photo', 'bihar-police-photo-resize'],
  ['rajasthan-police-photo', 'rajasthan-police-photo-resize'],
  ['mp-police-photo', 'mp-police-photo-resize'],
  ['teletalk-bd', 'teletalk-photo-signature-resize'],
  ['bwdb-photo-bd', 'bd/bwdb-photo-signature-resizer'],
  ['bwdb-sign-bd', 'bd/bwdb-photo-signature-resizer'],
  ['bmu-admission-photo-bd', 'bd/bmu-admission-photo-signature-resizer'],
  ['bmu-admission-sign-bd', 'bd/bmu-admission-photo-signature-resizer'],
  ['bup-admission-photo-bd', 'bd/bup-admission-photo-signature-resizer'],
  ['bup-admission-sign-bd', 'bd/bup-admission-photo-signature-resizer'],
  ['police-bd-photo', 'bd/police-si-photo-signature-resizer'],
  ['police-bd-sign', 'bd/police-si-photo-signature-resizer'],
  ['nsi-bd-photo', 'bd/nsi-photo-signature-resizer'],
  ['nsi-bd-sign', 'bd/nsi-photo-signature-resizer'],
  ['ppsc-pk', 'ppsc-signature-resize'],
  ['fpsc-pk', 'fpsc-photo-resizer'],
  ['prc-ph', 'prc-photo-signature-resize-philippines'],
  ['loksewa-np', 'lok-sewa-photo-resize-nepal'],
  ['nrb-photo-np', 'nrb-photo-signature-resize'],
  ['nrb-sign-np', 'nrb-photo-signature-resize'],
  ['tsc-license-photo-np', 'np/tsc-teaching-license-photo-signature-resize'],
  ['tsc-license-sign-np', 'np/tsc-teaching-license-photo-signature-resize'],
  ['nepal-army-sainya-photo-np', 'np/nepali-army-sainya-photo-resize'],
  ['nepal-army-sainya-2x2-np', 'np/nepali-army-sainya-photo-resize'],
  ['nepal-army-sainya-sign-np', 'np/nepali-army-sainya-photo-resize'],
  ['nepal-police-photo-np', 'np/nepal-police-inspector-constable-photo-resize'],
  ['nepal-police-sign-np', 'np/nepal-police-inspector-constable-photo-resize'],
  ['nepal-police-doc-np', 'np/nepal-police-inspector-constable-photo-resize'],
  ['lk-common-exam-photo', 'lk/common-competitive-exam-photo-signature-resize'],
  ['lk-common-exam-sign', 'lk/common-competitive-exam-photo-signature-resize'],
  ['lk-ugc-admission-photo', 'lk/ugc-university-admission-photo-resize'],
  ['lk-ugc-admission-sign', 'lk/ugc-university-admission-photo-resize'],
  ['lk-ugc-admission-nic', 'lk/ugc-university-admission-photo-resize'],
  ['lk-mso-provincial-photo', 'lk/mso-provincial-photo-signature-resize'],
  ['lk-mso-provincial-sign', 'lk/mso-provincial-photo-signature-resize'],
  ['pak-navy-sailor-photo', 'pk/pakistan-navy-sailor-photo-resizer'],
  ['qau-admission-photo-pk', 'pk/qau-admission-photo-resizer'],
  ['qau-challan-doc-pk', 'pk/qau-admission-photo-resizer'],
  ['id-cpns', 'id/cpns-sscasn-photo-resizer'],
  ['id-cpns-ktp', 'id/cpns-sscasn-photo-resizer'],
  ['lums-fall-2027-photo', 'pk/lums-admission-photo-resizer'],
  ['nust-net-2027-photo', 'pk/nust-net-photo-resizer'],
  ['rrb-ntpc', 'rrb-ntpc-signature-resize'],
  ['upsssc-pet', 'upsssc-pet-signature-resize'],
  ['upsssc-pet-photo', 'upsssc-pet-photo-resize'],
  ['bssc-inter-level', 'bssc-signature-resize'],
  ['bssc-photo', 'bssc-photo-resize'],
  ['cuet-ug', 'cuet-signature-resize'],
  ['cuet-ug-photo', 'cuet-photo-resize'],
  ['dsssb-photo', 'dsssb-photo-resize'],
  ['kerala-psc-signature', 'kerala-psc-signature-resize'],
  ['rrb-photo', 'rrb-photo-resize'],
  ['ssc-mts', 'ssc-mts-signature-resize'],
  ['india-post-gds-signature', 'india-post-gds-signature-resize'],
  ['sarathi-photo', 'sarathi-dl-photo-resize'],
  ['nicl-ao', 'nicl-ao-signature-resize'],
  ['rrb-alp-technician', 'rrb-alp-signature-resize'],
  ['ssc-gd-constable', 'ssc-gd-signature-resize'],
  ['ssc-chsl', 'ssc-chsl-signature-resize'],
  ['ibps-clerk', 'ibps-photo-signature-resize'],
  ['ibps-photo', 'ibps-photo-signature-resize'],
  ['ibps-photo-signature', 'ibps-photo-signature-resize'],
  ['sbi-po', 'sbi-po-signature-resize'],
  ['sbi-clerk', 'sbi-clerk-signature-resize'],
  ['ibps-sbi-photo', 'sbi-clerk-photo-resize'],
  ['sbi-signature', 'sbi-signature-resize'],
  ['mahapolice', 'maharashtra-police-signature-resize'],
  ['rajasthan-police-sig', 'rajasthan-police-signature-resize'],
  ['bihar-police-sig', 'bihar-police-signature-resize'],
  ['mp-police-sig', 'mp-police-signature-resize'],
  ['gujarat-police-photo', 'gujarat-police-photo-signature-resize'],
  ['gujarat-police-sig', 'gujarat-police-photo-signature-resize'],
  ['rssb-je-signature', 'rssb-je-photo-signature-resize'],
  ['rssb-je-thumb', 'rssb-je-photo-signature-resize'],
  ['ib-acio', 'ib-acio-signature-resize'],
  ['ib-acio-photo', 'ib-acio-photo-resize']
]);

const examPageMap = new Map(EXAM_PAGES_DATA.map((p) => [p.presetId, p]));

const getExamUrl = (slug: string | null, presetId: string) => {
  if (!slug) return `/?preset=${encodeURIComponent(presetId)}#tool-workspace`;
  if (slug === 'prc-photo-signature-resize-philippines') return `/ph/${slug}/`;
  if (slug === 'lok-sewa-photo-resize-nepal' || slug === 'nrb-photo-signature-resize') return `/np/${slug}/`;
  if (slug === 'ppsc-signature-resize' || slug === 'fpsc-photo-resizer' || slug === 'fpsc-photo-resize') return `/pk/${slug}/`;
  return `/${slug}/`;
};

const searchableExams = EXAM_PRESETS.map((p) => {
  const page = examPageMap.get(p.id);
  const slug = page?.slug || presetSlugMap.get(p.id) || null;
  return {
    type: 'exam',
    id: p.id,
    slug: slug,
    url: getExamUrl(slug, p.id),
    title: p.name,
    shortCode: p.shortCode,
    category: p.category,
    widthPx: p.widthPx,
    heightPx: p.heightPx,
    minKb: p.minKb,
    maxKb: p.maxKb,
    inkRequirement: p.inkRequirement,
    badge: 'EXAM',
    keywords: `${p.id} ${p.shortCode} ${p.name} ${p.category} ${p.searchTerms || ''} signature resize sign compressor ${page ? page.keywords + ' ' + page.targetExams + ' ' + page.authority : ''}`
  };
});

const searchablePhotos = PHOTO_PRESETS.map((p) => {
  const page = examPageMap.get(p.id);
  const slug = page?.slug || presetSlugMap.get(p.id) || null;
  const url = slug ? getExamUrl(slug, p.id) : `/photo-resizer/?preset=${encodeURIComponent(p.id)}#tool-workspace`;
  return {
    type: 'exam',
    id: p.id,
    slug: slug,
    url,
    title: p.name,
    shortCode: p.shortCode,
    category: p.category,
    widthPx: p.widthPx,
    heightPx: p.heightPx,
    minKb: p.minKb,
    maxKb: p.maxKb,
    inkRequirement: p.inkRequirement,
    badge: 'PHOTO',
    keywords: `${p.id} ${p.shortCode} ${p.name} ${p.category} ${p.authority || ''} ${p.searchTerms || ''} photo resize photo resizer photo size passport photo dimensions ${p.minKb} to ${p.maxKb} kb ${page ? page.keywords + ' ' + page.targetExams + ' ' + page.authority : ''}`
  };
});

const searchableDocs = DOCUMENT_PRESETS.map((p) => {
  const slug = presetSlugMap.get(p.id) || null;
  const url = slug ? getExamUrl(slug, p.id) : `/document-resizer/?preset=${encodeURIComponent(p.id)}#tool-workspace`;
  return {
    type: 'tool',
    id: p.id,
    slug: slug,
    url,
    title: p.name,
    shortCode: p.shortCode,
    category: p.category,
    widthPx: p.widthPx,
    heightPx: p.heightPx,
    minKb: p.minKb,
    maxKb: p.maxKb,
    inkRequirement: p.inkRequirement,
    badge: 'DOC',
    keywords: `${p.id} ${p.shortCode} ${p.name} ${p.category} ${p.searchTerms || ''} document marksheet certificate resize compress ${p.minKb} to ${p.maxKb} kb`
  };
});

const searchableBlogs = BLOG_POSTS.map((b) => ({
  type: 'blog',
  id: b.slug,
  slug: b.slug,
  url: `/blog/${b.slug}/`,
  title: b.title,
  shortCode: b.category,
  category: b.category,
  excerpt: b.excerpt.slice(0, 150) + (b.excerpt.length > 150 ? '...' : ''),
  readTime: b.readTime,
  publishDate: b.publishDate,
  keywords: `${b.title} ${b.slug} ${b.category} ${(b.tags || []).join(' ')} ${b.excerpt.slice(0, 200)}`
}));

const searchableJobs = PAN_INDIA_GOV_JOBS.map((j) => ({
  type: 'job',
  id: j.id,
  slug: j.toolPresetSlug || '',
  url: j.toolPresetSlug ? `/${j.toolPresetSlug}/` : `/government-jobs/#${j.id}`,
  title: j.title,
  shortCode: j.shortCode,
  organization: j.organization,
  category: j.category,
  vacancies: j.vacancies,
  qualification: j.qualification,
  lastDate: j.lastDate,
  badge: j.badge || 'ACTIVE',
  keywords: `${j.id} ${j.title} ${j.shortCode} ${j.organization} ${j.category} ${j.state} ${j.vacancies} ${j.qualification} ${j.keyPosts ? j.keyPosts.join(' ') : ''}`
}));

const websiteSearchIndex = [
  ...CORE_TOOLS,
  ...searchableExams,
  ...searchablePhotos,
  ...searchableDocs,
  ...searchableBlogs,
  ...searchableJobs
];

export const GET: APIRoute = () => {
  return new Response(JSON.stringify(websiteSearchIndex), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=604800, stale-while-revalidate=2592000',
      'X-Robots-Tag': 'noindex'
    }
  });
};
