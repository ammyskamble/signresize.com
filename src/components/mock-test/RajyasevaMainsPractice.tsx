import React, { useState, useEffect } from 'react';

interface MainsPrompt {
  id: string;
  paper: string;
  paperType: 'qualifying' | 'essay' | 'gs';
  marks: number;
  wordLimit: number;
  recommendedMin: number;
  directive: string;
  questionMr: string;
  questionEn: string;
  expectedKeywords: string[];
  modelStructure: {
    intro: string;
    bodyPoints: string[];
    conclusion: string;
    rubricChecklist: string[];
  };
}

interface MainsEvalEntry {
  promptId: string;
  paper: string;
  score: number;
  maxMarks: number;
  wordCount: number;
  keywordPct: number;
  savedAt: number;
}

const SEVEN_PAPER_OVERVIEW = [
  { name: 'Paper 1: Marathi Language', marks: '300 Marks · 3 Hrs', note: '25% Qualifying (75/300)' },
  { name: 'Paper 2: English Language', marks: '300 Marks · 3 Hrs', note: '25% Qualifying (75/300)' },
  { name: 'Paper 3: Essay (निबंध)', marks: '250 Marks · 3 Hrs', note: 'Two Essays (Sec A + Sec B)' },
  { name: 'Papers 4–7: GS 1, 2, 3, 4', marks: '250 Marks Each', note: 'Merit Papers (1,000 Marks)' },
];

const MAINS_PROMPTS: MainsPrompt[] = [
  {
    id: 'paper1-marathi-qualifying',
    paper: 'Paper 1 · Marathi Language (Qualifying 25%)',
    paperType: 'qualifying',
    marks: 100,
    wordLimit: 400,
    recommendedMin: 30,
    directive: 'मराठी निबंध व सारांश लेखन (300M पॅटर्न सराव)',
    questionMr:
      'पात्रता पेपर १ (मराठी भाषा — ३०० गुणांपैकी किमान २५% गुण अनिवार्य): खालीलपैकी एका भागावर सराव करा —\n(अ) निबंध (~४०० शब्द): “ग्रामीण महाराष्ट्राचे डिजिटायझेशन: ई-प्रशासन ते स्मार्ट शेती” किंवा\n(ब) प्रशासकीय पत्रव्यवहार / सारांश: तालुक्यात जलसंधारण लोकचळवळ उभारण्याबाबत ग्रामस्थांना आवाहन करणारे जिल्हाधिकारी कार्यालयाचे निवेदन तयार करा.',
    questionEn:
      'Qualifying Paper 1 (Marathi Language — 300 Marks, 25% minimum qualifying): Practice either (A) a structured Marathi Essay (~400 words) on Rural Digital Transformation in Maharashtra, or (B) an official Marathi administrative circular / appeal on community watershed conservation.',
    expectedKeywords: ['महाराष्ट्र', 'प्रशासन', 'डिजिटल', 'ग्रामीण', 'नागरिक', 'जलसंधारण', 'शाश्वत', 'पारदर्शकता'],
    modelStructure: {
      intro:
        'सुस्पष्ट व शुद्ध मराठी भाषेत विषयाची ओळख: ग्रामीण भागात महा-ई-सेवा, DBT आणि कृषी सल्ला सेवांमुळे प्रशासनाचा वेग व पारदर्शकता कशी वाढली आहे.',
      bodyPoints: [
        'शुद्ध लेखन, व्याकरण व विरामचिन्हे (मराठी पात्रता पेपरमध्ये भाषाशुद्धी व सुसंगत वाक्यरचनेस सर्वाधिक महत्त्व).',
        'सकारात्मक बाजू: e-Governance, PoCRA/MahaAgri, ऑनलाइन सातबारा (७/१२), पारदर्शक निधी वितरण.',
        'आव्हाने व उपाय: डिजिटल दरी, ज्येष्ठ नागरिकांसाठी ऑफलाइन मदत केंद्रे व मराठी भाषेत तांत्रिक साक्षरता.',
      ],
      conclusion:
        'संतुलित समारोप: तंत्रज्ञान हे शेतकरी व सर्वसामान्य ग्रामस्थांच्या सक्षमीकरणाचे साधन बनावे, हीच सुशासनाची कसोटी आहे.',
      rubricChecklist: [
        'मराठी व्याकरण, शुद्धलेखन व औपचारिक शैली योग्य वापरली का?',
        'प्रस्तावना, मुख्य परिच्छेद आणि समारोप यांचा सुसंगत क्रम आहे का?',
        'प्रत्यक्ष सरकारी योजना/प्रशासकीय उदाहरणे (उदा. ७/१२, महा-ई-सेवा) समाविष्ट आहेत का?',
      ],
    },
  },
  {
    id: 'paper2-english-qualifying',
    paper: 'Paper 2 · English Language (Qualifying 25%)',
    paperType: 'qualifying',
    marks: 100,
    wordLimit: 350,
    recommendedMin: 25,
    directive: 'English Qualifying Essay & Precis Practice (300M Pattern)',
    questionMr:
      'पात्रता पेपर २ (इंग्रजी भाषा — ३०० गुणांपैकी किमान २५% गुण अनिवार्य): खालील विषयावर अचूक इंग्रजी व्याकरण व सुसंगत मांडणीत निबंध / सारांश लिहा.',
    questionEn:
      'Qualifying Paper 2 (English Language — 300 Marks, 25% minimum qualifying): Write a crisp, grammatically accurate essay (~350 words) on: “Urban Heat Islands and Climate-Resilient City Planning in India”, ensuring clear topic sentences, formal tone, and cohesive transitions.',
    expectedKeywords: ['urban', 'climate', 'heat', 'green', 'resilient', 'infrastructure', 'governance', 'sustainable'],
    modelStructure: {
      intro:
        'Define Urban Heat Islands (UHIs) clearly—higher ambient temperatures in dense concrete cities compared to surrounding rural landscapes—citing Indian metros like Mumbai, Pune, and Nagpur.',
      bodyPoints: [
        'Drivers: Loss of tree canopy and wetlands, asphalt/concrete heat retention, vehicular exhaust, and waste heat from air-conditioning.',
        'Impacts: Heat stress among outdoor workers, spike in peak electricity demand, and worsening air quality.',
        'Policy Solutions: Cool-roof mandates, urban Miyawaki forests, permeable pavements, mass transit, and Heat Action Plans.',
      ],
      conclusion:
        'Synthesize concisely: integrating blue-green infrastructure into municipal master plans is critical for livable, climate-resilient cities.',
      rubricChecklist: [
        'Free of subject-verb agreement, tense, and article errors?',
        'Clear paragraph topic sentences and formal administrative register?',
        'Followed a balanced Cause → Impact → Policy Solution progression?',
      ],
    },
  },
  {
    id: 'paper3-essay-two-part',
    paper: 'Paper 3 · Essay (250 Marks · Two-Essay Format)',
    paperType: 'essay',
    marks: 250,
    wordLimit: 1000,
    recommendedMin: 45,
    directive: 'Two-Essay Structure (Sec A + Sec B · 125 × 2 = 250M)',
    questionMr:
      'पेपर ३ (निबंध — २५० गुण, ३ तास, विभाग अ व विभाग ब प्रत्येकी १२५ गुण; २०२७ च्या सविस्तर सूचनेच्या अधीन):\n• विभाग अ (तात्त्विक / चिंतनात्मक — १२५ गुण): “कृत्रिम बुद्धिमत्ता (AI) आणि कल्याणकारी प्रशासन: कार्यक्षमतेच्या शर्यतीत मानवी संवेदनशीलता हरवता कामा नये.”\n• विभाग ब (सामाजिक-आर्थिक / शासन — १२५ गुण): “महाराष्ट्राचा समतोल प्रादेशिक विकास: शेती, उद्योग व जलसंधारणाचा समन्वय.”\n(या सराव सत्रामध्ये तुम्ही विभाग अ किंवा ब मधून एक पूर्ण निबंध निवडून सराव करू शकता.)',
    questionEn:
      'Paper 3 (Essay — 250 Marks, 3 Hours: Two Essays, Section A 125M + Section B 125M, subject to detailed 2027 MPSC circular): Draft a full-length essay on either Section A (“AI & Welfare Governance: Preserving Human Empathy”) or Section B (“Balanced Regional Development of Maharashtra”).',
    expectedKeywords: ['constitutional', 'empathy', 'transparency', 'maharashtra', 'governance', 'equity', 'accountability', 'sustainable', 'संवेदनशीलता', 'पारदर्शकता'],
    modelStructure: {
      intro:
        'Open with an evocative human/governance vignette (e.g., an elderly citizen navigating DBT vs biometric mismatch, or Marathwada’s rain-shadow contrast with Konkan/Western Maharashtra), then state a sharp thesis.',
      bodyPoints: [
        'Multi-Dimensional Flow: Cover Historical/Constitutional, Economic, Social, Ethical, and Administrative dimensions smoothly.',
        'Section A Focus: AI accelerates welfare delivery & grievance triage, yet unchecked algorithms risk exclusion and bias—requiring human-in-the-loop and social audits.',
        'Section B Focus: Address regional backlog (Dandekar/Kelkar reports), agro-processing value chains, Samruddhi corridor industrial nodes, and watershed resilience.',
      ],
      conclusion:
        'Anchor in Constitutional Fraternity, Gandhi’s Talisman, and citizen-centric accountability as the true measure of progress.',
      rubricChecklist: [
        'Remember: actual 250M paper requires TWO essays (Section A + Section B) in 3 hours (~90 min each)?',
        'Included smooth transitions across Social, Economic, Governance, and Ethical angles?',
        'Cited concrete Maharashtra/India illustrations rather than generic slogans?',
      ],
    },
  },
  {
    id: 'gs1-reformers',
    paper: 'Paper 4 · GS-1 (250M · History & Geography)',
    paperType: 'gs',
    marks: 15,
    wordLimit: 250,
    recommendedMin: 11,
    directive: 'Critically examine (समीक्षात्मक परीक्षण करा)',
    questionMr:
      '१९ व्या शतकातील महाराष्ट्रातील सामाजिक सुधारणा चळवळीने जातीव्यवस्था निर्मूलन आणि स्त्री-शिक्षणाचा पाया कसा घातला? महात्मा फुले, गो. ग. आगरकर व राजर्षी शाहू महाराज यांच्या योगदानाच्या संदर्भात परीक्षण करा.',
    questionEn:
      'How did the 19th-century social reform movement in Maharashtra lay the foundation for anti-caste equality and women’s education? Examine with reference to Mahatma Phule, G. G. Agarkar, and Rajarshi Shahu Maharaj.',
    expectedKeywords: ['1848', '1873', 'satyashodhak', '1902', 'shahu', 'agarkar', 'phule', 'फुले', 'सत्यशोधक', 'शाहू'],
    modelStructure: {
      intro:
        'Anchor in 1848–1902 timeline: Maharashtra’s reform movement moved beyond upper-caste revivalism to structural democratization led by Phule, Savitribai Phule, Agarkar, and Shahu Maharaj.',
      bodyPoints: [
        'Education & Women’s Emancipation: Phule’s Bhide Wada school (1848), Balhatya Pratibandhak Griha (1863), Tarabai Shinde’s Stri-Purush Tulana (1882), Agarkar’s rationalist advocacy in Sudharak.',
        'Anti-Caste & Institutional Reform: Satyashodhak Samaj (1873) questioning priestly hegemony; Shahu Maharaj’s 50% reservation (26 July 1902), free/compulsory primary education, and Vedokta assertion.',
        'Limitations / Critical Lens: Reform remained stronger in urban/western pockets initially and faced orthodox backlash, yet created the intellectual base for Dr. Ambedkar’s constitutional movement.',
      ],
      conclusion:
        'Conclude by linking these 19th-century institutional efforts directly to Constitutional values (Articles 14, 15, 17, 21A) and modern Maharashtra’s social capital.',
      rubricChecklist: [
        'Mentioned exact years/institutions (1848 school, 1873 Satyashodhak, 1902 reservation)?',
        'Balanced both women’s education and anti-caste structural change?',
        'Included critical limitation alongside positive legacy within 250 words?',
      ],
    },
  },
  {
    id: 'gs2-pesa-panchayat',
    paper: 'Paper 5 · GS-2 (250M · Polity & Governance)',
    paperType: 'gs',
    marks: 10,
    wordLimit: 150,
    recommendedMin: 7,
    directive: 'Evaluate (मूल्यमापन करा)',
    questionMr:
      'महाराष्ट्रातील अनुसूचित क्षेत्रांमध्ये पेसा (PESA, १९९६) कायद्याच्या अंमलबजावणीमुळे ग्रामसभा सक्षमीकरणात कोणते यश मिळाले आहे आणि अद्याप कोणती आव्हाने शिल्लक आहेत?',
    questionEn:
      'Evaluate the achievements and persisting challenges in empowering Gram Sabhas through the implementation of the PESA Act, 1996 in Maharashtra’s Scheduled Areas.',
    expectedKeywords: ['243m', 'schedule', 'gram sabha', 'minor forest', 'pesa', 'fra', 'ग्रामसभा', 'पेसा', 'वनोपज'],
    modelStructure: {
      intro:
        'Cite Article 243M, 5th Schedule, and Maharashtra’s 13 PESA districts (under the 2014 Maharashtra PESA Rules) empowering tribal Gram Sabhas.',
      bodyPoints: [
        'Achievements: Direct Gram Sabha control over Minor Forest Produce (tendu leaves, bamboo in Gadchiroli/Mendha Lekha), 5% untied Tribal Sub-Plan funds, and mandatory consultation before land acquisition/mining.',
        'Challenges: Capacity gaps in Gram Sabha record-keeping, bureaucratic delays in royalty distribution, conflict with Forest Department norms, and irregular Gram Sabha quorums.',
      ],
      conclusion:
        'Suggest digital PESA accounting, Gram Sabha capacity building via YASHADA/TRTI, and harmonized Forest Rights Act (FRA 2006) convergence.',
      rubricChecklist: [
        'Cited 5th Schedule / Maharashtra PESA Rules 2014 / Minor Forest Produce?',
        'Covered both successes (e.g., Mendha Lekha/Gadchiroli) and administrative bottlenecks?',
        'Provided concrete administrative way forward?',
      ],
    },
  },
  {
    id: 'gs3-climate-watershed',
    paper: 'Paper 6 · GS-3 (250M · Economy & Environment)',
    paperType: 'gs',
    marks: 15,
    wordLimit: 250,
    recommendedMin: 11,
    directive: 'Discuss (चर्चा करा)',
    questionMr:
      'मराठवाडा आणि विदर्भातील वारंवार येणाऱ्या दुष्काळ व अनियमित मान्सूनचा सामना करण्यासाठी विकेंद्रित जलसंधारण आणि पीकपद्धतीतील बदल यांची भूमिका स्पष्ट करा.',
    questionEn:
      'Discuss the role of decentralized watershed management and cropping-pattern diversification in building climate resilience against recurring droughts in Marathwada and Vidarbha.',
    expectedKeywords: ['marathwada', 'vidarbha', 'watershed', 'pocra', 'drip', 'millet', 'मराठवाडा', 'विदर्भ', 'जलसंधारण'],
    modelStructure: {
      intro:
        'Note that ~82% of Maharashtra’s cultivable area is rainfed, leaving Marathwada and Vidarbha’s rain-shadow/assured-rainfall belts vulnerable to dry spells and agrarian distress.',
      bodyPoints: [
        'Decentralized Watersheds: Ridge-to-valley treatment, contour bunds, farm ponds, and community-maintained Jalyukt Shivar / PoCRA (Nanaji Deshmukh Krishi Sanjeevani) interventions replenish shallow aquifers.',
        'Cropping Pattern Shift: Moving away from water-guzzling sugarcane in water-stressed basins toward drought-tolerant pulses (Tur, Gram), millets (Jowar, Bajra), and micro-irrigation (drip/sprinkler).',
        'Institutional Safeguards: Water budgeting at Gram Sabha level, soil moisture sensors, and assured procurement/MSP for pulses and millets.',
      ],
      conclusion:
        'Combine supply-side water harvesting with demand-side crop regulation to achieve sustainable farm incomes.',
      rubricChecklist: [
        'Distinguished supply-side (watershed/PoCRA) vs demand-side (crop shift/micro-irrigation)?',
        'Referenced Marathwada/Vidarbha agro-climatic context?',
        'Mentioned water budgeting and MSP/market linkage?',
      ],
    },
  },
  {
    id: 'gs4-ethics-case',
    paper: 'Paper 7 · GS-4 (250M · Ethics & Case Study)',
    paperType: 'gs',
    marks: 15,
    wordLimit: 250,
    recommendedMin: 12,
    directive: 'Analyze & Decide (विश्लेषण करून निर्णय द्या)',
    questionMr:
      'तुम्ही एका जिल्ह्याचे अतिरिक्त जिल्हाधिकारी आहात. स्थानिक ग्रामस्थांच्या तीव्र विरोधादरम्यान महामार्ग प्रकल्पासाठी भूसंपादनाची प्रक्रिया राबवायची आहे. कंत्राटदार काम वेगाने सुरू करण्यासाठी पोलिसांचा वापर करण्याचा आग्रह धरत आहे. नैतिक मूल्ये आणि प्रशासकीय कार्यक्षमता यांचा समतोल साधून तुम्ही कोणती कार्यवाही कराल?',
    questionEn:
      'You are an Additional District Collector tasked with land acquisition for a highway project facing stiff resistance from local villagers. The contractor insists on using police force to clear the site urgently. How will you balance ethical values and administrative efficiency?',
    expectedKeywords: ['stakeholder', 'empathy', 'transparency', 'compensation', 'dialogue', 'gram sabha', 'संवाद', 'पारदर्शकता', 'भरपाई'],
    modelStructure: {
      intro:
        'Identify stakeholders (villagers, district administration, contractor, public commuters) and core ethical conflict (public infrastructure urgency vs procedural fairness, empathy, and Right to Fair Compensation under RFCTLARR Act 2013).',
      bodyPoints: [
        'Reject Coercion First: Using premature police force erodes public trust and violates proportionality and democratic governance.',
        'Transparent Dialogue & Audit: Verify whether statutory Social Impact Assessment (SIA), fair market compensation, and rehabilitation entitlements were actually disbursed.',
        'Structured Resolution: Hold open Gram Sabha grievance camps with revenue & highway officials, fast-track pending compensation corrections via DBT, and fix clear timelines with the contractor.',
      ],
      conclusion:
        'Sustainable development requires procedural justice and compassionate communication, not forceful compliance.',
      rubricChecklist: [
        'Identified stakeholders and ethical values (empathy, rule of law, transparency)?',
        'Explicitly rejected premature force while still ensuring project accountability?',
        'Outlined actionable step-by-step administrative plan?',
      ],
    },
  },
];

const DRAFT_KEY = 'signresize_mpsc_mains_drafts_v1';
const EVAL_KEY = 'signresize_mpsc_mains_evals_v1';

export const RajyasevaMainsPractice: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(MAINS_PROMPTS[0].id);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [evalHistory, setEvalHistory] = useState<MainsEvalEntry[]>([]);
  const [showModel, setShowModel] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(MAINS_PROMPTS[0].recommendedMin * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [selfIntro, setSelfIntro] = useState<number>(3);
  const [selfBody, setSelfBody] = useState<number>(6);
  const [selfConclusion, setSelfConclusion] = useState<number>(2);
  const [selfPresentation, setSelfPresentation] = useState<number>(2);

  const active = MAINS_PROMPTS.find((p) => p.id === selectedId) || MAINS_PROMPTS[0];
  const text = drafts[active.id] || '';
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  // Word-boundary-safe keyword matching so short ASCII tokens (e.g. "fra") never match substrings like "infrastructure"
  const matchKeyword = (keyword: string): boolean => {
    const trimmed = keyword.trim();
    if (!trimmed) return false;
    if (/^[a-z0-9\s./-]+$/i.test(trimmed)) {
      const escaped = trimmed.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`, 'i').test(text);
    }
    return text.toLowerCase().includes(trimmed.toLowerCase());
  };
  const matchedKeywords = active.expectedKeywords.filter(matchKeyword);
  const missingKeywords = active.expectedKeywords.filter((kw) => !matchKeyword(kw));
  const keywordPct =
    active.expectedKeywords.length > 0
      ? Math.round((matchedKeywords.length / active.expectedKeywords.length) * 100)
      : 0;

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') setDrafts(parsed);
      }
      const rawEval = window.localStorage.getItem(EVAL_KEY);
      if (rawEval) {
        const parsedEval = JSON.parse(rawEval);
        if (Array.isArray(parsedEval)) setEvalHistory(parsedEval);
      }
    } catch {}
  }, []);

  useEffect(() => {
    setShowModel(false);
    setTimerRunning(false);
    setSecondsLeft(active.recommendedMin * 60);
  }, [active.id]);

  useEffect(() => {
    if (!timerRunning) return;
    const t = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [timerRunning]);

  const updateDraft = (val: string) => {
    setDrafts((prev) => {
      const next = { ...prev, [active.id]: val };
      try {
        window.localStorage.setItem(DRAFT_KEY, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  // Scale 0-20 rubric to active question marks
  const rawRubricOutOf20 = selfIntro + selfBody + selfConclusion + selfPresentation;
  const scaledSelfScore = Number(((rawRubricOutOf20 / 20) * active.marks).toFixed(1));

  const saveEvaluation = () => {
    const entry: MainsEvalEntry = {
      promptId: active.id,
      paper: active.paper,
      score: scaledSelfScore,
      maxMarks: active.marks,
      wordCount,
      keywordPct,
      savedAt: Date.now(),
    };
    const next = [entry, ...evalHistory].slice(0, 20);
    setEvalHistory(next);
    try {
      window.localStorage.setItem(EVAL_KEY, JSON.stringify(next));
    } catch {}
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  return (
    <section
      id="mains-practice"
      className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-center dark:border-slate-800">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-[11px] font-bold text-purple-800 dark:bg-purple-950 dark:text-purple-300">
            ✍️ Complete 7-Paper Descriptive Mains Studio (Subject to Detailed 2027 MPSC Circular)
          </span>
          <h2 className="mt-2 text-xl font-black text-slate-900 dark:text-white">
            राज्यसेवा मुख्य परीक्षा ७-पेपर उत्तरलेखन व स्व-मूल्यमापन · Mains Answer Writing &amp; Evaluation
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Covers all 7 descriptive papers: Marathi Qualifying (300M, 25%), English Qualifying (300M, 25%), Two-Essay Paper (250M), and GS 1–4 (250M each) with keyword coverage detection and self-assessment scoring.
          </p>
        </div>
      </div>

      {/* 7-Paper Structure Bar */}
      <div className="mt-4 grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-2 lg:grid-cols-4">
        {SEVEN_PAPER_OVERVIEW.map((p) => (
          <div
            key={p.name}
            className="rounded-xl border border-purple-200/70 bg-purple-50/40 p-3 dark:border-purple-900/40 dark:bg-purple-950/20"
          >
            <div className="font-bold text-slate-900 dark:text-white">{p.name}</div>
            <div className="mt-0.5 font-black text-purple-700 dark:text-purple-300">{p.marks}</div>
            <div className="text-[11px] text-slate-500">{p.note}</div>
          </div>
        ))}
      </div>

      {/* Prompt Selector */}
      <div className="mt-5 flex flex-wrap gap-2">
        {MAINS_PROMPTS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setSelectedId(p.id)}
            className={`rounded-xl border px-3 py-2 text-left text-xs font-bold transition ${
              p.id === active.id
                ? 'border-purple-600 bg-purple-600 text-white shadow'
                : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <div>{p.paper}</div>
            <div className="text-[10px] font-normal opacity-85">
              {p.paperType === 'qualifying' ? '25% Qualifying Drill' : `${p.marks} Marks`} · {p.wordLimit} Words
            </div>
          </button>
        ))}
      </div>

      {/* Active Prompt Workspace */}
      <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-purple-100 px-2.5 py-1 font-bold text-purple-900 dark:bg-purple-950 dark:text-purple-200">
              {active.marks} Marks · {active.wordLimit} Words
            </span>
            <span className="rounded-md bg-slate-200 px-2.5 py-1 font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {active.directive}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-slate-900 px-3 py-1 font-mono text-xs font-black text-amber-300">
              ⏱️ {formattedTime}
            </span>
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              className="rounded-lg bg-purple-600 px-3 py-1 text-xs font-bold text-white hover:bg-purple-700"
            >
              {timerRunning ? 'Pause' : 'Start Timer'}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(active.recommendedMin * 60);
              }}
              className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              Reset
            </button>
          </div>
        </div>

        <p className="mt-3 whitespace-pre-line text-sm font-bold leading-relaxed text-slate-900 dark:text-white">
          {active.questionMr}
        </p>
        <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {active.questionEn}
        </p>

        <div className="mt-4">
          <label
            htmlFor="mains-answer-draft"
            className="mb-1.5 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-slate-500"
          >
            <span>Write in Marathi or English (auto-saved locally in browser)</span>
            <div className="flex items-center gap-3">
              <span className="font-bold text-sky-700 dark:text-sky-400">
                Keyword Coverage: {matchedKeywords.length}/{active.expectedKeywords.length} ({keywordPct}%)
              </span>
              <span
                className={`font-bold ${
                  wordCount > active.wordLimit
                    ? 'text-rose-600'
                    : wordCount >= Math.floor(active.wordLimit * 0.8)
                      ? 'text-emerald-600'
                      : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Words: {wordCount} / {active.wordLimit}
              </span>
            </div>
          </label>
          <textarea
            id="mains-answer-draft"
            name="mains-answer-draft"
            value={text}
            onChange={(e) => updateDraft(e.target.value)}
            rows={8}
            placeholder="प्रस्तावना (Introduction) → मुख्य मुद्दे (Body with Articles/Data/Examples) → निष्कर्ष (Way Forward)..."
            className="w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm leading-relaxed text-slate-900 focus:border-purple-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowModel((m) => !m)}
            className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-purple-700 dark:bg-slate-700"
          >
            {showModel ? 'Hide Model Answer & Evaluation ▲' : '📖 Model Answer, Keyword Check & Self-Evaluation ▼'}
          </button>
          {text && (
            <button
              type="button"
              onClick={() => updateDraft('')}
              className="rounded-lg px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30"
            >
              Clear Draft
            </button>
          )}
        </div>

        {showModel && (
          <div className="mt-4 space-y-4 rounded-xl border border-purple-200 bg-white p-4 text-xs leading-relaxed dark:border-purple-900/40 dark:bg-slate-900">
            <div>
              <span className="font-extrabold text-purple-800 dark:text-purple-300">1. Introduction: </span>
              <span className="text-slate-700 dark:text-slate-300">{active.modelStructure.intro}</span>
            </div>
            <div>
              <div className="font-extrabold text-purple-800 dark:text-purple-300">2. Key Body Dimensions:</div>
              <ul className="mt-1 list-inside list-disc space-y-1 text-slate-700 dark:text-slate-300">
                {active.modelStructure.bodyPoints.map((pt, i) => (
                  <li key={i}>{pt}</li>
                ))}
              </ul>
            </div>
            <div>
              <span className="font-extrabold text-purple-800 dark:text-purple-300">3. Conclusion / Way Forward: </span>
              <span className="text-slate-700 dark:text-slate-300">{active.modelStructure.conclusion}</span>
            </div>

            {/* Live Keyword Detector */}
            <div className="rounded-lg border border-sky-200 bg-sky-50/70 p-3 dark:border-sky-900/40 dark:bg-sky-950/20">
              <div className="font-extrabold text-sky-900 dark:text-sky-300">
                🔑 Automatic Keyword Coverage ({matchedKeywords.length}/{active.expectedKeywords.length})
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {matchedKeywords.map((kw) => (
                  <span key={kw} className="rounded bg-emerald-100 px-2 py-0.5 font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                    ✓ {kw}
                  </span>
                ))}
                {missingKeywords.map((kw) => (
                  <span key={kw} className="rounded bg-slate-200 px-2 py-0.5 text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                    ○ {kw}
                  </span>
                ))}
              </div>
            </div>

            {/* Structured Self-Assessment Rubric */}
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3.5 dark:border-emerald-900/40 dark:bg-emerald-950/20">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-extrabold text-emerald-900 dark:text-emerald-300">
                  ✅ Self-Assessment Evaluation Rubric (Score: {scaledSelfScore} / {active.marks}
                  {active.paperType === 'qualifying'
                    ? ' · Qualifying threshold 25%'
                    : active.paperType === 'essay'
                      ? ' · Merit Essay'
                      : ' · Merit GS'}
                  )
                </div>
                <button
                  type="button"
                  onClick={saveEvaluation}
                  className="rounded-lg bg-emerald-600 px-3 py-1.5 text-[11px] font-bold text-white hover:bg-emerald-700"
                >
                  Save Self-Evaluation
                </button>
              </div>
              <ul className="mt-1.5 list-inside list-disc space-y-1 text-emerald-900/90 dark:text-emerald-200">
                {active.modelStructure.rubricChecklist.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>

              <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <label htmlFor="mains-rubric-intro" className="text-[11px] font-semibold">
                  {active.paperType === 'qualifying' ? 'Grammar & Opening (0–4)' : 'Intro (0–4)'}: <strong>{selfIntro}</strong>
                  <input id="mains-rubric-intro" type="range" min={0} max={4} value={selfIntro} onChange={(e) => setSelfIntro(Number(e.target.value))} className="mt-1 w-full" />
                </label>
                <label htmlFor="mains-rubric-body" className="text-[11px] font-semibold">
                  {active.paperType === 'qualifying' ? 'Clarity & Precision (0–8)' : active.paperType === 'essay' ? 'Multi-Dimensional Flow (0–8)' : 'Body & Data (0–8)'}: <strong>{selfBody}</strong>
                  <input id="mains-rubric-body" type="range" min={0} max={8} value={selfBody} onChange={(e) => setSelfBody(Number(e.target.value))} className="mt-1 w-full" />
                </label>
                <label htmlFor="mains-rubric-conclusion" className="text-[11px] font-semibold">
                  {active.paperType === 'qualifying' ? 'Formal Wrap-Up (0–4)' : 'Conclusion (0–4)'}: <strong>{selfConclusion}</strong>
                  <input id="mains-rubric-conclusion" type="range" min={0} max={4} value={selfConclusion} onChange={(e) => setSelfConclusion(Number(e.target.value))} className="mt-1 w-full" />
                </label>
                <label htmlFor="mains-rubric-presentation" className="text-[11px] font-semibold">
                  {active.paperType === 'qualifying' ? 'Language Purity (0–4)' : 'Presentation (0–4)'}: <strong>{selfPresentation}</strong>
                  <input id="mains-rubric-presentation" type="range" min={0} max={4} value={selfPresentation} onChange={(e) => setSelfPresentation(Number(e.target.value))} className="mt-1 w-full" />
                </label>
              </div>
            </div>

            {evalHistory.length > 0 && (
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-800/40">
                <div className="font-bold text-slate-800 dark:text-slate-200">
                  📈 Mains Evaluation Improvement History ({evalHistory.length})
                </div>
                <div className="mt-2 space-y-1 text-[11px]">
                  {evalHistory.slice(0, 5).map((e, i) => (
                    <div key={`${e.promptId}-${e.savedAt}-${i}`} className="flex flex-wrap justify-between gap-2 border-b border-slate-200/70 pb-1 last:border-0 dark:border-slate-700">
                      <span className="font-semibold">{e.paper}</span>
                      <span>
                        <strong>{e.score}/{e.maxMarks}</strong> · {e.wordCount} words · {e.keywordPct}% keywords
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
