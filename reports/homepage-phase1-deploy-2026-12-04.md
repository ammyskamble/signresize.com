# Homepage Phase 1 missing pieces — deploy log (4 Dec 2026)

Commits: `b70f82b`, `9d1f5f2`, `3955022` (main) · Deploy: `npm run deploy` (Cloudflare Pages, project `signresize`)

## Homepage weight (https://signresize.in/)

| | Raw HTML | Transfer (Cloudflare brotli) | gzip |
|---|---|---|---|
| Before (live, 4 Dec, pre-deploy) | 444,588 B | 75,605 B | 77,213 B |
| After round 1 (live, `9d1f5f2`) | 241,903 B | 49,199 B | 50,237 B |
| **After round 2 (live, `3955022`)** | **182,309 B** | **39,382 B** | **40,228 B** |
| Target | ≤ 250 KB | ≤ 40 KB | — |

Measured with `curl` (`Accept-Encoding: br` / `gzip`, `size_download`).
Cloudflare compresses HTML at about brotli quality 4: the same files compressed locally
at q4 give 75,061 B (before) and 48,543 B (after); at q11 they would be 60,169 B and 39,424 B.
The live page is ~1.4 KB larger than `dist/index.html` because Cloudflare injects its bot-detection
script (`/cdn-cgi/challenge-platform/…`); that is zone configuration, not repo code.

Where the bytes went:
- `directory-presets-data` JSON: 119,375 B inlined → 12 presets (~5 KB) inlined; the full
  263-preset list is served once as `/directory-presets.json` (cacheable, `noindex`) and
  fetched on the first search, tab, "view all" or pointer interaction with the directory.
- Header: the homepage now uses the compact `focused` header (already used on blog posts and
  already styled in `home-workspace.css`). The desktop mega menu (~70 KB) is not rendered on
  the homepage; the mobile drawer and site search keep the full exam link set.
- HTML comments (~4.4 KB) in homepage components became Astro comments (not shipped).
- Unused `data-search` attributes on directory rows removed.
- Header search popover: 57 repeated utility-class strings replaced by two CSS rules
  (`.hs-card`, `.hs-item` in `global.css`), with the same rendering. Saves ~9.6 KB raw on every page.

Round 2 (`3955022`, approved by the user): lazy-load on the homepage only. Other pages render
all of these inline, as before.
- Mobile drawer → `/fragments/home-mobile-menu/`, fetched on first open (prefetched on
  hover/focus of the hamburger button).
- Header search exam list → `/fragments/home-search-list/`, fetched on first open (prefetched on
  hover of the search button).
- Footer share buttons → `/fragments/home-share/`, fetched when the footer is within 600 px.
- Feedback dialog body → `/fragments/feedback-panel/`, fetched on first open (prefetched on
  hover of a feedback trigger).
- Exam directory: no inline preset JSON at all. The 10 server-rendered rows stay until
  `/directory-presets.json` arrives (prefetched on hover/focus of the directory).
- `/fragments/*` is excluded from the sitemap and served with `X-Robots-Tag: noindex`.

Trade-off: the 73 mobile-drawer links are no longer in the homepage HTML. The desktop mega menu
was already gone in round 1. Crawlers still see the hero chips, the chart, the directory rows,
the guide cards and the footer links.

## Live checks

Checked on https://signresize.in/ after the round 1 deploy (eafd8dbc.signresize.pages.dev), then after the round 2 deploy (7cacb82b.signresize.pages.dev):

- [x] Homepage returns 200.
- [x] `<title>` and `<h1>` byte-identical to pre-deploy live (md5 compared).
- [x] Raw HTML 182,309 B (≤ 250 KB).
- [x] Transfer 39,382 B brotli (≤ 40 KB) after round 2. Round 1 was 49,199 B.
- [x] Round 2 live: mobile drawer loads 73 links on open; search list loads 32 exam cards;
      feedback dialog opens with its form; SSC GD + upload → 10,240 B, Ready; directory search works.
- [x] Round 2 regression on a normal page (/about/, local preview): drawer, search, feedback
      dialog and share buttons render inline and work; no fragment requests.
- [x] FAQPage JSON-LD has 4 questions; every question and answer matches the visible text exactly.
- [x] HowTo JSON-LD "How to resize a signature online": 4 steps, each matching the visible list.
- [x] Chart `#signature-sizes` sits directly after `#tool-workspace`.
- [x] Meta description matches the brief verbatim. Hero paragraph: original text kept (B1 reverted by the user).
- [x] End to end: SSC GD hero preset applied (`?preset=ssc-gd-constable`); test signature upload →
      140×60 px JPG, 10,240 bytes, bounds 10–20 KB, status Ready, download enabled.
- [x] Directory: search "kerala" (not in the inlined top 12) fetched `/directory-presets.json` and
      showed 2 matches; State PSCs tab + "view all" → 36; All → 263.
- [x] `sitemap.xml` byte-identical to pre-deploy live (327 URLs); `sitemap-index.xml` unchanged.
- [x] `/directory-presets.json` 200, `X-Robots-Tag: noindex`, not in the sitemap.

## Chart figures left out (house rule: one sourced number or nothing)

| Exam | Left out | Why |
|---|---|---|
| SSC | pixels, cm | The CGL 2026 / CHSL 2025 / MTS 2025 notices set no pixel size; cm conflicts (§9.6 says 6 × 2 cm, Annexure IV says 4 × 2 cm). The repo's 600×200 and 709×236 px are tool canvases, and 140×60 px is not an SSC rule. |
| IBPS | cm | The 4 × 2 cm on the IBPS page is not from the notification and does not match 140×60 px at 200 DPI (≈1.78 × 0.76 cm). |
| UPSC | cm | The CAF instructions give 350–500 px and 20–100 KB; the 3.5 × 3.5 cm on the preset is not from the source. |
| UPPSC | pixels, KB | No pixel mandate in the OTR PDF. KB conflicts: OTR PDF says under 30 KB; application portals say 10–20 KB. |
| BPSC | pixels | The manual's English and Hindi pixel ranges contradict each other. |
| WBPSC | whole row | Sources disagree (portal 10–20 KB vs OTR guideline up to 100 KB), and the preset is marked as not confirmed by the Clerkship 2024 notice. |
| India Post GDS | whole row | No cited official document (page links only to the portal home). The page's 140×60 px with 4×2 cm at 200 DPI is also internally inconsistent. |
| PAN Card (NSDL/UTIITSL) | whole row | No cited source in the repo. |
| Passport Seva | whole row | No cited source in the repo. |
| MPSC, TNPSC, KPSC, RPSC, GPSC, MPPSC, TSPSC, HPSC/PPSC, OPSC, Kerala PSC | whole rows | No cited official source in the repo. |
| OSSSC | whole row | The source says requirements apply per post. |

Wording to review: the required answer-first line ("10–20 KB or 30–50 KB at 140×60 px") and the
required meta description ("30–50 KB", "140×60 px") were shipped verbatim as specified. The chart
directly below shows RRB NTPC as 30–49 KB and does not treat 140×60 px as an SSC rule.

## Other notes

- B1 reverted at the user's request: the hero description is back to its original source-first
  text. The B1 lead sentence ("Use this free signature resize tool…") is not on the page.

- FAQ C2: the brief routes the fourth question to "the existing 450×200 portal-diagnostics
  answer". No 450×200 answer exists anywhere in the repo or its git history. The answer
  summarises the existing "Portal upload diagnostics" section and prints no 450×200 figure.
- FAQ C2: the first question keeps the existing answer. The other three are new.
- D2 contextual links to "/": added in the exam tool template (`[exam].astro`), RRB NTPC guide
  (`rrb-ntpc-2026-master-document-rules-preparation-strategy`) and Maharashtra Police guide
  (anchor of the existing `/?preset=…` link). WBPSC and UPPSC RO/ARO guides have no sentence
  about the generic tool (all their tool sentences are about their exam-specific pages), so no
  link was forced there.
- D1: "Home" anchors to "/" now read "SignResize" (breadcrumbs, desktop nav) or "Signature
  Resize Tool" (mobile drawer); BreadcrumbList position-1 names match.
- Sitemap: `sitemap.xml` and `sitemap-index.xml` byte-identical to live before deploy (327 URLs).
