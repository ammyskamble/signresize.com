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

interface RajyasevaPrepDashboardProps {
  examId?: string;
}

export const RajyasevaPrepDashboard: React.FC<RajyasevaPrepDashboardProps> = ({
  examId = 'mpsc-rajyaseva',
}) => {
  const [tab, setTab] = useState<'history' | 'mistakes' | 'bookmarks'>('mistakes');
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
  const adaptiveTier =
    avgAccuracyNum === null ? 'Moderate' : avgAccuracyNum < 50 ? 'Foundation (Easy)' : avgAccuracyNum >= 75 ? 'Advanced (Hard)' : 'Standard (Moderate)';
  const weakSecCounts = new Map<string, number>();
  for (const m of pendingMistakes) {
    weakSecCounts.set(m.question.section, (weakSecCounts.get(m.question.section) || 0) + 1);
  }
  const topWeakSections = Array.from(weakSecCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([sec, count]) => `${sec} (${count})`)
    .slice(0, 3);
  const scoreImprovement =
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
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-100 px-3 py-1 text-[11px] font-bold text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
            📓 Local Study Vault · Zero Login
          </span>
          <h2 className="mt-2 text-xl font-black text-slate-900 dark:text-white">
            कामगिरी इतिहास, चूक वही (Mistake Notebook) व जतन केलेले प्रश्न
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Your submitted scores, incorrectly answered questions (auto-saved for revision), and bookmarked questions persist across refreshes in this browser’s local storage. <strong>Note:</strong> Zero-login storage stays private on this device only and does not sync across devices or browsers.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50">
            <div className="text-[10px] font-semibold text-slate-500">Attempts</div>
            <div className="text-base font-black text-slate-900 dark:text-white">{history.length}</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50">
            <div className="text-[10px] font-semibold text-slate-500">Avg Accuracy</div>
            <div className="text-base font-black text-emerald-600">{avgAccuracy}%</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50">
            <div className="text-[10px] font-semibold text-slate-500">Mistakes Left</div>
            <div className="text-base font-black text-rose-600">{pendingMistakes.length}</div>
          </div>
        </div>
      </div>

      {/* Smart Adaptive Weak-Topic Mock Launcher */}
      <div className="mt-5 flex flex-col justify-between gap-4 rounded-2xl border border-indigo-200 bg-indigo-50/50 p-4 text-xs sm:flex-row sm:items-center dark:border-indigo-900/50 dark:bg-indigo-950/20">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 text-[10px] font-bold text-white">
              🧠 Smart Adaptive Practice (25 Qs · 30 Min)
            </span>
            <span className="font-bold text-indigo-900 dark:text-indigo-200">
              Tier: {adaptiveTier}
            </span>
            {scoreImprovement !== null && (
              <span className={`font-bold ${scoreImprovement >= 0 ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-600'}`}>
                Latest Δ Accuracy: {scoreImprovement >= 0 ? `+${scoreImprovement}%` : `${scoreImprovement}%`}
              </span>
            )}
          </div>
          <p className="mt-1 text-slate-600 dark:text-slate-300">
            {topWeakSections.length > 0
              ? `Targeting your weak areas: ${topWeakSections.join(', ')}. Difficulty scales automatically as your accuracy rises.`
              : 'Automatically identifies your weak GS subjects from your Mistake Notebook and scales difficulty as your accuracy improves.'}
          </p>
        </div>
        <a
          href={`/mock-test/${examId}/gs-paper-1-mock-test-1/?adaptive=1`}
          className="inline-flex shrink-0 items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-indigo-700"
        >
          Launch Adaptive Test →
        </a>
      </div>

      {/* Tabs */}
      <div className="mt-5 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTab('mistakes')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
            tab === 'mistakes'
              ? 'bg-rose-600 text-white shadow'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          🔁 Mistake Notebook ({pendingMistakes.length} Pending)
        </button>
        <button
          type="button"
          onClick={() => setTab('history')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
            tab === 'history'
              ? 'bg-sky-600 text-white shadow'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          📊 Test Performance History ({history.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('bookmarks')}
          className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
            tab === 'bookmarks'
              ? 'bg-amber-600 text-white shadow'
              : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
          }`}
        >
          ★ Bookmarked Questions ({bookmarkIds.length})
        </button>
      </div>

      {/* TAB 1: MISTAKE NOTEBOOK */}
      {tab === 'mistakes' && (
        <div className="mt-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5 text-xs">
              {(
                [
                  { id: 'pending', label: `Needs Revision (${pendingMistakes.length})` },
                  { id: 'mastered', label: `Mastered (${masteredMistakes.length})` },
                  { id: 'all', label: `All (${mistakes.length})` },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setMistakeFilter(f.id)}
                  className={`rounded-lg px-3 py-1 font-semibold ${
                    mistakeFilter === f.id
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {visibleMistakes.length === 0 ? (
            <div className="mt-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-800/30">
              {mistakes.length === 0
                ? 'No mistakes recorded yet. Every question you answer incorrectly in any GS-1, CSAT, PYQ, or Sectional mock automatically appears here for targeted revision.'
                : 'No questions in this filter. Great job keeping your mistake queue clean!'}
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {visibleMistakes.map((item) => {
                const q = item.question;
                const isOpen = expandedId === item.id;
                const optsEn = q.options.en;
                const optsMr = q.options.mr || optsEn;

                return (
                  <div
                    key={item.id}
                    className={`rounded-xl border p-4 text-xs ${
                      item.mastered
                        ? 'border-emerald-200 bg-emerald-50/30 dark:border-emerald-900/40 dark:bg-emerald-950/10'
                        : 'border-rose-200 bg-rose-50/30 dark:border-rose-900/40 dark:bg-rose-950/10'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded bg-slate-200 px-2 py-0.5 font-bold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                          {q.topicName.mr || q.topicName.en}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          Wrong {item.wrongCount}× · {fmtDate(item.lastWrongAt)}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setExpandedId(isOpen ? null : item.id)}
                          className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                        >
                          {isOpen ? 'Hide Solution ▲' : 'Review & Solution ▼'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setMistakes(setMistakeMastered(examId, item.id, !item.mastered))}
                          className={`rounded-lg px-2.5 py-1 font-bold ${
                            item.mastered
                              ? 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                              : 'bg-emerald-600 text-white hover:bg-emerald-700'
                          }`}
                        >
                          {item.mastered ? 'Re-open' : '✓ Mark Mastered'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setMistakes(removeMistakeItem(examId, item.id))}
                          className="rounded-lg px-2 py-1 text-slate-400 hover:text-rose-600"
                          title="Remove from notebook"
                        >
                          ✕
                        </button>
                      </div>
                    </div>

                    <p className="mt-2 whitespace-pre-line font-bold text-slate-900 dark:text-white">
                      {q.text.mr || q.text.en}
                    </p>
                    {q.text.mr && q.text.en && (
                      <p className="mt-1 whitespace-pre-line text-[11px] text-slate-600 dark:text-slate-300">
                        {q.text.en}
                      </p>
                    )}

                    {isOpen && (
                      <div className="mt-3 space-y-2 border-t border-slate-200 pt-3 dark:border-slate-800">
                        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                          {optsEn.map((optEn, idx) => {
                            const isAns = idx === q.answer;
                            const isWrong = idx === item.chosenOption && !isAns;
                            return (
                              <div
                                key={idx}
                                className={`rounded-lg border px-2.5 py-1.5 ${
                                  isAns
                                    ? 'border-emerald-400 bg-emerald-50 font-bold text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200'
                                    : isWrong
                                      ? 'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200'
                                      : 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900'
                                }`}
                              >
                                ({String.fromCharCode(65 + idx)}) {optsMr[idx]}
                                {optsMr[idx] !== optEn ? ` / ${optEn}` : ''}
                                {isAns ? ' ✓' : isWrong ? ' ✗ (Your Choice)' : ''}
                              </div>
                            );
                          })}
                        </div>
                        <div className="rounded-lg bg-sky-50 p-3 text-sky-950 dark:bg-sky-950/30 dark:text-sky-200">
                          <p className="font-bold">💡 स्पष्टीकरण · Solution:</p>
                          <p className="mt-1">{q.solution.mr || q.solution.en}</p>
                          {q.solution.mr && q.solution.en && (
                            <p className="mt-1 text-[11px] opacity-90">{q.solution.en}</p>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: TEST PERFORMANCE HISTORY */}
      {tab === 'history' && (
        <div className="mt-5">
          {history.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-800/30">
              No completed Rajyaseva attempts yet on this browser. Complete any GS-1, CSAT Paper 2, PYQ-Pattern, or Sectional test to track your score trend and accuracy history.
            </div>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-600 uppercase dark:bg-slate-800/80 dark:text-slate-300">
                  <tr>
                    <th className="px-4 py-2.5">Date</th>
                    <th className="px-4 py-2.5">Test</th>
                    <th className="px-4 py-2.5 text-center">Score</th>
                    <th className="px-4 py-2.5 text-center">Accuracy</th>
                    <th className="px-4 py-2.5 text-center">Time</th>
                    <th className="px-4 py-2.5 text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {history.map((h, idx) => (
                    <tr key={`${h.testId}-${h.submittedAt}-${idx}`}>
                      <td className="px-4 py-3 text-slate-500 whitespace-nowrap">{fmtDate(h.submittedAt)}</td>
                      <td className="px-4 py-3 font-bold text-slate-800 dark:text-white">
                        {h.testTitle?.mr || h.testTitle?.en || h.testId}
                      </td>
                      <td className="px-4 py-3 text-center font-black text-amber-700 dark:text-amber-400">
                        {h.netScore} / {h.maxMarks}
                      </td>
                      <td className="px-4 py-3 text-center font-bold text-emerald-600">{h.accuracyPct}%</td>
                      <td className="px-4 py-3 text-center text-slate-500">
                        {Math.floor(h.timeSpentSec / 60)}m {h.timeSpentSec % 60}s
                      </td>
                      <td className="px-4 py-3 text-center">
                        {h.qualifyingPct !== undefined ? (
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                              h.qualified
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                : 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                            }`}
                          >
                            {h.qualified ? 'CSAT Qualified (≥33%)' : 'Below 33%'}
                          </span>
                        ) : (
                          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                            Completed
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: BOOKMARKED QUESTIONS */}
      {tab === 'bookmarks' && (
        <div className="mt-5">
          {savedQuestions.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-800/30">
              {bookmarkIds.length > 0
                ? 'Bookmarked question IDs found from earlier sessions. Bookmark questions inside any test or result screen to view full question cards and solutions here.'
                : 'No bookmarked questions yet. Click "☆ Save" during any test or on the result review screen to save tricky questions here.'}
            </div>
          ) : (
            <div className="space-y-3">
              {savedQuestions.map((q) => (
                <div
                  key={q.id}
                  className="rounded-xl border border-amber-200 bg-amber-50/30 p-4 text-xs dark:border-amber-900/40 dark:bg-amber-950/10"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-amber-100 px-2 py-0.5 font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
                      ★ {q.topicName.mr || q.topicName.en}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setBookmarkIds(removeBookmarkById(examId, q.id));
                        window.dispatchEvent(new Event('signresize:bookmark-sync'));
                      }}
                      className="rounded px-2 py-0.5 text-slate-500 hover:text-rose-600"
                    >
                      Remove ✕
                    </button>
                  </div>
                  <p className="mt-2 whitespace-pre-line font-bold text-slate-900 dark:text-white">
                    {q.text.mr || q.text.en}
                  </p>
                  <div className="mt-2 rounded-lg bg-white p-3 text-slate-700 dark:bg-slate-900 dark:text-slate-300">
                    <strong className="text-emerald-700 dark:text-emerald-400">
                      ✓ Answer ({String.fromCharCode(65 + q.answer)}):{' '}
                      {(q.options.mr?.[q.answer] || q.options.en[q.answer])}
                    </strong>
                    <p className="mt-1">{q.solution.mr || q.solution.en}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
