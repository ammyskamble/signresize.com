import React, { useState } from 'react';

interface CaBrief {
  id: string;
  category:
    | 'Maharashtra Governance'
    | 'Schemes & Budget'
    | 'Polity & Judiciary'
    | 'Economy & Committees'
    | 'Environment & Heritage'
    | 'Sci-Tech & Space';
  date: string;
  source: string;
  titleMr: string;
  titleEn: string;
  summary: string;
  examPoints: string[];
}

const CA_BRIEFS: CaBrief[] = [
  {
    id: 'ca-paper-leak-bill',
    category: 'Maharashtra Governance',
    date: '10 Dec 2026 (Status checked 18 Dec 2026)',
    source: 'Maharashtra Legislature / The Indian Express',
    titleMr: 'महाराष्ट्र स्पर्धा परीक्षा (अनुचित प्रकारांना प्रतिबंध) सुधारणा विधेयक, २०२६',
    titleEn: 'Maharashtra Competitive Examination (Prevention of Unfair Means) Amendment Bill, 2026',
    summary:
      'Passed unanimously by the Maharashtra Legislative Assembly on 10 December 2026 during the Nagpur Winter Session; pending Legislative Council approval as of 18 December 2026.',
    examPoints: [
      'Organised paper-leak syndicates: 7–10 years jail + minimum ₹10 crore fine; individual offenders up to ₹50 lakh.',
      'Drafted following V. Radha Committee recommendations; mandates Addl. SP/DCP-level probe and STF completion within 2 months.',
      'Covers movable, immovable, and digital/virtual asset seizure.',
    ],
  },
  {
    id: 'ca-vadhavan-samruddhi',
    category: 'Schemes & Budget',
    date: 'Dec 2026 Revision',
    source: 'MahaDGIPR / PIB / Economic Survey of Maharashtra',
    titleMr: 'महाराष्ट्राचे प्रमुख पायाभूत प्रकल्प व कल्याणकारी योजना',
    titleEn: 'Maharashtra Flagship Infrastructure & Welfare Schemes',
    summary:
      'Core state-budget & economic survey takeaways frequently tested in Rajyaseva Prelims GS-1 and Mains GS-3.',
    examPoints: [
      'Vadhavan Port (Palghar): India’s 13th major deep-draft greenfield port (JNPA 74% + Maharashtra Maritime Board 26%).',
      'Samruddhi Mahamarg (701 km): Nagpur to Amane (Thane) across 10 districts.',
      'Namo Shetkari Mahasanman Nidhi: ₹6,000/yr state top-up over PM-KISAN’s ₹6,000/yr (₹12,000 total); Majhi Ladki Bahin: ₹1,500/month DBT.',
    ],
  },
  {
    id: 'ca-maratha-forts-classical',
    category: 'Environment & Heritage',
    date: 'Dec 2026 Revision',
    source: 'Ministry of Culture / UNESCO / PIB',
    titleMr: 'अभिजात मराठी भाषा व ‘मराठा लष्करी भूप्रदेश’ जागतिक वारसा',
    titleEn: 'Classical Marathi Status & Maratha Military Landscapes',
    summary:
      'High-yield cultural & environmental conservation updates for Maharashtra History, Art & Culture, and Ramsar/ESA questions.',
    examPoints: [
      'Marathi granted Classical Language status (Oct 2024) alongside Pali, Prakrit, Assamese, Bengali — total Classical Languages now 11.',
      'Maratha Military Landscapes nomination features 11 forts in Maharashtra (Raigad, Rajgad, Shivneri, Pratapgad, Sindhudurg, etc.) + Gingee (TN).',
      'Maharashtra Ramsar Wetlands: Nandur Madhmeshwar, Lonar Lake, and Thane Creek Flamingo Sanctuary.',
    ],
  },
  {
    id: 'ca-16fc-economy',
    category: 'Economy & Committees',
    date: 'Dec 2026 Revision',
    source: 'Ministry of Finance / RBI / NITI Aayog',
    titleMr: '१६ वा वित्त आयोग व प्रमुख आर्थिक समित्या',
    titleEn: '16th Finance Commission (2026–31) & Maharashtra Committees',
    summary:
      'Key constitutional finance and state regional-balance panels essential for Prelims & Mains GS-2/GS-3.',
    examPoints: [
      '16th Finance Commission (2026–31 award period) chaired by Dr. Arvind Panagariya.',
      'Maharashtra Regional Backlog Panels: V. M. Dandekar Committee (1984) and Vijay Kelkar High-Level Committee (2013).',
      'Maharashtra remains India’s largest GSDP contributor with Services holding the highest sectoral share.',
    ],
  },
  {
    id: 'ca-criminal-laws-sc',
    category: 'Polity & Judiciary',
    date: 'Dec 2026 Revision',
    source: 'PRS India / Supreme Court / Gazette of India',
    titleMr: 'नवीन फौजदारी कायदे (BNS/BNSS/BSA) व घटनापीठ निर्णय',
    titleEn: 'New Criminal Laws & Landmark Constitutional Updates',
    summary:
      'Essential legal & constitutional developments for Polity Paper 1 and Mains GS-2.',
    examPoints: [
      'From 1 July 2024: BNS replaced IPC (1860), BNSS replaced CrPC (1973), BSA replaced Indian Evidence Act (1872).',
      '106th Constitutional Amendment (Nari Shakti Vandan): 33% reservation for women in Lok Sabha & State Assemblies (post delimitation).',
      'Electoral Bonds struck down by 5-judge SC bench (Feb 2024) for violating Right to Information under Art. 19(1)(a).',
    ],
  },
  {
    id: 'ca-isro-indiaai',
    category: 'Sci-Tech & Space',
    date: 'Dec 2026 Revision',
    source: 'ISRO / MeitY / MNRE',
    titleMr: 'इस्रो SPADEX, आदित्य-L1 आणि IndiaAI अभियान',
    titleEn: 'ISRO SPADEX, Aditya-L1 & IndiaAI Mission',
    summary:
      'High-probability Science & Tech current affairs notes.',
    examPoints: [
      'SPADEX (Space Docking Experiment): autonomous in-orbit rendezvous & docking for Bharatiya Antariksha Station.',
      'Aditya-L1: halo orbit around Sun–Earth L1 point (~1.5 million km); National Space Day observed on 23 August.',
      'IndiaAI Mission (₹10,371.92 cr): sovereign GPU compute, Indian-language datasets (AIKosh), and National Green Hydrogen Mission (5 MMT by 2030).',
    ],
  },
];

const CATEGORIES = [
  'All',
  'Maharashtra Governance',
  'Schemes & Budget',
  'Polity & Judiciary',
  'Economy & Committees',
  'Environment & Heritage',
  'Sci-Tech & Space',
] as const;

export const RajyasevaCurrentAffairsCentre: React.FC = () => {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>('All');

  const visible = cat === 'All' ? CA_BRIEFS : CA_BRIEFS.filter((b) => b.category === cat);

  const downloadNotes = () => {
    const lines = [
      'SignResize MPSC Rajyaseva — Maharashtra & National Current Affairs Revision Sheet',
      'Last Updated: 18 December 2026 | Sources: PIB, MahaDGIPR, PRS India, Economic Survey of Maharashtra',
      '========================================================================',
      '',
      ...CA_BRIEFS.flatMap((b) => [
        `[${b.category}] ${b.titleEn}`,
        `मराठी: ${b.titleMr}`,
        `Source: ${b.source} | Date: ${b.date}`,
        `Summary: ${b.summary}`,
        ...b.examPoints.map((p) => `  - ${p}`),
        '',
      ]),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mpsc-rajyaseva-current-affairs-notes-dec-2026.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="daily-ca"
      className="mt-12 rounded-3xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8 dark:border-emerald-900/50 dark:bg-slate-900"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-center dark:border-slate-800">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
            <span className="rounded-full bg-emerald-600 px-3 py-1 text-white">
              📰 Maharashtra Current Affairs Centre
            </span>
            <span className="rounded-full bg-emerald-100 px-3 py-1 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
              Last Updated: 18 Dec 2026
            </span>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
              Sources: PIB · MahaDGIPR · PRS · ESM
            </span>
          </div>
          <h2 className="mt-2 text-xl font-black text-slate-900 dark:text-white">
            महाराष्ट्र व राष्ट्रीय चालू घडामोडी केंद्र · Current Affairs Notes, Quizzes &amp; Archive
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Topic-categorized revision briefs (Maharashtra Bills, Budget/ESM, Committees, Schemes, Sci-Tech), downloadable revision sheet, and timed current affairs quizzes.
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap gap-2">
          <a
            href="/mock-test/mpsc-rajyaseva/daily-current-affairs-quiz/"
            className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-emerald-700"
          >
            Take 15-Q CA Quiz →
          </a>
          <button
            type="button"
            onClick={downloadNotes}
            className="inline-flex items-center justify-center rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-xs font-bold text-emerald-900 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200"
          >
            ⬇ Download Notes (.txt)
          </button>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mt-4 flex flex-wrap gap-1.5">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              cat === c
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Curated CA Revision Briefs */}
      <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
        {visible.map((b) => (
          <article
            key={b.id}
            className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 text-xs dark:border-slate-800 dark:bg-slate-800/40"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-bold">
              <span className="rounded bg-emerald-100 px-2 py-0.5 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
                {b.category}
              </span>
              <span className="text-slate-500">{b.date}</span>
            </div>
            <h3 className="mt-2 text-sm font-extrabold text-slate-900 dark:text-white">
              {b.titleMr}
            </h3>
            <p className="text-[11px] font-semibold text-slate-500">{b.titleEn}</p>
            <p className="mt-2 leading-relaxed text-slate-700 dark:text-slate-300">{b.summary}</p>
            <ul className="mt-2 list-inside list-disc space-y-1 text-slate-600 dark:text-slate-400">
              {b.examPoints.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
            <div className="mt-2.5 text-[10px] font-semibold text-slate-400">
              Source: {b.source}
            </div>
          </article>
        ))}
      </div>

      {/* Quiz Archive Bar */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
        <div className="text-xs font-extrabold text-slate-900 dark:text-white">
          📚 Current Affairs Quiz Archive (Updated 18 Dec 2026)
        </div>
        <div className="mt-2.5 grid grid-cols-1 gap-2.5 text-xs sm:grid-cols-3">
          <a
            href="/mock-test/mpsc-rajyaseva/daily-current-affairs-quiz/"
            className="flex items-center justify-between rounded-xl border border-emerald-200 bg-white px-3.5 py-2.5 font-bold text-emerald-800 hover:border-emerald-400 dark:border-emerald-900/50 dark:bg-slate-900 dark:text-emerald-300"
          >
            <span>Daily CA Quick Quiz (15 Qs)</span>
            <span>Dec 2026 →</span>
          </a>
          <a
            href="/mock-test/mpsc-rajyaseva/current-affairs-sectional-test/"
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-bold text-slate-800 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <span>Full CA Sectional (25 Qs)</span>
            <span>Practice →</span>
          </a>
          <a
            href="/mock-test/mpsc-rajyaseva/gs-paper-1-mock-test-2/"
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 font-bold text-slate-800 hover:border-amber-400 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
          >
            <span>GS-1 Mock 2 (2025–26 CA)</span>
            <span>Launch →</span>
          </a>
        </div>
      </div>
    </section>
  );
};
