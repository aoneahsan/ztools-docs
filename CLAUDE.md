# ZTools docs — project guide (CLAUDE.md)

**Last updated:** 2026-12-26. Claude Code reads `CLAUDE.md`; other agents read `AGENTS.md`. The two are
identical except this heading. Change both together. Fleet law auto-loads from `~/.claude/rules/`.

## Repository and publication

This public Docusaurus repository documents ZTools at https://ztools-docs.zaions.com. Repository
`aoneahsan/ztools-docs`, branch `main`, remote `o`. No GitHub Actions (house rule): deploy by hand after `yarn build`
and a controlled-browser check — publish `build/` to the `gh-pages` branch (Pages serves it, CNAME
`ztools-docs.zaions.com`) through a worktree in the workspace `temp/`; `docusaurus deploy` fails because it looks
for a remote named `origin`.
No secrets or private repository links belong here.

<!-- fleet:dependency-currency-2026-12 v1 --> Node 26.14.0, Yarn 4.19.0 and latest stable direct packages are recorded in `docs/PACKAGES.md`. Compatible transitive refresh reduced recursive high/critical audit entries from 89 to 27; the remaining entries are Docusaurus build/development dependencies. The local build and controlled-browser release gates must pass before `main` or `gh-pages` is pushed.

The private app is the sibling `../ztools/`. Its fresh build emits `../ztools/dist/tools-registry.json`.
The docs generator combines that registry with the app's rich tool content and commits the generated MDX.
Current verified registry: 579 tools in 20 categories.

## Commands

```bash
yarn install --immutable
yarn generate:tools   # requires a fresh ../ztools build
yarn typecheck
yarn build            # language gate, one build per offered language, SEO contract
yarn serve            # only when browser verification is requested
```

`yarn build:full` runs the generator and build. Docusaurus treats broken internal links as errors.

## Ten languages

- `plugins/locales.ts` is the table of the ten; `OFFERED_LOCALES` in it is the only switch (English today). The build, the
  language list, hreflang, the sitemaps and the search index read it. Add a code only when `yarn i18n:check <code>` passes.
- Never write a visible word into `src/`: a short line is `<Translate id="docs.…">` or `translate({id, message})`, a page's
  text is a key of `i18n/en/site/<page>.json`, read through `@words/<page>` and `wordsOf`. After changing a line in the
  source run `yarn write-translations`; the gate, first in `yarn build`, fails until `i18n/en` matches.
- A language is `i18n/<code>/`: every file and key of `i18n/en`, `docusaurus-plugin-content-docs/current/` for `docs/` and
  `docusaurus-plugin-content-blog/` for `blog/`. Heading anchors stay English (`{#id}`). Words that stay as they are go in
  `i18n/kept.json`.
- `yarn build` builds each language in its own process (`plugins/build-site.ts` says why), English first, then `build/<code>/`.
- Logical CSS only. Code stays left to right (`rtl:ignore` in `src/css/custom.css`). Script fonts are in `src/fonts/<code>/`
  and only that language's build publishes them.
- When the website gets a language, add it to `WEBSITE_LOCALES`: canonicals of the shared pages follow it.

## Content and generator contracts

- Never hand-edit `docs/tools/`; change app metadata/content or `scripts/generate-tool-pages.ts`, then regenerate.
- A tool link uses the registry's `route`, never `/<id>`. The generator stops before writing if content,
  registry and built routes disagree.
- Counts on generated hubs come from the registry. Handwritten pages use evergreen wording.
- Many tools run in the browser; others send input to a server or provider. Growth tools require sign-in and
  have plan limits. State the boundary for the named tool rather than making a catalog-wide privacy claim.
- Public content follows the approved ZTools Story Bible and final packets in `../ztools/docs/story/`.
- `docs/MANUAL-TASKS.md` is private operational material excluded from the published build.
- Optional analytics/error services are switched on by keys in the local build's `.env`. Keep only `.env.example` in Git.
- `docs/developers/` documents the open platform from `../ztools/supabase/functions/_shared/open-platform.config.ts`
  and the live OpenAPI; `/developers` (the address the API and MCP server print) redirects to `/docs/developers`.

## Sub-agents: main context only (owner, critical)

Owner, 2026-11-07, reaffirmed 2026-11-26. Work in the main context window. Never start a custom `aoneahsan-ccca-*`
sub-agent automatically. Start one only after the owner approves it in that Claude Code or Codex session; the approval
ends with that session, and a new session needs a new approval. Agents already running when he says stop finish their
work, and nothing new starts. Never run a default or built-in sub-agent (`general-purpose`, `Explore`, `Plan`, Codex
defaults), approved or not: they cannot reach the custom skills. Law: `~/.claude/rules/subagent-orchestration.md`.

## Context record

| Field | Value |
|---|---|
| Last optimized | 2026-11-10 |
| Next routine optimization eligible | 2026-12-10 |
| Guide bytes | 03523 |
| Covered subtree | public docs repository, generator, Docusaurus config and the manual `gh-pages` deploy |
| Gitignore last verified | 2026-10-20 — dependencies, build output, caches and environment values ignored |

## Owner-typed exceptions

| Date | His words (verbatim) | Thing | Exception |
| --- | --- | --- | --- |
| 2026-12-21 | "DEPLOY EACH AS YOU FINISH IT AS BEST AS POSSIBLE, I APPROVE" | The long home pages (site and docs home, 3,000+ words) written in the SEO + AEO programme on 21 December 2026 (projects-finalization-record#4, `seo-aeo-fix/home-content-brief.md`) | GATE 4 (owner sign-off before publishing new reader-facing words) is waived for these home pages: each deploys as it is finished. Approved words elsewhere stay as they are. |
