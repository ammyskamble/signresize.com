import type { PaperOrder, Question, TestManifest } from '../types/mockTest';

/**
 * Options whose meaning depends on their position or on the other options
 * ("All of the above", "Both I and II", "Only one", "1 and 3 only", "1-2-3-4")
 * must keep their authored order, so those questions are never option-shuffled.
 */
const ORDER_DEPENDENT =
  /\b(above|below|both|neither|none|all three|all four|all of|only one|only two|only three|pairs?)\b|^[\d\s,\-–:]+(and[\d\s,]+)?(only)?$/i;

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function canShuffleOptions(q: Question): boolean {
  return !q.options.en.some((opt) => ORDER_DEPENDENT.test(opt.trim()));
}

/**
 * Draws a new paper for one attempt from `pool` (authored paper + question bank).
 * Each section gets its `questionCount` questions: never-seen questions first,
 * then the ones seen longest ago (`lastSeen` maps question id -> attempt number).
 * Question order within a section and option order are randomised.
 */
export function createPaperOrder(
  manifest: TestManifest,
  pool: Question[] = manifest.questions,
  lastSeen: Record<string, number> = {}
): PaperOrder {
  const questionOrder: string[] = [];
  const sectionIds = [
    ...manifest.sections.map((s) => s.id),
    ...pool.map((q) => q.section),
  ].filter((id, i, all) => all.indexOf(id) === i);

  for (const sectionId of sectionIds) {
    const candidates = pool.filter((q) => q.section === sectionId);
    const count =
      manifest.sections.find((s) => s.id === sectionId)?.questionCount ??
      manifest.questions.filter((q) => q.section === sectionId).length;

    // Shuffle first so ties (e.g. all unseen) are broken randomly, then stable-sort by recency.
    const picked = shuffle(candidates)
      .sort((a, b) => (lastSeen[a.id] ?? -1) - (lastSeen[b.id] ?? -1))
      .slice(0, count);
    questionOrder.push(...shuffle(picked.map((q) => q.id)));
  }

  const optionOrder: Record<string, number[]> = {};
  const byId = new Map(pool.map((q) => [q.id, q]));
  for (const id of questionOrder) {
    const q = byId.get(id)!;
    const identity = q.options.en.map((_, i) => i);
    optionOrder[id] = canShuffleOptions(q) ? shuffle(identity) : identity;
  }

  return { questionOrder, optionOrder };
}

/**
 * Returns the paper as the candidate sees it: the drawn questions in order and
 * each question's options permuted, with `answer` remapped to the new position.
 * Returns null if the order references questions missing from `pool`
 * (e.g. a question was removed after the attempt was saved).
 */
export function applyPaperOrder(
  manifest: TestManifest,
  order: PaperOrder,
  pool: Question[] = manifest.questions
): TestManifest | null {
  const byId = new Map(pool.map((q) => [q.id, q]));
  if (order.questionOrder.length === 0 || !order.questionOrder.every((id) => byId.has(id))) {
    return null;
  }

  const questions = order.questionOrder.map((id) => {
    const q = byId.get(id)!;
    const perm = order.optionOrder[id];
    if (!perm || perm.length !== q.options.en.length) return q;

    const permute = (opts?: string[]) =>
      opts && opts.length === perm.length ? perm.map((i) => opts[i]) : opts;

    return {
      ...q,
      options: {
        en: permute(q.options.en)!,
        hi: permute(q.options.hi),
        mr: permute(q.options.mr),
      },
      answer: perm.indexOf(q.answer),
    };
  });

  return { ...manifest, questions };
}
