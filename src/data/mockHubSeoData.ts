export interface SyllabusRow {
  subject: string;
  questionsOrWeight: string;
  keyTopics: string;
}

export interface MockCutoffItem {
  category: string;
  score: string;
}

export interface MockFaqItem {
  q: string;
  a: string;
}

export interface MockHubSeoEntry {
  id: string;
  name: string;
  url: string;
  ogImage: string;
  providerName: string;
  audience: string;
  educationalLevel: string;
  teaches: string[];
  syllabusTitle: string;
  syllabusNote: string;
  syllabusRows: SyllabusRow[];
  cutoffsTitle?: string;
  cutoffsNote?: string;
  cutoffs?: MockCutoffItem[];
  faqs?: MockFaqItem[];
}

export const MOCK_HUB_SEO_DATA: Record<string, MockHubSeoEntry> = {
  'rrb-ntpc': {
    id: 'rrb-ntpc',
    name: 'RRB NTPC CBT-1 Free Mock Tests & Sectional Practice (EN/HI)',
    url: 'https://signresize.in/mock-test/rrb-ntpc/',
    ogImage: 'https://signresize.in/mock-rrb-ntpc-preview.jpg',
    providerName: 'SignResize',
    audience: 'RRB NTPC Graduate & 10+2 Aspirants',
    educationalLevel: 'Competitive Exam Preparation',
    teaches: ['Mathematics (Arithmetic & Mensuration)', 'General Intelligence & Reasoning', 'General Awareness & Science'],
    syllabusTitle: 'RRB NTPC CBT-1 Subject-Wise Syllabus & Weightage (CEN 06/2025)',
    syllabusNote: 'Official 100-question / 90-minute CBT-1 structure with -1/3 negative marking.',
    syllabusRows: [
      { subject: 'General Awareness (GA)', questionsOrWeight: '40 Qs · 40 Marks', keyTopics: 'Current Affairs, Indian Polity, History, Geography, General Science (Physics, Chemistry, Life Sciences), Static GK' },
      { subject: 'Mathematics', questionsOrWeight: '30 Qs · 30 Marks', keyTopics: 'Number System, Percentage, Profit & Loss, SI/CI, Ratio, Time & Work, Speed & Distance, Mensuration, DI' },
      { subject: 'General Intelligence & Reasoning', questionsOrWeight: '30 Qs · 30 Marks', keyTopics: 'Analogies, Coding-Decoding, Series, Syllogism, Venn Diagrams, Puzzles, Data Sufficiency, Statement & Conclusion' },
    ],
    cutoffsTitle: 'RRB NTPC CBT-1 Historical Cut-off Benchmarks (Indicative Zone Range / 100)',
    cutoffsNote: 'Zone-wise normalized qualifying scores vary across RRB Ajmer, Allahabad, Chandigarh, Mumbai, Kolkata, and Secunderabad.',
    cutoffs: [
      { category: 'UR (General)', score: '68–79' },
      { category: 'OBC (NCL)', score: '63–74' },
      { category: 'EWS', score: '58–70' },
      { category: 'SC', score: '53–65' },
      { category: 'ST', score: '48–59' },
    ],
    faqs: [
      { q: 'Are all 4 RRB NTPC mock tests (1 full + 3 sectional) really free without login?', a: 'Yes. You can launch the 100-question full CBT-1 mock and all 3 subject-wise sectional tests (Maths, Reasoning, GA) in one click with no signup or phone number.' },
      { q: 'What is the negative marking in RRB NTPC CBT-1?', a: 'RRB NTPC CBT-1 awards +1 mark per right answer and deducts 1/3 mark (-0.33) for every wrong answer.' },
      { q: 'Are bilingual Hindi and English questions available?', a: 'Yes. Switch between English and Hindi anytime inside the TCS iON CBT test window.' },
    ],
  },
  'ssc-cgl': {
    id: 'ssc-cgl',
    name: 'SSC CGL Tier-1 Free Mock Test (TCS iON CBT, EN/HI)',
    url: 'https://signresize.in/mock-test/ssc-cgl/',
    ogImage: 'https://signresize.in/mock-ssc-cgl-preview.jpg',
    providerName: 'SignResize',
    audience: 'SSC CGL Tier-1 Aspirants',
    educationalLevel: 'Competitive Exam Preparation',
    teaches: ['Quantitative Aptitude', 'General Intelligence & Reasoning', 'English Comprehension', 'General Awareness'],
    syllabusTitle: 'SSC CGL Tier-1 Subject-Wise Syllabus & Weightage (200 Marks)',
    syllabusNote: 'Official 100-question / 60-minute composite CBT pattern with +2 / -0.50 marking.',
    syllabusRows: [
      { subject: 'General Intelligence & Reasoning', questionsOrWeight: '25 Qs · 50 Marks', keyTopics: 'Series, Coding-Decoding, Mirror/Embedded Figures, Syllogism, Paper Folding, Mathematical Operations' },
      { subject: 'General Awareness', questionsOrWeight: '25 Qs · 50 Marks', keyTopics: 'Polity, Modern History, Geography, Economics, Static GK, Books & Awards, Recent Current Affairs' },
      { subject: 'Quantitative Aptitude', questionsOrWeight: '25 Qs · 50 Marks', keyTopics: 'Percentage, Ratio, Algebra, Geometry, Trigonometry, Mensuration, Profit & Loss, Time & Work, DI' },
      { subject: 'English Comprehension', questionsOrWeight: '25 Qs · 50 Marks', keyTopics: 'Cloze Test, Error Spotting, Idioms & Phrases, One-Word Substitution, Active/Passive, Synonyms/Antonyms' },
    ],
    faqs: [
      { q: 'What is the negative marking in SSC CGL Tier-1?', a: 'Each question carries +2 marks for a correct response and -0.50 marks penalty for each wrong answer.' },
      { q: 'Can I take the SSC CGL Tier-1 mock test without registering?', a: 'Yes. Click Start Mock Test to enter the TCS iON CBT screen immediately with local progress auto-save and instant topic diagnosis.' },
      { q: 'What score is safe for SSC CGL Tier-1 UR cutoff?', a: 'Recent normalized cut-offs have hovered around 145–155 out of 200 for General (UR), so targeting 155+ raw/normalized provides a strong margin.' },
    ],
  },
  'ssc-gd': {
    id: 'ssc-gd',
    name: 'SSC GD Constable Free Mock Test (80 Questions / 60 Min, EN/HI)',
    url: 'https://signresize.in/mock-test/ssc-gd/',
    ogImage: 'https://signresize.in/mock-ssc-gd-preview.jpg',
    providerName: 'SignResize',
    audience: 'SSC GD CAPFs, SSF & Rifleman Aspirants',
    educationalLevel: 'Competitive Exam Preparation',
    teaches: ['Reasoning', 'General Knowledge', 'Elementary Mathematics', 'English / Hindi'],
    syllabusTitle: 'SSC GD Constable Revised Syllabus & Weightage (160 Marks)',
    syllabusNote: '80 questions across 4 sections in 60 minutes (+2 per right answer, -0.25 negative mark).',
    syllabusRows: [
      { subject: 'General Intelligence & Reasoning', questionsOrWeight: '20 Qs · 40 Marks', keyTopics: 'Analogies, Coding-Decoding, Visual Memory, Number Series, Non-Verbal Reasoning, Spatial Orientation' },
      { subject: 'General Knowledge & Awareness', questionsOrWeight: '20 Qs · 40 Marks', keyTopics: 'India & Neighbours, Sports, Culture, Geography, Indian Constitution, Everyday Science' },
      { subject: 'Elementary Mathematics', questionsOrWeight: '20 Qs · 40 Marks', keyTopics: 'Number Systems, LCM/HCF, Percentages, Ratio, Averages, Interest, Profit & Loss, Time & Distance, Mensuration' },
      { subject: 'English / Hindi Language', questionsOrWeight: '20 Qs · 40 Marks', keyTopics: 'Basic Grammar, Vocabulary, Error Correction, Fill in the Blanks, Comprehension Passage' },
    ],
    faqs: [
      { q: 'What is the negative marking in SSC GD Constable CBT?', a: 'SSC GD awards +2 marks per correct question and deducts 0.25 marks (1/8th of 2 marks) per wrong answer.' },
      { q: 'Is the SSC GD mock test available in Hindi?', a: 'Yes, all 80 questions and worked solutions support instant English/Hindi switching.' },
      { q: 'How many minutes are given for 80 questions in SSC GD?', a: '60 minutes total (averaging 45 seconds per question), making fast elementary maths skipping crucial.' },
    ],
  },
  'rrb-group-d': {
    id: 'rrb-group-d',
    name: 'RRB Group D Level-1 Free Mock Test (100 Qs / 90 Min, EN/HI)',
    url: 'https://signresize.in/mock-test/rrb-group-d/',
    ogImage: 'https://signresize.in/mock-rrb-group-d-preview.jpg',
    providerName: 'SignResize',
    audience: 'RRC Level-1 Track Maintainer & Helper Aspirants',
    educationalLevel: 'Competitive Exam Preparation',
    teaches: ['General Science (Class 10 NCERT)', 'Mathematics', 'General Intelligence & Reasoning', 'General Awareness'],
    syllabusTitle: 'RRB Group D Level-1 CBT Syllabus & Weightage (100 Marks)',
    syllabusNote: '100 questions in 90 minutes with Class 10 NCERT science focus and -1/3 negative marking.',
    syllabusRows: [
      { subject: 'General Intelligence & Reasoning', questionsOrWeight: '30 Qs · 30 Marks', keyTopics: 'Syllogism, Coding-Decoding, Relationships, Data Interpretation, Venn Diagrams, Conclusions' },
      { subject: 'General Science (NCERT 10th)', questionsOrWeight: '25 Qs · 25 Marks', keyTopics: 'Physics (Laws, Electricity, Light), Chemistry (Periodic Table, Acids/Bases, Reactions), Life Sciences' },
      { subject: 'Mathematics', questionsOrWeight: '25 Qs · 25 Marks', keyTopics: 'BODMAS, Fractions, LCM/HCF, Ratio, Mensuration, Time & Work, Elementary Algebra & Statistics' },
      { subject: 'General Awareness & Current Affairs', questionsOrWeight: '20 Qs · 20 Marks', keyTopics: 'Science & Tech, Sports, Culture, Personalities, Economics, Politics & Railway Current Events' },
    ],
    faqs: [
      { q: 'Why is General Science decisive in RRB Group D?', a: 'General Science carries 25% of total marks (25 questions based closely on Class 10 NCERT Physics, Chemistry, and Biology).' },
      { q: 'What is the marking scheme for RRB Group D CBT?', a: '+1 mark for every correct response and -1/3 (-0.33) deduction for each incorrect answer.' },
      { q: 'Do I need an account to view solutions?', a: 'No. Immediate category cutoff comparisons, topic-wise weakness diagnostics, and bilingual explanations appear right after submission.' },
    ],
  },
  'mpsc-combined': {
    id: 'mpsc-combined',
    name: 'MPSC संयुक्त पूर्व परीक्षा सराव चाचणी (गट ब व क मॉक टेस्ट फ्री) — 400-Question Bank (MR/EN)',
    url: 'https://signresize.in/mock-test/mpsc-combined/',
    ogImage: 'https://signresize.in/mock-mpsc-combined-preview.jpg',
    providerName: 'SignResize',
    audience: 'MPSC PSI / STI / ASO / Group B & Group C Aspirants',
    educationalLevel: 'Competitive Exam Preparation',
    teaches: ['Current Affairs (to Dec 2026) & Polity', 'History & Geography of Maharashtra', 'Indian Economy', 'General Science & Aptitude'],
    syllabusTitle: 'MPSC Combined Prelims Syllabus & Subject Weightage (100 Marks)',
    syllabusNote: '100 questions in 60 minutes (Marathi & English bilingual) with 1/4th (−0.25) negative marking. 400-question bank updated to December 2026.',
    syllabusRows: [
      { subject: 'Current Affairs & Polity', questionsOrWeight: '~30 Qs', keyTopics: 'State/National Events, Constitution, Panchayat Raj, Rights, Governance in Maharashtra' },
      { subject: 'History & Geography (Maharashtra Focus)', questionsOrWeight: '~30 Qs', keyTopics: 'Social Reformers, Modern Indian & Maharashtra History, Physical & Economic Geography of Maharashtra' },
      { subject: 'Economics & General Science', questionsOrWeight: '~25 Qs', keyTopics: 'Five-Year Plans, Public Finance, Banking, Physics, Chemistry, Hygiene & Botany' },
      { subject: 'Mental Ability & Aptitude', questionsOrWeight: '~15 Qs', keyTopics: 'Speed Arithmetic, Ratio, Blood Relations, Number Puzzles & Logical Reasoning' },
    ],
  },
  'mpsc-rajyaseva': {
    id: 'mpsc-rajyaseva',
    name: 'MPSC राज्यसेवा पूर्व परीक्षा मॉक टेस्ट फ्री (GS-1, CSAT 80Q, 430Q Bank) — MR/EN',
    url: 'https://signresize.in/mock-test/mpsc-rajyaseva/',
    ogImage: 'https://signresize.in/mock-mpsc-combined-preview.jpg',
    providerName: 'SignResize',
    audience: 'MPSC State Services (Maharashtra Gazetted Civil Services) Aspirants',
    educationalLevel: 'Competitive Exam Preparation',
    teaches: ['GS Paper 1 (History, Geography, Polity, Economy, Environment, Science, Current Events)', 'CSAT Paper 2 (Marathi & English Comprehension, Reasoning, Quant, DI & Decision Making)', 'MPSC Rajyaseva 7-Paper Descriptive Mains (Marathi & English Qualifying 25%, Two-Essay 250M, GS 1-4)'],
    syllabusTitle: 'MPSC Rajyaseva Prelims GS Paper 1 Indicative Practice Distribution & CSAT Pattern (200 + 200 Marks)',
    syllabusNote: 'Official scheme fixes only total Paper 1 (100 Qs / 200 marks / +2 / −0.50); subject-wise counts below are indicative practice estimates based on past papers and actual weightage varies. CSAT Paper 2 (80 Qs / 200 marks / +2.5 / −0.625, 0 negative in Decision Making) is 33% qualifying. 430-question pool updated 18 Dec 2026.',
    syllabusRows: [
      { subject: 'GS-1: Current Events & Polity Governance (Indicative)', questionsOrWeight: '~25–30 Qs (Indicative)', keyTopics: 'Maharashtra/National Dec 2026 Events, Constitution, Panchayati Raj, Rights & Judiciary' },
      { subject: 'GS-1: History & Geography (Maharashtra Focus, Indicative)', questionsOrWeight: '~25–30 Qs (Indicative)', keyTopics: 'Satavahana-Vakataka, Maratha Empire, Social Reformers, Sahyadri, Monsoons & Minerals' },
      { subject: 'GS-1: Economy & Environment / Biodiversity (Indicative)', questionsOrWeight: '~20–25 Qs (Indicative)', keyTopics: 'National Income, RBI Monetary Policy, Fiscal Deficit, Ramsar Wetlands, WPA, UNFCCC' },
      { subject: 'GS-1: General Science & Technology (Indicative)', questionsOrWeight: '~15–20 Qs (Indicative)', keyTopics: 'Optics, Nuclear Energy, CRISPR, ISRO Missions (Aditya-L1/SPADEX), Diseases & Materials' },
      { subject: 'Paper 2: CSAT (33% Qualifying)', questionsOrWeight: '80 Qs · 200 Marks', keyTopics: 'Marathi & English Comprehension, Reasoning, Quant, DI & Decision Making (0 Negative)' },
    ],
  },
  'upsc-prelims': {
    id: 'upsc-prelims',
    name: 'UPSC CSE Prelims Free Mock Tests — GS Paper I & Full CSAT Paper II (475-Question Bank, EN/HI)',
    url: 'https://signresize.in/mock-test/upsc-prelims/',
    ogImage: 'https://signresize.in/mock-upsc-prelims-preview.jpg',
    providerName: 'SignResize',
    audience: 'UPSC Civil Services IAS / IPS / IFS & IFoS 2027 Aspirants',
    educationalLevel: 'Competitive Exam Preparation',
    teaches: ['Indian Polity & Governance', 'Economy & Environment', 'Modern History & Culture', 'Geography, Science & 2026 Current Affairs'],
    syllabusTitle: 'UPSC Prelims GS Paper-1 Subject Weightage Trend (200 Marks)',
    syllabusNote: 'GS Paper I: 100 questions / 200 marks / 120 min (+2 / −0.67). CSAT Paper II: 80 questions / 200 marks / 120 min (+2.5 / −0.833, 33% qualifying). 375 unique GS + 100 unique CSAT = 475 total unique questions (updated December 2026), including 3 full GS mocks, 7 GS sectionals, 1 full 80-Q CSAT mock & 1 CSAT 20-Q mini-mock.',
    syllabusRows: [
      { subject: 'Indian Polity & Governance', questionsOrWeight: '~16–20 Qs', keyTopics: 'Fundamental Rights, Parliament, Constitutional Bodies, Judiciary, Federalism & Bills' },
      { subject: 'Economy & Social Development', questionsOrWeight: '~15–18 Qs', keyTopics: 'RBI Monetary Policy, Fiscal Deficit, Inflation, External Sector, Government Schemes' },
      { subject: 'Environment, Ecology & Geography', questionsOrWeight: '~22–28 Qs', keyTopics: 'Protected Areas, Biodiversity Treaties, Climate, Monsoons, Rivers, Mineral Mapping' },
      { subject: 'History, Art & Culture + Sci-Tech', questionsOrWeight: '~25–30 Qs', keyTopics: 'Freedom Struggle, Buddhism/Jainism, Temple Architecture, Space, Biotech, Defence Tech' },
    ],
  },
  'up-police-constable': {
    id: 'up-police-constable',
    name: 'UP Police Constable 2026–27 Free Mock Test (150 Qs, 300 Marks, HI/EN)',
    url: 'https://signresize.in/mock-test/up-police-constable/',
    ogImage: 'https://signresize.in/og-image.png',
    providerName: 'SignResize',
    audience: 'UP Police Constable (Civil Police & SSF) 2026–27 Aspirants',
    educationalLevel: 'State Police Exam Preparation',
    teaches: ['Uttar Pradesh Special GK', 'General Hindi Grammar & Literature', 'Numerical & Mental Ability', 'Mental Aptitude, IQ & Logical Reasoning'],
    syllabusTitle: 'UP Police Constable 2026–27 Official Exam Pattern (PRPB-B-18/2026)',
    syllabusNote: '150 objective questions for 300 marks in 120 minutes (+2 correct, −0.50 incorrect), bilingual Hindi & English.',
    syllabusRows: [
      { subject: 'General Knowledge (सामान्य ज्ञान)', questionsOrWeight: '38 Qs · 76 Marks', keyTopics: 'UP Special GK, History, Polity, Geography, Economy, Science, Human Rights & Law' },
      { subject: 'General Hindi (सामान्य हिंदी)', questionsOrWeight: '37 Qs · 74 Marks', keyTopics: 'वर्णमाला, संधि, समास, उपसर्ग-प्रत्यय, विलोम, पर्यायवाची, मुहावरे, रस-अलंकार, साहित्य' },
      { subject: 'Numerical & Mental Ability', questionsOrWeight: '38 Qs · 76 Marks', keyTopics: 'Number System, HCF/LCM, Percentage, Profit-Loss, SI/CI, Ratio, Time-Work, Mensuration' },
      { subject: 'Mental Aptitude, IQ & Reasoning', questionsOrWeight: '37 Qs · 74 Marks', keyTopics: 'Series, Coding, Blood Relations, Directions, Clocks, Calendar, Police Public-Service Aptitude' },
    ],
  },
  'uptet-2026': {
    id: 'uptet-2026',
    name: 'UPTET 2026 Paper I Free Mock Test (UPESSC Advt. 10/2026, EN/HI)',
    url: 'https://signresize.in/mock-test/uptet-2026/',
    ogImage: 'https://signresize.in/uptet-resizer-preview.jpg',
    providerName: 'SignResize',
    audience: 'UPTET 2026 Paper I & II Aspirants',
    educationalLevel: 'Teacher Eligibility Test Preparation',
    teaches: ['Child Development & Pedagogy', 'Primary Mathematics', 'Environmental Studies (EVS)', 'Hindi & English Grammar'],
    syllabusTitle: 'UPTET 2026 Full Paper I Syllabus & Qualifying Pattern (Advt. 10/2026)',
    syllabusNote: 'Official UPTET Paper I carries 150 questions / 150 minutes with zero negative marking (60% General / 55% OBC-SC-ST qualifying).',
    syllabusRows: [
      { subject: 'Child Development & Pedagogy (CDP)', questionsOrWeight: '30 Qs · 30 Marks', keyTopics: 'Piaget, Vygotsky, Kohlberg, RTE 2009, NEP 2020, Inclusive Education, Learning Disabilities' },
      { subject: 'Language I (Hindi)', questionsOrWeight: '30 Qs · 30 Marks', keyTopics: 'वर्णमाला, संधि, समास, उपसर्ग-प्रत्यय, अलंकार, अपठित गद्यांश व भाषा शिक्षण' },
      { subject: 'Language II (English / Urdu / Sanskrit)', questionsOrWeight: '30 Qs · 30 Marks', keyTopics: 'Parts of Speech, Voice, Narration, Comprehension, Vocabulary & Pedagogy' },
      { subject: 'Mathematics & Environmental Studies (EVS)', questionsOrWeight: '60 Qs · 60 Marks', keyTopics: 'Number System, LCM/HCF, Mensuration, UP Geography, Ecology, Constitution & Nutrition' },
    ],
    cutoffsTitle: 'UPTET 2026 Qualifying Score Thresholds (Out of 150 Marks)',
    cutoffsNote: 'UPTET awards a lifetime eligibility certificate upon reaching the category qualifying percentage (no negative marking).',
    cutoffs: [
      { category: 'General (60%)', score: '90 / 150' },
      { category: 'OBC (55%)', score: '82.5 / 150' },
      { category: 'SC (55%)', score: '82.5 / 150' },
      { category: 'ST (55%)', score: '82.5 / 150' },
      { category: 'Divyang (55%)', score: '82.5 / 150' },
    ],
    faqs: [
      { q: 'Is there any negative marking in UPTET 2026?', a: 'No. UPTET has zero negative marking (+1 per correct answer, 0 deducted for wrong guesses).' },
      { q: 'When is the UPTET 2026 exam and application deadline?', a: 'UPESSC Advt. 10/2026 applications close 23 December 2026 (corrections till 27 Dec 2026), and Paper I & II exams take place on 26 & 27 February 2027.' },
      { q: 'Where can I resize my UPTET photo (20–50 KB) and signature (10–20 KB)?', a: 'Use SignResize’s free UPTET Photo & Signature Resizer right from the link below.' },
    ],
  },
  'upsc-nda-cds': {
    id: 'upsc-nda-cds',
    name: 'UPSC NDA I & CDS I 2027 Free Mock Test (GS & Science, EN/HI)',
    url: 'https://signresize.in/mock-test/upsc-nda-cds/',
    ogImage: 'https://signresize.in/nda-resizer-preview.jpg',
    providerName: 'SignResize',
    audience: 'UPSC NDA I (394 Posts) & CDS I (451 Posts) Aspirants',
    educationalLevel: 'Defence Officer Competitive Exam Preparation',
    teaches: ['Physics, Chemistry & Biology (NCERT)', 'Indian Polity & Defence', 'Indian & World Geography', 'Modern History'],
    syllabusTitle: 'UPSC NDA GAT & CDS GK Weightage Focus (Exam 11 Apr 2027)',
    syllabusNote: 'Both NDA GAT Part-B and CDS General Knowledge carry 1/3rd negative marking per wrong answer.',
    syllabusRows: [
      { subject: 'General Science (Physics, Chemistry, Biology)', questionsOrWeight: '35–50% of GK', keyTopics: 'Optics, Mechanics, Electricity, Acids/Bases, Human Physiology & Units' },
      { subject: 'Indian Polity & Current Defence', questionsOrWeight: '15–20% of GK', keyTopics: 'Parliament, Writs, Emergency Articles, Schedules, Armed Forces Academies & Exercises' },
      { subject: 'Geography & Freedom Struggle History', questionsOrWeight: '30–40% of GK', keyTopics: 'Channels & Straits, River Basins, Monsoons, Indus Valley, 1942 Quit India & Movements' },
    ],
    faqs: [
      { q: 'When did UPSC NDA I & CDS I 2027 applications close?', a: 'UPSC Notice 3/2027-NDA-I (394 posts) and 4/2027-CDS-I (451 posts) closed on 22 December 2026 at 6:00 PM; both exams run on 11 April 2027.' },
      { q: 'Does UPSC NDA & CDS deduct marks for wrong answers?', a: 'Yes, UPSC deducts one-third (1/3) of the marks assigned to a question for every wrong answer.' },
      { q: 'Where can I format my NDA/CDS photo and 3 stacked black-ink signatures?', a: 'Use SignResize’s dedicated NDA Photo, CDS Photo, and UPSC Triple-Signature Resizers.' },
    ],
  },
  'ibps-sbi-clerk': {
    id: 'ibps-sbi-clerk',
    name: 'IBPS & SBI Clerk Prelims Free Speed Mock Test (EN/HI)',
    url: 'https://signresize.in/mock-test/ibps-sbi-clerk/',
    ogImage: 'https://signresize.in/mock-ibps-sbi-clerk-preview.jpg',
    providerName: 'SignResize',
    audience: 'IBPS & SBI Clerk / PO Aspirants',
    educationalLevel: 'Banking Competitive Exam Preparation',
    teaches: ['Simplification & Number Series', 'Quadratic Equations & DI', 'Only-a-Few Syllogism & Puzzles', 'Banking English'],
    syllabusTitle: 'IBPS & SBI Clerk Prelims Pattern (100 Qs · 60 Min Sectional Locks)',
    syllabusNote: 'Official banking prelims allocates 20 minutes per section (English 30 Qs, Quant 35 Qs, Reasoning 35 Qs) with -0.25 negative marking.',
    syllabusRows: [
      { subject: 'English Language', questionsOrWeight: '30 Qs · 30 Marks (20m)', keyTopics: 'Reading Comprehension, Cloze Test, Error Spotting, Para Jumbles & Vocabulary' },
      { subject: 'Numerical Ability (Quant)', questionsOrWeight: '35 Qs · 35 Marks (20m)', keyTopics: 'Simplification, Missing/Wrong Series, Quadratic Equations, DI, Profit-Loss, Boats & SI/CI' },
      { subject: 'Reasoning Ability', questionsOrWeight: '35 Qs · 35 Marks (20m)', keyTopics: 'Floor & Linear Seating Puzzles, Coded Inequalities, Only-a-Few Syllogism, Alphanumeric & Direction' },
    ],
    cutoffsTitle: 'SBI / IBPS Clerk Prelims Indicative Safe Score (/ 100)',
    cutoffsNote: 'State-wise prelims cut-offs vary across UP, Maharashtra, Bihar, Delhi, and West Bengal.',
    cutoffs: [
      { category: 'UR (General)', score: '70–82' },
      { category: 'OBC', score: '66–77' },
      { category: 'EWS', score: '65–76' },
      { category: 'SC', score: '58–70' },
      { category: 'ST', score: '50–64' },
    ],
    faqs: [
      { q: 'What is the negative marking in IBPS & SBI Clerk Prelims?', a: 'Every incorrect answer deducts 0.25 (1/4th) mark.' },
      { q: 'Does SignResize support SBI/IBPS Clerk document resizing too?', a: 'Yes — resize SBI Clerk Photo (20–50 KB), Signature (10–20 KB), Left Thumb Impression, and Handwritten Declaration locally in your browser.' },
    ],
  },
  'ibps-rrb-po': {
    id: 'ibps-rrb-po',
    name: 'IBPS RRB PO Mock Test — Prelims & Mains, Free, No Login (EN/HI) | SignResize',
    url: 'https://signresize.in/mock-test/ibps-rrb-po/',
    ogImage: 'https://signresize.in/mock-ibps-rrb-po-preview.jpg',
    providerName: 'SignResize',
    audience: 'IBPS RRB Officer Scale-I Aspirants',
    educationalLevel: 'Banking Officer Competitive Exam Preparation',
    teaches: ['CRP RRBs-XV Mains Sectional Timers', 'Reasoning Puzzles & Critical Reasoning', 'Sep–Dec 2026 Current Affairs & Banking/NABARD', 'English & Hindi Grammar + Quantitative DI'],
    syllabusTitle: 'IBPS RRB Officer Scale-I Pattern (CRP RRBs-XV)',
    syllabusNote: 'Prelims has 80 Qs in 45 min (Reasoning 25m + Quant 20m, NO English). Mains has 200 Qs for 200 marks in 120 min with sectional timers and elective English or Hindi.',
    syllabusRows: [
      { subject: 'Prelims (80 Qs · 80 Marks · 45m)', questionsOrWeight: 'Reasoning 40Q/25m + Quant 40Q/20m', keyTopics: 'No English section; +1 / -0.25 per question; sectional lock' },
      { subject: 'Mains: Reasoning & Quant', questionsOrWeight: '40 Qs · 50 Marks each (30m each)', keyTopics: '+1.25 / -0.3125 per question; Puzzles, Critical Reasoning, DI, Arithmetic, DS' },
      { subject: 'Mains: GA & English/Hindi', questionsOrWeight: '40 Qs · 40 Marks each (15m GA / 30m Lang)', keyTopics: '+1.0 / -0.25 per question; Banking/RBI/NABARD, Sep–Dec 2026 CA, RC & Grammar' },
      { subject: 'Mains: Computer Knowledge', questionsOrWeight: '40 Qs · 20 Marks (15m)', keyTopics: '+0.5 / -0.125 per question; MS Office, Hardware/OS, Networking, DBMS' },
    ],
    cutoffsTitle: 'Practice Score Notice',
    cutoffsNote: 'SignResize does not publish an All-India Rank or an official cut-off for IBPS RRB PO.',
    cutoffs: [],
    faqs: [
      { q: 'Is there an English section in IBPS RRB PO Prelims?', a: 'No. In CRP RRBs-XV Prelims, there are only two sections—Reasoning (40 Qs, 25 minutes) and Quantitative Aptitude (40 Qs, 20 minutes)—for 80 questions and 80 marks in 45 minutes total, with no English Language section.' },
      { q: 'Is IBPS RRB PO sectionally timed in 2026?', a: 'Yes. In CRP RRBs-XV, Prelims gives 25 minutes for Reasoning and 20 minutes for Quantitative Aptitude. Mains gives 30 minutes each for Reasoning, English/Hindi and Quant, and 15 minutes each for Computer Knowledge and General Awareness. Unused time in one section cannot be used in another.' },
      { q: 'How does negative marking work in IBPS RRB PO Mains?', a: 'Negative marking is one-fourth of the question’s marks: -0.3125 in Reasoning and Quant, -0.25 in General Awareness and English/Hindi, and -0.125 in Computer Knowledge. In Prelims it is -0.25 per question.' },
      { q: 'Can I choose English or Hindi in IBPS RRB PO Mains?', a: 'Yes. Before starting Mains Mock Test 1, select English Language (40 Qs) or Hindi Language (40 authentic Hindi grammar and comprehension questions) for Section 4.' },
      { q: 'Are these IBPS RRB PO mock tests free with no login?', a: 'Yes. Both Mains Mock Test 1 and Prelims Mock Test 1 are completely free with instant scoring and bilingual solutions, requiring no account, phone number, or login.' },
      { q: 'Which months does General Awareness cover in Mains Mock Test 1?', a: 'Current Affairs questions in Mains Mock Test 1 cover September–December 2026 (including the December 2026 RBI MPC policy review, NABARD updates, and 2026 Nobel awards), alongside Banking/RRB awareness and rural schemes.' },
      { q: 'What are the IBPS RRB PO photo, signature, thumb, and declaration sizes?', a: 'Photo: 200x230 px (20–50 KB); Signature: 140x60 px (10–20 KB, black ink, NO capital letters); Left Thumb: 240x240 px (20–50 KB); Handwritten Declaration: 800x400 px (50–100 KB).' },
    ],
  },
};

export function buildLearningResourceSchema(entry: MockHubSeoEntry) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: entry.name,
    url: entry.url,
    educationalLevel: entry.educationalLevel,
    isAccessibleForFree: true,
    inLanguage: entry.id.startsWith('mpsc-') ? ['en-IN', 'mr-IN'] : ['en-IN', 'hi-IN'],
    teaches: entry.teaches,
    audience: {
      '@type': 'EducationalAudience',
      educationalRole: entry.audience,
    },
    provider: {
      '@type': 'Organization',
      name: entry.providerName,
      url: 'https://signresize.in/',
    },
  };
}

export function buildFaqSchema(faqs: MockFaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };
}
