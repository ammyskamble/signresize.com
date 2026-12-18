import React, { useState, useEffect } from 'react';
import type { Question } from '../../types/mockTest';
import { getMistakeNotebook } from '../../utils/mockTestStorage';

interface FlashcardSchedule {
  nextReviewAt: number;
  intervalDays: number;
  reviews: number;
}

interface RajyasevaFlashcardsProps {
  starterQuestions: Question[];
  examId?: string;
}

const SRS_KEY = 'signresize_rajyaseva_flashcards_v1';
const DAY_MS = 24 * 60 * 60 * 1000;

export const RajyasevaFlashcards: React.FC<RajyasevaFlashcardsProps> = ({
  starterQuestions,
  examId = 'mpsc-rajyaseva',
}) => {
  const [deck, setDeck] = useState<Array<{ q: Question; fromMistake: boolean }>>(() =>
    starterQuestions.map((q) => ({ q, fromMistake: false }))
  );
  const [schedule, setSchedule] = useState<Record<string, FlashcardSchedule>>({});
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [flipped, setFlipped] = useState<boolean>(false);
  const [showDueOnly, setShowDueOnly] = useState<boolean>(true);
  const [nowTs, setNowTs] = useState<number>(0);

  useEffect(() => {
    setNowTs(Date.now());
    const mistakes = getMistakeNotebook(examId)
      .filter((m) => !m.mastered)
      .map((m) => ({ q: m.question, fromMistake: true }));
    const seen = new Set(mistakes.map((m) => m.q.id));
    const extras = starterQuestions
      .filter((q) => !seen.has(q.id))
      .map((q) => ({ q, fromMistake: false }));
    setDeck([...mistakes, ...extras]);

    try {
      const raw = window.localStorage.getItem(SRS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') setSchedule(parsed);
      }
    } catch {}
  }, [examId, starterQuestions]);

  const dueCards = deck.filter((item) => {
    const s = schedule[item.q.id];
    return !s || !nowTs || s.nextReviewAt <= nowTs;
  });

  const activeList = showDueOnly && dueCards.length > 0 ? dueCards : deck;
  const safeIdx = activeList.length > 0 ? currentIdx % activeList.length : 0;
  const card = activeList[safeIdx];

  const masteredCount = Object.values(schedule).filter((s) => s.intervalDays >= 15).length;
  const scheduledCount = Object.values(schedule).filter((s) => nowTs > 0 && s.nextReviewAt > nowTs).length;

  const rateCard = (days: 1 | 3 | 7 | 15) => {
    if (!card) return;
    const now = Date.now();
    const prev = schedule[card.q.id];
    const next: Record<string, FlashcardSchedule> = {
      ...schedule,
      [card.q.id]: {
        nextReviewAt: now + days * DAY_MS,
        intervalDays: days,
        reviews: (prev?.reviews || 0) + 1,
      },
    };
    setSchedule(next);
    setNowTs(now);
    try {
      window.localStorage.setItem(SRS_KEY, JSON.stringify(next));
    } catch {}
    setFlipped(false);
    setCurrentIdx((idx) => (idx + 1) % Math.max(1, activeList.length));
  };

  return (
    <section
      id="flashcards"
      className="mt-12 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 md:flex-row md:items-center dark:border-slate-800">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-900 dark:bg-amber-950 dark:text-amber-300">
            🃏 Smart Spaced-Repetition Flashcards (1 / 3 / 7 / 15 Days)
          </span>
          <h2 className="mt-2 text-xl font-black text-slate-900 dark:text-white">
            स्मार्ट उजळणी फ्लॅशकार्ड्स · Mistake-to-Flashcard Revision Deck
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Automatically converts your Mistake Notebook questions (plus high-yield concepts) into spaced-repetition flashcards with Marathi &amp; English explanations.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50">
            <div className="text-[10px] font-semibold text-slate-500">Due Today</div>
            <div className="text-base font-black text-amber-700 dark:text-amber-400">{dueCards.length}</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50">
            <div className="text-[10px] font-semibold text-slate-500">Scheduled</div>
            <div className="text-base font-black text-sky-600">{scheduledCount}</div>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-800/50">
            <div className="text-[10px] font-semibold text-slate-500">15d Mastered</div>
            <div className="text-base font-black text-emerald-600">{masteredCount}</div>
          </div>
        </div>
      </div>

      {/* Mode toggle */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => {
              setShowDueOnly(true);
              setCurrentIdx(0);
              setFlipped(false);
            }}
            className={`rounded-lg px-3 py-1.5 font-bold ${
              showDueOnly
                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            Due Cards ({dueCards.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setShowDueOnly(false);
              setCurrentIdx(0);
              setFlipped(false);
            }}
            className={`rounded-lg px-3 py-1.5 font-bold ${
              !showDueOnly
                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            Full Deck ({deck.length})
          </button>
        </div>

        <span className="font-semibold text-slate-500">
          Card {activeList.length > 0 ? safeIdx + 1 : 0} of {activeList.length}
        </span>
      </div>

      {/* Flashcard Stage */}
      {card && (
        <div className="mt-4 rounded-2xl border-2 border-amber-200 bg-amber-50/30 p-5 sm:p-6 dark:border-amber-900/40 dark:bg-amber-950/10">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
            <span className="rounded bg-amber-100 px-2.5 py-0.5 text-amber-900 dark:bg-amber-950 dark:text-amber-300">
              {card.fromMistake ? '🔁 From Mistake Notebook' : '⭐ High-Yield Concept'} ·{' '}
              {card.q.topicName.mr || card.q.topicName.en}
            </span>
            {schedule[card.q.id] && (
              <span className="text-slate-500">
                Interval: {schedule[card.q.id].intervalDays}d · Reviews: {schedule[card.q.id].reviews}
              </span>
            )}
          </div>

          <p className="mt-3 whitespace-pre-line text-sm font-bold text-slate-900 sm:text-base dark:text-white">
            {card.q.text.mr || card.q.text.en}
          </p>
          {card.q.text.mr && card.q.text.en && (
            <p className="mt-1 whitespace-pre-line text-xs text-slate-600 dark:text-slate-300">
              {card.q.text.en}
            </p>
          )}

          {!flipped ? (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setFlipped(true)}
                className="rounded-xl bg-amber-600 px-5 py-2.5 text-xs font-bold text-white shadow hover:bg-amber-700"
              >
                Flip Card &amp; Check Explanation →
              </button>
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => (i + 1) % activeList.length)}
                className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                Skip Card
              </button>
            </div>
          ) : (
            <div className="mt-4 space-y-3 border-t border-amber-200 pt-4 text-xs dark:border-amber-900/40">
              <div className="rounded-xl border border-emerald-300 bg-emerald-50 p-3 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-200">
                <div className="font-extrabold">
                  ✓ Correct Answer ({String.fromCharCode(65 + card.q.answer)}):{' '}
                  {card.q.options.mr?.[card.q.answer] || card.q.options.en[card.q.answer]}
                </div>
                <p className="mt-1.5 leading-relaxed">{card.q.solution.mr || card.q.solution.en}</p>
                {card.q.solution.mr && card.q.solution.en && (
                  <p className="mt-1 leading-relaxed opacity-90">{card.q.solution.en}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-bold text-slate-500">Schedule next review:</span>
                <button
                  type="button"
                  onClick={() => rateCard(1)}
                  className="rounded-lg bg-rose-600 px-3 py-1.5 font-bold text-white hover:bg-rose-700"
                >
                  Again (1 Day)
                </button>
                <button
                  type="button"
                  onClick={() => rateCard(3)}
                  className="rounded-lg bg-amber-600 px-3 py-1.5 font-bold text-white hover:bg-amber-700"
                >
                  Good (3 Days)
                </button>
                <button
                  type="button"
                  onClick={() => rateCard(7)}
                  className="rounded-lg bg-sky-600 px-3 py-1.5 font-bold text-white hover:bg-sky-700"
                >
                  Confident (7 Days)
                </button>
                <button
                  type="button"
                  onClick={() => rateCard(15)}
                  className="rounded-lg bg-emerald-600 px-3 py-1.5 font-bold text-white hover:bg-emerald-700"
                >
                  Mastered (15 Days)
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
