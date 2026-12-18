import type {
  AttemptState,
  CandidateResponse,
  Question,
  TestManifest,
  TestResultSummary,
  SectionSummary,
  TopicWeaknessItem,
  AttemptHistoryItem,
  MistakeNotebookItem,
  SectionId,
  LocalizedString,
} from '../types/mockTest';
import { getCategories } from '../components/mock-test/mockI18n';

const ATTEMPT_PREFIX = 'signresize_mock_attempt_';
const HISTORY_KEY = 'signresize_mock_history';

function safeSetLocalStorage(key: string, value: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

export function getAttemptStorageKey(testId: string): string {
  return `${ATTEMPT_PREFIX}${testId}`;
}

export function loadAttempt(testId: string): AttemptState | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(getAttemptStorageKey(testId));
    if (!raw) return null;
    return JSON.parse(raw) as AttemptState;
  } catch (err) {
    console.error('Failed to load mock test attempt from localStorage', err);
    return null;
  }
}

export function saveAttempt(attempt: AttemptState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      getAttemptStorageKey(attempt.testId),
      JSON.stringify(attempt)
    );
  } catch (err) {
    console.error('Failed to save mock test attempt to localStorage', err);
  }
}

export function clearAttempt(testId: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(getAttemptStorageKey(testId));
  } catch (err) {
    console.error('Failed to clear mock test attempt', err);
  }
}

const SEEN_PREFIX = 'signresize_mock_seen_';

interface SeenQuestions {
  /** Number of papers drawn so far on this device. */
  draws: number;
  /** Question id -> draw number in which it was last served. */
  lastSeen: Record<string, number>;
}

/** Which questions of this test were served in earlier attempts on this device. */
export function getSeenQuestions(testId: string): SeenQuestions {
  if (typeof window === 'undefined') return { draws: 0, lastSeen: {} };
  try {
    const raw = window.localStorage.getItem(`${SEEN_PREFIX}${testId}`);
    if (!raw) return { draws: 0, lastSeen: {} };
    const parsed = JSON.parse(raw) as SeenQuestions;
    return { draws: parsed.draws || 0, lastSeen: parsed.lastSeen || {} };
  } catch {
    return { draws: 0, lastSeen: {} };
  }
}

export function markQuestionsSeen(testId: string, questionIds: string[]): void {
  if (typeof window === 'undefined') return;
  try {
    const seen = getSeenQuestions(testId);
    const draw = seen.draws + 1;
    for (const id of questionIds) seen.lastSeen[id] = draw;
    window.localStorage.setItem(
      `${SEEN_PREFIX}${testId}`,
      JSON.stringify({ draws: draw, lastSeen: seen.lastSeen })
    );
  } catch (err) {
    console.error('Failed to record seen questions', err);
  }
}

export function getAttemptHistory(): AttemptHistoryItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as AttemptHistoryItem[];
  } catch {
    return [];
  }
}

export function getAttemptHistoryByExam(examId: string): AttemptHistoryItem[] {
  return getAttemptHistory().filter(
    (item) => item.exam === examId || item.testId.startsWith(`${examId}-`)
  );
}

export function saveToHistory(item: AttemptHistoryItem): void {
  if (typeof window === 'undefined') return;
  try {
    const history = getAttemptHistory();
    history.unshift(item);
    // keep latest 40 attempts across exams
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 40)));
  } catch (err) {
    console.error('Failed to save attempt to history', err);
  }
}

const MISTAKE_PREFIX = 'signresize_mock_mistakes_';
const BOOKMARK_PREFIX = 'signresize_mock_bookmarks_';
const BOOKMARK_SNAPSHOT_PREFIX = 'signresize_mock_bookmark_snapshots_';

export function getMistakeNotebook(examId: string): MistakeNotebookItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(`${MISTAKE_PREFIX}${examId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as MistakeNotebookItem[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeMistakeNotebook(examId: string, items: MistakeNotebookItem[]): void {
  if (typeof window === 'undefined') return;
  const key = `${MISTAKE_PREFIX}${examId}`;
  // Retry with a smaller cap if browser storage quota is nearly full.
  for (const limit of [250, 120, 50]) {
    if (safeSetLocalStorage(key, JSON.stringify(items.slice(0, limit)))) return;
  }
}

export function recordMistakesFromSubmission(
  manifest: TestManifest,
  responses: Record<string, CandidateResponse>
): void {
  if (typeof window === 'undefined') return;
  const existing = getMistakeNotebook(manifest.exam);
  const byId = new Map<string, MistakeNotebookItem>(existing.map((m) => [m.id, m]));
  const now = Date.now();

  for (const q of manifest.questions) {
    const resp = responses[q.id];
    const isAnswered =
      resp &&
      (resp.state === 'ANSWERED' || resp.state === 'ANSWERED_AND_MARKED_FOR_REVIEW') &&
      resp.chosenOption !== null &&
      resp.chosenOption !== undefined;

    if (!isAnswered) continue;

    if (resp.chosenOption !== q.answer) {
      const prev = byId.get(q.id);
      byId.set(q.id, {
        id: q.id,
        exam: manifest.exam,
        testId: manifest.id,
        testTitle: manifest.title,
        question: q,
        chosenOption: resp.chosenOption,
        wrongCount: (prev?.wrongCount || 0) + 1,
        lastWrongAt: now,
        mastered: false,
      });
    } else {
      const prev = byId.get(q.id);
      if (prev && !prev.mastered) {
        byId.set(q.id, { ...prev, mastered: true });
      }
    }
  }

  const next = Array.from(byId.values()).sort((a, b) => b.lastWrongAt - a.lastWrongAt);
  writeMistakeNotebook(manifest.exam, next);
}

export function setMistakeMastered(
  examId: string,
  questionId: string,
  mastered: boolean
): MistakeNotebookItem[] {
  const next = getMistakeNotebook(examId).map((m) =>
    m.id === questionId ? { ...m, mastered } : m
  );
  writeMistakeNotebook(examId, next);
  return next;
}

export function removeMistakeItem(examId: string, questionId: string): MistakeNotebookItem[] {
  const next = getMistakeNotebook(examId).filter((m) => m.id !== questionId);
  writeMistakeNotebook(examId, next);
  return next;
}

export function getBookmarks(examId: string): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(`${BOOKMARK_PREFIX}${examId}`);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getBookmarkSnapshots(examId: string): Record<string, Question> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(`${BOOKMARK_SNAPSHOT_PREFIX}${examId}`);
    if (!raw) return {};
    return JSON.parse(raw) as Record<string, Question>;
  } catch {
    return {};
  }
}

export function saveBookmarkSnapshot(examId: string, question: Question): void {
  if (typeof window === 'undefined') return;
  const snapshots = getBookmarkSnapshots(examId);
  snapshots[question.id] = question;
  const key = `${BOOKMARK_SNAPSHOT_PREFIX}${examId}`;
  if (safeSetLocalStorage(key, JSON.stringify(snapshots))) return;

  // Trim oldest snapshot entries if storage quota is tight
  const keys = Object.keys(snapshots);
  const trimmed: Record<string, Question> = {};
  for (const k of keys.slice(-80)) {
    trimmed[k] = snapshots[k];
  }
  safeSetLocalStorage(key, JSON.stringify(trimmed));
}

export function removeBookmarkById(examId: string, questionId: string): string[] {
  const next = getBookmarks(examId).filter((id) => id !== questionId);
  safeSetLocalStorage(`${BOOKMARK_PREFIX}${examId}`, JSON.stringify(next));
  const snapshots = getBookmarkSnapshots(examId);
  if (snapshots[questionId]) {
    delete snapshots[questionId];
    safeSetLocalStorage(`${BOOKMARK_SNAPSHOT_PREFIX}${examId}`, JSON.stringify(snapshots));
  }
  return next;
}

/**
 * Evaluates candidate responses using the manifest's own marking scheme:
 * - manifest.marksPerCorrect per correct answer
 * - manifest.negativeMark deducted per wrong answer
 * - 'ANSWERED_AND_MARKED_FOR_REVIEW' is evaluated as answered (official TCS iON rule)
 * - 'MARKED_FOR_REVIEW' without chosen option is not evaluated
 */
export function calculateTestResult(
  manifest: TestManifest,
  responses: Record<string, CandidateResponse>,
  totalTimeSpentSec: number,
  userCategory?: string
): TestResultSummary {
  let correctCount = 0;
  let incorrectCount = 0;
  let unattemptedCount = 0;
  let markedForReviewCount = 0;

  // Initialize section summaries and lookup map for per-section marking
  const sectionMap: Record<SectionId, SectionSummary> = {} as any;
  const sectionDefMap: Record<SectionId, TestManifest['sections'][number]> = {} as any;
  for (const s of manifest.sections) {
    sectionDefMap[s.id] = s;
    sectionMap[s.id] = {
      sectionId: s.id,
      name: s.name,
      totalQuestions: 0,
      attempted: 0,
      correct: 0,
      incorrect: 0,
      unattempted: 0,
      marksScored: 0,
      maxMarks: 0,
      timeSpentSec: 0,
    };
  }

  // Topic tracking
  const topicMap: Record<
    string,
    {
      topic: string;
      topicName: LocalizedString;
      sectionId: SectionId;
      total: number;
      attempted: number;
      correct: number;
      incorrect: number;
      totalTimeSec: number;
    }
  > = {};

  let totalPositiveMarks = 0;
  let totalNegativeMarks = 0;
  let totalMaxMarks = 0;

  manifest.questions.forEach((q) => {
    const resp = responses[q.id];
    const sec = sectionMap[q.section];
    const secDef = sectionDefMap[q.section];
    const qPosMark = secDef?.marksPerCorrect ?? manifest.marksPerCorrect;
    const qNegMark = secDef?.negativeMark ?? manifest.negativeMark;
    totalMaxMarks += qPosMark;
    if (sec) {
      sec.totalQuestions += 1;
      sec.maxMarks += qPosMark;
    }

    if (!topicMap[q.topic]) {
      topicMap[q.topic] = {
        topic: q.topic,
        topicName: q.topicName,
        sectionId: q.section,
        total: 0,
        attempted: 0,
        correct: 0,
        incorrect: 0,
        totalTimeSec: 0,
      };
    }
    const topic = topicMap[q.topic];
    topic.total += 1;

    const timeSpent = resp?.timeSpentSec || 0;
    if (sec) sec.timeSpentSec += timeSpent;
    topic.totalTimeSec += timeSpent;

    const isMarked =
      resp?.state === 'MARKED_FOR_REVIEW' ||
      resp?.state === 'ANSWERED_AND_MARKED_FOR_REVIEW';
    if (isMarked) markedForReviewCount += 1;

    const isAnswered =
      resp &&
      (resp.state === 'ANSWERED' ||
        resp.state === 'ANSWERED_AND_MARKED_FOR_REVIEW') &&
      resp.chosenOption !== null &&
      resp.chosenOption !== undefined;

    if (!isAnswered) {
      unattemptedCount += 1;
      if (sec) sec.unattempted += 1;
    } else {
      if (sec) sec.attempted += 1;
      topic.attempted += 1;

      if (resp.chosenOption === q.answer) {
        correctCount += 1;
        totalPositiveMarks += qPosMark;
        if (sec) {
          sec.correct += 1;
          sec.marksScored += qPosMark;
        }
        topic.correct += 1;
      } else {
        incorrectCount += 1;
        totalNegativeMarks += qNegMark;
        if (sec) {
          sec.incorrect += 1;
          sec.marksScored -= qNegMark;
        }
        topic.incorrect += 1;
      }
    }
  });

  const round4 = (v: number) => Number(v.toFixed(4));
  const positiveMarks = round4(totalPositiveMarks);
  const negativeMarks = round4(totalNegativeMarks);
  const rawNetScore = totalPositiveMarks - totalNegativeMarks;
  const netScore = Math.max(0, round4(rawNetScore));
  const roundedMaxMarks = round4(totalMaxMarks);
  const totalQuestions = manifest.questions.length;
  const attempted = correctCount + incorrectCount;
  const accuracyPct =
    attempted > 0 ? Number(((correctCount / attempted) * 100).toFixed(1)) : 0;
  const percentage =
    roundedMaxMarks > 0
      ? Number(((netScore / roundedMaxMarks) * 100).toFixed(1))
      : 0;

  const durationMin = totalTimeSpentSec / 60;
  const speedQPerMin =
    durationMin > 0 ? Number((attempted / durationMin).toFixed(2)) : 0;

  // Compile topic weakness items (sorted so lowest accuracy / weakest comes first)
  const topicWeakness: TopicWeaknessItem[] = Object.values(topicMap).map((t) => {
    const acc =
      t.attempted > 0 ? Number(((t.correct / t.attempted) * 100).toFixed(1)) : 0;
    const avgTime =
      t.total > 0 ? Math.round(t.totalTimeSec / t.total) : 0;
    let status: 'weak' | 'moderate' | 'strong' = 'moderate';
    if (t.attempted === 0 || acc < 50) {
      status = 'weak';
    } else if (acc >= 75) {
      status = 'strong';
    }

    return {
      topic: t.topic,
      topicName: t.topicName,
      sectionId: t.sectionId,
      totalQuestions: t.total,
      attempted: t.attempted,
      correct: t.correct,
      incorrect: t.incorrect,
      accuracyPct: acc,
      avgTimeSec: avgTime,
      status,
    };
  });

  topicWeakness.sort((a, b) => {
    if (a.status === 'weak' && b.status !== 'weak') return -1;
    if (b.status === 'weak' && a.status !== 'weak') return 1;
    return a.accuracyPct - b.accuracyPct;
  });

  const normalizedSections = Object.values(sectionMap).map((s) => ({
    ...s,
    marksScored: round4(s.marksScored),
    maxMarks: round4(s.maxMarks),
  }));

  // Category cutoff comparison (omitted when manifest.omitCutoffComparison is set)
  const categories = manifest.omitCutoffComparison ? [] : getCategories(manifest);
  const category = categories.find((c) => c.id === userCategory) || categories[0];
  const targetCutoff = category?.cutoff ?? 0;
  const diff = Number((netScore - targetCutoff).toFixed(2));

  return {
    testId: manifest.id,
    testTitle: manifest.title,
    submittedAt: Date.now(),
    durationSec: manifest.durationMin * 60,
    timeSpentSec: totalTimeSpentSec,
    totalQuestions,
    attempted,
    correct: correctCount,
    incorrect: incorrectCount,
    unattempted: unattemptedCount,
    markedForReview: markedForReviewCount,
    positiveMarks,
    negativeMarks,
    netScore,
    maxMarks: roundedMaxMarks,
    percentage,
    accuracyPct,
    speedQPerMin,
    sections: normalizedSections,
    topicWeakness,
    userCategory: category?.id,
    cutoffComparison: manifest.omitCutoffComparison
      ? undefined
      : {
          category: category?.id ?? '',
          targetCutoff,
          diff,
          qualified: diff >= 0,
        },
  };
}
