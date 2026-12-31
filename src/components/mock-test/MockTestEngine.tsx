import React, { useState, useEffect, useMemo, useRef } from 'react';
import type {
  TestManifest,
  AttemptState,
  CandidateResponse,
  SectionId,
  QuestionState,
  MockLang,
  PaperOrder,
  Question,
} from '../../types/mockTest';
import { tr, loc, locOptions, fmtMark, penaltyLabel, getLanguages, LANG_LABELS, hubHref } from './mockI18n';
import {
  loadAttempt,
  saveAttempt,
  clearAttempt,
  calculateTestResult,
  saveToHistory,
  getSeenQuestions,
  markQuestionsSeen,
  recordMistakesFromSubmission,
  saveBookmarkSnapshot,
  getMistakeNotebook,
  getAttemptHistoryByExam,
} from '../../utils/mockTestStorage';
import { createPaperOrder, applyPaperOrder } from '../../utils/paperShuffle';
import { loadQuestionPool, hasQuestionBank, poolKey } from '../../utils/questionPool';
import { TcsIonPalette } from './TcsIonPalette';
import { DigitalOmrSheet } from './DigitalOmrSheet';
import {
  InstructionsModal,
  QuestionPaperModal,
  SubmitConfirmModal,
} from './TcsIonModals';
import { MockTestResult } from './MockTestResult';

interface MockTestEngineProps {
  manifest: TestManifest;
}

export const MockTestEngine: React.FC<MockTestEngineProps> = ({ manifest: authoredManifest }) => {
  // Every fresh attempt draws a new paper from the question pool (authored paper +
  // question bank, unseen questions first) and shuffles question and option order.
  // `manifest` below is the paper as shown in this attempt (answers remapped).
  const [pool, setPool] = useState<Question[]>(authoredManifest.questions);
  const [paperOrder, setPaperOrder] = useState<PaperOrder | null>(null);
  const [customSubset, setCustomSubset] = useState<Question[] | null>(null);
  const [isPreparing, setIsPreparing] = useState<boolean>(false);
  const [unseenCount, setUnseenCount] = useState<number | null>(null);
  const [electiveLang, setElectiveLang] = useState<'en' | 'hi'>('en');
  const totalElapsedRef = useRef<number>(0);

  const electiveManifest = useMemo<TestManifest>(() => {
    if (!authoredManifest.hasElectiveLanguage) return authoredManifest;
    return {
      ...authoredManifest,
      questions: authoredManifest.questions.filter(
        (q) => !q.langVariant || q.langVariant === electiveLang
      ),
    };
  }, [authoredManifest, electiveLang]);

  const effectiveManifest = useMemo<TestManifest>(() => {
    if (!customSubset) return electiveManifest;
    const sections = electiveManifest.sections
      .map((sec) => ({
        ...sec,
        questionCount: customSubset.filter((q) => q.section === sec.id).length,
      }))
      .filter((sec) => sec.questionCount > 0);
    return {
      ...electiveManifest,
      sections,
      questions: customSubset,
      omitCutoffComparison: true,
      durationMin: Math.max(
        5,
        Math.round((customSubset.length / Math.max(1, electiveManifest.questions.length)) * electiveManifest.durationMin)
      ),
    };
  }, [electiveManifest, customSubset]);
  const manifest = useMemo(
    () =>
      (paperOrder && !customSubset && applyPaperOrder(electiveManifest, paperOrder, pool)) || effectiveManifest,
    [electiveManifest, effectiveManifest, customSubset, paperOrder, pool]
  );
  const languages = getLanguages(manifest);
  const isNeutral = manifest.interfaceStyle === 'neutral';
  const showBankInfo =
    hasQuestionBank(authoredManifest) && pool.length > authoredManifest.questions.length;
  // Test Lifecycle: 'intro' | 'running' | 'result'
  const [phase, setPhase] = useState<'intro' | 'running' | 'result'>('intro');
  const [hasSavedAttempt, setHasSavedAttempt] = useState<boolean>(false);
  const [agreedToTerms, setAgreedToTerms] = useState<boolean>(false);

  // Active Test State
  const [currentSectionId, setCurrentSectionId] = useState<SectionId>(
    manifest.sections[0]?.id || 'maths'
  );
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [responses, setResponses] = useState<Record<string, CandidateResponse>>({});
  const [remainingSec, setRemainingSec] = useState<number>(manifest.durationMin * 60);
  const [defaultLanguage, setDefaultLanguage] = useState<MockLang>(languages[0]);
  const [activeLang, setActiveLang] = useState<MockLang>(languages[0]);

  // Modals & Panels
  const [showInstructions, setShowInstructions] = useState<boolean>(false);
  const [showQuestionPaper, setShowQuestionPaper] = useState<boolean>(false);
  const [showSubmitConfirm, setShowSubmitConfirm] = useState<boolean>(false);
  const [isPaletteOpenMobile, setIsPaletteOpenMobile] = useState<boolean>(false);
  const [omrMode, setOmrMode] = useState<boolean>(false);
  const [isAdaptiveMode, setIsAdaptiveMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('adaptive') === '1';
  });
  const [adaptiveSummary, setAdaptiveSummary] = useState<{
    tier: 'easy' | 'moderate' | 'hard';
    weakSections: string[];
  } | null>(null);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(`signresize_mock_bookmarks_${authoredManifest.exam}`);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const toggleBookmark = (qId: string) => {
    setBookmarkedIds((prev) => {
      const adding = !prev.includes(qId);
      const next = adding ? [...prev, qId] : prev.filter((id) => id !== qId);
      try {
        localStorage.setItem(`signresize_mock_bookmarks_${authoredManifest.exam}`, JSON.stringify(next));
      } catch {}
      if (adding) {
        const qObj =
          manifest.questions.find((q) => q.id === qId) ||
          pool.find((q) => q.id === qId);
        if (qObj) saveBookmarkSnapshot(authoredManifest.exam, qObj);
      }
      return next;
    });
  };

  const toggleFullscreen = () => {
    try {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen?.();
        setIsFullscreen(true);
      } else {
        document.exitFullscreen?.();
        setIsFullscreen(false);
      }
    } catch {}
  };

  // Result state
  const [finalResult, setFinalResult] = useState<any>(null);

  // Check for existing saved attempt on mount
  useEffect(() => {
    const saved = loadAttempt(manifest.id);
    if (saved && !saved.isSubmitted && saved.remainingSec > 0) {
      setHasSavedAttempt(true);
    }
  }, [manifest.id]);

  // Load the question bank (separate chunk) so the intro can show how many questions are still unseen
  useEffect(() => {
    let cancelled = false;
    loadQuestionPool(authoredManifest).then((questions) => {
      if (cancelled) return;
      setPool(questions);
      const { lastSeen } = getSeenQuestions(poolKey(authoredManifest));
      setUnseenCount(questions.filter((q) => lastSeen[q.id] === undefined).length);
    });
    return () => {
      cancelled = true;
    };
  }, [authoredManifest]);

  // Start Fresh Test: draw a new paper
  const startFreshTest = async () => {
    if (isPreparing) return;
    setIsPreparing(true);
    const questions = await loadQuestionPool(authoredManifest);
    setIsPreparing(false);

    clearAttempt(manifest.id);
    totalElapsedRef.current = 0;
    const eligiblePool = authoredManifest.hasElectiveLanguage
      ? questions.filter((q) => !q.langVariant || q.langVariant === electiveLang)
      : questions;

    if (isAdaptiveMode && eligiblePool.length >= 15) {
      const mistakes = getMistakeNotebook(authoredManifest.exam).filter((m) => !m.mastered);
      const history = getAttemptHistoryByExam(authoredManifest.exam);
      const avgAcc =
        history.length > 0
          ? history.reduce((sum, h) => sum + h.accuracyPct, 0) / history.length
          : 55;
      const tier: 'easy' | 'moderate' | 'hard' =
        avgAcc < 50 ? 'easy' : avgAcc >= 75 ? 'hard' : 'moderate';
      const weakSecCounts = new Map<string, number>();
      for (const m of mistakes) {
        weakSecCounts.set(m.question.section, (weakSecCounts.get(m.question.section) || 0) + 1);
      }
      const weakSections = Array.from(weakSecCounts.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([sec]) => sec)
        .slice(0, 3);
      const { lastSeen } = getSeenQuestions(poolKey(authoredManifest));
      const scored = [...eligiblePool].sort((a, b) => {
        const aWeak = weakSections.includes(a.section) ? 0 : 1;
        const bWeak = weakSections.includes(b.section) ? 0 : 1;
        if (aWeak !== bWeak) return aWeak - bWeak;
        const aTier = a.difficulty === tier ? 0 : 1;
        const bTier = b.difficulty === tier ? 0 : 1;
        if (aTier !== bTier) return aTier - bTier;
        return (lastSeen[a.id] ?? -1) - (lastSeen[b.id] ?? -1);
      });
      const adaptiveQs = scored.slice(0, Math.min(25, scored.length));
      markQuestionsSeen(poolKey(authoredManifest), adaptiveQs.map((q) => q.id));
      const initResp: Record<string, CandidateResponse> = {};
      adaptiveQs.forEach((q, idx) => {
        initResp[q.id] = {
          chosenOption: null,
          state: idx === 0 ? 'NOT_ANSWERED' : 'NOT_VISITED',
          timeSpentSec: 0,
        };
      });
      setAdaptiveSummary({ tier, weakSections });
      setCustomSubset(adaptiveQs);
      setPaperOrder(null);
      setPool(eligiblePool);
      setFinalResult(null);
      setIsPaused(false);
      setResponses(initResp);
      setCurrentSectionId(adaptiveQs[0]?.section || manifest.sections[0]?.id || 'history');
      setCurrentQuestionIndex(0);
      setRemainingSec(30 * 60);
      setActiveLang(defaultLanguage);
      setPhase('running');
      return;
    }

    const order = createPaperOrder(
      electiveManifest,
      eligiblePool,
      getSeenQuestions(poolKey(authoredManifest)).lastSeen
    );
    const paper = applyPaperOrder(electiveManifest, order, eligiblePool) || electiveManifest;
    markQuestionsSeen(poolKey(authoredManifest), order.questionOrder);
    const { lastSeen } = getSeenQuestions(poolKey(authoredManifest));
    setUnseenCount(eligiblePool.filter((q) => lastSeen[q.id] === undefined).length);

    const initialResponses: Record<string, CandidateResponse> = {};
    paper.questions.forEach((q) => {
      initialResponses[q.id] = {
        chosenOption: null,
        state: 'NOT_VISITED',
        timeSpentSec: 0,
      };
    });

    // Mark question 0 as visited (Not Answered)
    const firstQId = paper.questions[0]?.id;
    if (firstQId) {
      initialResponses[firstQId].state = 'NOT_ANSWERED';
    }

    setCustomSubset(null);
    setPool(eligiblePool);
    setPaperOrder(order);
    setFinalResult(null);
    setIsPaused(false);
    setResponses(initialResponses);
    setCurrentSectionId(paper.questions[0]?.section || manifest.sections[0]?.id || 'maths');
    setCurrentQuestionIndex(0);
    setRemainingSec(
      authoredManifest.sectionalTiming && authoredManifest.sections[0]?.timeLimitMin
        ? authoredManifest.sections[0].timeLimitMin * 60
        : authoredManifest.durationMin * 60
    );
    setActiveLang(defaultLanguage);
    setPhase('running');
  };

  const startWrongOnlyPractice = () => {
    const missed = manifest.questions.filter((q) => responses[q.id]?.chosenOption !== q.answer);
    if (!missed.length) return startFreshTest();
    const init: Record<string, CandidateResponse> = {};
    missed.forEach((q, idx) => {
      init[q.id] = {
        chosenOption: null,
        state: idx === 0 ? 'NOT_ANSWERED' : 'NOT_VISITED',
        timeSpentSec: 0,
      };
    });
    const drillMins = Math.max(
      5,
      Math.round((missed.length / Math.max(1, authoredManifest.questions.length)) * authoredManifest.durationMin)
    );
    setCustomSubset(missed);
    setPaperOrder(null);
    setFinalResult(null);
    setIsPaused(false);
    setResponses(init);
    setCurrentSectionId(missed[0].section);
    setCurrentQuestionIndex(0);
    setRemainingSec(drillMins * 60);
    setPhase('running');
  };

  // Resume Test from LocalStorage
  const resumeTest = async () => {
    const saved = loadAttempt(manifest.id);
    if (!saved) return startFreshTest();

    setIsPreparing(true);
    const questions = await loadQuestionPool(authoredManifest);
    setIsPreparing(false);

    const savedElective = saved.electiveLang || 'en';
    setElectiveLang(savedElective);
    const eligiblePool = authoredManifest.hasElectiveLanguage
      ? questions.filter((q) => !q.langVariant || q.langVariant === savedElective)
      : questions;
    const resumedManifest = authoredManifest.hasElectiveLanguage
      ? { ...authoredManifest, questions: eligiblePool }
      : authoredManifest;

    // Older saves have no paperOrder: their answers refer to the authored paper.
    // If a saved question no longer exists, the attempt can't be restored, so start fresh.
    if (saved.customSubsetIds?.length) {
      const subsetMap = new Map(eligiblePool.map((q) => [q.id, q]));
      const restoredSubset = saved.customSubsetIds
        .map((id) => subsetMap.get(id))
        .filter((q): q is Question => Boolean(q));
      if (restoredSubset.length !== saved.customSubsetIds.length) {
        return startFreshTest();
      }
      setCustomSubset(restoredSubset);
      setPaperOrder(null);
    } else {
      if (saved.paperOrder && !applyPaperOrder(resumedManifest, saved.paperOrder, eligiblePool)) {
        return startFreshTest();
      }
      setCustomSubset(null);
      setPaperOrder(saved.paperOrder ?? null);
    }

    totalElapsedRef.current =
      saved.elapsedSec ??
      Object.values(saved.responses).reduce((sum, r) => sum + (r.timeSpentSec || 0), 0);

    setPool(eligiblePool);
    setOmrMode(Boolean(saved.omrMode));
    setResponses(saved.responses);
    setCurrentSectionId(saved.currentSectionId);
    setCurrentQuestionIndex(saved.currentQuestionIndex);
    setRemainingSec(saved.remainingSec);
    setDefaultLanguage(saved.defaultLanguage);
    setActiveLang(saved.currentLanguage);
    setPhase('running');
  };

  // Track current question id without resetting the 1s timer interval on navigation
  const currentQRef = useRef<Question | undefined>(undefined);
  currentQRef.current = manifest.questions[currentQuestionIndex];

  // Timer countdown loop (pure state updater; section advance / auto-submit handled below)
  useEffect(() => {
    if (phase !== 'running' || isPaused) return;

    const timer = setInterval(() => {
      totalElapsedRef.current += 1;
      setRemainingSec((prev) => (prev > 0 ? prev - 1 : 0));

      const activeQ = currentQRef.current;
      if (activeQ) {
        setResponses((prev) => {
          const resp = prev[activeQ.id];
          if (!resp) return prev;
          return {
            ...prev,
            [activeQ.id]: {
              ...resp,
              timeSpentSec: (resp.timeSpentSec || 0) + 1,
            },
          };
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [phase, isPaused]);

  // Trigger section advance or auto-submit cleanly when timer hits 0
  useEffect(() => {
    if (phase !== 'running' || isPaused || remainingSec > 0) return;

    if (manifest.sectionalTiming && !customSubset) {
      const curSecIdx = manifest.sections.findIndex((s) => s.id === currentSectionId);
      const nextSec = manifest.sections[curSecIdx + 1];
      if (nextSec) {
        const firstQIdx = manifest.questions.findIndex((q) => q.section === nextSec.id);
        setCurrentSectionId(nextSec.id);
        if (firstQIdx !== -1) {
          setCurrentQuestionIndex(firstQIdx);
          const nextQ = manifest.questions[firstQIdx];
          if (nextQ) {
            setResponses((prev) => {
              const existing = prev[nextQ.id];
              if (existing && existing.state !== 'NOT_VISITED') return prev;
              return {
                ...prev,
                [nextQ.id]: {
                  chosenOption: existing?.chosenOption ?? null,
                  state: 'NOT_ANSWERED',
                  timeSpentSec: existing?.timeSpentSec ?? 0,
                },
              };
            });
          }
        }
        setRemainingSec(
          (nextSec.timeLimitMin || Math.ceil(manifest.durationMin / manifest.sections.length)) * 60
        );
        return;
      }
    }

    handleFinalSubmit();
  }, [phase, isPaused, remainingSec]);

  // Auto-save to LocalStorage on changes
  useEffect(() => {
    if (phase !== 'running') return;

    const attemptState: AttemptState = {
      testId: manifest.id,
      paperOrder: paperOrder ?? undefined,
      startedAt: Date.now(),
      remainingSec,
      currentSectionId,
      currentQuestionIndex,
      responses,
      defaultLanguage,
      currentLanguage: activeLang,
      isSubmitted: false,
      electiveLang: authoredManifest.hasElectiveLanguage ? electiveLang : undefined,
      elapsedSec: totalElapsedRef.current,
      customSubsetIds: customSubset ? customSubset.map((q) => q.id) : undefined,
      omrMode: omrMode || undefined,
    };
    saveAttempt(attemptState);
  }, [phase, paperOrder, customSubset, omrMode, remainingSec, currentSectionId, currentQuestionIndex, responses, activeLang, electiveLang]);

  // Navigate to Question
  const goToQuestion = (index: number) => {
    if (index < 0 || index >= manifest.questions.length) return;
    const targetQ = manifest.questions[index];
    if (!targetQ) return;
    if (manifest.sectionalTiming && !customSubset && targetQ.section !== currentSectionId) return;

    // Update state of the target question to NOT_ANSWERED if it was NOT_VISITED
    setResponses((prev) => {
      const resp = prev[targetQ.id];
      if (resp && resp.state === 'NOT_VISITED') {
        return {
          ...prev,
          [targetQ.id]: {
            ...resp,
            state: 'NOT_ANSWERED',
          },
        };
      }
      return prev;
    });

    setCurrentSectionId(targetQ.section);
    setCurrentQuestionIndex(index);
    setIsPaletteOpenMobile(false);
  };

  // Action Button: Save & Next
  const handleSaveAndNext = () => {
    const currentQ = manifest.questions[currentQuestionIndex];
    if (!currentQ) return;

    setResponses((prev) => {
      const resp = prev[currentQ.id];
      const hasChosen = resp?.chosenOption !== null && resp?.chosenOption !== undefined;
      return {
        ...prev,
        [currentQ.id]: {
          ...resp,
          state: hasChosen ? 'ANSWERED' : 'NOT_ANSWERED',
        },
      };
    });

    goToQuestion(currentQuestionIndex + 1);
  };

  // Action Button: Save & Mark for Review
  const handleSaveAndMarkForReview = () => {
    const currentQ = manifest.questions[currentQuestionIndex];
    if (!currentQ) return;

    setResponses((prev) => {
      const resp = prev[currentQ.id];
      const hasChosen = resp?.chosenOption !== null && resp?.chosenOption !== undefined;
      return {
        ...prev,
        [currentQ.id]: {
          ...resp,
          state: hasChosen
            ? 'ANSWERED_AND_MARKED_FOR_REVIEW'
            : 'MARKED_FOR_REVIEW',
        },
      };
    });

    goToQuestion(currentQuestionIndex + 1);
  };

  // Action Button: Mark for Review & Next (without saving option if none chosen)
  const handleMarkForReviewAndNext = () => {
    const currentQ = manifest.questions[currentQuestionIndex];
    if (!currentQ) return;

    setResponses((prev) => {
      const resp = prev[currentQ.id];
      const hasChosen = resp?.chosenOption !== null && resp?.chosenOption !== undefined;
      return {
        ...prev,
        [currentQ.id]: {
          ...resp,
          state: hasChosen
            ? 'ANSWERED_AND_MARKED_FOR_REVIEW'
            : 'MARKED_FOR_REVIEW',
        },
      };
    });

    goToQuestion(currentQuestionIndex + 1);
  };

  // Action Button: Clear Response
  const handleClearResponse = () => {
    const currentQ = manifest.questions[currentQuestionIndex];
    if (!currentQ) return;

    setResponses((prev) => ({
      ...prev,
      [currentQ.id]: {
        ...prev[currentQ.id],
        chosenOption: null,
        state: 'NOT_ANSWERED',
      },
    }));
  };

  // Select Option Radio
  const handleSelectOption = (optionIndex: number) => {
    const currentQ = manifest.questions[currentQuestionIndex];
    if (!currentQ) return;

    setResponses((prev) => ({
      ...prev,
      [currentQ.id]: {
        ...prev[currentQ.id],
        chosenOption: optionIndex,
      },
    }));
  };

  // Digital OMR Bubble Click (marks ANSWERED directly & jumps to question)
  const handleOmrBubble = (qIdx: number, optionIndex: number) => {
    const targetQ = manifest.questions[qIdx];
    if (!targetQ) return;
    setResponses((prev) => ({
      ...prev,
      [targetQ.id]: {
        ...prev[targetQ.id],
        chosenOption: optionIndex,
        state: 'ANSWERED',
      },
    }));
    setCurrentSectionId(targetQ.section);
    setCurrentQuestionIndex(qIdx);
  };

  // Final Submit
  const handleFinalSubmit = () => {
    const totalTimeSpentSec = manifest.sectionalTiming || customSubset
      ? Math.max(
          1,
          totalElapsedRef.current ||
            Object.values(responses).reduce((sum, r) => sum + (r.timeSpentSec || 0), 0)
        )
      : Math.max(1, manifest.durationMin * 60 - remainingSec);
    const computedResult = calculateTestResult(manifest, responses, totalTimeSpentSec);

    setFinalResult(computedResult);
    setPhase('result');
    setShowSubmitConfirm(false);

    // Save to attempt history & Mistake Notebook
    const qualMarks =
      manifest.qualifyingPct !== undefined
        ? manifest.qualifyingPct === 33 && computedResult.maxMarks === 200
          ? 66.67
          : (computedResult.maxMarks * manifest.qualifyingPct) / 100
        : null;
    saveToHistory({
      testId: manifest.id,
      exam: manifest.exam,
      testTitle: manifest.title,
      submittedAt: Date.now(),
      netScore: computedResult.netScore,
      maxMarks: computedResult.maxMarks,
      accuracyPct: computedResult.accuracyPct,
      timeSpentSec: totalTimeSpentSec,
      qualifyingPct: manifest.qualifyingPct,
      qualified: qualMarks !== null ? computedResult.netScore >= qualMarks : undefined,
    });
    recordMistakesFromSubmission(manifest, responses);

    // Mark attempt as submitted in localStorage
    saveAttempt({
      testId: manifest.id,
      paperOrder: paperOrder ?? undefined,
      startedAt: Date.now(),
      remainingSec: 0,
      currentSectionId,
      currentQuestionIndex,
      responses,
      defaultLanguage,
      currentLanguage: activeLang,
      isSubmitted: true,
      result: computedResult,
      electiveLang: authoredManifest.hasElectiveLanguage ? electiveLang : undefined,
      elapsedSec: totalTimeSpentSec,
      customSubsetIds: customSubset ? customSubset.map((q) => q.id) : undefined,
      omrMode: omrMode || undefined,
    });
  };

  // Current Question & Active Section Marking helper
  const currentQ = manifest.questions[currentQuestionIndex] || manifest.questions[0];
  const hasMixedPosMarks = manifest.sections.some(
    (s) => s.marksPerCorrect !== undefined && s.marksPerCorrect !== manifest.marksPerCorrect
  );
  const hasMixedSectionMarks = manifest.sections.some(
    (s) =>
      (s.marksPerCorrect !== undefined && s.marksPerCorrect !== manifest.marksPerCorrect) ||
      (s.negativeMark !== undefined && s.negativeMark !== manifest.negativeMark)
  );
  const currentSectionDef = manifest.sections.find(
    (s) => s.id === (currentQ?.section || currentSectionId)
  );
  const currentQPosMark = currentSectionDef?.marksPerCorrect ?? manifest.marksPerCorrect;
  const currentQNegMark = currentSectionDef?.negativeMark ?? manifest.negativeMark;
  const currentResponse = currentQ ? responses[currentQ.id] : null;

  // Format time remaining
  const minutes = Math.floor(remainingSec / 60);
  const seconds = remainingSec % 60;
  const timeFormatted = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const isTimeCritical = remainingSec < 300; // less than 5 mins

  // --- PHASE 1: INTRO / INSTRUCTION SCREEN ---
  if (phase === 'intro') {
    return (
      <div className="mx-auto max-w-4xl px-4 py-8">
        <nav className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
          <a
            href={hubHref(manifest)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            ← {tr(defaultLanguage, 'All', 'सभी', 'सर्व')} {loc(manifest.examTitle, defaultLanguage)} {tr(defaultLanguage, 'mock tests', 'मॉक टेस्ट', 'सराव चाचण्या')}
          </a>
          <div className="flex items-center gap-2">
            <a href="/mock-test/" className="rounded-lg px-3 py-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white">
              {tr(defaultLanguage, 'All Exams', 'सभी परीक्षाएँ', 'सर्व परीक्षा')}
            </a>
            <a href="/" className="rounded-lg px-3 py-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white">
              🏠 {tr(defaultLanguage, 'SignResize Home', 'होम', 'मुख्यपृष्ठ')}
            </a>
          </div>
        </nav>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col justify-between gap-4 border-b pb-6 sm:flex-row sm:items-center dark:border-slate-800">
            <div>
              <span className="inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800 dark:bg-sky-950 dark:text-sky-300">
                {isNeutral
                  ? tr(defaultLanguage, 'Free Online Practice Test', 'मुफ्त ऑनलाइन अभ्यास परीक्षा', 'मोफत ऑनलाइन सराव परीक्षा')
                  : 'TCS iON CBT Exam Interface'}
              </span>
              <h1 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl dark:text-white">
                {loc(manifest.title, defaultLanguage)}
              </h1>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {loc(manifest.subtitle, defaultLanguage)}
              </p>
              {manifest.exam === 'upsc-prelims' && (
                <p className="mt-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  {tr(
                    defaultLanguage,
                    'UPSC CSE Prelims 2027: Sunday, 23 May 2027. Notification 13 Jan 2027, apply by 2 Feb 2027. ',
                    'यूपीएससी सिविल सेवा प्रारंभिक परीक्षा 2027: रविवार, 23 मई 2027। अधिसूचना 13 जनवरी 2027, आवेदन अंतिम तिथि 2 फरवरी 2027। '
                  )}
                  <a
                    href="https://www.upsc.gov.in/uploads/2026/06/Calendar-Year-2027-Engl-200526.pdf"
                    target="_blank"
                    rel="noopener nofollow"
                    className="font-bold underline hover:opacity-80"
                  >
                    {tr(defaultLanguage, 'Official calendar (PDF)', 'आधिकारिक कैलेंडर (PDF)')} ↗
                  </a>
                </p>
              )}
            </div>

            {/* Language Preference */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <label
                  htmlFor="mock-default-language"
                  className="text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  {tr(defaultLanguage, 'Default Language:', 'डिफ़ॉल्ट भाषा:', 'प्रश्नांची भाषा:')}
                </label>
                <select
                  id="mock-default-language"
                  value={defaultLanguage}
                  onChange={(e) => {
                    const val = e.target.value as MockLang;
                    setDefaultLanguage(val);
                    setActiveLang(val);
                  }}
                  className="rounded-lg border border-slate-300 bg-slate-50 px-3 py-1.5 text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                >
                  {languages.map((l) => (
                    <option key={l} value={l}>{LANG_LABELS[l]}</option>
                  ))}
                </select>
              </div>

              {authoredManifest.hasElectiveLanguage && (
                <div className="flex items-center gap-2 rounded-lg border border-sky-200 bg-sky-50/70 px-3 py-1.5 dark:border-sky-800 dark:bg-sky-950/30">
                  <label
                    htmlFor="mock-elective-language"
                    className="text-xs font-bold text-sky-900 dark:text-sky-200"
                  >
                    {tr(defaultLanguage, 'Language Section (Section 4):', 'भाषा अनुभाग (खंड 4):', 'भाषा विभाग (विभाग 4):')}
                  </label>
                  <select
                    id="mock-elective-language"
                    value={electiveLang}
                    onChange={(e) => setElectiveLang(e.target.value as 'en' | 'hi')}
                    className="rounded border border-sky-300 bg-white px-2.5 py-1 text-xs font-bold text-slate-900 dark:border-sky-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="en">English Language (40 Qs)</option>
                    <option value="hi">हिंदी भाषा / Hindi (40 Qs)</option>
                  </select>
                </div>
              )}
            </div>
          </div>

          {/* Resume Incomplete Attempt Prompt */}
          {isAdaptiveMode && (
            <div className="mt-6 rounded-xl border border-indigo-300 bg-indigo-50 p-4 text-xs text-indigo-950 dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-200">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-extrabold">🧠 Smart Adaptive Practice Mode Active (25 Qs · 30 Min)</span>
                  <p className="mt-1">
                    Automatically selects questions from your weakest Mistake Notebook sections and scales difficulty based on your recent test accuracy.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAdaptiveMode(false)}
                  className="rounded-lg border border-indigo-300 bg-white px-3 py-1 font-bold text-indigo-900 dark:border-indigo-700 dark:bg-slate-900 dark:text-indigo-200"
                >
                  Switch to Full {authoredManifest.questions.length}-Q Test
                </button>
              </div>
            </div>
          )}

          {hasSavedAttempt && !isAdaptiveMode && (
            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-amber-300 bg-amber-50 p-4 sm:flex-row sm:items-center dark:border-amber-900 dark:bg-amber-950/40">
              <div className="flex items-center gap-3">
                <span className="text-2xl">💾</span>
                <div>
                  <h3 className="text-sm font-bold text-amber-900 dark:text-amber-200">
                    {tr(defaultLanguage, 'Incomplete Attempt Found', 'अधूरा प्रयास मिला', 'अपूर्ण प्रयत्न सापडला')}
                  </h3>
                  <p className="text-xs text-amber-800 dark:text-amber-300">
                    {tr(defaultLanguage, 'You have an auto-saved attempt on this device. You can resume without losing your answers or start afresh.', 'इस डिवाइस पर आपका प्रयास सेव है। आप उत्तर खोए बिना फिर से शुरू कर सकते हैं या नया टेस्ट शुरू कर सकते हैं।', 'या डिव्हाइसवर तुमचा प्रयत्न जतन आहे. उत्तरे न गमावता पुढे सुरू करा किंवा नव्याने सुरुवात करा.')}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={resumeTest}
                  className="rounded-lg bg-amber-600 px-4 py-2 text-xs font-bold text-white shadow hover:bg-amber-700"
                >
                  {tr(defaultLanguage, 'Resume Test →', 'टेस्ट जारी रखें →', 'पुढे सुरू करा →')}
                </button>
                <button
                  onClick={startFreshTest}
                  className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {tr(defaultLanguage, 'Start Fresh', 'नया शुरू करें', 'नव्याने सुरू करा')}
                </button>
              </div>
            </div>
          )}

          {showBankInfo && (
            <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-900 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-200">
              <p className="font-bold">
                🔄 {tr(
                  defaultLanguage,
                  `New questions every attempt — question bank of ${pool.length} questions`,
                  `हर प्रयास में नए प्रश्न — ${pool.length} प्रश्नों का प्रश्न-संग्रह`,
                  `प्रत्येक प्रयत्नात नवीन प्रश्न — ${pool.length} प्रश्नांची प्रश्नपेढी`
                )}
              </p>
              <p className="mt-1">
                {unseenCount !== null && unseenCount > 0
                  ? tr(
                      defaultLanguage,
                      `Each start draws a fresh paper. The ${unseenCount} questions you have not seen yet on this device are used first.`,
                      `हर बार नया पेपर बनता है। इस डिवाइस पर अब तक न देखे गए ${unseenCount} प्रश्न पहले आएँगे।`,
                      `प्रत्येक वेळी नवीन प्रश्नपत्रिका तयार होते. या डिव्हाइसवर अजून न पाहिलेले ${unseenCount} प्रश्न आधी येतील.`
                    )
                  : tr(
                      defaultLanguage,
                      'You have seen every question in the bank on this device, so the ones you saw longest ago come back first.',
                      'आपने इस डिवाइस पर सभी प्रश्न देख लिए हैं, इसलिए सबसे पहले देखे गए प्रश्न पहले दोहराए जाएँगे।',
                      'या डिव्हाइसवर प्रश्नपेढीतील सर्व प्रश्न पाहून झाले आहेत, त्यामुळे सर्वात आधी पाहिलेले प्रश्न आधी पुन्हा येतील.'
                    )}
              </p>
            </div>
          )}

          {/* Official Spec Box (Verified CEN 06/2025) */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
              <span className="text-[11px] font-semibold text-slate-400">{tr(defaultLanguage, 'Total Questions', 'कुल प्रश्न', 'एकूण प्रश्न')}</span>
              <p className="mt-0.5 text-xl font-black text-slate-800 dark:text-white">
                {isAdaptiveMode ? Math.min(25, pool.length) : manifest.questions.length}
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
              <span className="text-[11px] font-semibold text-slate-400">{tr(defaultLanguage, 'Total Duration', 'कुल समय', 'एकूण वेळ')}</span>
              <p className="mt-0.5 text-xl font-black text-slate-800 dark:text-white">
                {isAdaptiveMode ? 30 : manifest.durationMin} {tr(defaultLanguage, 'Minutes', 'मिनट', 'मिनिटे')}
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
              <span className="text-[11px] font-semibold text-slate-400">{tr(defaultLanguage, 'Marks per Question', 'प्रति प्रश्न अंक', 'प्रत्येक प्रश्नास गुण')}</span>
              <p className="mt-0.5 text-xl font-black text-emerald-600">
                {hasMixedPosMarks ? '+0.5 to +1.25' : `+${fmtMark(manifest.marksPerCorrect)}`}
              </p>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-800/40">
              <span className="text-[11px] font-semibold text-slate-400">{tr(defaultLanguage, 'Negative Penalty', 'नकारात्मक अंकन', 'नकारात्मक गुण')}</span>
              <p className="mt-0.5 text-xl font-black text-rose-600">
                {hasMixedPosMarks
                  ? tr(defaultLanguage, '1/4 of Q marks', 'प्रश्न अंक का 1/4', 'प्रश्नाच्या 1/4')
                  : hasMixedSectionMarks
                    ? `${penaltyLabel(manifest, defaultLanguage)}*`
                    : penaltyLabel(manifest, defaultLanguage)}
              </p>
            </div>
          </div>

          {/* Sectional Structure */}
          <div className="mt-6">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {tr(defaultLanguage, 'Section Structure (Official Pattern):', 'खंड संरचना (आधिकारिक पैटर्न):', 'विभागवार रचना (अधिकृत पॅटर्न):')}
            </h2>
            <div className="mt-2 space-y-2">
              {manifest.sections.map((sec) => {
                const sPos = sec.marksPerCorrect ?? manifest.marksPerCorrect;
                const sNeg = sec.negativeMark ?? manifest.negativeMark;
                const sTime = sec.timeLimitMin;
                return (
                  <div
                    key={sec.id}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50/80 px-4 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-800/30"
                  >
                    <span className="font-bold text-slate-800 dark:text-slate-200">
                      {loc(sec.name, defaultLanguage)}
                    </span>
                    <span className="font-semibold text-sky-600 dark:text-sky-400">
                      {tr(
                        defaultLanguage,
                        `${sec.questionCount} Qs${sTime ? ` · ${sTime} min` : ''} (+${fmtMark(sPos)} / -${fmtMark(sNeg)})`,
                        `${sec.questionCount} प्रश्न${sTime ? ` · ${sTime} मिनट` : ''} (+${fmtMark(sPos)} / -${fmtMark(sNeg)})`,
                        `${sec.questionCount} प्रश्न${sTime ? ` · ${sTime} मिनिटे` : ''} (+${fmtMark(sPos)} / -${fmtMark(sNeg)})`
                      )}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Verified Official Rules Notice */}
          <div className="mt-6 rounded-xl border border-sky-100 bg-sky-50/50 p-4 text-xs text-sky-900 dark:border-sky-900/30 dark:bg-sky-950/20 dark:text-sky-300">
            <p className="font-bold">⚠️ {tr(defaultLanguage, 'Exam Guidelines', 'परीक्षा दिशानिर्देश', 'परीक्षेचे नियम')} ({loc(manifest.examTitle, defaultLanguage)}):</p>
            <ul className="mt-1 list-inside list-disc space-y-1">
              <li>
                {hasMixedPosMarks
                  ? tr(
                      defaultLanguage,
                      'Marking & Penalty: Negative marking is 1/4 of each section’s marks per question (-0.3125 in Reasoning & Quant, -0.25 in GA & English/Hindi, -0.125 in Computer Knowledge).',
                      'अंकन एवं नकारात्मक अंक: प्रत्येक अनुभाग में प्रश्न के अंकों का 1/4 काटा जाएगा (रीजनिंग व क्वांट में -0.3125, जीए व अंग्रेजी/हिंदी में -0.25, कंप्यूटर में -0.125)।',
                      'गुणदान व नकारात्मक गुण: प्रत्येक विभागात प्रश्नाच्या 1/4 गुण वजा होतील.'
                    )
                  : hasMixedSectionMarks
                    ? tr(
                        defaultLanguage,
                        `Marking & Penalty: +${fmtMark(manifest.marksPerCorrect)} per correct answer; ${penaltyLabel(manifest, defaultLanguage)} per wrong answer (Decision Making carries 0 negative marking).`,
                        `अंकन: सही उत्तर पर +${fmtMark(manifest.marksPerCorrect)}; गलत उत्तर पर ${penaltyLabel(manifest, defaultLanguage)} (निर्णय क्षमता में कोई नकारात्मक अंक नहीं)।`,
                        `गुणदान: बरोबर उत्तरास +${fmtMark(manifest.marksPerCorrect)}; चुकीस ${penaltyLabel(manifest, defaultLanguage)} (निर्णय क्षमता विभागास नकारात्मक गुण नाहीत).`
                      )
                    : tr(
                        defaultLanguage,
                        `Marking & Penalty: +${fmtMark(manifest.marksPerCorrect)} per correct response; ${penaltyLabel(manifest, defaultLanguage)} per incorrect response.`,
                        `अंकन: सही उत्तर पर +${fmtMark(manifest.marksPerCorrect)}; गलत उत्तर पर ${penaltyLabel(manifest, defaultLanguage)}।`,
                        `गुणदान: बरोबर उत्तरास +${fmtMark(manifest.marksPerCorrect)}; चुकीच्या उत्तरास ${penaltyLabel(manifest, defaultLanguage)}.`
                      )}
              </li>
              {manifest.qualifyingPct !== undefined && (
                <li>
                  {tr(
                    defaultLanguage,
                    `Qualifying paper: you need at least ${manifest.qualifyingPct}% of the total marks.`,
                    `क्वालीफाइंग पेपर: कुल अंकों के कम से कम ${manifest.qualifyingPct}% आवश्यक।`,
                    `पात्रता पेपर: एकूण गुणांच्या किमान ${manifest.qualifyingPct}% गुण आवश्यक.`
                  )}
                </li>
              )}
              <li>
                {manifest.sectionalTiming
                  ? tr(
                      defaultLanguage,
                      'Sectional Timers: Each section has its own fixed timer and auto-submits on expiry. Unused time does not carry over and locked sections cannot be revisited.',
                      'अनुभागीय समय सीमा: प्रत्येक अनुभाग का समय अलग से निर्धारित है और समाप्त होने पर स्वतः सबमिट हो जाता है। बचा हुआ समय अगले अनुभाग में नहीं जुड़ता।',
                      'विभागवार वेळ मर्यादा: प्रत्येक विभागाला स्वतंत्र वेळ आहे; वेळ संपल्यावर विभाग आपोआप सबमिट होतो आणि पुन्हा उघडता येत नाही.'
                    )
                  : tr(
                      defaultLanguage,
                      `Free Section Navigation: You can switch between sections at any point during the ${manifest.durationMin} minutes.`,
                      `खंड बदलना: ${manifest.durationMin} मिनट में कभी भी खंड बदल सकते हैं।`,
                      `विभाग बदलणे: ${manifest.durationMin} मिनिटांत कधीही विभाग बदलता येतो.`
                    )}
              </li>
              <li>
                {tr(
                  defaultLanguage,
                  'Answered & Marked for Review: Questions that are answered and marked for review WILL be evaluated in your final score.',
                  'उत्तर दिया एवं चिह्नित: ऐसे प्रश्न अंतिम स्कोर में गिने जाएंगे।',
                  'उत्तर दिले व चिन्हांकित: असे प्रश्न अंतिम गुणांत धरले जातील.'
                )}
              </li>
              {isNeutral && (
                <li>
                  {tr(
                    defaultLanguage,
                    'The real exam is an OMR paper: this online test follows its pattern and marking, not its answer-sheet format.',
                    'वास्तविक परीक्षा OMR आधारित है: यह ऑनलाइन टेस्ट उसी पैटर्न और अंकन का पालन करता है।',
                    'मूळ परीक्षा OMR उत्तरपत्रिकेवर होते: ही ऑनलाइन परीक्षा तिचा पॅटर्न व गुणदान पाळते.'
                  )}
                </li>
              )}
            </ul>
          </div>

          {/* Agreement Checkbox */}
          {/* Agreement Checkbox & OMR Mode Option */}
          {isNeutral && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs dark:border-amber-900/40 dark:bg-amber-950/20">
              <div>
                <span className="font-bold text-amber-950 dark:text-amber-200">
                  📝 {tr(defaultLanguage, 'Digital OMR Sheet Practice Mode', 'डिजिटल OMR शीट मोड', 'डिजिटल OMR उत्तरपत्रिका मोड')}
                </span>
                <p className="text-[11px] text-amber-900/80 dark:text-amber-300/80">
                  {tr(defaultLanguage, 'Fill A/B/C/D OMR circles directly on screen just like the offline exam.', 'ऑफलाइन परीक्षा की तरह डिजिटल OMR गोले भरकर अभ्यास करें।', 'मूळ ऑफलाइन परीक्षेप्रमाणे A/B/C/D गोळे भरून सराव करा.')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOmrMode((m) => !m)}
                className={`rounded-lg px-3.5 py-1.5 font-bold transition ${
                  omrMode
                    ? 'bg-amber-600 text-white shadow'
                    : 'border border-amber-300 bg-white text-amber-900 dark:border-amber-800 dark:bg-slate-900 dark:text-amber-200'
                }`}
              >
                {omrMode ? '✓ OMR Mode Enabled' : 'Enable OMR Mode'}
              </button>
            </div>
          )}

          <div className="mt-6 flex items-start gap-3 border-t pt-4 dark:border-slate-800">
            <input
              type="checkbox"
              id="agree-rules"
              checked={agreedToTerms}
              onChange={(e) => setAgreedToTerms(e.target.checked)}
              className="mt-1 h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
            />
            <label htmlFor="agree-rules" className="text-xs text-slate-600 select-none dark:text-slate-300">
              {isNeutral
                ? tr(
                    defaultLanguage,
                    `I have read and understood all the instructions, negative marking rules (${penaltyLabel(manifest, defaultLanguage)}), and question palette guidelines. I am ready to take the mock test.`,
                    `मैंने सभी निर्देश, नकारात्मक अंकन (${penaltyLabel(manifest, defaultLanguage)}) और प्रश्न पैलेट नियम पढ़ लिए हैं। मैं मॉक टेस्ट के लिए तैयार हूँ।`,
                    `मी सर्व सूचना, नकारात्मक गुणांचे नियम (${penaltyLabel(manifest, defaultLanguage)}) आणि प्रश्न सूचीचे नियम वाचले व समजून घेतले आहेत. मी सराव परीक्षेसाठी तयार आहे.`
                  )
                : `I have read and understood all the instructions, negative marking rules (${penaltyLabel(manifest, defaultLanguage)}), and question palette guidelines. I am ready to take the mock test in the real TCS iON exam interface.`}
            </label>
          </div>

          {/* Start Test Button */}
          <div className="mt-6 flex justify-end">
            <button
              onClick={startFreshTest}
              disabled={!agreedToTerms || isPreparing}
              className={`rounded-xl px-8 py-3.5 text-sm font-bold text-white shadow-lg transition ${
                agreedToTerms && !isPreparing
                  ? 'bg-sky-600 hover:bg-sky-700 active:scale-95'
                  : 'cursor-not-allowed bg-slate-300 dark:bg-slate-700'
              }`}
            >
              {tr(defaultLanguage, 'I Am Ready to Begin →', 'मैं शुरू करने के लिए तैयार हूँ →', 'परीक्षा सुरू करा →')}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- PHASE 3: RESULT SCREEN ---
  if (phase === 'result' && finalResult) {
    return (
      <MockTestResult
        manifest={manifest}
        result={finalResult}
        responses={responses}
        onReattempt={startFreshTest}
        onReattemptWrong={startWrongOnlyPractice}
        bookmarkedIds={bookmarkedIds}
        onToggleBookmark={toggleBookmark}
        lang={activeLang}
      />
    );
  }

  // --- PHASE 2: RUNNING EXAM MODE (TCS iON Screen) ---
  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-slate-100 font-sans text-slate-800 select-none dark:bg-slate-950 dark:text-slate-100">
      {/* 1. TCS iON Top Header Bar */}
      <header className="flex min-h-14 shrink-0 flex-wrap items-center justify-between gap-2 border-b border-slate-300 bg-slate-800 px-3 py-2 text-white shadow-md sm:px-4">
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={hubHref(manifest)}
            onClick={(e) => {
              const ok = window.confirm(
                tr(
                  activeLang,
                  'Leave the test? Your answers and remaining time are saved on this device, so you can resume later.',
                  'टेस्ट छोड़ें? आपके उत्तर और शेष समय इस डिवाइस पर सेव हैं, आप बाद में जारी रख सकते हैं।',
                  'परीक्षा सोडायची? तुमची उत्तरे व उरलेला वेळ या डिव्हाइसवर जतन आहेत, नंतर पुढे सुरू करता येईल.'
                )
              );
              if (!ok) e.preventDefault();
            }}
            className="rounded border border-slate-600 px-2 py-0.5 text-xs font-semibold text-slate-200 hover:bg-slate-700"
            title={tr(activeLang, 'Exit to mock tests', 'मॉक टेस्ट पर वापस जाएँ', 'सराव चाचण्यांकडे परत')}
          >
            ← {tr(activeLang, 'Exit', 'बाहर', 'बाहेर')}
          </a>
          <span className="rounded bg-sky-500 px-2 py-0.5 text-xs font-black tracking-wider uppercase">
            {isNeutral ? manifest.brandShort || 'MOCK' : 'TCS iON'}
          </span>
          <div className="hidden sm:block">
            <h1 className="text-xs font-bold sm:text-sm">
              {loc(manifest.title, activeLang)}
            </h1>
          </div>
        </div>

        {/* Center / Right controls: Timer, View QP, Instructions, Lang toggle, Mobile Palette trigger */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-4">
          {/* Countdown Clock */}
          <div
            className={`flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-xs font-black shadow-inner sm:gap-1.5 sm:px-3 sm:text-sm ${
              isTimeCritical
                ? 'animate-pulse bg-rose-600 text-white'
                : 'bg-slate-900 text-amber-300'
            }`}
          >
            <span>⏱️</span>
            <span>{timeFormatted}</span>
          </div>

          {/* Language Switcher */}
          {authoredManifest.hasElectiveLanguage && currentSectionId === 'language' ? (
            <span className="rounded border border-sky-500/60 bg-slate-700 px-2 py-1 text-[11px] font-bold text-sky-200">
              {electiveLang === 'hi' ? 'खंड 4: हिंदी' : 'Sec 4: English'}
            </span>
          ) : (
            <div className="flex items-center gap-1">
              <label htmlFor="mock-active-language" className="hidden text-xs text-slate-300 md:inline">
                {tr(activeLang, 'View In:', 'भाषा:', 'भाषा:')}
              </label>
              <select
                id="mock-active-language"
                aria-label="Question language switcher"
                value={activeLang}
                onChange={(e) => setActiveLang(e.target.value as MockLang)}
                className="rounded border border-slate-600 bg-slate-700 px-2 py-1 text-xs font-semibold text-white focus:outline-none"
              >
                {languages.map((l) => (
                  <option key={l} value={l}>{LANG_LABELS[l]}</option>
                ))}
              </select>
            </div>
          )}

          {/* Question Paper Button */}
          <button
            onClick={() => setShowQuestionPaper(true)}
            className="hidden rounded bg-slate-700 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-600 md:block"
          >
            {tr(activeLang, 'Question Paper', 'प्रश्न पत्र', 'प्रश्नपत्रिका')}
          </button>

          {/* Instructions Button */}
          <button
            onClick={() => setShowInstructions(true)}
            className="hidden rounded bg-slate-700 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-600 md:block"
          >
            {tr(activeLang, 'Instructions', 'निर्देश', 'सूचना')}
          </button>

          {/* Pause / Resume Toggle */}
          {isNeutral && (
            <button
              type="button"
              onClick={() => setOmrMode((m) => !m)}
              className={`rounded px-2.5 py-1 text-xs font-bold transition ${
                omrMode ? 'bg-amber-500 text-slate-950' : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
              }`}
              title={tr(activeLang, 'Toggle Digital OMR Sheet Mode', 'डिजिटल OMR मोड बदलें', 'डिजिटल OMR मोड')}
            >
              {omrMode ? '📝 OMR On' : '📝 OMR'}
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            className={`rounded px-2.5 py-1 text-xs font-bold transition ${
              isPaused ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-slate-700 text-slate-200 hover:bg-slate-600'
            }`}
            title={tr(activeLang, 'Pause or resume timer', 'टाइमर रोकें / शुरू करें', 'वेळ थांबवा / पुढे सुरू करा')}
          >
            {isPaused ? tr(activeLang, '▶ Resume', '▶ शुरू करें', '▶ सुरू') : tr(activeLang, '⏸ Pause', '⏸ रोकें', '⏸ थांबा')}
          </button>

          {/* Fullscreen Focus Toggle */}
          <button
            type="button"
            onClick={toggleFullscreen}
            className="hidden rounded bg-slate-700 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-600 sm:block"
            title={tr(activeLang, 'Toggle fullscreen focus mode', 'फुलस्क्रीन मोड', 'फुलस्क्रीन मोड')}
          >
            {isFullscreen ? '⛶ Exit' : '⛶ Fullscreen'}
          </button>

          {/* Mobile Palette Toggle */}
          <button
            onClick={() => setIsPaletteOpenMobile(!isPaletteOpenMobile)}
            className="rounded bg-sky-600 px-2.5 py-1 text-xs font-bold text-white lg:hidden"
          >
            {isPaletteOpenMobile ? tr(activeLang, 'Close Palette', 'बंद करें', 'बंद करा') : `${tr(activeLang, 'Questions', 'प्रश्न', 'प्रश्न')} (${manifest.questions.length})`}
          </button>
        </div>
      </header>

      {/* 2. Main Content Split: Questions Area (Left) + Palette (Right) */}
      <div className="relative flex flex-1 overflow-hidden">
        {/* Left: Questions & Action Area */}
        <main className="flex flex-1 flex-col overflow-y-auto bg-white p-4 dark:bg-slate-900">
          {/* Section Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto whitespace-nowrap border-b border-slate-200 pb-2 dark:border-slate-800">
            <span className="mr-1 shrink-0 text-xs font-bold uppercase tracking-wider text-slate-400">
              {tr(activeLang, 'Sections:', 'खंड:', 'विभाग:')}
            </span>
            {manifest.sections.map((sec) => {
              const isLocked = Boolean(manifest.sectionalTiming && !customSubset && sec.id !== currentSectionId);
              return (
                <button
                  key={sec.id}
                  disabled={isLocked}
                  onClick={() => {
                    if (isLocked) return;
                    const firstQIdx = manifest.questions.findIndex((q) => q.section === sec.id);
                    if (firstQIdx !== -1) goToQuestion(firstQIdx);
                  }}
                  title={isLocked ? tr(activeLang, 'Locked until current section timer ends', 'वर्तमान अनुभाग का समय समाप्त होने तक लॉक', 'सध्याचा विभाग संपेपर्यंत लॉक') : undefined}
                  className={`shrink-0 rounded-t-lg px-3 py-1.5 text-xs font-bold transition ${
                    currentSectionId === sec.id
                      ? 'border-b-2 border-sky-600 bg-sky-50 text-sky-800 dark:bg-sky-950/60 dark:text-sky-300'
                      : isLocked
                        ? 'cursor-not-allowed text-slate-400 opacity-60 dark:text-slate-600'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800'
                  }`}
                >
                  {isLocked ? '🔒 ' : ''}{loc(sec.name, activeLang)} ({sec.questionCount})
                </button>
              );
            })}
          </div>

          {/* Question Meta Header */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2 text-xs dark:border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-slate-100 px-2 py-0.5 font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                {tr(activeLang, 'Question No.', 'प्रश्न क्र.', 'प्रश्न क्र.')} {currentQuestionIndex + 1}
              </span>
              <span className="text-slate-500 dark:text-slate-400">
                · {tr(activeLang, 'Topic', 'विषय', 'घटक')}: <strong>{loc(currentQ?.topicName, activeLang)}</strong>
              </span>
            </div>

            <div className="flex items-center gap-3">
              {currentQ && (
                <button
                  type="button"
                  onClick={() => toggleBookmark(currentQ.id)}
                  className={`rounded border px-2 py-0.5 text-[11px] font-bold transition ${
                    bookmarkedIds.includes(currentQ.id)
                      ? 'border-amber-400 bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                      : 'border-slate-200 text-slate-500 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800'
                  }`}
                >
                  {bookmarkedIds.includes(currentQ.id)
                    ? tr(activeLang, '★ Saved', '★ सहेजा', '★ जतन')
                    : tr(activeLang, '☆ Save', '☆ सहेजें', '☆ जतन करा')}
                </button>
              )}
              <span className="font-semibold text-emerald-600">{tr(activeLang, 'Marks', 'अंक', 'गुण')}: +{fmtMark(currentQPosMark)}</span>
              <span className="font-semibold text-rose-600">
                {tr(activeLang, 'Negative', 'नकारात्मक', 'नकारात्मक')}: -{fmtMark(currentQNegMark)}
              </span>
            </div>
          </div>

          {/* Question Text */}
          <div className="mt-4 flex-1">
            <div className="whitespace-pre-line text-sm font-semibold leading-relaxed text-slate-900 sm:text-base dark:text-slate-100">
              {loc(currentQ?.text, activeLang)}
            </div>

            {/* Options List */}
            <div className="mt-6 space-y-3">
              {(currentQ ? locOptions(currentQ.options, activeLang) : []).map(
                (opt, oIdx) => {
                  const isChecked = currentResponse?.chosenOption === oIdx;

                  return (
                    <label
                      key={oIdx}
                      onClick={() => handleSelectOption(oIdx)}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-sm transition ${
                        isChecked
                          ? 'border-sky-500 bg-sky-50/80 font-bold text-sky-900 shadow-sm dark:border-sky-500 dark:bg-sky-950/60 dark:text-sky-200'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      <input
                        id={`q_${currentQ.id}_opt_${oIdx}`}
                        type="radio"
                        name={`q_${currentQ.id}`}
                        checked={isChecked}
                        onChange={() => handleSelectOption(oIdx)}
                        className="h-4 w-4 border-slate-300 text-sky-600 focus:ring-sky-500"
                      />
                      <span className="font-bold text-slate-400">
                        ({String.fromCharCode(65 + oIdx)})
                      </span>
                      <span>{opt}</span>
                    </label>
                  );
                }
              )}
            </div>
          </div>

          {/* 3. TCS iON Authentic Action Bar (Bottom) */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 pt-3 dark:border-slate-800">
            {/* Left Actions */}
            <div className="flex gap-2">
              <button
                onClick={handleMarkForReviewAndNext}
                className="rounded border border-purple-600 px-3 py-2 text-xs font-bold text-purple-700 hover:bg-purple-50 dark:text-purple-300 dark:hover:bg-purple-950/50"
              >
                {tr(activeLang, 'Mark for Review & Next', 'चिह्नित करें एवं अगला', 'पुनरावलोकनासाठी चिन्हांकित करा व पुढे')}
              </button>
              <button
                onClick={handleClearResponse}
                className="rounded border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
              >
                {tr(activeLang, 'Clear Response', 'उत्तर मिटाएं (Clear)', 'उत्तर पुसा')}
              </button>
            </div>

            {/* Right Actions */}
            <div className="flex gap-2">
              <button
                onClick={handleSaveAndMarkForReview}
                className="rounded border border-purple-700 bg-purple-50 px-3 py-2 text-xs font-bold text-purple-800 hover:bg-purple-100 dark:border-purple-600 dark:bg-purple-950/60 dark:text-purple-200"
              >
                {tr(activeLang, 'Save & Mark for Review', 'सेव करें एवं चिह्नित करें', 'जतन करा व चिन्हांकित करा')}
              </button>
              <button
                onClick={handleSaveAndNext}
                className="rounded bg-sky-600 px-5 py-2 text-xs font-bold text-white shadow hover:bg-sky-700 active:scale-95"
              >
                {tr(activeLang, 'Save & Next →', 'सेव करें एवं अगला (Save & Next)', 'जतन करा व पुढे →')}
              </button>
            </div>
          </div>
        </main>

        {/* Right Rail: TCS iON Question Palette OR Digital OMR Sheet */}
        {/* Desktop permanent rail */}
        <div className="hidden w-80 lg:block">
          {omrMode ? (
            <DigitalOmrSheet
              questions={manifest.questions}
              currentQuestionIndex={currentQuestionIndex}
              responses={responses}
              onBubbleClick={handleOmrBubble}
              onJumpToQuestion={goToQuestion}
              onSubmitClick={() => setShowSubmitConfirm(true)}
              lang={activeLang}
            />
          ) : (
            <TcsIonPalette
              sections={manifest.sections}
              activeSectionId={currentSectionId}
              onSelectSection={(secId) => {
                if (manifest.sectionalTiming && !customSubset) return;
                const firstIdx = manifest.questions.findIndex((q) => q.section === secId);
                if (firstIdx !== -1) goToQuestion(firstIdx);
              }}
              questions={manifest.questions}
              currentQuestionIndex={currentQuestionIndex}
              onSelectQuestion={goToQuestion}
              responses={responses}
              onSubmitClick={() => setShowSubmitConfirm(true)}
              lang={activeLang}
              examTitle={manifest.examTitle}
              examId={manifest.exam}
              sectionalTiming={Boolean(manifest.sectionalTiming && !customSubset)}
            />
          )}
        </div>

        {/* Mobile slide-over drawer */}
        {isPaletteOpenMobile && (
          <div className="absolute inset-0 z-30 flex flex-col bg-white lg:hidden dark:bg-slate-900">
            <div className="flex items-center justify-between border-b p-3 dark:border-slate-800">
              <span className="font-bold text-slate-800 dark:text-white">
                {omrMode
                  ? tr(activeLang, 'Digital OMR Sheet', 'डिजिटल OMR शीट', 'डिजिटल OMR उत्तरपत्रिका')
                  : tr(activeLang, 'Question Palette', 'प्रश्न सूची', 'प्रश्न सूची')}
              </span>
              <button
                onClick={() => setIsPaletteOpenMobile(false)}
                className="rounded p-1 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
              >
                ✕ {tr(activeLang, 'Close', 'बंद', 'बंद')}
              </button>
            </div>
            <div className="flex-1 overflow-hidden">
              {omrMode ? (
                <DigitalOmrSheet
                  questions={manifest.questions}
                  currentQuestionIndex={currentQuestionIndex}
                  responses={responses}
                  onBubbleClick={handleOmrBubble}
                  onJumpToQuestion={goToQuestion}
                  onSubmitClick={() => setShowSubmitConfirm(true)}
                  lang={activeLang}
                />
              ) : (
                <TcsIonPalette
                  sections={manifest.sections}
                  activeSectionId={currentSectionId}
                  onSelectSection={(secId) => {
                    if (manifest.sectionalTiming && !customSubset) return;
                    const firstIdx = manifest.questions.findIndex((q) => q.section === secId);
                    if (firstIdx !== -1) goToQuestion(firstIdx);
                  }}
                  questions={manifest.questions}
                  currentQuestionIndex={currentQuestionIndex}
                  onSelectQuestion={goToQuestion}
                  responses={responses}
                  onSubmitClick={() => setShowSubmitConfirm(true)}
                  lang={activeLang}
                  examTitle={manifest.examTitle}
                  examId={manifest.exam}
                  sectionalTiming={Boolean(manifest.sectionalTiming && !customSubset)}
                />
              )}
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      <InstructionsModal
        isOpen={showInstructions}
        onClose={() => setShowInstructions(false)}
        manifest={manifest}
        lang={activeLang}
      />

      <QuestionPaperModal
        isOpen={showQuestionPaper}
        onClose={() => setShowQuestionPaper(false)}
        questions={
          manifest.sectionalTiming && !customSubset
            ? manifest.questions.filter((q) => q.section === currentSectionId)
            : manifest.questions
        }
        lang={activeLang}
        marksPerCorrect={currentQPosMark}
        negativeMark={currentQNegMark}
      />

      <SubmitConfirmModal
        isOpen={showSubmitConfirm}
        onClose={() => setShowSubmitConfirm(false)}
        onConfirm={handleFinalSubmit}
        manifest={manifest}
        responses={responses}
        lang={activeLang}
      />
      {/* Pause Overlay */}
      {isPaused && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm">
          <div className="max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-6 text-center text-white shadow-2xl">
            <div className="text-3xl">⏸️</div>
            <h2 className="mt-2 text-lg font-extrabold">
              {tr(activeLang, 'Test Paused', 'टेस्ट रुका हुआ है', 'चाचणी थांबवली आहे')}
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              {tr(
                activeLang,
                `Timer stopped at ${timeFormatted}. Questions stay hidden until you resume.`,
                `टाइमर ${timeFormatted} पर रुका है। आगे बढ़ने के लिए नीचे क्लिक करें।`,
                `वेळ ${timeFormatted} वर थांबवली आहे. पुढे जाण्यासाठी क्लिक करा.`
              )}
            </p>
            <button
              type="button"
              onClick={() => setIsPaused(false)}
              className="mt-5 w-full rounded-xl bg-emerald-600 py-3 text-sm font-bold text-white hover:bg-emerald-700"
            >
              {tr(activeLang, '▶ Resume Test Now', '▶ टेस्ट फिर से शुरू करें', '▶ चाचणी पुन्हा सुरू करा')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
