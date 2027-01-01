# Package currency

Checked 25 December 2026. This repository is the public Docusaurus site for ZTools. Local installs use Node 26.14.0 and Yarn 4.19.0. TypeScript 7.0.2 is supported here because this site does not use `typescript-eslint`; the app has its own TypeScript policy.

| Group | Current direct packages | Purpose |
| --- | --- | --- |
| Site and content | Docusaurus core, faster, plugins, preset, themes and types 3.10.2; `@easyops-cn/docusaurus-search-local` 0.55.3; `@mdx-js/react` 3.1.1 | Static pages, local search, MDX, redirects and search metadata |
| Browser services | `@amplitude/analytics-browser` 2.55.3; `@sentry/react` 11.29.0 | Environment-gated usage and error reporting |
| React and styling | React and React DOM 19.3.1; `clsx` 2.1.1; `prism-react-renderer` 2.4.1 | Hydration, class names and code blocks |
| Build tools | `@types/node` 26.6.12; `@types/react` 19.3.4; `dotenv` 18.0.10; `tsx` 4.23.16 | Type checking, tool-page generation and local build configuration |

All direct manifest versions match the latest stable registry releases checked with `npm-check-updates`. Compatible transitive packages were re-resolved with `yarn up -R '*'`. The recursive high/critical audit fell from 89 entries to 27: `serialize-javascript` (1), `tar` (18), `tinypool` (2), and `websocket-driver` (6). These are in Docusaurus's build or development dependency graph, not the published static pages. Docusaurus 3.10.2 remains the latest stable release and constrains the vulnerable versions; recheck its next release and run the audit again. Do not suppress the audit or weaken the build gate.

Yarn reports transitive peer metadata warnings from Docusaurus, the local search package and optional Sentry React Router integration. React, React DOM and MDX peers used by this site are installed. Recheck those warnings when the parent packages publish corrected peer metadata; do not add an unused runtime package to clear optional metadata.

Release gate: `yarn install --immutable`, `yarn typecheck`, `yarn generate:tools` against the freshly built app registry, `yarn build`, local controlled-browser inspection at 1440 and 390 pixels, then a fast-forward `gh-pages` publication and the same live inspection. The browser and publication checks remain open until performed.

## 2027-01-01: every package at its latest

- **`package.json`:** 4 updated; no majors.
- Node 26.15.1; indirect packages refreshed inside their ranges.
- 2027-01-01: every package on its latest version (list 2026-12-31), TypeScript 7 for checking
- This section replaces older notes below that say otherwise.

## 2027-01-02: two patches for the Hindi search

| Patch in `.yarn/patches/` | Why | Goes when |
| --- | --- | --- |
| `lunr-languages` 1.24.0 | `lunr.hi` returns plain strings where lunr 2 needs tokens, so the search index of a second language stops with `token.update is not a function`. Without its own tokenizer, Hindi uses lunr's, which cuts at spaces. | `lunr.hi` builds tokens itself |
| `@easyops-cn/docusaurus-search-local` 0.55.3 | It loads `wordcut.js`, a 677 KB Thai dictionary, for Hindi too. Hindi never uses it, and webpack can't read it: `Cannot statically analyse 'require(…, …)'`. | The plugin drops `hi` from `LANGUAGES_NEED_WORDCUT` |

On each update of either package: remove its patch, run `node plugins/build-site.ts hi`, and keep the patch only if that fails.
