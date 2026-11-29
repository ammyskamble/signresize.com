# MPSC Mock Test Plan

Status: draft plan, nothing built yet (2026-11-29).

## 1. Goal

Add free, no-login MPSC mock tests to `/mock-test/` that work like the existing SSC and RRB tests (timer, question palette, result, weak-topic analysis). The differences are:

- **Marathi first**, with English as the second language (MPSC papers are printed in both).
- **MPSC marking:** −¼ of the question's marks for a wrong answer.
- **MPSC categories and cutoffs:** Open, OBC, SC, ST, VJ-A, NT-B, NT-C, NT-D, SBC, EWS, SEBC.
- **No "TCS iON" claim.** MPSC prelims are mostly OMR exams, so these tests use a neutral MPSC practice interface.

## 2. Exams to cover (pattern to re-check against the official advertisement before publishing)

| Phase | Exam | Paper | Questions | Marks | Time | Wrong answer | Notes |
|---|---|---|---|---|---|---|---|
| 1 | MPSC Combined Prelims (Group B and Group C) | General Ability Test | 100 | 100 (1 each) | 60 min | −0.25 | One syllabus for both groups. Largest audience. Group C prelims moved to 3 Jan 2027 (not yet confirmed officially). |
| 2 | Rajyaseva / Gazetted Civil Services Prelims | Paper I – General Studies | 100 | 200 (2 each) | 120 min | −0.50 | Only Paper I marks count for selection to mains. |
| 3 | Rajyaseva / Gazetted Civil Services Prelims | Paper II – CSAT | 80 | 200 (2.5 each) | 120 min | −0.625 | Pass only: needs 33% (66.67/200). Some sources say decision-making questions have no negative marking; confirm. |
| Later | PSI / STI / ASO Mains, Group C Mains | Paper 1 (Marathi + English), Paper 2 (GS) | 100 each | 200 each | 60 min | −0.25 per mark | Only after phases 1–3 are live. |

### Section split, Combined Prelims (100 questions, based on past-paper trends)

| Section id | Section | Questions |
|---|---|---|
| `history` | History (Modern India and Maharashtra, social reformers) | 15 |
| `geography` | Geography (Maharashtra, India, physical) | 15 |
| `polity` | Polity (Constitution, Panchayati Raj, Maharashtra administration) | 15 |
| `economy` | Economy (Indian and Maharashtra economy, budget, schemes) | 15 |
| `science` | General Science (Physics, Chemistry, Biology, Health) | 15 |
| `current` | Current Affairs (Maharashtra, India, world, last 12 months) | 15 |
| `aptitude` | Arithmetic and Reasoning | 10 |

### Section split, Rajyaseva GS Paper I (100 questions)

History 16 · Geography 16 · Polity 15 · Economy 15 · Environment and ecology 12 · Science and technology 12 · Current affairs 14.

### Section split, CSAT Paper II (80 questions)

Comprehension (Marathi and English passages) 50 · Reasoning and maths 25 · Decision making 5.

## 3. Engine changes (`src/components/mock-test/*`, `src/types/mockTest.ts`)

Each of these also benefits the existing SSC and RRB tests.

1. **Third language, `mr`.**
   - Change `LocalizedString` to `{ en: string; hi?: string; mr?: string }` and add `mr?` to the `options` arrays.
   - Add `languages: ('en'|'hi'|'mr')[]` to `TestManifest`. MPSC uses `['mr','en']`; existing tests default to `['en','hi']`.
   - Change the `AttemptState` language type and both language dropdowns in `MockTestEngine.tsx` to use `manifest.languages`, and default to Marathi when `mr` is first in the list.
   - Fall back to English wherever a translation is missing (the engine already uses `x[lang] || x.en`).
2. **One table of UI strings.**
   - Replace the inline `lang === 'hi' ? … : …` checks in Engine, Result, Modals and Palette with a small `mockTestStrings[lang][key]` table in `src/data/i18n/`, and add Marathi strings for all labels.
3. **Fix marking labels that only fit SSC/RRB.**
   - `MockTestEngine.tsx:463` maps the negative mark to the text '0.25', '1/3' or '0.50' by value range. MPSC −0.625 would show '0.50'. Generate the text from `negativeMark / marksPerCorrect` (for example "−¼ of marks").
   - `MockTestResult.tsx:133-136` always prints "+1.0" and "−0.33", and the cutoff heading says "CBT-1". Use `manifest.marksPerCorrect`, `manifest.negativeMark` and the exam name instead.
4. **Category cutoffs set per exam.**
   - Replace the fixed `{UR,OBC,SC,ST,EWS}` with `categories: { id, label: LocalizedString, cutoff: number }[]` in `ExamInfo`/`TestManifest`. Keep a converter for the 4 existing exams.
   - MPSC list: Open, OBC, SC, ST, VJ-A, NT-B, NT-C, NT-D, SBC, EWS, SEBC, with an optional General/Female toggle.
   - Take values from MPSC's published cutoff PDFs for the last cycle and label them "previous-year cutoff (indicative)".
5. **Pass-only paper mode (CSAT).**
   - Add `qualifyingPct?: number` to the manifest. When it is set, the result shows "Qualified / Not qualified (33% = 66.67)" instead of a category cutoff, and warns that negative marks can pull the score below the line.
   - Add optional `noNegativeTopics?: string[]` for decision-making questions if the rule is confirmed.
6. **Interface style.**
   - Add `interfaceStyle?: 'tcs-ion' | 'mpsc'`. The `mpsc` style uses a neutral header ("MPSC सराव परीक्षा / Practice Test") and removes the "real TCS iON interface" wording on the instructions screen. The palette and timer stay the same.
   - Optional later: a printable OMR-style answer sheet view on the result page.

## 4. Pages and routes

| URL | File | Contents |
|---|---|---|
| `/mock-test/mpsc-combined/` | `src/pages/mock-test/mpsc-combined/index.astro` | Exam hub: pattern table, syllabus, list of mocks, link to MPSC photo/signature tool |
| `/mock-test/mpsc-combined/[testId]/` | `.../[testId].astro` | Test runner |
| `/mock-test/mpsc-rajyaseva/` | `src/pages/mock-test/mpsc-rajyaseva/index.astro` | Hub with GS and CSAT papers |
| `/mock-test/mpsc-rajyaseva/[testId]/` | `.../[testId].astro` | Test runner |

- Use `lang="mr-IN"` on the MPSC pages, with bilingual titles, for example "MPSC मोफत सराव परीक्षा (Free Mock Test, No Login) — Combined Group B & C".
- The 4 existing hub pages are about 95% the same. Before adding more, pull the shared parts into `src/components/mock-test/ExamHubLayout.astro` so each hub page is about 20 lines.
- **Links to add:**
  - a card on `/mock-test/index.astro`
  - a link from `/mr/index.astro`
  - a "Practice MPSC Mock" call-to-action on `/mpsc-signature-resize/`
  - new entries in `search-index.json.ts`
  - a mention in the header's mock-tests tooltip
- Add `ExamInfo` entries `mpsc-combined` and `mpsc-rajyaseva` in `src/data/mock-tests/index.ts`, with `documentToolUrl: '/mpsc-signature-resize/'`.
- Add structured data: `Quiz` / `EducationalOccupationalProgram` JSON-LD, plus a `FAQPage` covering pattern, negative marking and cutoff.

## 5. Question content

### Files

- `src/data/mock-tests/mpsc-combined-prelims-mock-1.json` and `-mock-2.json`
- `mpsc-rajyaseva-gs-mock-1.json`
- `mpsc-rajyaseva-csat-mock-1.json`
- Later: sectional tests (`mpsc-combined-maharashtra-gk.json`, `mpsc-combined-current-affairs-<month>.json`)

### Rules for every question

- **Original wording**, written in past-paper style (`pyqStyle: "MPSC 2023 style"`). Do not copy past papers word for word.
- Marathi and English text, options and solution are both filled in; Hindi is left out.
- Exactly 4 options and an `answer` from 0 to 3, with correct answers spread roughly evenly across A, B, C and D.
- A `topic` slug and `topicName` so the weak-topic analysis works (for example `maha-social-reformers`, `panchayati-raj`, `maha-rivers`).
- Difficulty mix per mock: 30% easy, 50% moderate, 20% hard.
- Include the question types MPSC actually uses:
  - statement-based ("which of the statements are correct: 1, 2 and 3")
  - match the pairs
  - assertion–reason
  - chronological order
- **Current affairs** questions carry `asOf: "YYYY-MM"`. The hub shows "Current affairs updated till <month>", so stale items are easy to spot and replace.
- **Solutions** explain why the other options are wrong, not only which one is right.

### Checking

- Fact-check against NCERT, Maharashtra State Board textbooks (std 6–12), the Indian Constitution text, the Economic Survey of Maharashtra and PIB.
- A native Marathi speaker should check the Marathi wording, especially technical terms (for example राज्यघटना, अनुच्छेद, सकल राज्य उत्पन्न), before going live.
- New script `scripts/verify-mock-tests.mjs`, run from `npm run verify:specs`. It checks:
  - section counts add up to the total, and the question count matches the manifest
  - unique ids
  - 4 options in every language listed
  - `answer` is from 0 to 3
  - no duplicate question text across mocks
  - `mr` fields are present for MPSC files
  - `asOf` exists on current-affairs questions

## 6. Rollout

| Step | Work | Output |
|---|---|---|
| 1 | Engine changes 1–6 plus the shared hub layout, with SSC/RRB checked to behave the same | One commit, existing tests unchanged |
| 2 | Combined Prelims mock 1 (100 questions, Marathi and English), hub and runner pages, links, verify script | First MPSC test live |
| 3 | Marathi review fixes and analytics check (attempts, completion rate) | Decide whether to make mock 2 |
| 4 | Rajyaseva GS Paper I mock 1 | — |
| 5 | CSAT mock 1 (pass-only mode) | Rajyaseva hub complete |
| 6 | Monthly current-affairs sectional (could join the daily 9 AM publishing pipeline) | Repeat content |

## 7. Risks

- **Wrong facts or answer keys** hurt trust more than having no test at all. Mitigation: source every fact, run the verify script, and add a "Report this question" link to the result page.
- **Exam pattern changes** (MPSC reformed Rajyaseva and grouped exams in 2025–26). Mitigation: keep the pattern only in `ExamInfo` and show "Pattern as per Advt. No. … (checked <date>)".
- **Mixed reports on OMR vs. CBT mode** for Group C. The neutral `mpsc` interface works either way.
- **Cutoffs vary by category and gender.** Label them as indicative and link the official PDF.

## 8. Sources used for pattern research (third-party; confirm on mpsc.gov.in)

- https://www.mpscs.in/study-guides/mpsc-exam-pattern
- https://www.mpscs.in/study-guides/mpsc-negative-marking
- https://spmiasacademy.com/mpsc-rajyaseva-exam-pattern-2026/
- https://competer.in/mpsc-syllabus-2026-prelims-mains-pdf/
- https://www.pw.live/state-psc/exams/mpsc-combined-prelims-subject-wise-weightage
- https://testkart.in/exams/mpsc-group-c/exam-pattern
