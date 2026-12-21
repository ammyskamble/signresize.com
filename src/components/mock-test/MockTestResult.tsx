import React, { useState, useRef, useEffect } from 'react';
import type {
  TestManifest,
  TestResultSummary,
  CandidateResponse,
  MockLang,
} from '../../types/mockTest';
import { tr, loc, locOptions, fmtMark, getCategories, hubHref } from './mockI18n';
import { newFeedbackDraft, saveFeedback, type FeedbackDraft } from '../../utils/visitorFeedback';

interface MockTestResultProps {
  manifest: TestManifest;
  result: TestResultSummary;
  responses: Record<string, CandidateResponse>;
  onReattempt: () => void;
  onReattemptWrong?: () => void;
  bookmarkedIds?: string[];
  onToggleBookmark?: (questionId: string) => void;
  lang: MockLang;
}

export const MockTestResult: React.FC<MockTestResultProps> = ({
  manifest,
  result,
  responses,
  onReattempt,
  onReattemptWrong,
  bookmarkedIds = [],
  onToggleBookmark,
  lang: initialLang,
}) => {
  const [lang, setLang] = useState<MockLang>(initialLang);
  useEffect(() => {
    setLang(initialLang);
  }, [initialLang]);
  const categories = getCategories(manifest);
  const [selectedCategory, setSelectedCategory] = useState<string>(categories[0]?.id ?? '');
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'unattempted' | 'marked' | 'saved'>('all');
  const missedCount = manifest.questions.filter((q) => responses[q.id]?.chosenOption !== q.answer).length;

  // Honest post-test review & optional suggestion popup (writes real feedback to /api/feedback/; never fabricates ratings)
  const feedbackDraftRef = useRef<FeedbackDraft | null>(null);
  const [ratingChoice, setRatingChoice] = useState<'good' | 'okay' | 'difficult' | ''>('');
  const [feedbackCategory, setFeedbackCategory] = useState<'improvement' | 'change' | 'feature' | 'question-fix' | ''>('');
  const [reviewText, setReviewText] = useState('');
  const [reviewStatus, setReviewStatus] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [reviewError, setReviewError] = useState('');
  const [showFeedbackPopup, setShowFeedbackPopup] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setShowFeedbackPopup(true), 900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!showFeedbackPopup) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowFeedbackPopup(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showFeedbackPopup]);

  useEffect(() => {
    if (!showFeedbackPopup || reviewStatus !== 'saved') return;
    const closeTimer = window.setTimeout(() => setShowFeedbackPopup(false), 1400);
    return () => window.clearTimeout(closeTimer);
  }, [showFeedbackPopup, reviewStatus]);

  const CATEGORY_NAMES: Record<string, string> = {
    improvement: 'Improvement',
    change: 'Change Needed',
    feature: 'New Feature',
    'question-fix': 'Question / UI Fix',
  };

  const resolveKind = (
    rating: 'good' | 'okay' | 'difficult' | '',
    category: string,
    message: string
  ): 'experience' | 'problem' | 'suggestion' => {
    if (message && (!rating || category === 'feature' || category === 'improvement' || category === 'change')) {
      return 'suggestion';
    }
    if (rating === 'difficult' || category === 'question-fix') {
      return 'problem';
    }
    return 'experience';
  };

  const submitVisitorFeedback = async (opts?: {
    rating?: 'good' | 'okay' | 'difficult' | '';
    withMessage?: boolean;
  }) => {
    const nextRating = opts?.rating !== undefined ? opts.rating : ratingChoice;
    const trimmedMessage = opts?.withMessage === false ? '' : reviewText.trim();
    if (!nextRating && !trimmedMessage) return;

    if (opts?.rating !== undefined) setRatingChoice(opts.rating);
    setReviewStatus('saving');
    setReviewError('');
    try {
      feedbackDraftRef.current ??= newFeedbackDraft();
      await saveFeedback(feedbackDraftRef.current, {
        kind: resolveKind(nextRating, feedbackCategory, trimmedMessage),
        rating: nextRating,
        category: feedbackCategory ? CATEGORY_NAMES[feedbackCategory] : undefined,
        message: trimmedMessage,
        tool: manifest.id,
        source: 'widget',
      });
      setReviewStatus('saved');
    } catch (err) {
      setReviewStatus('error');
      setReviewError(err instanceof Error ? err.message : 'Could not save feedback.');
    }
  };

  const activeCategory = categories.find((c) => c.id === selectedCategory) || categories[0];
  const categoryName = activeCategory ? loc(activeCategory.label, lang) : '';
  const targetCutoff = activeCategory?.cutoff ?? 0;
  const diffFromCutoff = Number((result.netScore - targetCutoff).toFixed(2));
  const isQualified = diffFromCutoff >= 0;

  // Pass-only papers (e.g. MPSC / UPSC CSAT): compare against the qualifying mark instead of a cut-off
  const qualifyingMarks =
    manifest.qualifyingPct !== undefined
      ? manifest.qualifyingPct === 33 && result.maxMarks === 200
        ? 66.67
        : Number(((result.maxMarks * manifest.qualifyingPct) / 100).toFixed(2))
      : null;
  const qualifyingDiff = qualifyingMarks !== null ? Number((result.netScore - qualifyingMarks).toFixed(2)) : 0;

  const plusMark = `+${fmtMark(manifest.marksPerCorrect)}`;
  const minusMark = `-${fmtMark(manifest.negativeMark)}`;
  const examName = loc(manifest.examTitle, lang);

  // Filter questions for review
  const filteredQuestions = manifest.questions.filter((q) => {
    const resp = responses[q.id];
    const isAnswered =
      resp &&
      (resp.state === 'ANSWERED' ||
        resp.state === 'ANSWERED_AND_MARKED_FOR_REVIEW') &&
      resp.chosenOption !== null;

    if (reviewFilter === 'incorrect') {
      return isAnswered && resp.chosenOption !== q.answer;
    }
    if (reviewFilter === 'unattempted') {
      return !isAnswered;
    }
    if (reviewFilter === 'marked') {
      return (
        resp?.state === 'MARKED_FOR_REVIEW' ||
        resp?.state === 'ANSWERED_AND_MARKED_FOR_REVIEW'
      );
    }
    if (reviewFilter === 'saved') {
      return bookmarkedIds.includes(q.id);
    }
    return true;
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <nav className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
        <a
          href={hubHref(manifest)}
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          ← {tr(lang, 'All', 'सभी', 'सर्व')} {examName} {tr(lang, 'mock tests', 'मॉक टेस्ट', 'सराव चाचण्या')}
        </a>
        <div className="flex items-center gap-2">
          <a href="/mock-test/" className="rounded-lg px-3 py-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white">
            {tr(lang, 'All Exams', 'सभी परीक्षाएँ', 'सर्व परीक्षा')}
          </a>
          <a href="/" className="rounded-lg px-3 py-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white">
            🏠 {tr(lang, 'SignResize Home', 'होम', 'मुख्यपृष्ठ')}
          </a>
        </div>
      </nav>
      {/* Celebration / Completion Banner */}
      <div className="rounded-2xl bg-gradient-to-r from-sky-800 to-indigo-900 p-6 text-white shadow-xl sm:p-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <span className="inline-block rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-bold tracking-wide text-emerald-300 uppercase">
              {tr(lang, '✓ Test Completed Successfully', '✓ टेस्ट सफलतापूर्वक सबमिट हुआ', '✓ परीक्षा यशस्वीरित्या सबमिट झाली')}
            </span>
            <h1 className="mt-2 text-2xl font-black sm:text-3xl">
              {loc(result.testTitle, lang)}
            </h1>
            <p className="mt-1 text-xs text-sky-200">
              {manifest.sections.some((s) => s.marksPerCorrect !== undefined && s.marksPerCorrect !== manifest.marksPerCorrect)
                ? tr(
                    lang,
                    `${examName} sectional marking: 1/4 negative penalty per section (+1.25/−0.3125, +1/−0.25, +0.5/−0.125).`,
                    `${examName} अनुभागीय अंकन: प्रत्येक खंड में 1/4 नकारात्मक अंक (+1.25/−0.3125, +1/−0.25, +0.5/−0.125)।`,
                    `${examName} विभागवार गुणदान: प्रत्येक विभागात 1/4 नकारात्मक गुण (+1.25/−0.3125, +1/−0.25, +0.5/−0.125).`
                  )
                : manifest.sections.some((s) => s.negativeMark !== undefined && s.negativeMark !== manifest.negativeMark)
                  ? tr(
                      lang,
                      `${examName} marking: ${plusMark} per correct answer, ${minusMark} per wrong answer (0 negative marking in Decision Making).`,
                      `${examName} अंकन: सही उत्तर पर ${plusMark}, गलत उत्तर पर ${minusMark} (निर्णय क्षमता में कोई नकारात्मक अंक नहीं)।`,
                      `${examName} गुणदान: बरोबर उत्तरास ${plusMark}, चुकीस ${minusMark} (निर्णय क्षमता विभागात नकारात्मक गुण नाहीत).`
                    )
                  : tr(
                      lang,
                      `${examName} marking: ${plusMark} per correct answer, ${minusMark} per incorrect answer.`,
                      `${examName} अंकन: सही उत्तर पर ${plusMark}, गलत उत्तर पर ${minusMark} अंक।`,
                      `${examName} गुणदान: बरोबर उत्तरास ${plusMark}, चुकीच्या उत्तरास ${minusMark} गुण.`
                    )}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {onReattemptWrong && missedCount > 0 && (
              <button
                onClick={onReattemptWrong}
                className="flex items-center gap-2 rounded-xl bg-amber-500 px-4 py-3 text-xs font-bold text-slate-950 shadow hover:bg-amber-400 active:scale-95 sm:text-sm"
              >
                🎯 {tr(lang, `Re-attempt Wrong/Skipped (${missedCount})`, `गलत/छूटे पुनः हल करें (${missedCount})`, `चुकलेले पुन्हा सोडवा (${missedCount})`)}
              </button>
            )}
            <button
              onClick={onReattempt}
              className="flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-sky-900 shadow hover:bg-sky-50 active:scale-95"
            >
              ↻ {tr(lang, 'Re-attempt Test (Free)', 'पुनः प्रयास करें (Re-attempt)', 'पुन्हा सोडवा (मोफत)')}
            </button>
          </div>
        </div>

        {/* Primary Score KPI Grid */}
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4 md:gap-4">
          <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
            <span className="text-xs text-sky-200">
              {tr(lang, 'Net Score', 'कुल अंक (Net Score)', 'एकूण गुण')}
            </span>
            <p className="mt-1 text-2xl font-black sm:text-3xl">
              {result.netScore}{' '}
              <span className="text-sm font-normal text-sky-200">/ {result.maxMarks}</span>
            </p>
          </div>

          <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
            <span className="text-xs text-sky-200">
              {tr(lang, 'Accuracy', 'सटीकता (Accuracy)', 'अचूकता')}
            </span>
            <p className="mt-1 text-2xl font-black text-emerald-400 sm:text-3xl">
              {result.accuracyPct}%
            </p>
          </div>

          <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
            <span className="text-xs text-sky-200">
              {tr(lang, 'Attempted', 'प्रयास (Attempted)', 'सोडवलेले')}
            </span>
            <p className="mt-1 text-2xl font-black sm:text-3xl">
              {result.attempted}{' '}
              <span className="text-sm font-normal text-sky-200">/ {result.totalQuestions}</span>
            </p>
          </div>

          <div className="rounded-xl bg-white/10 p-4 backdrop-blur-sm">
            <span className="text-xs text-sky-200">
              {tr(lang, 'Time Taken', 'व्यतीत समय', 'लागलेला वेळ')}
            </span>
            <p className="mt-1 text-2xl font-black sm:text-3xl">
              {Math.floor(result.timeSpentSec / 60)}m {result.timeSpentSec % 60}s
            </p>
          </div>
        </div>

        {/* Detailed Marks Breakdown */}
        <div className="mt-4 flex flex-wrap gap-4 border-t border-white/10 pt-4 text-xs text-sky-100">
          <div>
            <span className="text-emerald-400 font-bold">+{fmtMark(result.positiveMarks)}</span>{' '}
            {tr(lang, 'Correct Answers', 'सही उत्तर', 'बरोबर उत्तरे')} (
            {manifest.sections.some((s) => s.marksPerCorrect !== undefined && s.marksPerCorrect !== manifest.marksPerCorrect)
              ? `${result.correct}`
              : `${plusMark} × ${result.correct}`}
            )
          </div>
          <div>
            <span className="text-rose-400 font-bold">-{fmtMark(result.negativeMarks)}</span>{' '}
            {tr(lang, 'Negative Marking', 'नेगेटिव मार्किंग', 'नकारात्मक गुण')} (
            {manifest.sections.some((s) => (s.negativeMark !== undefined && s.negativeMark !== manifest.negativeMark) || (s.marksPerCorrect !== undefined && s.marksPerCorrect !== manifest.marksPerCorrect))
              ? `${result.incorrect}`
              : `${minusMark} × ${result.incorrect}`}
            )
          </div>
          <div>
            <span className="text-slate-300 font-bold">{result.unattempted}</span> {tr(lang, 'Unattempted (0 marks)', 'प्रयास नहीं किए (0 अंक)', 'न सोडवलेले (0 गुण)')}
          </div>
        </div>
      </div>

      {qualifyingMarks !== null ? (
        /* Pass-only paper: qualifying-mark check */
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-lg font-bold text-slate-800 dark:text-white">
            {tr(lang, 'Qualifying Paper Check', 'क्वालीफाइंग पेपर स्थिति', 'पात्रता (क्वालिफायिंग) तपासणी')}
          </h2>
          <p className="text-xs text-slate-500">
            {tr(
              lang,
              `This paper is qualifying only: you need ${manifest.qualifyingPct}% (${qualifyingMarks} / ${result.maxMarks}). Its marks are not added to merit, but negative marks still count.`,
              `यह पेपर केवल क्वालीफाइंग है: ${manifest.qualifyingPct}% (${qualifyingMarks} / ${result.maxMarks}) आवश्यक। अंक मेरिट में नहीं जुड़ते, पर नकारात्मक अंक लागू होते हैं।`,
              `हा पेपर फक्त पात्रतेसाठी आहे: ${manifest.qualifyingPct}% (${qualifyingMarks} / ${result.maxMarks}) गुण आवश्यक. हे गुण गुणवत्ता यादीत धरले जात नाहीत, पण नकारात्मक गुण लागू होतात.`
            )}
          </p>
          <div className="mt-4 flex items-center gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/50">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full text-xl ${
                qualifyingDiff >= 0
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400'
                  : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400'
              }`}
            >
              {qualifyingDiff >= 0 ? '✓' : '▲'}
            </div>
            <p className="text-sm font-bold text-slate-800 dark:text-white">
              {qualifyingDiff >= 0
                ? tr(lang, `Qualified: ${result.netScore} is ${qualifyingDiff} above the qualifying mark.`, `क्वालीफाइड: ${result.netScore} अंक, आवश्यक अंक से ${qualifyingDiff} अधिक।`, `पात्र: ${result.netScore} गुण, आवश्यक गुणांपेक्षा ${qualifyingDiff} ने जास्त.`)
                : tr(lang, `Not qualified yet: you need ${Math.abs(qualifyingDiff)} more marks.`, `अभी क्वालीफाइड नहीं: ${Math.abs(qualifyingDiff)} अंक और चाहिए।`, `अद्याप पात्र नाही: आणखी ${Math.abs(qualifyingDiff)} गुण हवेत.`)}
            </p>
          </div>
        </div>
      ) : manifest.omitCutoffComparison ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-base font-bold text-slate-800 dark:text-white">
            {tr(lang, 'Practice Score Notice', 'अभ्यास स्कोर सूचना', 'सराव गुण सूचना')}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {tr(
              lang,
              'This is a practice score. SignResize does not publish an All-India Rank or an official cut-off for this exam.',
              'यह एक अभ्यास स्कोर है। SignResize इस परीक्षा के लिए अखिल भारतीय रैंक या आधिकारिक कट-ऑफ प्रकाशित नहीं करता है।',
              'हा सराव स्कोर आहे. SignResize या परीक्षेसाठी अखिल भारतीय रँक किंवा अधिकृत कट-ऑफ जाहीर करत नाही.'
            )}
          </p>
        </div>
      ) : (
      /* Honest Category Cut-off Comparison (NO FAKE PERCENTILES) */
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-white">
              {tr(lang, 'Previous-Year Cut-off Benchmark', 'पिछले वर्ष के कट-ऑफ से तुलना', 'मागील वर्षाच्या कट-ऑफशी तुलना')}
            </h2>
            <p className="text-xs text-slate-500">
              {manifest.cutoffNote
                ? loc(manifest.cutoffNote, lang)
                : tr(
                    lang,
                    `Indicative benchmark based on previously published ${examName} cut-offs (no fake percentiles):`,
                    `पिछले प्रकाशित ${examName} कट-ऑफ पर आधारित अनुमानित तुलना (कोई काल्पनिक रैंक नहीं):`,
                    `पूर्वी जाहीर झालेल्या ${examName} कट-ऑफवर आधारित अंदाजे तुलना (कोणतीही काल्पनिक रँक नाही):`
                  )}
            </p>
          </div>

          {/* Category Dropdown */}
          <div className="flex items-center gap-2">
            <label
              htmlFor="mock-result-category-select"
              className="text-xs font-semibold text-slate-600 dark:text-slate-300"
            >
              {tr(lang, 'Category:', 'श्रेणी (Category):', 'प्रवर्ग:')}
            </label>
            <select
              id="mock-result-category-select"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            >
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {loc(c.label, lang)} ({tr(lang, 'Cut-off', 'कट-ऑफ', 'कट-ऑफ')} ~{c.cutoff})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center justify-between gap-4 rounded-xl border border-slate-100 bg-slate-50 p-4 sm:flex-row dark:border-slate-800 dark:bg-slate-800/50">
          <div className="flex items-center gap-4">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-full text-xl ${
                isQualified
                  ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400'
                  : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-400'
              }`}
            >
              {isQualified ? '✓' : '▲'}
            </div>
            <div>
              <p className="text-sm font-bold text-slate-800 dark:text-white">
                {isQualified
                  ? tr(lang, `Strong Performance! Your score exceeds the ${categoryName} historical cut-off by +${diffFromCutoff} marks.`, `बधाई हो! आपका स्कोर ${categoryName} श्रेणी के कट-ऑफ से +${diffFromCutoff} अंक अधिक है।`, `उत्तम कामगिरी! तुमचे गुण ${categoryName} प्रवर्गाच्या कट-ऑफपेक्षा +${diffFromCutoff} ने जास्त आहेत.`)
                  : tr(lang, `Keep Improving! You need +${Math.abs(diffFromCutoff)} more marks to clear the ${categoryName} benchmark cut-off.`, `तैयारी जारी रखें! ${categoryName} कट-ऑफ पार करने हेतु आपको और +${Math.abs(diffFromCutoff)} अंकों की आवश्यकता है।`, `सराव सुरू ठेवा! ${categoryName} कट-ऑफ पार करण्यासाठी आणखी +${Math.abs(diffFromCutoff)} गुण हवेत.`)}
              </p>
              <p className="text-xs text-slate-500">
                {tr(lang, `Your Score: ${result.netScore} | Target Cut-off: ${targetCutoff} Marks`, `आपका स्कोर: ${result.netScore} | लक्षित कट-ऑफ: ${targetCutoff} अंक`, `तुमचे गुण: ${result.netScore} | लक्ष्य कट-ऑफ: ${targetCutoff} गुण`)}
              </p>
            </div>
          </div>
        </div>
      </div>
      )}

      {/* Section-Wise Performance Breakdown */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-lg font-bold text-slate-800 dark:text-white">
          {tr(lang, 'Section-Wise Performance', 'अनुभाग-वार प्रदर्शन (Section-Wise Analysis)', 'विभागनिहाय कामगिरी')}
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b bg-slate-50 text-slate-500 dark:border-slate-800 dark:bg-slate-800">
              <tr>
                <th className="p-3 font-semibold">{tr(lang, 'Section', 'अनुभाग (Section)', 'विभाग')}</th>
                <th className="p-3 text-center font-semibold">{tr(lang, 'Total Qs', 'कुल प्रश्न', 'एकूण प्रश्न')}</th>
                <th className="p-3 text-center font-semibold text-emerald-600">{tr(lang, 'Correct', 'सही', 'बरोबर')}</th>
                <th className="p-3 text-center font-semibold text-rose-600">{tr(lang, 'Wrong', 'गलत', 'चूक')}</th>
                <th className="p-3 text-center font-semibold text-slate-400">{tr(lang, 'Skipped', 'छोड़े', 'सोडलेले')}</th>
                <th className="p-3 text-right font-semibold">{tr(lang, 'Net Marks', 'प्राप्त अंक', 'निव्वळ गुण')}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {result.sections.map((sec) => (
                <tr key={sec.sectionId} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40">
                  <td className="p-3 font-bold text-slate-800 dark:text-white">
                    {loc(sec.name, lang)}
                  </td>
                  <td className="p-3 text-center text-slate-600 dark:text-slate-300">
                    {sec.totalQuestions}
                  </td>
                  <td className="p-3 text-center font-bold text-emerald-600">
                    {sec.correct}
                  </td>
                  <td className="p-3 text-center font-bold text-rose-600">
                    {sec.incorrect}
                  </td>
                  <td className="p-3 text-center text-slate-400">
                    {sec.unattempted}
                  </td>
                  <td className="p-3 text-right font-black text-sky-600 dark:text-sky-400">
                    {fmtMark(sec.marksScored)} / {fmtMark(sec.maxMarks)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Personalized "How to Improve" Action Plan */}
      {(() => {
        const idealSecPerQ = result.totalQuestions > 0 ? Math.round(result.durationSec / result.totalQuestions) : 60;
        const avgSecAttempted = result.attempted > 0 ? Math.round(result.timeSpentSec / result.attempted) : 0;
        const skippedRatio = result.totalQuestions > 0 ? result.unattempted / result.totalQuestions : 0;
        const usedTimeRatio = result.durationSec > 0 ? result.timeSpentSec / result.durationSec : 0;

        // Top 3 weakest topics sorted by lowest accuracy
        const topWeakTopics = [...result.topicWeakness]
          .filter((t) => t.status === 'weak' || t.accuracyPct < 70)
          .slice(0, 3);

        // Weakest section link mapping for UPSC Prelims
        const upscSectionLinks: Record<string, { href: string; en: string; hi: string }> = {
          polity: { href: '/mock-test/upsc-prelims/polity-governance-sectional-test/', en: 'Polity Sectional (25Q)', hi: 'राजव्यवस्था सेक्शनल (25Q)' },
          economy: { href: '/mock-test/upsc-prelims/economy-development-sectional-test/', en: 'Economy Sectional (25Q)', hi: 'अर्थव्यवस्था सेक्शनल (25Q)' },
          environment: { href: '/mock-test/upsc-prelims/environment-geography-sectional-test/', en: 'Environment & Geo Sectional (25Q)', hi: 'पर्यावरण व भूगोल सेक्शनल (25Q)' },
          history: { href: '/mock-test/upsc-prelims/history-culture-sectional-test/', en: 'History Sectional (25Q)', hi: 'इतिहास सेक्शनल (25Q)' },
          geography: { href: '/mock-test/upsc-prelims/geography-sectional-test/', en: 'Geography Sectional (25Q)', hi: 'भूगोल सेक्शनल (25Q)' },
          science: { href: '/mock-test/upsc-prelims/science-tech-sectional-test/', en: 'Science & Tech Sectional (25Q)', hi: 'विज्ञान एवं प्रौद्योगिकी सेक्शनल (25Q)' },
          current: { href: '/mock-test/upsc-prelims/current-affairs-sectional-test/', en: 'Current Affairs Sectional (25Q)', hi: 'समसामयिकी सेक्शनल (25Q)' },
          comprehension: { href: '/mock-test/upsc-prelims/csat-paper-2-full-mock-test-1/', en: 'Full CSAT Paper-II (80Q)', hi: 'पूर्ण CSAT पेपर-II (80Q)' },
          quant: { href: '/mock-test/upsc-prelims/csat-paper-2-mock-test-1/', en: 'CSAT Mini-Mock (20Q)', hi: 'CSAT मिनी-मॉक (20Q)' },
          reasoning: { href: '/mock-test/upsc-prelims/csat-paper-2-mock-test-1/', en: 'CSAT Mini-Mock (20Q)', hi: 'CSAT मिनी-मॉक (20Q)' },
        };

        const upPoliceSectionLinks: Record<string, { href: string; en: string; hi: string }> = {
          gk: { href: '/mock-test/up-police-constable/gk-sectional-test/', en: 'GK Sectional (38Q)', hi: 'सामान्य ज्ञान सेक्शनल (38Q)' },
          hindi: { href: '/mock-test/up-police-constable/general-hindi-sectional-test/', en: 'General Hindi Sectional (37Q)', hi: 'सामान्य हिंदी सेक्शनल (37Q)' },
          quant: { href: '/mock-test/up-police-constable/numerical-ability-sectional-test/', en: 'Maths Sectional (38Q)', hi: 'गणित सेक्शनल (38Q)' },
          reasoning: { href: '/mock-test/up-police-constable/reasoning-aptitude-sectional-test/', en: 'Reasoning Sectional (37Q)', hi: 'तर्कशक्ति सेक्शनल (37Q)' },
        };

        const sortedWeakSections = [...result.sections]
          .filter((s) => s.marksScored < s.maxMarks)
          .sort((a, b) => (a.maxMarks > 0 ? a.marksScored / a.maxMarks : 0) - (b.maxMarks > 0 ? b.marksScored / b.maxMarks : 0));

        const recommendedLinks =
          manifest.exam === 'upsc-prelims'
            ? sortedWeakSections
                .map((s) => upscSectionLinks[s.sectionId])
                .filter((x): x is { href: string; en: string; hi: string } => Boolean(x))
                .filter((x, idx, arr) => arr.findIndex((y) => y.href === x.href) === idx)
                .slice(0, 2)
            : manifest.exam === 'up-police-constable'
              ? sortedWeakSections
                  .map((s) => upPoliceSectionLinks[s.sectionId])
                  .filter((x): x is { href: string; en: string; hi: string } => Boolean(x))
                  .filter((x, idx, arr) => arr.findIndex((y) => y.href === x.href) === idx)
                  .slice(0, 2)
              : [];

        const negTip =
          result.incorrect === 0
            ? tr(
                lang,
                result.attempted === 0
                  ? 'You did not attempt any questions yet. Try answering high-confidence items first to get a real diagnostic.'
                  : 'Zero negative marks lost! Your selection discipline is strong — gradually increase confident attempts.',
                result.attempted === 0
                  ? 'आपने अभी कोई प्रश्न हल नहीं किया। वास्तविक विश्लेषण के लिए पहले सुनिश्चित प्रश्न हल करें।'
                  : 'शून्य नकारात्मक अंक! आपकी सटीकता चयन क्षमता मजबूत है — आत्मविश्वास वाले प्रयास धीरे-धीरे बढ़ाएँ।',
                result.attempted === 0
                  ? 'तुम्ही अद्याप कोणताही प्रश्न सोडवला नाही. विश्लेषणासाठी आधी खात्रीचे प्रश्न सोडवा.'
                  : 'शून्य नकारात्मक गुण! तुमची अचूकता उत्तम आहे — खात्रीशीर प्रयत्न हळूहळू वाढवा.'
              )
            : result.accuracyPct < 55
              ? tr(
                  lang,
                  `Negative marking cost you −${fmtMark(result.negativeMarks)} marks (${result.incorrect} wrong). Avoid blind guesses — attempt only when you can eliminate at least two options.`,
                  `नकारात्मक अंकन से आपके −${fmtMark(result.negativeMarks)} अंक कटे (${result.incorrect} गलत)। अंधे अनुमान से बचें — केवल तभी हल करें जब कम से कम दो विकल्प हटा सकें।`,
                  `नकारात्मक गुणांमुळे तुमचे −${fmtMark(result.negativeMarks)} गुण कमी झाले (${result.incorrect} चूक). अंदाज लावणे टाळा — किमान दोन पर्याय वगळता येतील तेव्हाच सोडवा.`
                )
              : result.accuracyPct < 75
                ? tr(
                    lang,
                    `You lost −${fmtMark(result.negativeMarks)} marks to ${result.incorrect} wrong ${result.incorrect === 1 ? 'answer' : 'answers'}. Re-read extreme words ("only", "all", "never") in statement questions to push accuracy above 75%.`,
                    `${result.incorrect} गलत उत्तरों से −${fmtMark(result.negativeMarks)} अंक कटे। सटीकता 75% से ऊपर लाने के लिए कथनों में "केवल", "सभी", "कभी नहीं" जैसे शब्दों पर विशेष ध्यान दें।`,
                    `${result.incorrect} चुकीच्या उत्तरांमुळे −${fmtMark(result.negativeMarks)} गुण कमी झाले. अचूकता 75% च्या पुढे नेण्यासाठी "फक्त", "सर्व", "कधीच नाही" अशा शब्दांची काळजी घ्या.`
                  )
                : tr(
                    lang,
                    `Strong accuracy (${result.accuracyPct}%)! Only −${fmtMark(result.negativeMarks)} lost to negative marking. Focus on converting borderline skipped questions into calculated attempts.`,
                    `मजबूत सटीकता (${result.accuracyPct}%)! नकारात्मक अंकन से केवल −${fmtMark(result.negativeMarks)} कटे। अब सीमांत छोड़े गए प्रश्नों को सोचे-समझे प्रयासों में बदलें।`,
                    `उत्तम अचूकता (${result.accuracyPct}%)! नकारात्मक गुणांमुळे फक्त −${fmtMark(result.negativeMarks)} कमी झाले. आता वगळलेल्या प्रश्नांपैकी खात्रीशीर प्रश्न वाढवा.`
                  );

        const paceTip =
          skippedRatio > 0.4 && usedTimeRatio >= 0.9
            ? tr(
                lang,
                `Time ran tight (${result.unattempted} skipped). Use a two-pass strategy: clear easy items under ${idealSecPerQ}s first and park lengthy statements for round two.`,
                `समय कम पड़ा (${result.unattempted} छूटे)। दो-चरण रणनीति अपनाएँ: पहले ${idealSecPerQ} सेकंड से कम वाले आसान प्रश्न हल करें और लंबे प्रश्न दूसरे चरण में देखें।`,
                `वेळ कमी पडला (${result.unattempted} वगळले). दोन-फेऱ्यांची पद्धत वापरा: आधी ${idealSecPerQ} सेकंदांपेक्षा कमी वेळ लागणारे सोपे प्रश्न सोडवा.`
              )
            : skippedRatio > 0.4
              ? tr(
                  lang,
                  `You left ${result.unattempted} questions unattempted with time remaining (avg ${avgSecAttempted}s/Q vs ${idealSecPerQ}s target). Practice full-length timed mocks to build decision confidence.`,
                  `समय शेष रहते हुए ${result.unattempted} प्रश्न छूटे (औसत ${avgSecAttempted}s/प्रश्न बनाम ${idealSecPerQ}s लक्ष्य)। निर्णय आत्मविश्वास बढ़ाने के लिए पूर्ण मॉक टेस्ट दें।`,
                  `वेळ शिल्लक असूनही ${result.unattempted} प्रश्न वगळले (सरासरी ${avgSecAttempted}s/प्रश्न विरुद्ध ${idealSecPerQ}s लक्ष्य). आत्मविश्वास वाढवण्यासाठी पूर्ण सराव चाचण्या द्या.`
                )
              : tr(
                  lang,
                  `Good pacing: ${avgSecAttempted}s avg per attempted question (ideal exam pace ~${idealSecPerQ}s/Q). Keep 10 minutes at the end to review flagged items.`,
                  `अच्छी गति: प्रति हल प्रश्न औसत ${avgSecAttempted}s (आदर्श गति ~${idealSecPerQ}s/प्रश्न)। चिह्नित प्रश्नों की समीक्षा के लिए अंत में 10 मिनट बचाएँ।`,
                  `चांगला वेग: प्रति प्रश्न सरासरी ${avgSecAttempted}s (आदर्श वेग ~${idealSecPerQ}s/प्रश्न). चिन्हांकित प्रश्नांच्या आढाव्यासाठी शेवटी 10 मिनिटे राखून ठेवा.`
                );

        return (
          <div className="mt-8 rounded-2xl border border-indigo-200 bg-gradient-to-br from-indigo-50/80 via-white to-violet-50/60 p-6 shadow-sm dark:border-indigo-900/50 dark:from-indigo-950/30 dark:via-slate-900 dark:to-violet-950/20">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-100 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-indigo-800 dark:bg-indigo-950 dark:text-indigo-300">
                  🧭 {tr(lang, 'Personalized Study Plan', 'व्यक्तिगत सुधार योजना', 'वैयक्तिक सुधारणा योजना')}
                </span>
                <h2 className="mt-1.5 text-lg font-bold text-slate-900 dark:text-white">
                  {tr(lang, 'How to Improve Your Score Next Attempt', 'अगले प्रयास में स्कोर कैसे बढ़ाएँ', 'पुढील प्रयत्नात गुण कसे वाढवाल')}
                </h2>
              </div>
              {(manifest.exam === 'upsc-prelims' || manifest.exam === 'mpsc-rajyaseva' || manifest.exam === 'up-police-constable') && (
                <a
                  href={`${hubHref(manifest)}#prep-tracker`}
                  className="rounded-lg border border-indigo-200 bg-white px-3 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-50 dark:border-indigo-800 dark:bg-slate-900 dark:text-indigo-300"
                >
                  {tr(lang, 'Open Mistake Notebook →', 'चूक पुस्तिका खोलें →', 'चूक वही उघडा →')}
                </a>
              )}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200/80 bg-white p-4 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300">
                <div className="font-bold text-slate-900 dark:text-white">
                  🎯 {tr(lang, 'Accuracy & Negative Marking', 'सटीकता एवं नकारात्मक अंकन', 'अचूकता आणि नकारात्मक गुण')}
                </div>
                <p className="mt-1">{negTip}</p>
              </div>
              <div className="rounded-xl border border-slate-200/80 bg-white p-4 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300">
                <div className="font-bold text-slate-900 dark:text-white">
                  ⏱️ {tr(lang, 'Time Management & Pacing', 'समय प्रबंधन एवं गति', 'वेळ व्यवस्थापन आणि वेग')}
                </div>
                <p className="mt-1">{paceTip}</p>
              </div>
            </div>

            {topWeakTopics.length > 0 && (
              <div className="mt-3 rounded-xl border border-rose-200/70 bg-rose-50/50 p-4 text-xs dark:border-rose-900/40 dark:bg-rose-950/20">
                <div className="font-bold text-rose-900 dark:text-rose-200">
                  📌 {tr(lang, 'Top Revision Priorities (Revise First):', 'प्रमुख पुनरावृत्ति प्राथमिकताएँ (पहले दोहराएँ):', 'मुख्य उजळणी प्राधान्यक्रम (आधी उजळणी करा):')}
                </div>
                <ul className="mt-1.5 flex flex-wrap gap-2">
                  {topWeakTopics.map((t) => (
                    <li
                      key={t.topic}
                      className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-rose-800 ring-1 ring-rose-200 dark:bg-slate-900 dark:text-rose-300 dark:ring-rose-800"
                    >
                      {loc(t.topicName, lang)} · {t.accuracyPct}% ({t.correct}/{t.totalQuestions})
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {recommendedLinks.length > 0 && (
              <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-indigo-100 pt-3 text-xs dark:border-indigo-900/40">
                <span className="font-bold text-slate-700 dark:text-slate-300">
                  {tr(lang, 'Recommended Next Practice:', 'अगला अनुशंसित अभ्यास:', 'पुढील शिफारस केलेला सराव:')}
                </span>
                {recommendedLinks.map((lnk) => (
                  <a
                    key={lnk.href}
                    href={lnk.href}
                    className="rounded-lg bg-indigo-600 px-3 py-1.5 font-bold text-white transition hover:bg-indigo-700"
                  >
                    {lang === 'hi' ? lnk.hi : lnk.en} →
                  </a>
                ))}
              </div>
            )}
          </div>
        );
      })()}

      {/* Topic-Wise Weakness Report (Core Differentiator: Instant Diagnostic) */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-white">
              {tr(lang, 'Topic-Wise Weakness Report', 'विषय-वार कमजोरी निदान (Topic-Wise Weakness Report)', 'घटकनिहाय कमकुवत बाजू अहवाल')}
            </h2>
            <p className="text-xs text-slate-500">
              {tr(lang, 'Identifies areas of improvement first so you know exactly what to revise:', 'कमजोर टॉपिक सबसे ऊपर सूचीबद्ध हैं ताकि आप लक्षित अभ्यास कर सकें:', 'कमकुवत घटक सर्वात वर दाखवले आहेत, म्हणजे नेमकी कुठे उजळणी करायची ते कळेल:')}
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {result.topicWeakness.map((item) => {
            const isWeak = item.status === 'weak';
            const isStrong = item.status === 'strong';

            return (
              <div
                key={item.topic}
                className={`rounded-xl border p-4 transition ${
                  isWeak
                    ? 'border-rose-200 bg-rose-50/50 dark:border-rose-900/40 dark:bg-rose-950/20'
                    : isStrong
                      ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-900/40 dark:bg-emerald-950/20'
                      : 'border-slate-200 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-800/20'
                }`}
              >
                <div className="flex items-start justify-between">
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white">
                    {loc(item.topicName, lang)}
                  </h3>
                  <span
                    className={`rounded px-2 py-0.5 text-[10px] font-bold uppercase ${
                      isWeak
                        ? 'bg-rose-200 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200'
                        : isStrong
                          ? 'bg-emerald-200 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200'
                          : 'bg-amber-200 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200'
                    }`}
                  >
                    {isWeak
                      ? tr(lang, 'Needs Practice', 'पुनरावृत्ति जरूरी', 'सराव आवश्यक')
                      : isStrong
                        ? tr(lang, 'Strong', 'मजबूत', 'मजबूत')
                        : tr(lang, 'Moderate', 'मध्यम', 'मध्यम')}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                  <span>{tr(lang, 'Accuracy', 'सटीकता', 'अचूकता')}: <strong className={isWeak ? 'text-rose-600' : 'text-emerald-600'}>{item.accuracyPct}%</strong></span>
                  <span>{item.correct} / {item.totalQuestions} {tr(lang, 'Correct', 'सही', 'बरोबर')}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Full Question Review & Worked Solutions */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-white">
              {tr(lang, 'Question Review & Worked Solutions', 'हल एवं विस्तृत व्याख्या (Question Review & Solutions)', 'प्रश्न आढावा व सविस्तर उत्तरे')}
            </h2>
            <p className="text-xs text-slate-500">
              {tr(lang, 'Complete worked solutions with step-by-step reasoning for every question:', 'प्रत्येक प्रश्न का आधिकारिक हल और चरणबद्ध व्याख्या:', 'प्रत्येक प्रश्नाचे स्पष्टीकरणासह सविस्तर उत्तर:')}
            </p>
          </div>
          {manifest.languages.length > 1 && (
            <div className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1 text-xs font-bold dark:border-slate-700 dark:bg-slate-800">
              {manifest.languages.map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  className={`rounded-lg px-2.5 py-1 transition ${
                    lang === l
                      ? 'bg-violet-600 text-white shadow-sm'
                      : 'text-slate-600 hover:bg-slate-200/70 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {l === 'en' ? 'English' : l === 'hi' ? 'हिंदी' : 'मराठी'}
                </button>
              ))}
            </div>
          )}

          {/* Filters */}
          <div className="flex flex-wrap gap-1.5">
            {[
              { id: 'all', label: tr(lang, 'All', 'सभी (All)', 'सर्व') },
              { id: 'incorrect', label: tr(lang, 'Incorrect Only', 'गलत उत्तर', 'फक्त चूक') },
              { id: 'unattempted', label: tr(lang, 'Unattempted', 'अनुत्तरित', 'न सोडवलेले') },
              { id: 'marked', label: tr(lang, 'Marked', 'चिह्नित', 'चिन्हांकित') },
              { id: 'saved', label: tr(lang, `Saved (${bookmarkedIds.length})`, `सहेजे (${bookmarkedIds.length})`, `जतन (${bookmarkedIds.length})`) },
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setReviewFilter(f.id as any)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                  reviewFilter === f.id
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 space-y-6">
          {filteredQuestions.length === 0 ? (
            <p className="py-8 text-center text-xs text-slate-500">
              {tr(lang, 'No questions matching this filter.', 'इस फिल्टर के तहत कोई प्रश्न नहीं है।', 'या फिल्टरमध्ये एकही प्रश्न नाही.')}
            </p>
          ) : (
            filteredQuestions.map((q) => {
              const globalIdx = manifest.questions.findIndex((item) => item.id === q.id);
              const resp = responses[q.id];
              const chosen = resp?.chosenOption;
              const isCorrect = chosen === q.answer;
              const isUnattempted = chosen === null || chosen === undefined;
              const secDef = manifest.sections.find((sec) => sec.id === q.section);
              const qPos = secDef?.marksPerCorrect ?? manifest.marksPerCorrect;
              const qNeg = secDef?.negativeMark ?? manifest.negativeMark;

              return (
                <div
                  key={q.id}
                  className={`rounded-xl border p-5 transition ${
                    isCorrect
                      ? 'border-emerald-200 bg-emerald-50/20 dark:border-emerald-900/30 dark:bg-emerald-950/10'
                      : isUnattempted
                        ? 'border-slate-200 bg-slate-50/30 dark:border-slate-800 dark:bg-slate-800/10'
                        : 'border-rose-200 bg-rose-50/20 dark:border-rose-900/30 dark:bg-rose-950/10'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-2 text-xs dark:border-slate-800">
                    <span className="font-bold text-slate-700 dark:text-slate-300">
                      Q.{globalIdx + 1} ({loc(manifest.sections.find((sec) => sec.id === q.section)?.name, lang) || q.section.toUpperCase()} · {loc(q.topicName, lang)})
                    </span>

                    <div className="flex items-center gap-2">
                      {resp?.timeSpentSec > 0 && (
                        <span className={`rounded px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                          resp.timeSpentSec <= 35
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : resp.timeSpentSec > 90
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                              : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                        }`}>
                          ⏱️ {resp.timeSpentSec}s {resp.timeSpentSec <= 35 ? '⚡' : resp.timeSpentSec > 90 ? '🐢' : ''}
                        </span>
                      )}
                      {onToggleBookmark && (
                        <button
                          type="button"
                          onClick={() => onToggleBookmark(q.id)}
                          className={`rounded border px-1.5 py-0.5 text-[10px] font-bold ${
                            bookmarkedIds.includes(q.id)
                              ? 'border-amber-400 bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                              : 'border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400'
                          }`}
                        >
                          {bookmarkedIds.includes(q.id) ? '★' : '☆'}
                        </button>
                      )}
                      <span
                        className={`font-bold ${
                          isCorrect
                            ? 'text-emerald-600'
                            : isUnattempted || qNeg === 0
                              ? 'text-slate-500'
                              : 'text-rose-600'
                        }`}
                      >
                        {isCorrect
                          ? `+${fmtMark(qPos)} ${tr(lang, 'Marks', 'अंक', 'गुण')}`
                          : isUnattempted
                            ? tr(lang, 'Skipped (0)', 'छोड़ा (0)', 'सोडला (0)')
                            : qNeg === 0
                              ? tr(lang, '0 Negative', '0 नकारात्मक', '0 नकारात्मक')
                              : `-${fmtMark(qNeg)} ${tr(lang, 'Negative', 'नकारात्मक', 'नकारात्मक')}`}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 whitespace-pre-line text-sm font-semibold text-slate-900 dark:text-white">
                    {loc(q.text, lang)}
                  </p>

                  <div className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                    {locOptions(q.options, lang).map((opt, oIdx) => {
                      const isOptionCorrect = oIdx === q.answer;
                      const isOptionChosen = oIdx === chosen;

                      let optClass =
                        'border-slate-200 bg-white text-slate-700 dark:border-slate-800 dark:bg-slate-800 dark:text-slate-200';
                      if (isOptionCorrect) {
                        optClass =
                          'border-emerald-500 bg-emerald-100 font-bold text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/80 dark:text-emerald-200';
                      } else if (isOptionChosen && !isCorrect) {
                        optClass =
                          'border-rose-400 bg-rose-100 font-bold text-rose-900 dark:border-rose-600 dark:bg-rose-950/80 dark:text-rose-200';
                      }

                      return (
                        <div
                          key={oIdx}
                          className={`flex items-center gap-2 rounded-lg border p-2.5 ${optClass}`}
                        >
                          <span className="font-bold">({String.fromCharCode(65 + oIdx)})</span>
                          <span>{opt}</span>
                          {isOptionCorrect && <span className="ml-auto text-emerald-700 dark:text-emerald-300">✓ {tr(lang, 'Correct Answer', 'सही उत्तर', 'बरोबर उत्तर')}</span>}
                          {isOptionChosen && !isCorrect && <span className="ml-auto text-rose-700 dark:text-rose-300">✗ {tr(lang, 'Your Choice', 'आपका उत्तर', 'तुमचे उत्तर')}</span>}
                        </div>
                      );
                    })}
                  </div>

                  {/* Worked Solution */}
                  <div className="mt-4 rounded-lg border border-sky-100 bg-sky-50/60 p-3.5 text-xs dark:border-sky-900/30 dark:bg-sky-950/20">
                    <p className="font-bold text-sky-900 dark:text-sky-200">
                      💡 {tr(lang, 'Step-by-Step Worked Solution:', 'चरणबद्ध हल एवं व्याख्या:', 'सविस्तर स्पष्टीकरण:')}
                    </p>
                    <p className="mt-1 whitespace-pre-line leading-relaxed text-sky-800 dark:text-sky-300">
                      {loc(q.solution, lang)}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
      {/* Post-Test Honest Review & Suggestion Card */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
              {tr(lang, 'Quick Feedback (Optional)', 'त्वरित प्रतिक्रिया (वैकल्पिक)', 'त्वरित अभिप्राय (ऐच्छिक)')}
            </span>
            <h3 className="mt-0.5 text-base font-bold text-slate-900 dark:text-white">
              {tr(lang, 'Feedback or Suggestion for This Mock Test', 'इस मॉक टेस्ट के लिए सुझाव या प्रतिक्रिया', 'या सराव चाचणीबद्दल अभिप्राय किंवा सूचना')}
            </h3>
            <p className="text-xs text-slate-500">
              {tr(
                lang,
                'Share an improvement, change needed, or new feature idea — completely optional.',
                'कोई सुधार, बदलाव या नया फीचर सुझाएँ — पूरी तरह वैकल्पिक।',
                'सुधारणा, बदल किंवा नवीन वैशिष्ट्याची सूचना द्या — पूर्णपणे ऐच्छिक.'
              )}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {(
              [
                { value: 'good', label: tr(lang, '👍 Good', '👍 अच्छा', '👍 उत्तम') },
                { value: 'okay', label: tr(lang, '👌 Okay', '👌 ठीक', '👌 ठीक') },
                { value: 'difficult', label: tr(lang, '⚠️ Needs Fix', '⚠️ सुधार जरूरी', '⚠️ सुधारणा हवी') },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                disabled={reviewStatus === 'saving'}
                onClick={() => submitVisitorFeedback({ rating: opt.value, withMessage: Boolean(reviewText.trim()) })}
                className={`rounded-xl border px-4 py-2 text-xs font-bold transition ${
                  ratingChoice === opt.value
                    ? 'border-sky-600 bg-sky-600 text-white shadow-sm'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
          <label htmlFor="result-inline-suggestion" className="sr-only">
            {tr(lang, 'Optional feedback or feature suggestion', 'वैकल्पिक सुझाव या प्रतिक्रिया', 'ऐच्छिक अभिप्राय किंवा सूचना')}
          </label>
          <input
            id="result-inline-suggestion"
            name="result-inline-suggestion"
            type="text"
            maxLength={1000}
            value={reviewText}
            onChange={(e) => {
              setReviewText(e.target.value);
              if (reviewStatus === 'saved') setReviewStatus('idle');
            }}
            placeholder={tr(
              lang,
              'Optional: suggest an improvement, change, new feature, or question fix…',
              'वैकल्पिक: कोई सुधार, बदलाव, नया फीचर या प्रश्न सुधार लिखें…',
              'ऐच्छिक: सुधारणा, बदल, नवीन वैशिष्ट्य किंवा प्रश्न दुरुस्ती लिहा…'
            )}
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
          />
          <button
            type="button"
            disabled={reviewStatus === 'saving' || (!reviewText.trim() && !ratingChoice)}
            onClick={() => submitVisitorFeedback({ withMessage: true })}
            className="rounded-xl bg-slate-900 px-4 py-2 text-xs font-bold text-white hover:bg-slate-800 disabled:opacity-50 dark:bg-sky-600 dark:hover:bg-sky-700"
          >
            {reviewStatus === 'saving'
              ? tr(lang, 'Saving…', 'सेव हो रहा है…', 'जतन होत आहे…')
              : tr(lang, 'Send Feedback', 'सुझाव भेजें', 'अभिप्राय पाठवा')}
          </button>
        </div>

        {reviewStatus === 'saved' && (
          <p className="mt-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            ✓ {tr(lang, 'Thank you! Your feedback has been recorded.', 'धन्यवाद! आपकी प्रतिक्रिया दर्ज हो गई है।', 'धन्यवाद! तुमचा अभिप्राय नोंदवला आहे.')}
          </p>
        )}
        {reviewStatus === 'error' && (
          <p className="mt-2 text-xs font-semibold text-rose-600 dark:text-rose-400">
            {reviewError}
          </p>
        )}
      </div>

      {/* Document Prep Cross-Link */}
      <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-6 sm:flex-row sm:items-center dark:border-indigo-900/40 dark:bg-indigo-950/20">
        <div>
          <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
            {tr(lang, `Ready to submit your ${examName} form?`, `${examName} आवेदन फॉर्म के लिए तैयार हैं?`, `${examName} अर्ज भरायला तयार आहात का?`)}
          </h3>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            {tr(lang, 'Resize your photograph & signature to exact portal KB and pixel bounds locally in your browser.', 'अपने ब्राउज़र में फोटो और हस्ताक्षर को परीक्षा पोर्टल के सटीक KB और पिक्सेल में बदलें।', 'ब्राउझरमध्येच फोटो आणि स्वाक्षरी अचूक KB व पिक्सेल आकारात तयार करा.')}
          </p>
        </div>
        <a
          href="/"
          className="shrink-0 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow hover:bg-indigo-700"
        >
          {tr(lang, 'Open Photo & Sign Resizer →', 'फोटो और साइन रिसाइज़र खोलें →', 'फोटो आणि स्वाक्षरी रिसायझर →')}
        </a>
      </div>

      {/* Optional Post-Submit Feedback & Feature Suggestion Popup */}
      {showFeedbackPopup && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="post-submit-feedback-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowFeedbackPopup(false);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-[2px]"
        >
          <div className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setShowFeedbackPopup(false)}
              aria-label={tr(lang, 'Close feedback popup', 'प्रतिक्रिया पॉपअप बंद करें', 'अभिप्राय पॉपअप बंद करा')}
              className="absolute top-4 right-4 rounded-lg px-2 py-1 text-sm font-bold text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              ✕
            </button>

            <span className="inline-block rounded-full bg-sky-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-sky-700 dark:bg-sky-900/50 dark:text-sky-300">
              {tr(lang, 'Optional Feedback', 'वैकल्पिक सुझाव', 'ऐच्छिक अभिप्राय')}
            </span>
            <h2 id="post-submit-feedback-title" className="mt-2 pr-6 text-lg font-extrabold text-slate-900 dark:text-white">
              {tr(
                lang,
                'Any suggestions, changes, or feature ideas?',
                'क्या आप कोई सुझाव, बदलाव या नया फीचर बताना चाहेंगे?',
                'काही सुधारणा, बदल किंवा नवीन वैशिष्ट्य सुचवायचे का?'
              )}
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {tr(
                lang,
                'Completely optional — skip anytime to view your scorecard, or leave a quick note below (no field is mandatory).',
                'पूरी तरह वैकल्पिक — स्कोरकार्ड देखने के लिए अभी स्किप करें या नीचे अपना सुझाव लिखें (कोई भी फ़ील्ड अनिवार्य नहीं है)।',
                'पूर्णपणे ऐच्छिक — गुणपत्रक पाहण्यासाठी थेट वगळा किंवा खाली सूचना लिहा (कोणतेही रकाने अनिवार्य नाहीत).'
              )}
            </p>

            {/* Optional Rating Pills */}
            <div className="mt-4">
              <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                {tr(lang, 'Quick rating (optional)', 'त्वरित रेटिंग (वैकल्पिक)', 'त्वरित मत (ऐच्छिक)')}
              </div>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {(
                  [
                    { value: 'good', label: tr(lang, '👍 Good', '👍 अच्छा', '👍 उत्तम') },
                    { value: 'okay', label: tr(lang, '👌 Okay', '👌 ठीक', '👌 ठीक') },
                    { value: 'difficult', label: tr(lang, '⚠️ Needs Fix', '⚠️ सुधार जरूरी', '⚠️ सुधारणा हवी') },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    disabled={reviewStatus === 'saving'}
                    onClick={() => setRatingChoice((prev) => (prev === opt.value ? '' : opt.value))}
                    className={`rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                      ratingChoice === opt.value
                        ? 'border-sky-600 bg-sky-600 text-white shadow-sm'
                        : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-sky-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Topic / Suggestion Type */}
            <div className="mt-4">
              <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                {tr(lang, 'Topic (optional)', 'विषय (वैकल्पिक)', 'विषय (ऐच्छिक)')}
              </div>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {(
                  [
                    { id: 'improvement', label: tr(lang, 'Improvement', 'सुधार', 'सुधारणा') },
                    { id: 'change', label: tr(lang, 'Change Needed', 'बदलाव', 'बदल हवा') },
                    { id: 'feature', label: tr(lang, 'New Feature', 'नया फीचर', 'नवीन वैशिष्ट्य') },
                    { id: 'question-fix', label: tr(lang, 'Question / UI Fix', 'प्रश्न / UI सुधार', 'प्रश्न / UI दुरुस्ती') },
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    disabled={reviewStatus === 'saving'}
                    onClick={() => setFeedbackCategory((prev) => (prev === cat.id ? '' : cat.id))}
                    className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                      feedbackCategory === cat.id
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-200'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Suggestion / Feedback Box */}
            <div className="mt-4">
              <label htmlFor="post-submit-feedback-note" className="block text-[11px] font-bold text-slate-700 dark:text-slate-300">
                {tr(lang, 'Suggestion or feedback (optional)', 'सुझाव या प्रतिक्रिया (वैकल्पिक)', 'सूचना किंवा अभिप्राय (ऐच्छिक)')}
              </label>
              <textarea
                id="post-submit-feedback-note"
                name="post-submit-feedback-note"
                rows={3}
                maxLength={1000}
                value={reviewText}
                onChange={(e) => {
                  setReviewText(e.target.value);
                  if (reviewStatus === 'saved') setReviewStatus('idle');
                }}
                placeholder={tr(
                  lang,
                  'Share any improvement, UI/question change, or new feature you want added…',
                  'कोई सुधार, बदलाव या नया फीचर जो आप चाहते हैं, यहाँ लिखें…',
                  'कोणती सुधारणा, बदल किंवा नवीन वैशिष्ट्य हवे असल्यास येथे लिहा…'
                )}
                className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs text-slate-800 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
            </div>

            {reviewStatus === 'saved' && (
              <p className="mt-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                ✓ {tr(lang, 'Thank you! Your feedback has been saved.', 'धन्यवाद! आपका सुझाव सेव हो गया है।', 'धन्यवाद! तुमचा अभिप्राय जतन झाला आहे.')}
              </p>
            )}
            {reviewStatus === 'error' && (
              <p className="mt-2 text-xs font-semibold text-rose-600 dark:text-rose-400">
                {reviewError}
              </p>
            )}

            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => setShowFeedbackPopup(false)}
                className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {reviewStatus === 'saved'
                  ? tr(lang, 'View Scorecard →', 'स्कोरकार्ड देखें →', 'गुणपत्रक पहा →')
                  : tr(lang, 'Skip & View Scorecard', 'स्किप करें और स्कोर देखें', 'वगळा आणि गुणपत्रक पहा')}
              </button>
              <button
                type="button"
                disabled={reviewStatus === 'saving' || (!ratingChoice && !reviewText.trim())}
                onClick={() => submitVisitorFeedback({ withMessage: true })}
                className="rounded-xl bg-sky-600 px-5 py-2 text-xs font-bold text-white shadow hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-45"
              >
                {reviewStatus === 'saving'
                  ? tr(lang, 'Sending…', 'भेजा जा रहा है…', 'पाठवत आहे…')
                  : tr(lang, 'Send Feedback', 'सुझाव भेजें', 'अभिप्राय पाठवा')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
