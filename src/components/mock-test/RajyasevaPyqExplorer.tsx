import React, { useState, useEffect, useMemo } from 'react';
import type { Question } from '../../types/mockTest';
import {
  getBookmarks,
  saveBookmarkSnapshot,
  removeBookmarkById,
} from '../../utils/mockTestStorage';

export interface ExplorerQuestionItem extends Question {
  paperType: 'GS-1' | 'CSAT';
}

interface RajyasevaPyqExplorerProps {
  questions?: ExplorerQuestionItem[];
  totalBankCount?: number;
  examId?: string;
}

const SECTION_LABELS: Record<string, string> = {
  history: 'History (India & MH)',
  geography: 'Geography (MH, India & World)',
  polity: 'Polity & Governance',
  economy: 'Economy & Development',
  environment: 'Environment & Climate',
  science: 'Science & Technology',
  current: 'Current Affairs',
  comprehension: 'CSAT: Comprehension',
  reasoning: 'CSAT: Logical Reasoning',
  quant: 'CSAT: Quantitative Aptitude',
  di: 'CSAT: Data Interpretation',
  decision: 'CSAT: Decision Making (0 Neg)',
};

export const RajyasevaPyqExplorer: React.FC<RajyasevaPyqExplorerProps> = ({
  questions: initialQuestions,
  totalBankCount = 430,
  examId = 'mpsc-rajyaseva',
}) => {
  const [loadedQuestions, setLoadedQuestions] = useState<ExplorerQuestionItem[]>(initialQuestions ?? []);
  const [isLoadingBank, setIsLoadingBank] = useState<boolean>(!initialQuestions || initialQuestions.length === 0);
  const [loadError, setLoadError] = useState<boolean>(false);
  const [paperFilter, setPaperFilter] = useState<'ALL' | 'GS-1' | 'CSAT'>('ALL');
  const [subjectFilter, setSubjectFilter] = useState<string>('ALL');
  const [topicFilter, setTopicFilter] = useState<string>('ALL');
  const [difficultyFilter, setDifficultyFilter] = useState<'ALL' | 'easy' | 'moderate' | 'hard'>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [visibleLimit, setVisibleLimit] = useState<number>(8);
  const [bookmarkIds, setBookmarkIds] = useState<string[]>([]);

  useEffect(() => {
    if (initialQuestions && initialQuestions.length > 0) {
      setLoadedQuestions(initialQuestions);
      setIsLoadingBank(false);
      return;
    }
    let cancelled = false;
    setIsLoadingBank(true);
    setLoadError(false);
    Promise.all([
      import('../../data/mock-tests/mpsc-rajyaseva-gs1-mock-1.json'),
      import('../../data/mock-tests/mpsc-rajyaseva-gs1-mock-2.json'),
      import('../../data/mock-tests/mpsc-rajyaseva-pyq-pattern-mock.json'),
      import('../../data/mock-tests/mpsc-rajyaseva-environment-sectional.json'),
      import('../../data/mock-tests/mpsc-rajyaseva-maharashtra-gs-sectional.json'),
      import('../../data/mock-tests/mpsc-rajyaseva-csat-mock-1.json'),
    ])
      .then(([gs1, gs2, pyq, env, mh, csat1]) => {
        if (cancelled) return;
        const map = new Map<string, ExplorerQuestionItem>();
        const addBatch = (mod: any, paperType: 'GS-1' | 'CSAT') => {
          const qs = (mod?.default?.questions || mod?.questions || []) as Question[];
          for (const q of qs) {
            if (!map.has(q.id)) map.set(q.id, { ...q, paperType });
          }
        };
        addBatch(gs1, 'GS-1');
        addBatch(gs2, 'GS-1');
        addBatch(pyq, 'GS-1');
        addBatch(env, 'GS-1');
        addBatch(mh, 'GS-1');
        addBatch(csat1, 'CSAT');
        setLoadedQuestions(Array.from(map.values()));
        setIsLoadingBank(false);
      })
      .catch(() => {
        if (!cancelled) {
          setLoadError(true);
          setIsLoadingBank(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [initialQuestions]);

  const questions = loadedQuestions;
  const displayTotal = questions.length > 0 ? questions.length : totalBankCount;

  useEffect(() => {
    setBookmarkIds(getBookmarks(examId));
    const onSync = () => setBookmarkIds(getBookmarks(examId));
    window.addEventListener('signresize:bookmark-sync', onSync);
    return () => window.removeEventListener('signresize:bookmark-sync', onSync);
  }, [examId]);

  const availableSubjects = useMemo(() => {
    const base = paperFilter === 'ALL' ? questions : questions.filter((q) => q.paperType === paperFilter);
    const counts = new Map<string, number>();
    for (const q of base) counts.set(q.section, (counts.get(q.section) || 0) + 1);
    return Array.from(counts.entries())
      .map(([id, count]) => ({ id, label: SECTION_LABELS[id] || id, count }))
      .sort((a, b) => b.count - a.count);
  }, [questions, paperFilter]);

  const availableTopics = useMemo(() => {
    const base = questions.filter((q) => {
      if (paperFilter !== 'ALL' && q.paperType !== paperFilter) return false;
      if (subjectFilter !== 'ALL' && q.section !== subjectFilter) return false;
      return true;
    });
    const map = new Map<string, { label: string; count: number }>();
    for (const q of base) {
      const cur = map.get(q.topic);
      if (cur) cur.count += 1;
      else map.set(q.topic, { label: q.topicName.en, count: 1 });
    }
    return Array.from(map.entries())
      .map(([id, v]) => ({ id, ...v }))
      .sort((a, b) => b.count - a.count);
  }, [questions, paperFilter, subjectFilter]);

  const filtered = useMemo(() => {
    const term = searchQuery.trim().toLowerCase();
    return questions.filter((q) => {
      if (paperFilter !== 'ALL' && q.paperType !== paperFilter) return false;
      if (subjectFilter !== 'ALL' && q.section !== subjectFilter) return false;
      if (topicFilter !== 'ALL' && q.topic !== topicFilter) return false;
      if (difficultyFilter !== 'ALL' && q.difficulty !== difficultyFilter) return false;
      if (!term) return true;
      const haystack = [
        q.text.en,
        q.text.mr,
        q.topicName.en,
        q.topicName.mr,
        q.solution.en,
        q.solution.mr,
        ...(q.options.en || []),
        ...(q.options.mr || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(term);
    });
  }, [questions, paperFilter, subjectFilter, topicFilter, difficultyFilter, searchQuery]);

  const trendBars = useMemo(() => {
    const counts = new Map<string, number>();
    for (const q of filtered) counts.set(q.section, (counts.get(q.section) || 0) + 1);
    const max = Math.max(1, ...counts.values());
    return Array.from(counts.entries())
      .map(([id, count]) => ({
        id,
        label: SECTION_LABELS[id] || id,
        count,
        pct: Math.round((count / max) * 100),
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 7);
  }, [filtered]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleBookmark = (q: ExplorerQuestionItem) => {
    if (bookmarkIds.includes(q.id)) {
      setBookmarkIds(removeBookmarkById(examId, q.id));
    } else {
      try {
        const next = [...bookmarkIds, q.id];
        window.localStorage.setItem(`signresize_mock_bookmarks_${examId}`, JSON.stringify(next));
        saveBookmarkSnapshot(examId, q);
        setBookmarkIds(next);
      } catch {}
    }
    window.dispatchEvent(new Event('signresize:bookmark-sync'));
  };

  const shown = filtered.slice(0, visibleLimit);

  return (
    <section
      id="pyq-explorer"
      className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-center dark:border-slate-800">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-[11px] font-bold text-sky-800 dark:bg-sky-950 dark:text-sky-300">
            🔍 Interactive Question &amp; PYQ-Pattern Explorer ({displayTotal} Bilingual Qs)
          </span>
          <h2 className="mt-2 text-xl font-black text-slate-900 dark:text-white">
            विषय, घटक व काठिण्यपातळीनुसार प्रश्न शोधक · Searchable PYQ-Pattern &amp; Trend Explorer
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Search across all {displayTotal} original bilingual (MR+EN) questions by subject, topic, difficulty, or keyword.{' '}
            <strong>Disclosure:</strong> These are original PYQ-pattern questions modeled on 2013–2026 trends; official verbatim MPSC papers and final keys remain hosted on{' '}
            <a href="https://mpsc.gov.in/prev_que_papers/9" target="_blank" rel="noopener nofollow" className="font-semibold text-sky-600 underline">
              mpsc.gov.in
            </a>.
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div>
          <label htmlFor="exp-search" className="block text-[11px] font-bold text-slate-500">
            Keyword (MR / EN)
          </label>
          <input
            id="exp-search"
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setVisibleLimit(8);
            }}
            placeholder="e.g. Sahyadri, Article 108, PESA, मराठी..."
            className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>

        <div>
          <label htmlFor="exp-paper" className="block text-[11px] font-bold text-slate-500">
            Paper
          </label>
          <select
            id="exp-paper"
            value={paperFilter}
            onChange={(e) => {
              setPaperFilter(e.target.value as any);
              setSubjectFilter('ALL');
              setTopicFilter('ALL');
              setVisibleLimit(8);
            }}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="ALL">All Papers ({questions.length})</option>
            <option value="GS-1">GS Paper 1 ({questions.filter((q) => q.paperType === 'GS-1').length})</option>
            <option value="CSAT">CSAT Paper 2 ({questions.filter((q) => q.paperType === 'CSAT').length})</option>
          </select>
        </div>

        <div>
          <label htmlFor="exp-subject" className="block text-[11px] font-bold text-slate-500">
            Subject
          </label>
          <select
            id="exp-subject"
            value={subjectFilter}
            onChange={(e) => {
              setSubjectFilter(e.target.value);
              setTopicFilter('ALL');
              setVisibleLimit(8);
            }}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="ALL">All Subjects</option>
            {availableSubjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label} ({s.count})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="exp-topic" className="block text-[11px] font-bold text-slate-500">
            Sub-Topic
          </label>
          <select
            id="exp-topic"
            value={topicFilter}
            onChange={(e) => {
              setTopicFilter(e.target.value);
              setVisibleLimit(8);
            }}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="ALL">All Topics ({availableTopics.length})</option>
            {availableTopics.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label} ({t.count})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="exp-diff" className="block text-[11px] font-bold text-slate-500">
            Difficulty
          </label>
          <select
            id="exp-diff"
            value={difficultyFilter}
            onChange={(e) => {
              setDifficultyFilter(e.target.value as any);
              setVisibleLimit(8);
            }}
            className="mt-1 w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          >
            <option value="ALL">All Levels</option>
            <option value="easy">Easy</option>
            <option value="moderate">Moderate</option>
            <option value="hard">Hard</option>
          </select>
        </div>
      </div>

      {/* Subject Distribution Trend Visualization */}
      {trendBars.length > 0 && (
        <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-800/40">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-slate-600 dark:text-slate-300">
            <span>Matching Questions Distribution ({filtered.length} found)</span>
            {(paperFilter !== 'ALL' || subjectFilter !== 'ALL' || topicFilter !== 'ALL' || difficultyFilter !== 'ALL' || searchQuery) && (
              <button
                type="button"
                onClick={() => {
                  setPaperFilter('ALL');
                  setSubjectFilter('ALL');
                  setTopicFilter('ALL');
                  setDifficultyFilter('ALL');
                  setSearchQuery('');
                }}
                className="text-sky-600 hover:underline dark:text-sky-400"
              >
                Reset Filters
              </button>
            )}
          </div>
          <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {trendBars.map((b) => (
              <div key={b.id} className="text-[11px]">
                <div className="flex justify-between font-semibold text-slate-700 dark:text-slate-300">
                  <span className="truncate">{b.label}</span>
                  <span>{b.count}</span>
                </div>
                <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                  <div className="h-full rounded-full bg-sky-600" style={{ width: `${b.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Question Cards */}
      <div className="mt-5 space-y-4">
        {isLoadingBank ? (
          <div className="rounded-2xl border border-dashed border-sky-200 bg-sky-50/40 p-8 text-center text-xs font-semibold text-sky-800 dark:border-sky-900/40 dark:bg-sky-950/20 dark:text-sky-300">
            Loading {totalBankCount} bilingual (MR + EN) Rajyaseva questions…
          </div>
        ) : loadError ? (
          <div className="rounded-2xl border border-dashed border-rose-200 bg-rose-50/50 p-8 text-center text-xs text-rose-700 dark:border-rose-900/40 dark:bg-rose-950/20 dark:text-rose-300">
            Could not load question explorer bank. Please refresh the page to retry.
          </div>
        ) : shown.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center text-xs text-slate-500 dark:border-slate-800">
            No matching questions found. Try clearing one of the filters or searching a broader term.
          </div>
        ) : (
          shown.map((q) => {
            const isRevealed = Boolean(revealedIds[q.id]);
            const isSaved = bookmarkIds.includes(q.id);
            const optsEn = q.options.en;
            const optsMr = q.options.mr || optsEn;

            return (
              <article
                key={q.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 text-xs dark:border-slate-800 dark:bg-slate-800/30"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                        q.paperType === 'CSAT'
                          ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300'
                          : 'bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300'
                      }`}
                    >
                      {q.paperType}
                    </span>
                    <span className="rounded bg-slate-200 px-2 py-0.5 font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {q.topicName.mr || q.topicName.en}
                    </span>
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold uppercase text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                      {q.difficulty}
                    </span>
                    {q.pyqStyle && (
                      <span className="rounded bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-800 dark:bg-sky-950 dark:text-sky-300">
                        {q.pyqStyle}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleBookmark(q)}
                      className={`rounded-lg border px-2.5 py-1 text-[11px] font-bold ${
                        isSaved
                          ? 'border-amber-400 bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-300'
                          : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                      }`}
                    >
                      {isSaved ? '★ Saved' : '☆ Save'}
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleReveal(q.id)}
                      className="rounded-lg bg-slate-900 px-3 py-1 text-[11px] font-bold text-white hover:bg-sky-600 dark:bg-slate-700"
                    >
                      {isRevealed ? 'Hide Answer ▲' : 'Show Answer & Solution ▼'}
                    </button>
                  </div>
                </div>

                <p className="mt-2.5 whitespace-pre-line text-sm font-bold text-slate-900 dark:text-white">
                  {q.text.mr || q.text.en}
                </p>
                {q.text.mr && q.text.en && (
                  <p className="mt-1 whitespace-pre-line text-xs text-slate-600 dark:text-slate-300">
                    {q.text.en}
                  </p>
                )}

                <div className="mt-3 grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {optsEn.map((optEn, oIdx) => {
                    const isAns = isRevealed && oIdx === q.answer;
                    return (
                      <div
                        key={oIdx}
                        className={`rounded-lg border px-2.5 py-1.5 ${
                          isAns
                            ? 'border-emerald-400 bg-emerald-50 font-bold text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-200'
                            : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
                        }`}
                      >
                        ({String.fromCharCode(65 + oIdx)}) {optsMr[oIdx]}
                        {optsMr[oIdx] !== optEn ? ` / ${optEn}` : ''}
                        {isAns ? ' ✓' : ''}
                      </div>
                    );
                  })}
                </div>

                {isRevealed && (
                  <div className="mt-3 rounded-xl border border-sky-200 bg-sky-50/70 p-3 text-xs leading-relaxed text-sky-950 dark:border-sky-900/40 dark:bg-sky-950/20 dark:text-sky-200">
                    <div className="font-bold">
                      💡 Answer ({String.fromCharCode(65 + q.answer)}): {optsMr[q.answer]}
                    </div>
                    <p className="mt-1">{q.solution.mr || q.solution.en}</p>
                    {q.solution.mr && q.solution.en && (
                      <p className="mt-1 text-slate-700 dark:text-slate-300">{q.solution.en}</p>
                    )}
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>

      {filtered.length > visibleLimit && (
        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={() => setVisibleLimit((v) => v + 10)}
            className="rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 shadow-xs hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
          >
            Load 10 More Questions ({filtered.length - visibleLimit} remaining) →
          </button>
        </div>
      )}
    </section>
  );
};
