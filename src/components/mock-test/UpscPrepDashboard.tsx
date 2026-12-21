import React, { useState, useEffect } from 'react';
import type { AttemptHistoryItem, MistakeNotebookItem, Question } from '../../types/mockTest';
import {
  getAttemptHistoryByExam,
  getMistakeNotebook,
  setMistakeMastered,
  removeMistakeItem,
  getBookmarks,
  getBookmarkSnapshots,
  removeBookmarkById,
} from '../../utils/mockTestStorage';

interface UpscPrepDashboardProps {
  examId?: string;
  examLabel?: string;
  startHint?: string;
}

const SECTION_LABELS: Record<string, string> = {
  history: 'History & Culture',
  geography: 'Geography',
  polity: 'Polity & Governance',
  economy: 'Economy',
  environment: 'Environment & Ecology',
  science: 'Science & Tech',
  current: 'Current Affairs & IR',
  quant: 'Numerical Ability / Quant',
  reasoning: 'Reasoning & Mental Aptitude',
  gk: 'General Knowledge (UP GK)',
  hindi: 'General Hindi',
};

export const UpscPrepDashboard: React.FC<UpscPrepDashboardProps> = ({
  examId = 'upsc-prelims',
  examLabel = 'UPSC Prelims',
  startHint = 'GS Paper I Mock Test 1',
}) => {
  const [tab, setTab] = useState<'history' | 'mistakes' | 'bookmarks'>('history');
  const [history, setHistory] = useState<AttemptHistoryItem[]>([]);
  const [mistakes, setMistakes] = useState<MistakeNotebookItem[]>([]);
  const [mistakeFilter, setMistakeFilter] = useState<'pending' | 'mastered' | 'all'>('pending');
  const [bookmarkIds, setBookmarkIds] = useState<string[]>([]);
  const [bookmarkSnapshots, setBookmarkSnapshots] = useState<Record<string, Question>>({});
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const refresh = () => {
    setHistory(getAttemptHistoryByExam(examId));
    setMistakes(getMistakeNotebook(examId));
    setBookmarkIds(getBookmarks(examId));
    setBookmarkSnapshots(getBookmarkSnapshots(examId));
  };

  useEffect(() => {
    refresh();
    window.addEventListener('signresize:bookmark-sync', refresh);
    return () => window.removeEventListener('signresize:bookmark-sync', refresh);
  }, [examId]);

  const pendingMistakes = mistakes.filter((m) => !m.mastered);
  const masteredMistakes = mistakes.filter((m) => m.mastered);
  const visibleMistakes =
    mistakeFilter === 'pending'
      ? pendingMistakes
      : mistakeFilter === 'mastered'
        ? masteredMistakes
        : mistakes;

  const avgAccuracyNum =
    history.length > 0
      ? history.reduce((s, h) => s + h.accuracyPct, 0) / history.length
      : null;
  const avgAccuracy = avgAccuracyNum !== null ? avgAccuracyNum.toFixed(1) : '—';
  const bestScore =
    history.length > 0
      ? Math.max(...history.map((h) => h.netScore)).toFixed(2)
      : '—';

  const weakSecCounts = new Map<string, number>();
  for (const m of pendingMistakes) {
    weakSecCounts.set(m.question.section, (weakSecCounts.get(m.question.section) || 0) + 1);
  }
  const topWeakSections = Array.from(weakSecCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

  const scoreTrend =
    history.length >= 2
      ? Number((history[0].accuracyPct - history[1].accuracyPct).toFixed(1))
      : null;

  const savedQuestions = bookmarkIds
    .map((id) => bookmarkSnapshots[id])
    .filter((q): q is Question => Boolean(q));

  const fmtDate = (ts: number) =>
    new Date(ts).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

  return (
    <section
      id="prep-tracker"
      className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-center dark:border-slate-800">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100 px-3 py-1 text-[11px] font-bold text-violet-800 dark:bg-violet-950 dark:text-violet-300">
            📊 Local Performance Dashboard · Zero Login
          </span>
          <h2 className="mt-2 text-xl font-black text-slate-900 dark:text-white">
            Your {examLabel} Progress, Mistake Notebook &amp; Bookmarks
          </h2>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Track submitted mock scores, accuracy trend, auto-saved wrong answers, and bookmarked questions right in this browser. No account required (stored locally on this device only).
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 text-center text-xs sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50">
            <div className="text-[10px] font-semibold text-slate-500">Attempts</div>
            <div className="text-base font-black text-slate-900 dark:text-white">{history.length}</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50">
            <div className="text-[10px] font-semibold text-slate-500">Avg Accuracy</div>
            <div className="text-base font-black text-emerald-600 dark:text-emerald-400">
              {avgAccuracy}{avgAccuracy !== '—' ? '%' : ''}
            </div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50">
            <div className="text-[10px] font-semibold text-slate-500">Best Score</div>
            <div className="text-base font-black text-violet-600 dark:text-violet-400">{bestScore}</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50">
            <div className="text-[10px] font-semibold text-slate-500">Mistakes Left</div>
            <div className="text-base font-black text-rose-600 dark:text-rose-400">{pendingMistakes.length}</div>
          </div>
        </div>
      </div>

      {/* Weak-area & trend callout */}
      {(topWeakSections.length > 0 || scoreTrend !== null) && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-violet-200 bg-violet-50/60 px-4 py-3 text-xs dark:border-violet-900/40 dark:bg-violet-950/20">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-violet-900 dark:text-violet-200">Focus Areas:</span>
            {topWeakSections.length > 0 ? (
              topWeakSections.map(([sec, count]) => (
                <span
                  key={sec}
                  className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 ring-1 ring-violet-200 dark:bg-slate-900 dark:text-slate-200 dark:ring-violet-800"
                >
                  {SECTION_LABELS[sec] || sec} ({count})
                </span>
              ))
            ) : (
              <span className="text-slate-600 dark:text-slate-400">No pending mistakes yet.</span>
            )}
          </div>
          {scoreTrend !== null && (
            <div className={`font-bold ${scoreTrend >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
              Recent accuracy trend: {scoreTrend >= 0 ? '+' : ''}{scoreTrend}% vs previous attempt
            </div>
          )}
        </div>
      )}

      {/* Tabs */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setTab('history')}
          className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
            tab === 'history'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          Attempt History ({history.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('mistakes')}
          className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
            tab === 'mistakes'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          Mistake Notebook ({pendingMistakes.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('bookmarks')}
          className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
            tab === 'bookmarks'
              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
              : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          Bookmarked ({savedQuestions.length})
        </button>
      </div>

      {/* Tab Content */}
      <div className="mt-4">
        {tab === 'history' && (
          history.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-800/30">
              No completed {examLabel} attempts saved on this device yet. Start <strong>{startHint}</strong> or any sectional test to populate your score history and accuracy trend.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-[11px] font-bold uppercase tracking-wide text-slate-500 dark:bg-slate-800/60 dark:text-slate-400">
                  <tr>
                    <th className="px-4 py-2.5">Test</th>
                    <th className="px-3 py-2.5">Date</th>
                    <th className="px-3 py-2.5 text-right">Score</th>
                    <th className="px-3 py-2.5 text-right">Accuracy</th>
                    <th className="px-3 py-2.5 text-right">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {history.map((item) => {
                    const mins = Math.floor(item.timeSpentSec / 60);
                    const secs = Math.floor(item.timeSpentSec % 60);
                    return (
                      <tr key={`${item.testId}-${item.submittedAt}`} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/30">
                        <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-white">
                          {item.testTitle?.en || item.testId}
                        </td>
                        <td className="px-3 py-2.5 text-slate-500">{fmtDate(item.submittedAt)}</td>
                        <td className="px-3 py-2.5 text-right font-bold text-violet-700 dark:text-violet-300">
                          {item.netScore.toFixed(2)} / {item.maxMarks}
                        </td>
                        <td className="px-3 py-2.5 text-right font-bold text-emerald-600 dark:text-emerald-400">
                          {item.accuracyPct.toFixed(1)}%
                        </td>
                        <td className="px-3 py-2.5 text-right font-mono text-[11px] text-slate-600 dark:text-slate-400">
                          {mins}m {secs}s
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )
        )}

        {tab === 'mistakes' && (
          <div>
            <div className="mb-3 flex gap-2 text-[11px] font-bold">
              {(['pending', 'mastered', 'all'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setMistakeFilter(f)}
                  className={`rounded-lg px-2.5 py-1 capitalize ${
                    mistakeFilter === f
                      ? 'bg-violet-100 text-violet-800 dark:bg-violet-950 dark:text-violet-300'
                      : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {f} ({f === 'pending' ? pendingMistakes.length : f === 'mastered' ? masteredMistakes.length : mistakes.length})
                </button>
              ))}
            </div>

            {visibleMistakes.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-800/30">
                Wrong answers from submitted tests are saved here automatically for quick revision.
              </div>
            ) : (
              <div className="space-y-3">
                {visibleMistakes.slice(0, 20).map((m) => {
                  const isOpen = expandedId === m.question.id;
                  return (
                    <div
                      key={m.question.id}
                      className="rounded-2xl border border-slate-200 p-4 text-xs dark:border-slate-800"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                            {SECTION_LABELS[m.question.section] || m.question.section}
                          </span>
                          {m.question.difficulty && (
                            <span className="rounded bg-amber-50 px-2 py-0.5 text-[10px] font-bold capitalize text-amber-800 dark:bg-amber-950/40 dark:text-amber-300">
                              {m.question.difficulty}
                            </span>
                          )}
                          <span className="text-[10px] text-slate-400">
                            Missed {m.wrongCount}×
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setExpandedId(isOpen ? null : m.question.id)}
                            className="font-bold text-violet-600 hover:underline dark:text-violet-400"
                          >
                            {isOpen ? 'Hide Solution' : 'View Solution'}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setMistakeMastered(examId, m.question.id, !m.mastered);
                              refresh();
                            }}
                            className="rounded-lg bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-950/40 dark:text-emerald-300"
                          >
                            {m.mastered ? 'Unmark' : 'Mark Mastered'}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              removeMistakeItem(examId, m.question.id);
                              refresh();
                            }}
                            className="text-[10px] font-bold text-slate-400 hover:text-rose-600"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                      <p className="mt-2 whitespace-pre-line font-semibold text-slate-800 dark:text-slate-100">
                        {m.question.text.en}
                      </p>
                      {isOpen && (
                        <div className="mt-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/50">
                          <div className="font-bold text-emerald-700 dark:text-emerald-400">
                            Correct Answer: {m.question.options.en[m.question.answer]}
                          </div>
                          {m.question.solution?.en && (
                            <p className="mt-1 leading-relaxed text-slate-600 dark:text-slate-300">
                              {m.question.solution.en}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {tab === 'bookmarks' && (
          savedQuestions.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-800/30">
              No bookmarked questions yet. Use the bookmark icon during a mock test or review screen to save tricky questions here.
            </div>
          ) : (
            <div className="space-y-3">
              {savedQuestions.map((q) => (
                <div
                  key={q.id}
                  className="rounded-2xl border border-slate-200 p-4 text-xs dark:border-slate-800"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {SECTION_LABELS[q.section] || q.section}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        removeBookmarkById(examId, q.id);
                        refresh();
                      }}
                      className="text-[10px] font-bold text-slate-400 hover:text-rose-600"
                    >
                      Remove
                    </button>
                  </div>
                  <p className="mt-2 whitespace-pre-line font-semibold text-slate-800 dark:text-slate-100">
                    {q.text.en}
                  </p>
                  <p className="mt-1 font-bold text-emerald-700 dark:text-emerald-400">
                    Answer: {q.options.en[q.answer]}
                  </p>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </section>
  );
};
