import type { Question, TestManifest } from '../types/mockTest';

/**
 * Extra questions per test, beyond the authored paper. Each attempt draws its
 * paper from manifest.questions + bank, so a restart serves new questions.
 * Banks are loaded with a dynamic import, so they ship as a separate chunk
 * fetched only when the test page needs them (not inlined into the HTML).
 */
const BANK_LOADERS: Record<string, () => Promise<Question[]>> = {
  'mpsc-combined': async () => {
    const parts = await Promise.all([
      import('../data/mock-tests/mpsc-combined-prelims-mock-1.json'),
      import('../data/mock-tests/banks/mpsc-combined-history-geography.json'),
      import('../data/mock-tests/banks/mpsc-combined-polity-economy.json'),
      import('../data/mock-tests/banks/mpsc-combined-science-current.json'),
      import('../data/mock-tests/banks/mpsc-combined-aptitude.json'),
      import('../data/mock-tests/banks/mpsc-combined-hard.json'),
    ]);
    return parts.flatMap((p) => {
      const d = p.default as any;
      return (Array.isArray(d) ? d : d.questions) as Question[];
    });
  },
  'mpsc-rajyaseva': async () => {
    const parts = await Promise.all([
      import('../data/mock-tests/mpsc-rajyaseva-gs1-mock-1.json'),
      import('../data/mock-tests/mpsc-rajyaseva-gs1-mock-2.json'),
      import('../data/mock-tests/mpsc-rajyaseva-pyq-pattern-mock.json'),
      import('../data/mock-tests/mpsc-rajyaseva-environment-sectional.json'),
      import('../data/mock-tests/mpsc-rajyaseva-maharashtra-gs-sectional.json'),
    ]);
    return parts.flatMap((p) => (p.default as any).questions as Question[]);
  },
  'mpsc-rajyaseva-csat': async () => {
    const csat1 = await import('../data/mock-tests/mpsc-rajyaseva-csat-mock-1.json');
    return (csat1.default as any).questions as Question[];
  },
  'upsc-prelims': async () => {
    const parts = await Promise.all([
      import('../data/mock-tests/upsc-prelims-gs1-mock-1.json'),
      import('../data/mock-tests/upsc-prelims-gs1-mock-2.json'),
      import('../data/mock-tests/upsc-prelims-pyq-pattern-mock.json'),
      import('../data/mock-tests/upsc-prelims-polity-sectional.json'),
      import('../data/mock-tests/upsc-prelims-economy-sectional.json'),
      import('../data/mock-tests/upsc-prelims-environment-sectional.json'),
    ]);
    return parts.flatMap((p) => (p.default as any).questions as Question[]);
  },
  'ssc-cgl-tier1-mock-1': async () => {
    const parts = await Promise.all([
      import('../data/mock-tests/banks/ssc-cgl-reasoning.json'),
      import('../data/mock-tests/banks/ssc-cgl-ga.json'),
      import('../data/mock-tests/banks/ssc-cgl-quant.json'),
      import('../data/mock-tests/banks/ssc-cgl-english.json'),
    ]);
    return parts.flatMap((p) => p.default as unknown as Question[]);
  },
  'rrb-ntpc': async () => {
    const parts = await Promise.all([
      import('../data/mock-tests/banks/rrb-ntpc-maths.json'),
      import('../data/mock-tests/banks/rrb-ntpc-reasoning.json'),
      import('../data/mock-tests/banks/rrb-ntpc-ga.json'),
    ]);
    return parts.flatMap((p) => p.default as unknown as Question[]);
  },
};

/**
 * Tests that share one bank. Sectional tests reuse the full mock's questions, so
 * they draw from the same pool (filtered to their sections) and share
 * seen-question tracking: a question met in a sectional counts as seen in the
 * full mock too. Tests not listed here use their own id.
 */
const SHARED_POOLS: Record<string, string> = {
  'mpsc-combined-prelims-mock-1': 'mpsc-combined',
  'mpsc-combined-prelims-mock-2': 'mpsc-combined',
  'mpsc-combined-pyq-pattern-mock': 'mpsc-combined',
  'mpsc-combined-polity-history-sectional': 'mpsc-combined',
  'mpsc-combined-geography-sectional': 'mpsc-combined',
  'mpsc-combined-economy-sectional': 'mpsc-combined',
  'mpsc-combined-science-sectional': 'mpsc-combined',
  'mpsc-combined-current-affairs-sectional': 'mpsc-combined',
  'mpsc-rajyaseva-gs1-mock-test-1': 'mpsc-rajyaseva',
  'mpsc-rajyaseva-gs1-mock-test-2': 'mpsc-rajyaseva',
  'mpsc-rajyaseva-pyq-pattern-mock': 'mpsc-rajyaseva',
  'mpsc-rajyaseva-environment-sectional-test': 'mpsc-rajyaseva',
  'mpsc-rajyaseva-maharashtra-gs-sectional-test': 'mpsc-rajyaseva',
  'mpsc-rajyaseva-history-sectional-test': 'mpsc-rajyaseva',
  'mpsc-rajyaseva-geography-sectional-test': 'mpsc-rajyaseva',
  'mpsc-rajyaseva-polity-sectional-test': 'mpsc-rajyaseva',
  'mpsc-rajyaseva-economy-sectional-test': 'mpsc-rajyaseva',
  'mpsc-rajyaseva-science-sectional-test': 'mpsc-rajyaseva',
  'mpsc-rajyaseva-current-affairs-sectional-test': 'mpsc-rajyaseva',
  'mpsc-rajyaseva-daily-ca-quiz': 'mpsc-rajyaseva',
  'mpsc-rajyaseva-csat-mock-1': 'mpsc-rajyaseva-csat',
  'mpsc-rajyaseva-csat-comprehension-sectional-test': 'mpsc-rajyaseva-csat',
  'mpsc-rajyaseva-csat-aptitude-sectional-test': 'mpsc-rajyaseva-csat',
  'rrb-ntpc-cbt1-mock-1': 'rrb-ntpc',
  'rrb-ntpc-cbt1-maths-sectional': 'rrb-ntpc',
  'rrb-ntpc-cbt1-reasoning-sectional': 'rrb-ntpc',
  'rrb-ntpc-cbt1-ga-sectional': 'rrb-ntpc',
  'upsc-prelims-gs1-mock-1': 'upsc-prelims',
  'upsc-prelims-gs1-mock-2': 'upsc-prelims',
  'upsc-prelims-pyq-pattern-mock-test': 'upsc-prelims',
  'upsc-prelims-polity-sectional-test': 'upsc-prelims',
  'upsc-prelims-economy-sectional-test': 'upsc-prelims',
  'upsc-prelims-environment-sectional-test': 'upsc-prelims',
};

/** Key for this test's bank and its seen-question record on the device. */
export function poolKey(manifest: TestManifest): string {
  return SHARED_POOLS[manifest.id] ?? manifest.id;
}

const cache = new Map<string, Promise<Question[]>>();

export function hasQuestionBank(manifest: TestManifest): boolean {
  return poolKey(manifest) in BANK_LOADERS;
}

/** All questions an attempt of this test may be drawn from (authored paper first). */
export function loadQuestionPool(manifest: TestManifest): Promise<Question[]> {
  const cached = cache.get(manifest.id);
  if (cached) return cached;

  const loader = BANK_LOADERS[poolKey(manifest)];
  const promise = (loader ? loader() : Promise.resolve([]))
    .then((bank) => {
      const sectionIds = new Set(manifest.sections.map((s) => s.id));
      const seen = new Set<string>();
      return [...manifest.questions, ...bank].filter((q) => {
        if (seen.has(q.id) || !sectionIds.has(q.section)) return false;
        seen.add(q.id);
        return true;
      });
    })
    .catch((err) => {
      console.error('Failed to load question bank, using the authored paper', err);
      cache.delete(manifest.id);
      return manifest.questions;
    });

  cache.set(manifest.id, promise);
  return promise;
}
