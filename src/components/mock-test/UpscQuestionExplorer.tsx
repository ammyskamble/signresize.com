import React, { useState, useEffect, useMemo } from 'react';
import type { Question } from '../../types/mockTest';
import {
  getBookmarks,
  saveBookmarkSnapshot,
  removeBookmarkById,
} from '../../utils/mockTestStorage';

export interface UpscExplorerItem extends Question {
  paperType: 'GS-1' | 'CSAT';
}

const SECTION_LABELS: Record<string, string> = {
  history: 'History & Culture',
  geography: 'Geography',
  polity: 'Polity & Governance',
  economy: 'Economy',
  environment: 'Environment & Ecology',
  science: 'Science & Tech',
  current: 'Current Affairs & IR',
  comprehension: 'CSAT: Comprehension',
  quant: 'CSAT: Quant & DI',
  reasoning: 'CSAT: Reasoning',
};

const OFFICIAL_PYQ_YEARS = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016, 2015, 2014];

export const UpscQuestionExplorer: React.FC<{ examId?: string }> = ({
  examId = 'upsc-prelims',
}) => {
  const [loadedQuestions, setLoadedQuestions] = useState<UpscExplorerItem[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<boolean>(false);
  const [paperFilter, setPaperFilter] = useState<'ALL' | 'GS-1' | 'CSAT'>('ALL');
  const [subjectFilter, setSubjectFilter] = useState<string>('ALL');
  const [difficultyFilter, setDifficultyFilter] = useState<'ALL' | 'easy' | 'moderate' | 'hard'>('ALL');
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [visibleLimit, setVisibleLimit] = useState<number>(6);
  const [bookmarkIds, setBookmarkIds] = useState<string[]>([]);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setLoadError(false);
    Promise.all([
      import('../../data/mock-tests/upsc-prelims-gs1-mock-1.json'),
      import('../../data/mock-tests/upsc-prelims-gs1-mock-2.json'),
      import('../../data/mock-tests/upsc-prelims-pyq-pattern-mock.json'),
      import('../../data/mock-tests/upsc-prelims-polity-sectional.json'),
      import('../../data/mock-tests/upsc-prelims-economy-sectional.json'),
      import('../../data/mock-tests/upsc-prelims-environment-sectional.json'),
      import('../../data/mock-tests/upsc-prelims-csat-full-mock-1.json'),
      import('../../data/mock-tests/upsc-prelims-csat-mock-1.json'),
    ])
      .then(([gs1, gs2, pyq, pol, eco, env, csatFull, csatMini]) => {
        if (cancelled) return;
        const map = new Map<string, UpscExplorerItem>();
        const addBatch = (mod: any, paperType: 'GS-1' | 'CSAT') => {
          const qs = (mod?.default?.questions || mod?.questions || []) as Question[];
          for (const q of qs) {
            if (!map.has(q.id)) map.set(q.id, { ...q, paperType });
          }
        };
        addBatch(gs1, 'GS-1');
        addBatch(gs2, 'GS-1');
        addBatch(pyq, 'GS-1');
        addBatch(pol, 'GS-1');
        addBatch(eco, 'GS-1');
        addBatch(env, 'GS-1');
        addBatch(csatFull, 'CSAT');
        addBatch(csatMini, 'CSAT');
        setLoadedQuestions(Array.from(map.values()));
        setIsLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setLoadError(true);
          setIsLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const sync = () => setBookmarkIds(getBookmarks(examId));
    sync();
    window.addEventListener('signresize:bookmark-sync', sync);
    return () => window.removeEventListener('signresize:bookmark-sync', sync);
  }, [examId]);

  const filtered = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return loadedQuestions.filter((q) => {
      if (paperFilter !== 'ALL' && q.paperType !== paperFilter) return false;
      if (subjectFilter !== 'ALL' && q.section !== subjectFilter) return false;
      if (difficultyFilter !== 'ALL' && q.difficulty !== difficultyFilter) return false;
      if (query) {
        const hay = `${q.text.en} ${q.text.hi} ${q.topicName?.en || ''} ${q.section}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
  }, [loadedQuestions, paperFilter, subjectFilter, difficultyFilter, searchQuery]);

  const visible = filtered.slice(0, visibleLimit);

  const toggleBookmark = (q: UpscExplorerItem) => {
    if (bookmarkIds.includes(q.id)) {
      removeBookmarkById(examId, q.id);
    } else {
      saveBookmarkSnapshot(examId, q);
    }
    setBookmarkIds(getBookmarks(examId));
  };

  return (
    <section
      id="pyq-explorer"
      className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-center dark:border-slate-800">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
            🔎 Question Bank Explorer &amp; Official PYQ Archive (2014–2026)
          </span>
          <h2 className="mt-2 text-xl font-black text-slate-900 dark:text-white">
            Explore All {loadedQuestions.length || 475} Questions + Official UPSC Past Papers
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Filter our <strong>original bilingual practice bank</strong> (375 GS + 100 CSAT) by paper, subject, difficulty, or keyword. Verbatim official UPSC PYQs (2014–2026) are linked separately below from <strong>upsc.gov.in</strong> so original practice questions are never confused with official past papers.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs font-bold dark:border-slate-700 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`rounded-lg px-3 py-1.5 transition ${lang === 'en' ? 'bg-violet-600 text-white' : 'text-slate-600 dark:text-slate-300'}`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => setLang('hi')}
            className={`rounded-lg px-3 py-1.5 transition ${lang === 'hi' ? 'bg-violet-600 text-white' : 'text-slate-600 dark:text-slate-300'}`}
          >
            हिंदी
          </button>
        </div>
      </div>

      {/* Official UPSC PYQ Reference Strip (2014–2026) */}
      <div className="mt-5 rounded-2xl border border-sky-200 bg-sky-50/70 p-4 text-xs dark:border-sky-900/50 dark:bg-sky-950/20">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-extrabold text-sky-950 dark:text-sky-200">
            📄 Official UPSC Civil Services Prelims Question Papers (2014–2026)
          </div>
          <a
            href="https://www.upsc.gov.in/exam-documents/question-papers/"
            target="_blank"
            rel="noopener nofollow"
            className="font-bold text-sky-700 underline hover:text-sky-900 dark:text-sky-300"
          >
            Open upsc.gov.in Archive ↗
          </a>
        </div>
        <p className="mt-1 text-[11px] text-sky-900/80 dark:text-sky-300/90">
          Download authentic GS Paper I &amp; CSAT Paper II PDFs and official answer keys directly from UPSC before comparing with our original PYQ-pattern mock bank.
        </p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {OFFICIAL_PYQ_YEARS.map((yr) => (
            <a
              key={yr}
              href="https://www.upsc.gov.in/exam-documents/question-papers/"
              target="_blank"
              rel="noopener nofollow"
              className="rounded-lg border border-sky-200 bg-white px-2.5 py-1 text-[11px] font-bold text-sky-800 hover:border-sky-400 hover:bg-sky-100 dark:border-sky-800 dark:bg-slate-900 dark:text-sky-300"
            >
              {yr} ↗
            </a>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <select
          value={paperFilter}
          onChange={(e) => {
            setPaperFilter(e.target.value as 'ALL' | 'GS-1' | 'CSAT');
            setSubjectFilter('ALL');
            setVisibleLimit(6);
          }}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        >
          <option value="ALL">All Papers (GS + CSAT)</option>
          <option value="GS-1">GS Paper I (375 Qs)</option>
          <option value="CSAT">CSAT Paper II (100 Qs)</option>
        </select>

        <select
          value={subjectFilter}
          onChange={(e) => {
            setSubjectFilter(e.target.value);
            setVisibleLimit(6);
          }}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        >
          <option value="ALL">All Subjects</option>
          {Object.entries(SECTION_LABELS)
            .filter(([k]) =>
              paperFilter === 'GS-1'
                ? !['comprehension', 'quant', 'reasoning'].includes(k)
                : paperFilter === 'CSAT'
                  ? ['comprehension', 'quant', 'reasoning'].includes(k)
                  : true
            )
            .map(([k, label]) => (
              <option key={k} value={k}>
                {label}
              </option>
            ))}
        </select>

        <select
          value={difficultyFilter}
          onChange={(e) => {
            setDifficultyFilter(e.target.value as 'ALL' | 'easy' | 'moderate' | 'hard');
            setVisibleLimit(6);
          }}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        >
          <option value="ALL">All Difficulties</option>
          <option value="easy">Easy</option>
          <option value="moderate">Moderate</option>
          <option value="hard">Hard</option>
        </select>

        <input
          type="text"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setVisibleLimit(6);
          }}
          placeholder="Search keyword (e.g. Article 21, ENSO)..."
          className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        />
      </div>

      {/* Results count */}
      <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
        <span>
          {isLoading
            ? 'Loading question bank...'
            : loadError
              ? 'Could not load question bank.'
              : `Showing ${visible.length} of ${filtered.length} matching original practice questions`}
        </span>
      </div>

      {/* Question Cards */}
      {!isLoading && !loadError && (
        <div className="mt-3 space-y-3">
          {visible.map((q) => {
            const revealed = Boolean(revealedIds[q.id]);
            const saved = bookmarkIds.includes(q.id);
            const opts = q.options[lang] || q.options.en;
            return (
              <div
                key={q.id}
                className="rounded-2xl border border-slate-200 p-4 text-xs dark:border-slate-800"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded bg-violet-100 px-2 py-0.5 text-[10px] font-bold text-violet-800 dark:bg-violet-950 dark:text-violet-300">
                      {q.paperType}
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {SECTION_LABELS[q.section] || q.section}
                    </span>
                    {q.difficulty && (
                      <span className="rounded bg-amber-50 px-2 py-0.5 text-[10px] font-bold capitalize text-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
                        {q.difficulty}
                      </span>
                    )}
                    <span className="text-[10px] font-medium text-slate-400">
                      Original · {q.id}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(q)}
                    className={`rounded-lg px-2 py-0.5 text-[10px] font-bold transition ${
                      saved
                        ? 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {saved ? '★ Saved' : '☆ Bookmark'}
                  </button>
                </div>

                <p className="mt-2 whitespace-pre-line font-semibold leading-relaxed text-slate-900 dark:text-white">
                  {q.text[lang] || q.text.en}
                </p>

                <ul className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {opts.map((opt, idx) => {
                    const isAns = idx === q.answer;
                    return (
                      <li
                        key={idx}
                        className={`rounded-xl border px-3 py-1.5 ${
                          revealed && isAns
                            ? 'border-emerald-400 bg-emerald-50 font-bold text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200'
                            : 'border-slate-200 bg-slate-50/70 text-slate-700 dark:border-slate-700 dark:bg-slate-800/40 dark:text-slate-300'
                        }`}
                      >
                        <span className="mr-1.5 font-mono font-bold">{'ABCD'[idx]}.</span>
                        {opt}
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedIds((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                    }
                    className="rounded-lg bg-slate-900 px-3 py-1 text-[11px] font-bold text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900"
                  >
                    {revealed ? 'Hide Answer & Solution' : 'Reveal Answer & Solution'}
                  </button>
                </div>

                {revealed && (
                  <div className="mt-2.5 rounded-xl border border-emerald-200 bg-emerald-50/60 p-3 leading-relaxed text-slate-700 dark:border-emerald-900/50 dark:bg-emerald-950/20 dark:text-slate-200">
                    <div className="font-bold text-emerald-800 dark:text-emerald-300">
                      Correct: {'ABCD'[q.answer]}. {opts[q.answer]}
                    </div>
                    <p className="mt-1">{q.solution[lang] || q.solution.en}</p>
                  </div>
                )}
              </div>
            );
          })}

          {filtered.length > visible.length && (
            <button
              type="button"
              onClick={() => setVisibleLimit((prev) => prev + 10)}
              className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              Load More Questions ({filtered.length - visible.length} remaining)
            </button>
          )}
        </div>
      )}
    </section>
  );
};
