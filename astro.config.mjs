// @ts-check
import { defineConfig } from 'astro/config';
import { execSync } from 'node:child_process';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { readFileSync } from 'node:fs';
import { BLOG_POSTS } from './src/data/blogPostsData.ts';

function getReleaseVersion() {
  if (process.env.CF_PAGES_COMMIT_SHA) {
    return process.env.CF_PAGES_COMMIT_SHA.slice(0, 7);
  }
  try {
    return execSync('git rev-parse --short HEAD', { encoding: 'utf8' }).trim();
  } catch {
    return 'main';
  }
}

const hiSlugsWithContent = new Set(BLOG_POSTS.filter((p) => Boolean(p.contentHtml_hi)).map((p) => p.slug));
const mrSlugsWithContent = new Set(BLOG_POSTS.filter((p) => Boolean(p.contentHtml_mr)).map((p) => p.slug));
// Submit destinations to search engines, never redirect sources or error pages.
const redirectedPaths = new Set(readFileSync(new URL('./public/_redirects', import.meta.url), 'utf8')
  .split(/\r?\n/)
  .map(line => line.trim().split(/\s+/))
  .filter(([source, target, status]) => source?.startsWith('/') && !source.includes('*') && /^30[1278]$/.test(status)
    && source.replace(/\/$/, '') !== target.replace(/\/$/, ''))
  .map(([source]) => source.replace(/\/$/, '') || '/'));

// https://astro.build/config
const isDevServer = process.argv.includes('dev');

export default defineConfig({
  site: 'https://signresize.in',
  trailingSlash: 'always',
  compressHTML: true,
  devToolbar: { enabled: false },

  // Production uses Cloudflare Pages public/_redirects for true HTTP 301s; keep redirects only in dev.
  ...(isDevServer ? {
    redirects: {
    '/signature-resizer': '/',
    '/signature-creator': '/signature-generator/',
    '/bd/teletalk-photo-signature-resize': '/teletalk-photo-signature-resize/',
    '/blog/teletalk-bangladesh-photo-signature-300x300-300x80-guide-2026': '/blog/teletalk-bangladesh-photo-signature-resize-guide-300x300-300x80-alljobs-bpsc/',
    '/blog/bpsc-teletalk-bangladesh-photo-signature-resize-guide-2026': '/blog/teletalk-bangladesh-photo-signature-resize-guide-300x300-300x80-alljobs-bpsc/',
    '/rrb-railway': '/rrb-signature-resize/',
    '/ssc-general': '/ssc-signature-resize/',
    '/ibps-sbi': '/ibps-signature-resize/',
    '/appsc-tspsc': '/appsc-tspsc-signature-resize/',
    '/jobs': '/government-jobs/',
    '/govt-jobs': '/government-jobs/',
    '/ssc-cgl': '/ssc-cgl-signature-resize/',
    '/ssc': '/ssc-signature-resize/',
    '/upsc': '/upsc-signature-resize/',
    '/upsc-civil-services': '/upsc-signature-resize/',
    '/rrb': '/rrb-signature-resize/',
    '/ibps': '/ibps-photo-signature-resize/',
    '/ibps-clerk-signature-resize': '/ibps-photo-signature-resize/',
    '/ibps-photo-resize': '/ibps-photo-signature-resize/',
    '/ibps-photo-resizer': '/ibps-photo-signature-resize/',
    '/pan': '/pan-card-signature-resize/',
    '/neet': '/nta-neet-jee-signature-resize/',
    '/jee': '/nta-neet-jee-signature-resize/',
    '/gate': '/gate-signature-resize/',
    '/thumb': '/thumb-impression-resize/',
    // International Single-Canonical Presets
    '/prc-photo-signature-resize-philippines': '/ph/prc-photo-signature-resize-philippines/',
    '/lok-sewa-photo-resize-nepal': '/np/lok-sewa-photo-resize-nepal/',
    '/ppsc-signature-resize': '/pk/ppsc-signature-resize/',
    '/fpsc-photo-resize': '/pk/fpsc-photo-resizer/',
    '/pk/fpsc-photo-resize': '/pk/fpsc-photo-resizer/',
    // Blog Redirects & Hash Cleanup
    '/blog/rrb-ntpc-2026-top-10-faq-complete-guide': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/blog/rrb-ntpc-cen-06-2026-photo-signature-guidelines': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/blog/rrb-ntpc-exam-date-2026-city-intimation-slip-admit-card': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/blog/rrb-ntpc-syllabus-exam-pattern-cbt-1-cbt-2': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/blog/ssc-cgl-2026-top-10-faq-aspirants-guide': '/blog/ssc-cgl-2026-master-application-preparation-guide/',
    '/blog/ssc-cgl-photo-and-signature-size-2026-guidelines': '/blog/ssc-cgl-2026-master-application-preparation-guide/',
    '/blog/india-post-gds-2026-top-10-faq-complete-guide': '/blog/india-post-gds-2026-bpm-abpm-merit-salary-photo-signature-rules/',
    '/hi/blog/rrb-ntpc-2026-top-10-faq-complete-guide': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/mr/blog/rrb-ntpc-2026-top-10-faq-complete-guide': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/hi/blog/rrb-ntpc-cen-06-2026-photo-signature-guidelines': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/mr/blog/rrb-ntpc-cen-06-2026-photo-signature-guidelines': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/hi/blog/rrb-ntpc-exam-date-2026-city-intimation-slip-admit-card': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/mr/blog/rrb-ntpc-exam-date-2026-city-intimation-slip-admit-card': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/hi/blog/rrb-ntpc-syllabus-exam-pattern-cbt-1-cbt-2': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/mr/blog/rrb-ntpc-syllabus-exam-pattern-cbt-1-cbt-2': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/hi/blog/ssc-cgl-2026-top-10-faq-aspirants-guide': '/blog/ssc-cgl-2026-master-application-preparation-guide/',
    '/mr/blog/ssc-cgl-2026-top-10-faq-aspirants-guide': '/blog/ssc-cgl-2026-master-application-preparation-guide/',
    '/hi/blog/ssc-cgl-photo-and-signature-size-2026-guidelines': '/blog/ssc-cgl-2026-master-application-preparation-guide/',
    '/mr/blog/ssc-cgl-photo-and-signature-size-2026-guidelines': '/blog/ssc-cgl-2026-master-application-preparation-guide/',
    '/hi/blog/india-post-gds-2026-top-10-faq-complete-guide': '/blog/india-post-gds-2026-bpm-abpm-merit-salary-photo-signature-rules/',
    '/mr/blog/india-post-gds-2026-top-10-faq-complete-guide': '/blog/india-post-gds-2026-bpm-abpm-merit-salary-photo-signature-rules/',
    '/hi/blog/appsc-2026-master-guide-group-1-2-otr-photo-signature-rules': '/blog/',
    '/mr/blog/appsc-2026-master-guide-group-1-2-otr-photo-signature-rules': '/blog/',
    '/mr/blog/appsc-group-1-2-2026-master-guide-otpr-photo-signature-rules': '/mr/blog/',
    '/mr/blog/dsssb-tgt-pgt-prt-2026-master-guide-postcard-photo-signature-rules': '/mr/blog/',
    '/mr/blog/ppsc-online-apply-guide-photo-resizer-25kb-roll-no-slip-challan-2026': '/mr/blog/',
    '/blog/state-psc-otr-registration-photo-signature-guidelines-muqsg7l9': '/blog/state-psc-otr-registration-photo-signature-guidelines/',
    '/hi/blog/state-psc-otr-registration-photo-signature-guidelines-muqsg7l9': '/blog/state-psc-otr-registration-photo-signature-guidelines/',
    '/mr/blog/state-psc-otr-registration-photo-signature-guidelines-muqsg7l9': '/blog/state-psc-otr-registration-photo-signature-guidelines/',
    '/blog/state-psc-otr-registration-photo-signature-guidelines-mufa2ff3': '/blog/state-psc-otr-registration-photo-signature-guidelines/',
    '/hi/blog/state-psc-otr-registration-photo-signature-guidelines-mufa2ff3': '/blog/state-psc-otr-registration-photo-signature-guidelines/',
    '/mr/blog/state-psc-otr-registration-photo-signature-guidelines-mufa2ff3': '/blog/state-psc-otr-registration-photo-signature-guidelines/',
    '/blog/state-psc-otr-registration-photo-signature-guidelines-mucfcta1': '/blog/state-psc-otr-registration-photo-signature-guidelines/',
    '/hi/blog/state-psc-otr-registration-photo-signature-guidelines-mucfcta1': '/blog/state-psc-otr-registration-photo-signature-guidelines/',
    '/mr/blog/state-psc-otr-registration-photo-signature-guidelines-mucfcta1': '/blog/state-psc-otr-registration-photo-signature-guidelines/',
    '/blog/state-psc-otr-registration-photo-signature-guidelines-mul2uamk': '/blog/state-psc-otr-registration-photo-signature-guidelines/',
    '/hi/blog/state-psc-otr-registration-photo-signature-guidelines-mul2uamk': '/blog/state-psc-otr-registration-photo-signature-guidelines/',
    '/mr/blog/state-psc-otr-registration-photo-signature-guidelines-mul2uamk': '/blog/state-psc-otr-registration-photo-signature-guidelines/',
    '/blog/state-psc-otr-registration-photo-signature-guidelines-muxyprqk': '/blog/state-psc-otr-registration-photo-signature-guidelines/',
    '/hi/blog/state-psc-otr-registration-photo-signature-guidelines-muxyprqk': '/blog/state-psc-otr-registration-photo-signature-guidelines/',
    '/mr/blog/state-psc-otr-registration-photo-signature-guidelines-muxyprqk': '/blog/state-psc-otr-registration-photo-signature-guidelines/',
    '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy-mub0xzde': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/hi/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy-mub0xzde': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/mr/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy-mub0xzde': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy-muduvfwu': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/hi/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy-muduvfwu': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/mr/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy-muduvfwu': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy-mutne4bd': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/hi/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy-mutne4bd': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/mr/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy-mutne4bd': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy-munxeoxc': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/hi/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy-munxeoxc': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/mr/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy-munxeoxc': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy-mujm3shd': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/hi/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy-mujm3shd': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/mr/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy-mujm3shd': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy-muwjkuc2': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/hi/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy-muwjkuc2': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/mr/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy-muwjkuc2': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/blog/upsc-csat-paper-2-master-blueprint-comprehension-hacks-mus6j1ip': '/blog/upsc-csat-paper-2-master-blueprint-comprehension-hacks/',
    '/hi/blog/upsc-csat-paper-2-master-blueprint-comprehension-hacks-mus6j1ip': '/blog/upsc-csat-paper-2-master-blueprint-comprehension-hacks/',
    '/mr/blog/upsc-csat-paper-2-master-blueprint-comprehension-hacks-mus6j1ip': '/blog/upsc-csat-paper-2-master-blueprint-comprehension-hacks/',
    '/blog/upsc-csat-paper-2-master-blueprint-comprehension-hacks-mumi8zhv': '/blog/upsc-csat-paper-2-master-blueprint-comprehension-hacks/',
    '/hi/blog/upsc-csat-paper-2-master-blueprint-comprehension-hacks-mumi8zhv': '/blog/upsc-csat-paper-2-master-blueprint-comprehension-hacks/',
    '/mr/blog/upsc-csat-paper-2-master-blueprint-comprehension-hacks-mumi8zhv': '/blog/upsc-csat-paper-2-master-blueprint-comprehension-hacks/',
    '/blog/upsc-csat-paper-2-master-blueprint-comprehension-hacks-mui58dj6': '/blog/upsc-csat-paper-2-master-blueprint-comprehension-hacks/',
    '/hi/blog/upsc-csat-paper-2-master-blueprint-comprehension-hacks-mui58dj6': '/blog/upsc-csat-paper-2-master-blueprint-comprehension-hacks/',
    '/mr/blog/upsc-csat-paper-2-master-blueprint-comprehension-hacks-mui58dj6': '/blog/upsc-csat-paper-2-master-blueprint-comprehension-hacks/',
    '/blog/rrb-ntpc-2026-document-upload-rules-preparation-strategy': '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/',
    '/blog/ssc-cgl-2026-notification-dates-signature-guidelines': '/blog/ssc-cgl-2026-master-application-preparation-guide/',
    '/blog/upsc-csat-paper-2-qualifying-speed-strategy-comprehension-hacks': '/blog/upsc-csat-paper-2-master-blueprint-comprehension-hacks/',
    '/blog/state-psc-one-time-registration-otr-document-standards': '/blog/state-psc-otr-registration-photo-signature-guidelines/',
    '/blog/appsc-2026-master-guide-group-1-2-otr-photo-signature-rules': '/blog/',
    '/blog/ssc-chsl-tier-1-speed-typing-photo-signature-guidelines': '/blog/ssc-chsl-2026-top-10-faq-aspirants-guide/',
    '/blog/ssc-rrb-quantitative-aptitude-reasoning-speed-strategy': '/blog/',
    '/blog/mega-railway-banking-recruitment-2026-opportunities': '/government-jobs/'
  }
  } : {}),

  build: {
    inlineStylesheets: 'auto',
  },

  vite: {
    define: {
      __SIGNRESIZE_RELEASE__: JSON.stringify(getReleaseVersion()),
    },
    plugins: [tailwindcss()],
    resolve: {
      dedupe: ['react', 'react-dom', 'react/jsx-runtime', 'react/jsx-dev-runtime']
    },
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-dom/client', 'react/jsx-runtime', 'react/jsx-dev-runtime']
    },
    build: {
      cssMinify: true,
      minify: 'esbuild',
    }
  },

  integrations: [
    react(),
    sitemap({
      filter(page) {
        const pathname = new URL(page).pathname.replace(/\/$/, '') || '/';
        // Lazy header partials are not pages.
        if (pathname.startsWith('/fragments/')) return false;
        // Exclude redirects, error pages, preview/admin pages, and legal/utility boilerplate from sitemap crawl budget
        if (
          redirectedPaths.has(pathname) ||
          [
            '/404', '/500', '/404.html', '/500.html',
            '/studio-preview', '/live-layout-preview', '/feedback-admin', '/feedback-preview',
            '/appsc-tspsc-signature-resize'
          ].includes(pathname)
        ) return false;

        // Exclude untranslated /hi/blog/ posts
        const hiMatch = page.match(/\/hi\/blog\/([^/]+)\/?$/);
        if (hiMatch) {
          return hiSlugsWithContent.has(hiMatch[1]);
        }
        // Exclude untranslated /mr/blog/ posts
        const mrMatch = page.match(/\/mr\/blog\/([^/]+)\/?$/);
        if (mrMatch) {
          return mrSlugsWithContent.has(mrMatch[1]);
        }
        return true;
      },
      serialize(item) {
        const url = item.url;
        const pathname = new URL(url).pathname;
        const blogSlug = pathname.match(/\/(?:blog)\/([^/]+)\/$/)?.[1];
        const post = BLOG_POSTS.find(post => post.slug === blogSlug);
        const modified = post && new Date((post.lastUpdated || post.publishDate).replace(/Sept\b/i, 'Sep'));

        if ([
          '/',
          '/mr/',
          '/mock-test/',
          '/mock-test/mpsc-combined/',
          '/mock-test/mpsc-combined/prelims-mock-test-1/',
          '/mock-test/mpsc-combined/prelims-mock-test-2/',
          '/mock-test/mpsc-combined/pyq-pattern-mock-test/',
          '/mock-test/mpsc-combined/polity-history-sectional-test/',
          '/mock-test/mpsc-combined/geography-sectional-test/',
          '/mock-test/mpsc-combined/economy-sectional-test/',
          '/mock-test/mpsc-combined/science-sectional-test/',
          '/mock-test/mpsc-combined/current-affairs-sectional-test/',
          '/mock-test/mpsc-rajyaseva/',
          '/mock-test/mpsc-rajyaseva/gs-paper-1-mock-test-1/',
          '/mock-test/mpsc-rajyaseva/gs-paper-1-mock-test-2/',
          '/mock-test/mpsc-rajyaseva/pyq-pattern-mock-test/',
          '/mock-test/mpsc-rajyaseva/csat-paper-2-mock-test-1/',
          '/mock-test/mpsc-rajyaseva/csat-comprehension-sectional-test/',
          '/mock-test/mpsc-rajyaseva/csat-reasoning-quant-sectional-test/',
          '/mock-test/mpsc-rajyaseva/current-affairs-sectional-test/',
          '/mock-test/mpsc-rajyaseva/daily-current-affairs-quiz/',
          '/mock-test/mpsc-rajyaseva/economy-sectional-test/',
          '/mock-test/mpsc-rajyaseva/environment-ecology-sectional-test/',
          '/mock-test/mpsc-rajyaseva/geography-sectional-test/',
          '/mock-test/mpsc-rajyaseva/history-sectional-test/',
          '/mock-test/mpsc-rajyaseva/maharashtra-gs-sectional-test/',
          '/mock-test/mpsc-rajyaseva/polity-sectional-test/',
          '/mock-test/mpsc-rajyaseva/science-tech-sectional-test/',
          '/mpsc-signature-resize/',
          '/mr/maharashtra-police-bharti-photo-signature-resize/'
        ].includes(pathname)) {
          item.lastmod = '2026-12-31';
        } else if ([
          '/otet-photo-signature-resize/',
          '/blog/uksssc-advt-84-85-2026-constable-si-photo-signature-lti-guide/'
        ].includes(pathname)) {
          item.lastmod = '2026-12-25';
        } else if ([
          '/maharashtra-police-bharti-photo-signature-resize/',
          '/maharashtra-police-photo-resize/',
          '/maharashtra-police-signature-resize/'
        ].includes(pathname)) {
          item.lastmod = '2026-12-24';
        } else if ([
          '/np/',
          '/np/nepali-army-sainya-photo-resize/',
          '/np/nepal-police-inspector-constable-photo-resize/'
        ].includes(pathname)) {
          item.lastmod = '2026-12-17';
        } else if ([
          '/afcat-photo-signature-resize/',
          '/lk/',
          '/lk/common-competitive-exam-photo-signature-resize/',
          '/appsc-photo-signature-resize/',
          '/bd/ju-admission-photo-signature-resizer/',
          '/bd/gst-admission-photo-resizer/',
          '/bd/nsi-photo-signature-resizer/',
          '/bd/police-si-photo-signature-resizer/',
          '/bd/ruet-admission-photo-signature-resizer/',
          '/bd/butex-admission-photo-signature-resizer/',
          '/bd/mist-admission-photo-signature-resizer/',
          '/bd/lged-photo-signature-resizer/',
          '/bd/minland-surveyor-photo-signature-resizer/'
        ].includes(pathname)) {
          item.lastmod = '2026-12-16';
        } else if ([
          '/cds-photo-resize/',
          '/cds-signature-resize/',
          '/nda-photo-resize/',
          '/nda-signature-resize/',
          '/uppsc-pcs-j-photo-signature-resize/',
          '/government-jobs/'
        ].includes(pathname)) {
          item.lastmod = '2026-12-08';
        } else if ([
          '/document-resizer/',
          '/gujarat-police-photo-signature-resize/',
          '/rssb-je-photo-signature-resize/',
          '/appsc-signature-resize/',
          '/bd/buet-admission-photo-signature-resizer/',
          '/bd/kuet-admission-photo-signature-resizer/',
          '/bd/agri-cluster-photo-resizer/',
          '/bd/',
          '/teletalk-photo-signature-resize/'
        ].includes(pathname)) {
          item.lastmod = '2026-12-07';
        } else if ([
          '/sbi-sco-photo-signature-resize/',
          '/bd/',
          '/pk/',
          '/pk/fpsc-photo-resizer/',
          '/pk/css-exam-photo-resizer/',
          '/pk/ppsc-kppsc-spsc-bpsc-photo-resizer/',
          '/np/',
          '/np/lok-sewa-photo-resize-nepal/'
        ].includes(pathname)) {
          item.lastmod = '2026-12-05';
        } else if ([
          '/about/'
        ].includes(pathname)) {
          item.lastmod = '2026-12-03';
        } else if ([
          '/uptet-photo-signature-resize/',
          '/uptet-photo-resize/',
          '/uptet-signature-resize/'
        ].includes(pathname)) {
          item.lastmod = '2026-12-08';
        } else if ([
          '/blog/',
          '/privacy/'
        ].includes(pathname)) {
          item.lastmod = '2026-12-01';
        } else if ([
          '/rrb-station-master-signature-resize/',
          '/sa/',
          '/sa/saudi-evisa-photo-resizer/',
          '/kr/',
          '/kr/korea-passport-photo-resizer/',
          '/sg/',
          '/sg/ica-photo-resizer/',
          '/vn/',
          '/vn/vietnam-evisa-photo-resizer/',
          '/gh/',
          '/gh/ghana-passport-photo-resizer/',
          '/nz/',
          '/nz/nz-passport-photo-resizer/',
          '/qa/',
          '/qa/qatar-hayya-photo-resizer/',
          '/br/',
          '/br/brazil-evisa-photo-resizer/',
          '/th/',
          '/th/thailand-evisa-photo-resizer/',
          '/ke/',
          '/ke/kenya-ecitizen-photo-resizer/'
        ].includes(pathname)) {
          item.lastmod = '2026-11-28';
        } else if ([
          '/gujarat-police-photo-signature-resize/',
          '/maharashtra-police-photo-resize/',
          '/ssc-gd-photo-resize/',
          '/sbi-po-photo-resize/',
          '/sbi-clerk-thumb-impression-resize/',
          '/sbi-clerk-handwritten-declaration-resize/',
          '/afcat-photo-resize/',
          '/afcat-signature-resize/'
        ].includes(pathname)) {
          item.lastmod = '2026-11-27';
        } else if ([
          '/photo-resizer/',
          '/compress-image-to-kb/',
          '/electronic-signature/',
          '/signature-generator/',
          '/resize-signature-to-10kb-20kb/',
          '/rrb-ntpc-undergraduate-document-guide/',
          '/ibps-photo-signature-resize/',
          '/ibps-signature-resize/',
          '/us/passport-photo-resizer/',
          '/uppsc-ro-aro-photo-signature-resize/',
          '/wbpsc-photo-signature-resize/',
          '/uppsc-signature-resize/',
          '/blog/uppsc-ro-aro-2026-top-10-faq-aspirants/',
          '/blog/rrb-ntpc-2026-master-document-rules-preparation-strategy/'
        ].includes(pathname)) {
          item.lastmod = '2026-11-16';
        } else if (['/teletalk-photo-signature-resize/', '/bd/medical-admission-photo-resizer/', '/jee-main-photo-resize/', '/jee-main-signature-resize/', '/blog/jee-main-2026-session-1-registration-syllabus-photo-signature-guidelines/', '/application-dates/', '/thumb-impression-resize/', '/blog/state-psc-otr-registration-photo-signature-guidelines/', '/blog/up-police-constable-si-2026-top-10-faq-guide/'].includes(pathname)) {
          item.lastmod = '2026-11-10';
        } else if (modified && !Number.isNaN(modified.getTime())) {
          item.lastmod = modified.toISOString().slice(0, 10);
        } else {
          // Omit fake static lastmod for tools and static pages.
          // Google trusts sitemaps that only provide authentic lastmod timestamps when content actually updates.
          delete item.lastmod;
        }

        // Do not set hardcoded priority and changefreq.
        // Googlebot explicitly ignores them, and uniform 1.0/daily across 200 pages signals low-quality automated sitemaps.
        delete item.priority;
        delete item.changefreq;

        return item;
      }
    })
  ]
});
