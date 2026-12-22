import { readFileSync, existsSync } from 'node:fs';
import assert from 'node:assert/strict';

assert.ok(!existsSync('public/robots.txt'), 'public/robots.txt must not exist (it overrides src/pages/robots.txt.ts)');
assert.ok(existsSync('src/pages/robots.txt.ts'), 'src/pages/robots.txt.ts must exist');
const robots = readFileSync('src/pages/robots.txt.ts', 'utf8');
assert.ok(robots.includes('sitemap-index.xml'), 'src/pages/robots.txt.ts must reference sitemap-index.xml');
assert.ok(robots.includes('OAI-SearchBot') && robots.includes('PerplexityBot') && robots.includes('GPTBot'), 'src/pages/robots.txt.ts must define consistent AI bot rules');

const jobsData = readFileSync('src/data/governmentJobsData.ts', 'utf8');
assert.ok(!jobsData.includes('Revenue revenue inspector'), 'Duplicate word typo found in governmentJobsData.ts');

const specsTable = readFileSync('src/components/ExamSpecsTable.astro', 'utf8');
assert.ok(specsTable.includes("'mahapolice'"), 'ExamSpecsTable.astro must deduplicate mahapolice alias');

const complianceRules = readFileSync('src/utils/complianceRules.ts', 'utf8');
assert.ok(!complianceRules.includes("4. 140 × 60 px (Strictly 30.0 KB"), 'Hardcoded UPSSSC 140x60 rule found in complianceRules.ts');

const examPages = readFileSync('src/data/examPagesData.ts', 'utf8');
assert.ok(!examPages.includes('â€“') && !examPages.includes('Ã—'), 'UTF-8 mojibake detected in examPagesData.ts');

console.log('✓ Spec consistency checks passed.');
