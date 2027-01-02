/**
 * The build-output SEO contract (SA-P24, P26, P29, P30, P31): the build fails instead of a search console
 * finding it a month later. `yarn build` runs it last (`yarn seo:contract`), on the files GitHub Pages will
 * serve: a separate step, because Docusaurus runs plugins' `postBuild` hooks concurrently and the redirect pages
 * would not exist yet inside one.
 *
 * - `trailingSlash: true`: every page is `<route>/index.html`, so GitHub Pages 301s `/x` to `/x/` and never
 *   404s the slashed form (SA-P26).
 * - Every page: one `<title>`, one description, one self-canonical in the slashed form, no `noindex` except
 *   the 404 page and `/search`; every JSON-LD block parses (SA-P24, P29, P30).
 * - Every title is at most 60 characters and belongs to one page (ztools-docs#2).
 * - The band shows the main Zaions products in the owner's order on every page, with followed links, and the footer
 *   links the project page. The home page carries its introduction, steps, guides, questions and date.
 * - Every page says its language and direction, and names itself in every offered language plus `x-default`; the sitemap
 *   names the same set.
 * - Every `sitemap.xml` URL is slashed and exists in the output.
 * - Every redirect the site promises exists, and lands on a page that exists (SA-P31).
 */
import {existsSync, readdirSync, readFileSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {type LocaleCode, DEFAULT_LOCALE, OFFERED_LOCALES, localePrefix, localeRow} from './locales.ts';
import {type Redirect, seoRedirects} from './seo-redirects.ts';

/** Search results cut a longer title, and Bing reports it. */
const TITLE_LIMIT = 60;
/** Who publishes the page and which product it documents, on every page. */
const ENTITY_IDS = ['https://aoneahsan.com/#person', 'https://zaions.com/#organization', 'https://ztools.zaions.com/#software'];
const PROJECT_PAGE = 'https://aoneahsan.com/projects/com.zaions.ztools';

const PAGE_EXCEPTIONS = new Set(['404.html', 'search/index.html']);

function htmlFiles(dir: string, base = dir): string[] {
  return readdirSync(dir, {withFileTypes: true}).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full, base);
    return entry.name.endsWith('.html') ? [path.relative(base, full)] : [];
  });
}

const count = (html: string, pattern: RegExp): number => html.match(pattern)?.length ?? 0;
const plain = (text: string): string =>
  text.replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
/** The words a reader sees in a piece of markup. */
const textOf = (html: string): string => plain(html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const titleOf = (html: string): string => plain(/<title[^>]*>([^<]*)<\/title>/.exec(html)?.[1] ?? '');
const isRedirectPage = (html: string): boolean => /http-equiv=["']?refresh/i.test(html);

/**
 * Checks one built page against the contract.
 *
 * @param html - the page's HTML
 * @param file - its path relative to the locale's output folder
 * @param siteUrl - the site origin; a canonical on another origin (a page sharing a sister site's words) keeps
 *   that site's URL form, so only same-origin canonicals must be slashed
 * @returns the problems found, empty when the page passes
 */
export function pageProblems(html: string, file: string, siteUrl: string): string[] {
  if (PAGE_EXCEPTIONS.has(file) || isRedirectPage(html)) return [];
  const problems: string[] = [];
  const titles = count(html, /<title[\s>]/g);
  const descriptions = count(html, /<meta[^>]+name=["']?description["']?[\s>/]/g);
  const canonicals = [...html.matchAll(/<link[^>]+rel=["']?canonical["']?[^>]*>/g)];
  if (titles !== 1) problems.push(`${titles} <title> tags`);
  if (descriptions !== 1) problems.push(`${descriptions} meta descriptions`);
  if (canonicals.length !== 1) problems.push(`${canonicals.length} canonicals`);
  const href = /href=["']?([^"'\s>]+)/.exec(canonicals[0]?.[0] ?? '')?.[1] ?? '';
  if (canonicals.length === 1 && href.startsWith(siteUrl) && !href.endsWith('/')) problems.push(`canonical ${href} is not in the slashed form`);
  const title = titleOf(html);
  if (title.length > TITLE_LIMIT) problems.push(`title is ${title.length} characters, over ${TITLE_LIMIT}: ${title}`);
  if (/<meta[^>]+name=["']?robots["']?[^>]+noindex/i.test(html)) problems.push('noindex on a public page');
  for (const [, json] of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(json ?? '');
    } catch {
      problems.push('a JSON-LD block does not parse');
    }
  }
  return problems.map((problem) => `${file}: ${problem}`);
}

/**
 * Checks the "More from Zaions" band, the footer and the publisher data of one built page.
 *
 * @param html - the page's HTML
 * @param mainUrls - the main products' addresses, in the owner's order
 * @returns the problems found
 */
export function bandProblems(html: string, mainUrls: readonly string[]): string[] {
  if (isRedirectPage(html)) return [];
  const band = /<section[^>]*aria-labelledby=["']?eco-band-title[\s\S]*?<\/section>/.exec(html)?.[0] ?? '';
  const footer = html.slice(html.lastIndexOf('<footer'));
  const links = [...band.matchAll(/<a\b[^>]*\bhref=["']?(https:[^"'\s>]+)[^>]*>/g)];
  const problems: string[] = [];
  if (links.map((link) => link[1]).join(' ') !== mainUrls.join(' ')) problems.push('the band does not show the main products in order');
  if (links.some((link) => /nofollow|sponsored|ugc/.test(link[0]))) problems.push('a band link is not followed');
  for (const id of ENTITY_IDS) if (!new RegExp(`"@id":"${id}",`).test(html)) problems.push(`no structured data for ${id}`);
  if (!/"@type":"Offer"/.test(html)) problems.push('no offers in the ZTools structured data');
  if (!footer.includes(PROJECT_PAGE)) problems.push('the footer does not link the project page');
  return problems;
}

/** The addresses a page or a sitemap entry names per language: `fr=https://…`, sorted. */
const alternatesOf = (markup: string, tag: RegExp): string =>
  [...markup.matchAll(tag)]
    .map(([link]) => `${/hreflang=["']?([\w-]+)/i.exec(link)?.[1]}=${/href=["']?([^"'\s>]+)/.exec(link.replace(/hreflang=\S+/i, ''))?.[1]}`)
    .sort()
    .join(' ');

/** What `alternatesOf` has to read for one route, given without a language prefix. */
const wantedAlternates = (siteUrl: string, route: string): string =>
  [...OFFERED_LOCALES.map((code) => `${code}=${siteUrl}${localePrefix(code)}${route}`), `x-default=${siteUrl}${route}`].sort().join(' ');

/**
 * Checks the language of one built page: `<html lang dir>`, one Open Graph language, and its hreflang links.
 *
 * @param html - the page's HTML
 * @param file - its path inside the language's folder
 * @param code - the language
 * @param siteUrl - the site origin
 * @returns the problems found
 */
export function languageProblems(html: string, file: string, code: LocaleCode, siteUrl: string): string[] {
  if (PAGE_EXCEPTIONS.has(file) || isRedirectPage(html)) return [];
  const problems: string[] = [];
  const {direction, og} = localeRow(code);
  const root = /<html[^>]*>/.exec(html)?.[0] ?? '';
  if (!new RegExp(`\\slang=["']?${code}["'\\s>]`).test(root) || !new RegExp(`\\sdir=["']?${direction}["'\\s>]`).test(root)) problems.push(`${root} is not ${code}, ${direction}`);
  const languages = [...html.matchAll(/<meta[^>]+property=["']?og:locale["'\s][^>]*>/g)].map(([tag]) => /content=["']?([\w-]+)/.exec(tag)?.[1]);
  if (languages.join(' ') !== og) problems.push(`og:locale is ${languages.join(' ') || 'missing'}, not ${og}`);
  const wanted = wantedAlternates(siteUrl, `/${file.replace(/index\.html$/, '')}`);
  const found = alternatesOf(html, /<link[^>]+hreflang=[^>]*>/gi);
  if (found !== wanted) problems.push(`hreflang is ${found || 'missing'}, not ${wanted}`);
  return problems.map((problem) => `${file}: ${problem}`);
}

/**
 * Checks the docs home: 500 words of its own, its parts in the HTML, and FAQPage data that matches what it shows.
 *
 * @param html - the home page's HTML
 * @param code - its language: Chinese and Japanese put no spaces between words
 * @returns the problems found
 */
export function homeProblems(html: string, code: LocaleCode): string[] {
  const main = /<main[\s\S]*?<\/main>/.exec(html)?.[0] ?? '';
  const shown = textOf(main);
  const problems: string[] = [];
  const words = [...new Intl.Segmenter(code, {granularity: 'word'}).segment(shown)].filter((part) => part.isWordLike).length;
  if (words < 500) problems.push(`home: ${words} words, under 500`);
  // The anchors are the same in every language.
  for (const section of ['start-here', 'popular-guides', 'questions']) {
    if (!new RegExp(`<h2[^>]*id=["']?${section}["'\\s>]`).test(main)) problems.push(`home: no "${section}" section`);
  }
  if (!/<time[^>]+datetime=/i.test(main)) problems.push('home: no last-updated date');
  const faq = [...html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)]
    .map(([, json]) => JSON.parse(json ?? '') as {'@type'?: string; mainEntity?: {name: string}[]})
    .find((block) => block['@type'] === 'FAQPage');
  if (!faq?.mainEntity?.length) problems.push('home: no FAQPage');
  for (const question of faq?.mainEntity ?? []) if (!shown.includes(question.name.replace(/\s+/g, ' ').trim())) problems.push(`home: "${question.name}" is not on the page`);
  return problems;
}

/**
 * Turns a route into the file GitHub Pages serves for it under `trailingSlash: true`.
 *
 * @param outDir - the locale's output folder
 * @param route - a route such as `/domains/health` or `/`
 * @returns the absolute path of `<route>/index.html`
 */
const servedFile = (outDir: string, route: string): string => path.join(outDir, route.replace(/^\/|\/$/g, ''), 'index.html');

/**
 * Checks one locale's output folder.
 *
 * @param params.outDir - the locale's output folder (`build` for English, `build/<locale>` otherwise)
 * @param params.code - the locale
 * @param params.siteUrl - the site origin
 * @param params.redirects - every redirect the site must serve
 * @param params.skip - top-level folders that belong to other locales
 * @param params.mainUrls - the main products' addresses, in the owner's order
 * @returns the problems found
 */
export function checkLocale({outDir, code, siteUrl, redirects, skip, mainUrls}: {
  outDir: string; code: LocaleCode; siteUrl: string; redirects: readonly Redirect[]; skip: ReadonlySet<string>; mainUrls: readonly string[];
}): string[] {
  const prefix = localePrefix(code);
  const problems: string[] = [];
  const files = readdirSync(outDir, {withFileTypes: true}).flatMap((entry) => {
    if (entry.isDirectory()) return skip.has(entry.name) ? [] : htmlFiles(path.join(outDir, entry.name), outDir);
    return entry.name.endsWith('.html') ? [entry.name] : [];
  });
  const titles = new Map<string, string>();
  for (const file of files) {
    const relative = file.split(path.sep).join('/');
    if (!relative.endsWith('index.html') && !PAGE_EXCEPTIONS.has(relative)) {
      problems.push(`${relative}: a page outside <route>/index.html is a 404 for its slashed address`);
    }
    const html = readFileSync(path.join(outDir, file), 'utf8');
    problems.push(...pageProblems(html, relative, siteUrl));
    if (/^yandex_|^google/.test(relative) || isRedirectPage(html)) continue;
    problems.push(...bandProblems(html, mainUrls).map((problem) => `${relative}: ${problem}`));
    problems.push(...languageProblems(html, relative, code, siteUrl));
    if (relative === 'index.html') problems.push(...homeProblems(html, code));
    const twin = titles.get(titleOf(html));
    if (twin !== undefined) problems.push(`${relative}: same title as ${twin}`);
    titles.set(titleOf(html), relative);
  }
  if (!files.includes('index.html')) problems.push('no home page');
  const sitemap = path.join(outDir, 'sitemap.xml');
  if (!existsSync(sitemap)) problems.push('no sitemap.xml');
  if (existsSync(sitemap)) {
    for (const [entry, loc = ''] of readFileSync(sitemap, 'utf8').matchAll(/<url>\s*<loc>([^<]+)<\/loc>[\s\S]*?<\/url>/g)) {
      if (!loc.startsWith(siteUrl)) continue;
      if (!loc.endsWith('/') && !/\.[a-z]+$/.test(loc)) problems.push(`sitemap: ${loc} is not in the slashed form`);
      const route = loc.slice(siteUrl.length);
      const own = route === prefix || route.startsWith(`${prefix}/`) ? route.slice(prefix.length) : null;
      if (own === null || /\.[a-z]+$/.test(own)) continue;
      if (OFFERED_LOCALES.length > 1 && alternatesOf(entry, /<xhtml:link[^>]*>/g) !== wantedAlternates(siteUrl, own)) problems.push(`sitemap: ${loc} does not name its other languages`);
      if (!existsSync(servedFile(outDir, own))) {
        problems.push(`sitemap: ${loc} has no page in the output`);
        continue;
      }
      const canonical = /<link[^>]+rel=["']?canonical["']?[^>]*>/.exec(readFileSync(servedFile(outDir, own), 'utf8'))?.[0] ?? '';
      if (/href=["']?([^"'\s>]+)/.exec(canonical)?.[1] !== loc) problems.push(`sitemap: ${loc} names another page as its canonical`);
    }
  }
  for (const {to, from} of redirects) {
    if (!existsSync(servedFile(outDir, to))) problems.push(`redirect target ${to} has no page`);
    for (const source of from) {
      const file = servedFile(outDir, source);
      if (!existsSync(file) || !isRedirectPage(readFileSync(file, 'utf8'))) problems.push(`redirect ${source} → ${to} was not written`);
    }
  }
  return problems.map((problem) => `${prefix || '/'} ${problem}`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const config = readFileSync(path.join(siteDir, 'docusaurus.config.ts'), 'utf8');
  const siteUrl = /const SITE_URL = '([^']+)'/.exec(config)?.[1] ?? '';
  const roster = JSON.parse(readFileSync(path.join(siteDir, 'src/data/ecosystem.json'), 'utf8')) as {products: {url: string; mainOrder?: number}[]};
  const mainUrls = roster.products
    .filter((product) => product.mainOrder !== undefined)
    .sort((a, b) => (a.mainOrder ?? 0) - (b.mainOrder ?? 0))
    .map((product) => product.url);
  const problems: string[] = [];
  if (!/^\s*trailingSlash: true,/m.test(config)) problems.push('trailingSlash must be true: GitHub Pages 404s the slashed form otherwise');
  const buildDir = path.join(siteDir, 'build');
  for (const code of OFFERED_LOCALES) {
    const isDefault = code === DEFAULT_LOCALE;
    problems.push(
      ...checkLocale({
        outDir: path.join(buildDir, localePrefix(code)),
        code,
        siteUrl,
        redirects: isDefault ? seoRedirects(siteDir) : [],
        skip: new Set<string>(isDefault ? OFFERED_LOCALES : []),
        mainUrls,
      }),
    );
  }
  if (problems.length > 0) {
    process.stderr.write(`seo-contract: ${problems.length} problem(s)\n${problems.slice(0, 60).join('\n')}\n`);
    process.exit(1);
  }
  process.stdout.write(`seo-contract: ${OFFERED_LOCALES.length} locale(s) pass\n`);
}
