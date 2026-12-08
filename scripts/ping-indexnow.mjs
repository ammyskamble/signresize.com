import fs from 'node:fs';
import path from 'node:path';

const HOST = 'signresize.in';
const ORIGIN = `https://${HOST}`;
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const SITEMAP_PATH = path.resolve('dist/sitemap.xml');
const KEY_PATH = path.resolve('public/indexnow.txt');

/**
 * Parses URL entries and their lastmod YYYY-MM-DD dates from dist/sitemap.xml.
 * @returns {Array<{ loc: string, lastmod: string | null }>}
 */
function readSitemapEntries() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    throw new Error(`Missing ${SITEMAP_PATH}. Run "npm run build" first.`);
  }
  const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  return [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)]
    .map(([, block]) => {
      const loc = block.match(/<loc>(.*?)<\/loc>/)?.[1]?.trim();
      const rawDate = block.match(/<lastmod>(.*?)<\/lastmod>/)?.[1]?.trim();
      return loc ? { loc, lastmod: rawDate ? rawDate.slice(0, 10) : null } : null;
    })
    .filter(Boolean);
}

/**
 * Selects target URLs based on CLI flags: --all, --date=YYYY-MM-DD, or extra paths/URLs.
 * Defaults to the newest lastmod date in dist/sitemap.xml.
 */
function selectUrls(argv) {
  const flags = argv.filter(arg => arg.startsWith('--'));
  const extras = argv
    .filter(arg => !arg.startsWith('--'))
    .map(item => (item.startsWith('http') ? item : `${ORIGIN}${item.startsWith('/') ? '' : '/'}${item}`));

  const entries = readSitemapEntries();
  if (flags.includes('--all')) {
    return [...new Set([...entries.map(e => e.loc), ...extras])];
  }

  const dateFlag = flags.find(flag => flag.startsWith('--date='))?.split('=')[1];
  const dated = entries.filter(e => e.lastmod);
  const targetDate = dateFlag || dated.map(e => e.lastmod).sort().at(-1);
  if (!targetDate) {
    throw new Error('No <lastmod> entries found in dist/sitemap.xml; pass --all or explicit URLs.');
  }

  const matched = dated.filter(e => e.lastmod === targetDate).map(e => e.loc);
  return { targetDate, urls: [...new Set([...matched, ...extras])] };
}

async function main() {
  const argv = process.argv.slice(2);
  const dryRun = argv.includes('--dry-run');
  if (!fs.existsSync(KEY_PATH)) {
    throw new Error(`Missing IndexNow key file at ${KEY_PATH}`);
  }
  const key = fs.readFileSync(KEY_PATH, 'utf8').trim();
  const selection = selectUrls(argv);
  const urlList = Array.isArray(selection) ? selection : selection.urls;
  const scopeLabel = Array.isArray(selection) ? 'all sitemap URLs' : `lastmod=${selection.targetDate}`;

  if (urlList.length === 0) {
    console.log(`No URLs matched (${scopeLabel}). Nothing to submit.`);
    return;
  }

  const payload = {
    host: HOST,
    key,
    keyLocation: `${ORIGIN}/${key}.txt`,
    urlList
  };

  console.log(`IndexNow target (${scopeLabel}): ${urlList.length} URL(s)`);
  for (const url of urlList) console.log(`  - ${url}`);

  if (dryRun) {
    console.log('Dry run only (--dry-run); skipped POST to api.indexnow.org.');
    return;
  }

  const res = await fetch(INDEXNOW_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload)
  });
  const body = await res.text();
  if (!res.ok) {
    throw new Error(`IndexNow failed (${res.status}): ${body || res.statusText}`);
  }
  console.log(`IndexNow accepted batch: HTTP ${res.status}${body ? ` — ${body}` : ''}`);
}

main().catch(err => {
  console.error(err.message);
  process.exit(1);
});
