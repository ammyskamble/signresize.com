// Build-time "last updated" date for the homepage.
// Uses the date of the latest git commit that changed a page or preset/exam data,
// ignoring blog posts (the daily article commit would otherwise move it every day).
// Falls back to the build date when git history is not available.
import { execFileSync } from 'node:child_process';

const TRACKED_PATHS = [
  'src/pages',
  'src/data',
  ':(exclude)src/pages/blog',
  ':(exclude)src/data/blogPostsData.ts',
];

function lastCommitIso(): string | null {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...TRACKED_PATHS], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
    return out && !Number.isNaN(new Date(out).getTime()) ? out : null;
  } catch {
    return null;
  }
}

const iso = lastCommitIso() ?? new Date().toISOString();

/** ISO 8601 timestamp for schema.org dateModified. */
export const SITE_LAST_UPDATED_ISO = iso;

/** Display label in Indian time, e.g. "3 Dec 2026". */
export const SITE_LAST_UPDATED_LABEL = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'Asia/Kolkata',
}).format(new Date(iso));
