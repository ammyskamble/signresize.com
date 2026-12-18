import React from 'react';
import type { CandidateResponse, MockLang, Question } from '../../types/mockTest';
import { tr } from './mockI18n';

interface DigitalOmrSheetProps {
  questions: Question[];
  currentQuestionIndex: number;
  responses: Record<string, CandidateResponse>;
  onBubbleClick: (qIndex: number, optionIdx: number) => void;
  onJumpToQuestion: (qIndex: number) => void;
  onSubmitClick: () => void;
  lang: MockLang;
}

export const DigitalOmrSheet: React.FC<DigitalOmrSheetProps> = ({
  questions,
  currentQuestionIndex,
  responses,
  onBubbleClick,
  onJumpToQuestion,
  onSubmitClick,
  lang,
}) => {
  let answered = 0;
  let marked = 0;
  let unanswered = 0;

  for (const q of questions) {
    const r = responses[q.id];
    const hasOpt = r && r.chosenOption !== null && r.chosenOption !== undefined;
    const isMarked = r?.state === 'MARKED_FOR_REVIEW' || r?.state === 'ANSWERED_AND_MARKED_FOR_REVIEW';
    if (isMarked) marked += 1;
    if (hasOpt) answered += 1;
    else unanswered += 1;
  }

  return (
    <aside className="flex h-full flex-col border-l border-slate-300 bg-amber-50/40 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-amber-200 bg-amber-100/70 px-3 py-2.5 dark:border-slate-800 dark:bg-slate-800">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black tracking-wide text-amber-950 uppercase dark:text-amber-300">
            📝 {tr(lang, 'Digital OMR Sheet', 'डिजिटल OMR शीट', 'डिजिटल OMR उत्तरपत्रिका')}
          </span>
          <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-slate-700 dark:bg-slate-900 dark:text-slate-300">
            {answered}/{questions.length}
          </span>
        </div>
        <div className="mt-2 grid grid-cols-3 gap-1.5 text-center text-[10px] font-bold">
          <div className="rounded bg-emerald-100 px-1.5 py-1 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-300">
            {tr(lang, 'Filled', 'भरे', 'भरलेले')}: {answered}
          </div>
          <div className="rounded bg-purple-100 px-1.5 py-1 text-purple-900 dark:bg-purple-950 dark:text-purple-300">
            {tr(lang, 'Marked', 'चिह्नित', 'चिन्हांकित')}: {marked}
          </div>
          <div className="rounded bg-slate-200 px-1.5 py-1 text-slate-700 dark:bg-slate-700 dark:text-slate-200">
            {tr(lang, 'Blank', 'खाली', 'रिकामे')}: {unanswered}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-2.5">
        <div className="space-y-1">
          {questions.map((q, qIdx) => {
            const resp = responses[q.id];
            const chosen = resp?.chosenOption;
            const isCurrent = qIdx === currentQuestionIndex;
            const isMarked =
              resp?.state === 'MARKED_FOR_REVIEW' ||
              resp?.state === 'ANSWERED_AND_MARKED_FOR_REVIEW';

            return (
              <div
                key={q.id}
                className={`flex items-center justify-between rounded-lg border px-2.5 py-1.5 text-xs transition ${
                  isCurrent
                    ? 'border-amber-500 bg-amber-100/80 dark:border-amber-600 dark:bg-amber-950/40'
                    : isMarked
                      ? 'border-purple-300 bg-purple-50/50 dark:border-purple-800 dark:bg-purple-950/20'
                      : 'border-slate-200/80 bg-white dark:border-slate-800 dark:bg-slate-950/40'
                }`}
              >
                <button
                  type="button"
                  onClick={() => onJumpToQuestion(qIdx)}
                  className="w-11 text-left font-mono text-[11px] font-bold text-slate-700 hover:text-sky-600 dark:text-slate-300"
                >
                  Q.{String(qIdx + 1).padStart(2, '0')}
                </button>

                <div className="flex items-center gap-2">
                  {[0, 1, 2, 3].map((optIdx) => {
                    const isFilled = chosen === optIdx;
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() => onBubbleClick(qIdx, optIdx)}
                        aria-label={`Q${qIdx + 1} option ${String.fromCharCode(65 + optIdx)}`}
                        className={`flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-black transition ${
                          isFilled
                            ? 'border-slate-900 bg-slate-900 text-white shadow-inner dark:border-amber-400 dark:bg-amber-500 dark:text-slate-950'
                            : 'border-rose-400/70 bg-white text-rose-700 hover:border-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-300'
                        }`}
                      >
                        {String.fromCharCode(65 + optIdx)}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="border-t border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
        <button
          type="button"
          onClick={onSubmitClick}
          className="w-full rounded-xl bg-emerald-600 py-2.5 text-xs font-bold text-white shadow hover:bg-emerald-700 active:scale-95"
        >
          {tr(lang, 'Submit OMR Sheet', 'OMR सबमिट करें', 'OMR उत्तरपत्रिका सबमिट करा')}
        </button>
      </div>
    </aside>
  );
};
