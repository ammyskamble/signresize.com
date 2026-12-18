export type SectionId =
  | 'ga'
  | 'maths'
  | 'reasoning'
  | 'quant'
  | 'english'
  | 'gk'
  | 'science'
  | 'language'
  | string;

export type QuestionState =
  | 'NOT_VISITED'
  | 'NOT_ANSWERED'
  | 'ANSWERED'
  | 'MARKED_FOR_REVIEW'
  | 'ANSWERED_AND_MARKED_FOR_REVIEW';

export type MockLang = 'en' | 'hi' | 'mr';

export interface LocalizedString {
  en: string;
  hi?: string;
  mr?: string;
}

/** A selectable reservation category with its previous-year benchmark cut-off. */
export interface CutoffCategory {
  id: string;
  label: LocalizedString;
  cutoff: number;
}

export interface Question {
  id: string;
  section: SectionId;
  topic: string;
  topicName: LocalizedString;
  difficulty: 'easy' | 'moderate' | 'hard';
  pyqStyle?: string;
  text: LocalizedString;
  image?: string | null;
  options: {
    en: string[];
    hi?: string[];
    mr?: string[];
  };
  answer: number; // 0-indexed: 0=A, 1=B, 2=C, 3=D
  solution: LocalizedString;
  /** For current-affairs questions: month the fact was checked (YYYY-MM). */
  asOf?: string;
  /**
   * Questions sharing a group id (e.g. the five blanks of one cloze passage) are
   * drawn together and kept in their authored order when a paper is shuffled.
   */
  group?: string;
  /** Optional variant tag for elective language sections (e.g. English OR Hindi grammar). */
  langVariant?: 'en' | 'hi';
}

export interface TestSection {
  id: SectionId;
  name: LocalizedString;
  questionCount: number;
  timeLimitMin?: number;
  marksPerCorrect?: number;
  negativeMark?: number;
}

export interface TestManifest {
  id: string;
  slug: string;
  exam: string;
  examTitle: LocalizedString;
  title: LocalizedString;
  subtitle: LocalizedString;
  type: 'full' | 'sectional';
  durationMin: number;
  sectionalTiming?: boolean;
  marksPerCorrect: number;
  negativeMark: number; // e.g. 0.3333333333333333 for 1/3 mark
  sections: TestSection[];
  questions: Question[];
  /** Languages offered for this test, first one is the default. Defaults to ['en', 'hi']. */
  languages?: MockLang[];
  /** 'tcs-ion' (default) shows TCS iON CBT branding; 'neutral' is used for OMR-pattern exams such as MPSC. */
  interfaceStyle?: 'tcs-ion' | 'neutral';
  /** Short badge shown in the exam header when interfaceStyle is 'neutral', e.g. 'MPSC'. */
  brandShort?: string;
  /** Among questions seen equally recently (e.g. all unseen), draw hard ones first, then moderate, then easy. */
  preferHarder?: boolean;
  /** Pass-only paper (e.g. CSAT): minimum percentage of max marks needed to qualify. */
  qualifyingPct?: number;
  /** Per-exam reservation categories with benchmark cut-offs. Overrides categoryCutoffs. */
  categories?: CutoffCategory[];
  /** Where the benchmark cut-offs come from, shown on the result screen. */
  cutoffNote?: LocalizedString;
  categoryCutoffs?: {
    UR: number;
    OBC: number;
    SC: number;
    ST: number;
    EWS: number;
  };
  syllabusTopics?: LocalizedString[];
  sampleQuestionsPreview?: {
    q: LocalizedString;
    a: LocalizedString;
  }[];
  /** When true, candidate selects English OR Hindi before starting the language section. */
  hasElectiveLanguage?: boolean;
  /** When true, omit previous-year cut-off benchmark box in result view. */
  omitCutoffComparison?: boolean;
}

export interface CandidateResponse {
  chosenOption: number | null; // 0, 1, 2, 3 or null if unattempted
  state: QuestionState;
  timeSpentSec: number;
}

export interface SectionSummary {
  sectionId: SectionId;
  name: LocalizedString;
  totalQuestions: number;
  attempted: number;
  correct: number;
  incorrect: number;
  unattempted: number;
  marksScored: number;
  maxMarks: number;
  timeSpentSec: number;
}

export interface TopicWeaknessItem {
  topic: string;
  topicName: LocalizedString;
  sectionId: SectionId;
  totalQuestions: number;
  attempted: number;
  correct: number;
  incorrect: number;
  accuracyPct: number;
  avgTimeSec: number;
  status: 'weak' | 'moderate' | 'strong';
}

export interface TestResultSummary {
  testId: string;
  testTitle: LocalizedString;
  submittedAt: number;
  durationSec: number;
  timeSpentSec: number;
  totalQuestions: number;
  attempted: number;
  correct: number;
  incorrect: number;
  unattempted: number;
  markedForReview: number;
  positiveMarks: number;
  negativeMarks: number;
  netScore: number;
  maxMarks: number;
  percentage: number;
  accuracyPct: number;
  speedQPerMin: number;
  sections: SectionSummary[];
  topicWeakness: TopicWeaknessItem[];
  userCategory?: string;
  cutoffComparison?: {
    category: string;
    targetCutoff: number;
    diff: number;
    qualified: boolean;
  };
}

/** Per-attempt shuffle: question ids in display order and, per question, the authored option index shown at each position. */
export interface PaperOrder {
  questionOrder: string[];
  optionOrder: Record<string, number[]>;
}

export interface AttemptState {
  testId: string;
  /** Shuffled order for this attempt. Missing on attempts saved before shuffling existed (authored order). */
  paperOrder?: PaperOrder;
  startedAt: number;
  remainingSec: number;
  currentSectionId: SectionId;
  currentQuestionIndex: number; // within current section or global
  responses: Record<string, CandidateResponse>;
  defaultLanguage: MockLang;
  currentLanguage: MockLang;
  isSubmitted: boolean;
  submittedAt?: number;
  result?: TestResultSummary;
  /** Chosen language ('en' | 'hi') for elective language section tests. */
  electiveLang?: 'en' | 'hi';
  /** Total active elapsed seconds across sections (used with sectionalTiming). */
  elapsedSec?: number;
  /** Question IDs when attempting an adaptive or wrong-only custom subset. */
  customSubsetIds?: string[];
  /** Whether Digital OMR sheet mode was active. */
  omrMode?: boolean;
}

export interface ExamInfo {
  id: string; // 'rrb-ntpc', 'ssc-cgl', 'ssc-gd', 'rrb-group-d'
  slug: string;
  name: LocalizedString;
  authority: string;
  officialNotice: string;
  badge: string;
  description: LocalizedString;
  patternSummary: {
    totalQuestions: number;
    totalMarks: number;
    durationMin: number;
    negativeMarkingText: string;
    marksPerCorrect: number;
    negativeMark: number;
  };
  patternTable: {
    sectionName: LocalizedString;
    questions: number;
    marks: number;
    negativeMarkText: string;
    timeText?: string;
  }[];
  categoryCutoffs: {
    UR: number;
    OBC: number;
    EWS: number;
    SC: number;
    ST: number;
  };
  /** Per-exam categories; when present the hub page lists these instead of categoryCutoffs. */
  categories?: CutoffCategory[];
  /** Languages the papers are offered in. Defaults to ['en', 'hi']. */
  languages?: MockLang[];
  documentToolUrl: string;
  documentToolLabel: string;
}

export interface AttemptHistoryItem {
  testId: string;
  exam?: string;
  testTitle?: LocalizedString;
  submittedAt: number;
  netScore: number;
  maxMarks: number;
  accuracyPct: number;
  timeSpentSec: number;
  qualifyingPct?: number;
  qualified?: boolean;
}

export interface MistakeNotebookItem {
  id: string;
  exam: string;
  testId: string;
  testTitle: LocalizedString;
  question: Question;
  chosenOption: number | null;
  wrongCount: number;
  lastWrongAt: number;
  mastered: boolean;
}
