# Search-console fix log — ztools-docs

Fixed path in every repo (`aoneahsan-cccs-search-issue-remediation`). Newest first. Not published: excluded in
`docusaurus.config.ts`. The audit session retests with the commands under **Retest**.

## Lighter first load · 2026-12-23

Status: live, gh-pages bb74c022 (main fcb69a63); 16 files on the live site equal the build.

SEO-33, the accessibility score. The footer is laid out with the page again: held back, the checker saw its links on white.

## Page speed: a lighter start · 2026-12-23

Status: live since 2026-12-23. The live speed check follows on a quiet machine.

React has a file of its own, the code highlighter and its languages come only with a code block, links on screen are
fetched one at a time, and a long page's lower blocks and the footer are laid out as they come near. Start-up script:
922,928 to 824,287 bytes (255 to 224 KB compressed). A followed section link lays the whole page out first, so it lands
on its heading: 30 links on the longest pages checked at 390 px, none off. Code keeps its colours.

The build failed on a busy machine because `plugins/site-pages.ts` gave the blog's RSS file 30 seconds while the search
index held everything up. It now counts 600 looks instead; the file must still be complete.

## ztools-docs#2 — titles over 70 characters and the build check · 2026-12-20 · live

Status: **done in source and built output**. Live proof for every row: live 2026-12-20. `yarn typecheck` is clean and
`yarn build` passes with the contract. Nothing was looked at in a browser.

| Box | SA | What was wrong (evidence) | Root fix (file:line) | Contract | Live proof |
|---|---|---|---|---|---|
| Titles of 70 characters or less | P35 | " \| ZTools Documentation" pushed long titles over the limit | `src/theme/ThemeProvider/TitleFormatter/index.tsx:13`: the site name is shortened, then dropped. 689 pages, longest 70 | `plugins/seo-contract.ts:67` | live 2026-12-20 |
| cartoon-effect-generator · credit-card-validator · code-decoder | P35 | 78, 86 and 80 characters | same | same | live 2026-12-20 |
| Build check | P35 | none | the contract fails on a title over 70 and on two pages with one title | `plugins/seo-contract.ts:67`, `:163` | — |
| found · thin docs home | P34 | a hero and link tiles, little to read | `src/pages/index.tsx`, words in `src/data/home.ts`: introduction, Start here, Popular guides, questions with FAQPage, date; 664 words | `plugins/seo-contract.ts:106` | live 2026-12-20 |
| found · Zaions band and `/ecosystem` | — | old roster and order; `/ecosystem` copied the website and named it as canonical | `src/data/ecosystem.json`, `src/components/Ecosystem/`, `src/pages/ecosystem.tsx`: own words, own canonical, in the sitemap | `plugins/seo-contract.ts:86` | live 2026-12-20 |
| found · `/about-developer/` in the sitemap | P27 | its canonical is the website's page | `docusaurus.config.ts` sitemap `ignorePatterns` | `plugins/seo-contract.ts:179` | live 2026-12-20 |
| found · project page, offers | AI-07 | no link to the project page; no ZTools offers in the structured data | `docusaurus.config.ts` footer and `headTags`; prices from `src/data/plans.json` | `plugins/seo-contract.ts:96` | live 2026-12-20 |
| found · tool descriptions | P35 | short descriptions | regenerated from the app's content, 471 pages | one description per page | live 2026-12-20 |

Every new check was seen to fail on a planted defect and to pass again on the clean build.

### Live proof, 2026-12-20

Commit `7ffe1a8`, 662 addresses sent to IndexNow. Longest title across 689 pages: 70 characters. Cartoon Effect Generator is 69, Credit Card Validator 70. The home page, `/ecosystem/` and the band were seen at 1440 and 390; the home in light and dark.

## ztools-docs#2 — indexing issues (audit 2026-11-26) · 2026-11-27 · commit: see `git log -- docs/search-consoles/fix-log.md`

Status: box 1 and the ztools-docs part of box 2 are live-verified, google-pending (commit `2817996`, gh-pages
`a586644`, IndexNow 200 for all 661 sitemap URLs). Live 2026-11-27: `/docs/tools/pdf/rotate-pdf` → 301 to the slashed
form; `/docs/tools/pdf/rotate-pdf/`, `/docs/guides/speak/`, `/docs/privacy/` and `/blog/archive/` → 200; one
self-canonical in the slashed form; 0 unslashed URLs in `sitemap.xml`; `/docs/tags/guide/` → refresh `/sitemap/`. The other hosts in box 2 are Pending (below). Built with zero new warnings; the one webpack warning
(`vscode-languageserver-types`, pulled in by Mermaid) was there before this change. `yarn seo:contract` passes, and it
failed on a planted noindex on `/docs/tools/pdf/rotate-pdf/`. Rendered at 1440 before publishing.

| Box | SA | What was wrong (evidence) | Root fix (file) | Contract | Live proof |
|---|---|---|---|---|---|
| 1 · 114 tool URLs 404 with a trailing slash | P26 | `trailingSlash: false` wrote `page.html`; on 2026-11-27 `/docs/tools/pdf/rotate-pdf/` → 404, slashless → 200 | `docusaurus.config.ts` `trailingSlash: true`: every page is `<route>/index.html`, and GitHub Pages 301s `/x` to `/x/`. Links from the ZTools app to either form now land | fails on any `x.html` page, unslashed same-origin canonical or unslashed sitemap URL | see Retest |
| 2 · `/docs/guides/*` (5), `/docs/privacy`, `/blog/archive` | P26 | all trailing-slash forms (probed: `/docs/guides/speak/`, `/docs/privacy/`, `/blog/archive/` → 404) | same switch | same | see Retest |
| 2 · `/docs/tags/*` (3) | P26/P32 | slashed tag pages 404, and the tag pages were boilerplate | `tags:` front matter → `topics:` (46 docs; the `/sitemap` chips read it in `plugins/site-pages.ts`); every old tag URL redirects to its matching page or `/sitemap` (`plugins/seo-redirects.ts`) | each redirect and its target are checked | `/docs/tags/guide/` → refresh `/sitemap/` |
| found · `/blog/tags`, `/blog/authors` had no meta description | P29/P32 | thin lists of the same 4 posts; one author entry also printed a personal phone number on a public page | blog tags and `authors.yml` removed; the team written inline as the author of every post; old URLs → `/blog` | contract: one description per page | see Retest |
| found · ecosystem and about-developer pages | — | they canonicalise to `ztools.zaions.com` on purpose (they carry the website's words) | contract checks the slash form only on same-origin canonicals | — | — |

Overruled by owner law: none in this issue (it asked for redirects, not noindex).

### Box 2's other hosts — fixed in their own repos, 2026-11-27

- `ztools.zaions.com/privacy/` → 301 `/privacy-policy` (ztools app commit `6014ba9`)
- `docs.zaions.com/PACKAGES/` → `/packages/` (zaions-docs commit `7e72502`)
- `zaions.com/blogspot/`, `zaions.com/tag/react-final-form` → 301 `/blog` (zaions-portfolio commit `115ba06`)

### Pending

| Box | Why not done here | Who | Next action |
|---|---|---|---|
| Google re-crawl and Validate fix | console | daily audit | Validate fix |

### Retest

```bash
H=https://ztools-docs.zaions.com
for p in /docs/tools/pdf/rotate-pdf /docs/tools/pdf/rotate-pdf/ /docs/guides/speak/ /docs/privacy/ /blog/archive/; do
  printf '%s %s\n' "$p" "$(curl -s -o /dev/null -w '%{http_code} %{redirect_url}' "$H$p")"
done   # slashless → 301 to slashed; slashed → 200
curl -s "$H/docs/tags/guide/" | grep -o 'http-equiv="refresh"[^>]*'   # → /sitemap/
curl -s "$H/sitemap.xml" | grep -oE '<loc>[^<]*</loc>' | grep -vc '/</loc>'   # 0
```

### 2026-12-21 · seo-submit · docs

- IndexNow: 661 addresses, 200
- Google sitemap: sc-domain:zaions.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-22 · seo-submit · docs

- IndexNow: 661 addresses, 200
- Google sitemap: sc-domain:ztools-docs.zaions.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-23 · seo-submit · docs

- IndexNow: 661 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:zaions.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:ztools-docs.zaions.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-24 · seo-submit · docs

- IndexNow: nothing new or changed since the last submission
- Google sitemap: sc-domain:zaions.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)

### 2026-12-25 · seo-submit · docs

- IndexNow: 10 new or changed addresses in groups of 100, 200
- Google sitemap: sc-domain:ztools-docs.zaions.com, 204
- Bing API: not sent, no key (IndexNow covers Bing)
- Yandex API: not sent, no token (IndexNow covers Yandex)
