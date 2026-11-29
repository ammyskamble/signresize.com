#!/usr/bin/env node
// Checks every mock-test manifest in src/data/mock-tests/*.json for structural mistakes:
// question counts, ids, answer keys, options and text in every listed language,
// current-affairs dates and cut-off values. Exits 1 on any error.
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'data', 'mock-tests');
const files = readdirSync(dir).filter((f) => f.endsWith('.json')).sort();

const errors = [];
const warnings = [];
const seenText = new Map();
const norm = (s) => String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();

for (const file of files) {
  const m = JSON.parse(readFileSync(join(dir, file), 'utf8'));
  const err = (msg) => errors.push(`${file}: ${msg}`);
  const langs = Array.isArray(m.languages) && m.languages.length ? m.languages : ['en', 'hi'];
  const strict = Array.isArray(m.languages); // newer manifests declare languages and get full checks

  if (!Array.isArray(m.questions) || m.questions.length === 0) {
    err('no questions');
    continue;
  }

  // Section counts add up
  const sectionIds = new Set(m.sections.map((s) => s.id));
  const declared = m.sections.reduce((n, s) => n + s.questionCount, 0);
  if (declared !== m.questions.length) err(`sections declare ${declared} questions but file has ${m.questions.length}`);
  for (const s of m.sections) {
    const actual = m.questions.filter((q) => q.section === s.id).length;
    if (actual !== s.questionCount) err(`section "${s.id}" declares ${s.questionCount} but has ${actual}`);
    for (const l of langs) if (strict && !s.name?.[l]) err(`section "${s.id}" missing ${l} name`);
  }

  // Marking
  if (!(m.marksPerCorrect > 0)) err('marksPerCorrect must be > 0');
  if (!(m.negativeMark >= 0 && m.negativeMark < m.marksPerCorrect)) err('negativeMark must be >= 0 and below marksPerCorrect');
  const maxMarks = m.questions.length * m.marksPerCorrect;

  if (Array.isArray(m.categories)) {
    const ids = new Set();
    for (const c of m.categories) {
      if (ids.has(c.id)) err(`duplicate category id ${c.id}`);
      ids.add(c.id);
      if (!(c.cutoff >= 0 && c.cutoff <= maxMarks)) err(`category ${c.id} cutoff ${c.cutoff} outside 0–${maxMarks}`);
      for (const l of langs) if (!c.label?.[l]) err(`category ${c.id} missing ${l} label`);
    }
  }
  if (m.qualifyingPct !== undefined && !(m.qualifyingPct > 0 && m.qualifyingPct <= 100)) err('qualifyingPct must be 1–100');

  // Questions
  const answerCounts = [0, 0, 0, 0];
  const seenIds = new Set(); // ids must be unique within a file (sectional tests may reuse a full mock's questions)
  const repeats = new Map(); // other file -> number of repeated question texts
  for (const q of m.questions) {
    const where = `question ${q.id}`;
    if (seenIds.has(q.id)) err(`${where} id is used twice`);
    seenIds.add(q.id);
    if (!sectionIds.has(q.section)) err(`${where} has unknown section "${q.section}"`);
    if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) err(`${where} answer ${q.answer} is not 0–3`);
    else answerCounts[q.answer]++;
    if (!q.topic || !q.topicName?.en) err(`${where} missing topic / topicName`);

    for (const l of strict ? langs : ['en']) {
      if (!q.text?.[l]) err(`${where} missing ${l} text`);
      if (!q.solution?.[l]) err(`${where} missing ${l} solution`);
      if (strict && !q.topicName?.[l]) err(`${where} missing ${l} topicName`);
      const opts = q.options?.[l];
      if (!Array.isArray(opts) || opts.length !== 4) {
        err(`${where} needs exactly 4 ${l} options`);
      } else {
        if (opts.some((o) => !String(o).trim())) err(`${where} has an empty ${l} option`);
        if (new Set(opts.map(norm)).size !== 4) err(`${where} has duplicate ${l} options`);
      }
    }

    if (strict && q.section === 'current' && !/^\d{4}-\d{2}$/.test(q.asOf || '')) {
      err(`${where} is current affairs but has no asOf (YYYY-MM)`);
    }

    const key = norm(q.text?.en);
    const firstFile = seenText.get(key);
    if (firstFile === file) err(`${where} repeats another question in the same file`);
    else if (firstFile) repeats.set(firstFile, (repeats.get(firstFile) || 0) + 1);
    else seenText.set(key, file);
  }

  for (const [other, n] of repeats) warnings.push(`${file}: ${n} question(s) also appear in ${other}`);

  // Answer key balance: no option letter should dominate (error for new manifests, warning for legacy ones)
  const max = Math.max(...answerCounts);
  if (max > m.questions.length * 0.4) {
    const msg = `${file}: answer key is unbalanced (A–D: ${answerCounts.join(', ')}), so always picking one letter scores high`;
    (strict ? errors : warnings).push(msg);
  }

  console.log(`${file}: ${m.questions.length} questions, languages ${langs.join('+')}, answers A–D ${answerCounts.join('/')}`);
}

for (const w of warnings) console.warn('WARN', w);
if (errors.length) {
  for (const e of errors) console.error('ERROR', e);
  console.error(`\n${errors.length} problem(s) found in mock tests.`);
  process.exit(1);
}
console.log(`\nAll ${files.length} mock-test files passed.`);
