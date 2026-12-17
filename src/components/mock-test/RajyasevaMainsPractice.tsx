import React, { useState, useEffect } from 'react';

interface MainsPrompt {
  id: string;
  paper: string;
  marks: number;
  wordLimit: number;
  recommendedMin: number;
  directive: string;
  questionMr: string;
  questionEn: string;
  modelStructure: {
    intro: string;
    bodyPoints: string[];
    conclusion: string;
    rubricChecklist: string[];
  };
}

const MAINS_PROMPTS: MainsPrompt[] = [
  {
    id: 'gs1-reformers',
    paper: 'GS Paper 1 · History & Society',
    marks: 15,
    wordLimit: 250,
    recommendedMin: 11,
    directive: 'Critically examine (समीक्षात्मक परीक्षण करा)',
    questionMr:
      '१९ व्या शतकातील महाराष्ट्रातील सामाजिक सुधारणा चळवळीने जातीव्यवस्था निर्मूलन आणि स्त्री-शिक्षणाचा पाया कसा घातला? महात्मा फुले, गो. ग. आगरकर व राजर्षी शाहू महाराज यांच्या योगदानाच्या संदर्भात परीक्षण करा.',
    questionEn:
      'How did the 19th-century social reform movement in Maharashtra lay the foundation for anti-caste equality and women’s education? Examine with reference to Mahatma Phule, G. G. Agarkar, and Rajarshi Shahu Maharaj.',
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
    paper: 'GS Paper 2 · Polity & Governance',
    marks: 10,
    wordLimit: 150,
    recommendedMin: 7,
    directive: 'Evaluate (मूल्यमापन करा)',
    questionMr:
      'महाराष्ट्रातील अनुसूचित क्षेत्रांमध्ये पेसा (PESA, १९९६) कायद्याच्या अंमलबजावणीमुळे ग्रामसभा सक्षमीकरणात कोणते यश मिळाले आहे आणि अद्याप कोणती आव्हाने शिल्लक आहेत?',
    questionEn:
      'Evaluate the achievements and persisting challenges in empowering Gram Sabhas through the implementation of the PESA Act, 1996 in Maharashtra’s Scheduled Areas.',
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
    paper: 'GS Paper 3 · Economy & Environment',
    marks: 15,
    wordLimit: 250,
    recommendedMin: 11,
    directive: 'Discuss (चर्चा करा)',
    questionMr:
      'मराठवाडा आणि विदर्भातील वारंवार येणाऱ्या दुष्काळ व अनियमित मान्सूनचा सामना करण्यासाठी विकेंद्रित जलसंधारण आणि पीकपद्धतीतील बदल यांची भूमिका स्पष्ट करा.',
    questionEn:
      'Discuss the role of decentralized watershed management and cropping-pattern diversification in building climate resilience against recurring droughts in Marathwada and Vidarbha.',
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
    paper: 'GS Paper 4 · Ethics & Case Study',
    marks: 15,
    wordLimit: 250,
    recommendedMin: 12,
    directive: 'Analyze & Decide (विश्लेषण करून निर्णय द्या)',
    questionMr:
      'तुम्ही एका जिल्ह्याचे अतिरिक्त जिल्हाधिकारी आहात. स्थानिक ग्रामस्थांच्या तीव्र विरोधादरम्यान महामार्ग प्रकल्पासाठी भूसंपादनाची प्रक्रिया राबवायची आहे. कंत्राटदार काम वेगाने सुरू करण्यासाठी पोलिसांचा वापर करण्याचा आग्रह धरत आहे. नैतिक मूल्ये आणि प्रशासकीय कार्यक्षमता यांचा समतोल साधून तुम्ही कोणती कार्यवाही कराल?',
    questionEn:
      'You are an Additional District Collector tasked with land acquisition for a highway project facing stiff resistance from local villagers. The contractor insists on using police force to clear the site urgently. How will you balance ethical values and administrative efficiency?',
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
  {
    id: 'essay-ai-governance',
    paper: 'Essay Paper · निबंध लेखन',
    marks: 25,
    wordLimit: 500,
    recommendedMin: 25,
    directive: 'Reflective Essay (चिंतनात्मक निबंध)',
    questionMr:
      '“कृत्रिम बुद्धिमत्ता (AI) आणि कल्याणकारी प्रशासन: कार्यक्षमतेच्या शर्यतीत मानवी संवेदनशीलता हरवता कामा नये.” — या विषयावर विश्लेषणात्मक निबंध लिहा.',
    questionEn:
      '“Artificial Intelligence and Welfare Governance: Human Empathy Must Not Be Lost in the Race for Efficiency.” — Write an analytical essay.',
    modelStructure: {
      intro:
        'Open with a relatable public-service anecdote (e.g., an elderly beneficiary excluded by biometric/algorithmic mismatch) and state the central thesis: AI must augment—never replace—constitutional compassion.',
      bodyPoints: [
        'Promise of AI in Governance: Crop-yield advisories (MahaAgri-AI), healthcare triage, faster grievance routing, and fraud detection.',
        'Risks of Blind Automation: Algorithmic bias, digital divide in rural/tribal pockets, lack of explainability, and exclusion errors in welfare DBT.',
        'Ethical Guardrails: Human-in-the-loop review, grievance appeal counters (offline + online), IndiaAI indigenous language models (Marathi access), and algorithmic social audits.',
      ],
      conclusion:
        'Anchor in Gandhi’s Talisman and constitutional fraternity: technology is only as humane as the accountability mechanisms built around it.',
      rubricChecklist: [
        'Engaging hook + clear multi-dimensional flow (Social, Economic, Ethical, Governance)?',
        'Included Maharashtra/India governance examples?',
        'Balanced optimistic adoption with citizen-centric safeguards?',
      ],
    },
  },
];

const DRAFT_KEY = 'signresize_mpsc_mains_drafts_v1';

export const RajyasevaMainsPractice: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(MAINS_PROMPTS[0].id);
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [showModel, setShowModel] = useState<boolean>(false);
  const [secondsLeft, setSecondsLeft] = useState<number>(MAINS_PROMPTS[0].recommendedMin * 60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  const active = MAINS_PROMPTS.find((p) => p.id === selectedId) || MAINS_PROMPTS[0];
  const text = drafts[active.id] || '';
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') setDrafts(parsed);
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
            ✍️ Rajyaseva Descriptive Mains Practice (GS 1–4 &amp; Essay)
          </span>
          <h2 className="mt-2 text-xl font-black text-slate-900 dark:text-white">
            राज्यसेवा मुख्य परीक्षा उत्तरलेखन सराव · Descriptive Answer-Writing Studio
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Practice MPSC’s descriptive Mains pattern with timed prompts (150/250/500 words), live word-limit tracking, local draft auto-save, and structured model answer outlines.
          </p>
        </div>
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
              {p.marks} Marks · {p.wordLimit} Words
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
              Directive: {active.directive}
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

        <p className="mt-3 text-sm font-bold leading-relaxed text-slate-900 dark:text-white">
          {active.questionMr}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {active.questionEn}
        </p>

        <div className="mt-4">
          <div className="mb-1.5 flex items-center justify-between text-[11px] font-semibold text-slate-500">
            <span>Write in Marathi or English (auto-saved locally in browser)</span>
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
          <textarea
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
            {showModel ? 'Hide Model Answer Outline ▲' : '📖 View Model Structure & Evaluation Rubric ▼'}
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
          <div className="mt-4 space-y-3 rounded-xl border border-purple-200 bg-white p-4 text-xs leading-relaxed dark:border-purple-900/40 dark:bg-slate-900">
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
            <div className="rounded-lg bg-emerald-50 p-3 dark:bg-emerald-950/30">
              <div className="font-extrabold text-emerald-900 dark:text-emerald-300">
                ✅ Self-Evaluation Checklist:
              </div>
              <ul className="mt-1 list-inside list-disc space-y-1 text-emerald-900/90 dark:text-emerald-200">
                {active.modelStructure.rubricChecklist.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
