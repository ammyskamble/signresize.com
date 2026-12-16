import type { CutoffCategory, LocalizedString, MockLang, TestManifest } from '../../types/mockTest';

/** Pick the active-language value of a localized string, falling back to English. */
export function loc(s: LocalizedString | undefined, lang: MockLang): string {
  if (!s) return '';
  return s[lang] || s.en;
}

/** Pick the active-language option list, falling back to English. */
export function locOptions(opts: { en: string[]; hi?: string[]; mr?: string[] }, lang: MockLang): string[] {
  const list = opts[lang];
  return list && list.length ? list : opts.en;
}

/** Inline UI string: English, Hindi, Marathi (Marathi falls back to English when omitted). */
export function tr(lang: MockLang, en: string, hi: string, mr?: string): string {
  if (lang === 'hi') return hi;
  if (lang === 'mr') return mr ?? en;
  return en;
}

/** URL of the exam's mock-test hub, e.g. /mock-test/ssc-cgl/ */
export function hubHref(manifest: Pick<TestManifest, 'exam'>): string {
  return `/mock-test/${manifest.exam}/`;
}

export const LANG_LABELS: Record<MockLang, string> = {
  en: 'English',
  hi: 'हिन्दी (Hindi)',
  mr: 'मराठी (Marathi)',
};

export function getLanguages(manifest: Pick<TestManifest, 'languages'>): MockLang[] {
  return manifest.languages && manifest.languages.length ? manifest.languages : ['en', 'hi'];
}

/** Format a mark value without float noise: 0.25, 0.33 (for 1/3), 0.5, 0.625, 2.5. */
export function fmtMark(n: number): string {
  const exact4 = Math.abs(n * 10000 - Math.round(n * 10000)) < 1e-9;
  return String(Number(n.toFixed(exact4 ? 4 : 2)));
}

/** Penalty per wrong answer expressed as a fraction of the question's marks, e.g. "1/4". */
export function penaltyFraction(manifest: Pick<TestManifest, 'marksPerCorrect' | 'negativeMark'>): string | null {
  if (!manifest.negativeMark || !manifest.marksPerCorrect) return null;
  const ratio = manifest.negativeMark / manifest.marksPerCorrect;
  for (const d of [2, 3, 4, 5, 8]) {
    if (Math.abs(ratio * d - 1) < 1e-6) return `1/${d}`;
  }
  return null;
}

/** "−0.25 (1/4 of marks)" style label for the negative marking rule. */
export function penaltyLabel(manifest: Pick<TestManifest, 'marksPerCorrect' | 'negativeMark'>, lang: MockLang): string {
  if (!manifest.negativeMark) return tr(lang, 'No negative marking', 'कोई नकारात्मक अंकन नहीं', 'नकारात्मक गुण नाहीत');
  const frac = penaltyFraction(manifest);
  const base = `-${fmtMark(manifest.negativeMark)}`;
  if (!frac) return base;
  return `${base} (${frac} ${tr(lang, 'of marks', 'अंक', 'गुण')})`;
}

const LEGACY_CATEGORY_LABELS: Record<string, LocalizedString> = {
  UR: { en: 'General / UR', hi: 'सामान्य / UR', mr: 'खुला / UR' },
  OBC: { en: 'OBC-NCL', hi: 'ओबीसी', mr: 'इतर मागास वर्ग (OBC)' },
  EWS: { en: 'EWS', hi: 'ईडब्ल्यूएस', mr: 'आर्थिक दुर्बल घटक (EWS)' },
  SC: { en: 'SC', hi: 'अनुसूचित जाति (SC)', mr: 'अनुसूचित जाती (SC)' },
  ST: { en: 'ST', hi: 'अनुसूचित जनजाति (ST)', mr: 'अनुसूचित जमाती (ST)' },
};

const LEGACY_DEFAULT_CUTOFFS = { UR: 74, OBC: 68, EWS: 63, SC: 58, ST: 52 };

/** Categories for the cut-off selector: per-exam list when given, else the legacy 5 central categories. */
export function getCategories(manifest: Pick<TestManifest, 'categories' | 'categoryCutoffs'>): CutoffCategory[] {
  if (manifest.categories && manifest.categories.length) return manifest.categories;
  const c = manifest.categoryCutoffs || LEGACY_DEFAULT_CUTOFFS;
  return (['UR', 'OBC', 'EWS', 'SC', 'ST'] as const).map((id) => ({
    id,
    label: LEGACY_CATEGORY_LABELS[id],
    cutoff: c[id],
  }));
}
