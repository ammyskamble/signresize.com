import type { PaperOrder, Question, TestManifest } from '../types/mockTest';

/**
 * Options whose meaning depends on their position or on the other options
 * ("All of the above", "Both I and II", "Only one", statement combinations like
 * "1 and 3 only", "1, 3, 2, 4", "1-2-3-4", "1-c, 2-b") must keep their authored
 * order, so those questions are never option-shuffled. Plain values such as
 * "12", "₹2,100" or "2 : 1" are shuffled.
 */
const ORDER_DEPENDENT =
  /\b(above|below|both|neither|none|all three|all four|all of|only one|only two|only three|pairs?)\b|\bonly\s+(I|II|III|IV|\d)\b|\b(I|II|III|IV|\d)\s+only\b|^\d\s*[-–,]\s*\w|\d\s+and\s+\d/i;

const DIFFICULTY_RANK: Record<Question['difficulty'], number> = { easy: 0, moderate: 1, hard: 2 };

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
 * With `manifest.preferHarder`, ties in recency go to harder questions first.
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
    const count =
      manifest.sections.find((s) => s.id === sectionId)?.questionCount ??
      manifest.questions.filter((q) => q.section === sectionId).length;

    // Units: a linked group (e.g. one cloze passage) or a single question.
    const units: Question[][] = [];
    const groupUnits = new Map<string, Question[]>();
    for (const q of pool.filter((x) => x.section === sectionId)) {
      if (!q.group) {
        units.push([q]);
      } else if (groupUnits.has(q.group)) {
        groupUnits.get(q.group)!.push(q);
      } else {
        const unit = [q];
        groupUnits.set(q.group, unit);
        units.push(unit);
      }
    }
    const recency = (unit: Question[]) => Math.max(...unit.map((q) => lastSeen[q.id] ?? -1));
    // Keep the paper's pattern: as many linked groups (e.g. one cloze passage) as the authored paper has.
    const groupsInPaper = new Set(
      manifest.questions.filter((q) => q.section === sectionId && q.group).map((q) => q.group)
    ).size;

    // Shuffle first so ties (e.g. all unseen) are broken randomly, then stable-sort by
    // recency and take whole units until the section is full.
    const hardness = (unit: Question[]) =>
      manifest.preferHarder ? Math.max(...unit.map((q) => DIFFICULTY_RANK[q.difficulty] ?? 0)) : 0;
    const ranked = shuffle(units).sort((a, b) => recency(a) - recency(b) || hardness(b) - hardness(a));
    const isGroup = (unit: Question[]) => !!unit[0].group;
    const picked: Question[][] = [];
    let taken = 0;
    const take = (unit: Question[]) => {
      if (taken + unit.length > count) return;
      picked.push(unit);
      taken += unit.length;
    };
    ranked.filter(isGroup).slice(0, groupsInPaper).forEach(take);
    for (const unit of ranked.filter((u) => !isGroup(u))) {
      if (taken === count) break;
      take(unit);
    }
    // Not enough single questions: fill with further groups.
    for (const unit of ranked.filter(isGroup).slice(groupsInPaper)) {
      if (taken === count) break;
      take(unit);
    }
    // Groups stay contiguous and in authored order; units themselves are shuffled.
    questionOrder.push(...shuffle(picked).flatMap((unit) => unit.map((q) => q.id)));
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
