/**
 * Writes one documentation page per ZTools tool, a page per category and the list of all of them, in English or in any
 * other language of the site.
 *
 *   yarn generate:tools            the English pages, in `docs/tools`
 *   yarn generate:tools es ar      those languages' pages, in `i18n/<code>/docusaurus-plugin-content-docs/current/tools`
 *
 * Every word about a tool is the app's own: `src/data/toolContent/batch*.ts`, and for another language the same files
 * under `src/locales/<code>/content`, where a text stands under the fingerprint of its English. The words around them
 * are `i18n/<code>/site/tool-pages.json` here.
 *
 * A tool's name, category and real address come from `dist/tools-registry.json`, which the app's build writes. The
 * address is its `route`, never `/<id>`: the two differ for many tools, and a link by id is a 404.
 *
 * The run stops before it writes anything when a text has no registry row, a route has no built page in the app, or a
 * language lacks a text. `ZTOOLS_APP` names another checkout of the app than the one beside this repository.
 */
import {existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {dirname, join, resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {DEFAULT_LOCALE, type LocaleCode, WEBSITE_LOCALES, isLocale, localePrefix} from '../plugins/locales';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const APP = resolve(ROOT, process.env.ZTOOLS_APP ?? '../ztools');
const APP_URL = 'https://ztools.zaions.com';
const GITHUB = 'https://github.com/aoneahsan/ztools-docs';

interface ToolContent {
  distinctTitle: string;
  distinctDescription: string;
  intro: string;
  useCases: {title: string; body: string}[];
  howItWorks: {step: string; detail: string}[];
  examples: {input: string; output: string}[];
  faq: {q: string; a: string}[];
  tips: string[];
  keywords: string[];
  lastUpdated: string;
}

interface Tool {
  id: string;
  title: string;
  description?: string;
  category: string;
  route: string;
  isPaid?: boolean;
  usesServer?: boolean;
}

/** Says an English text in the language being written. */
type Say = (english: string) => string;
type Frame = Record<string, string>;
interface Page {
  code: LocaleCode;
  say: Say;
  frame: (key: string, values?: Record<string, string>) => string;
}

const readJson = <T>(file: string): T => JSON.parse(readFileSync(file, 'utf8')) as T;

/** The English texts of every tool, by batch: a translation has one file per batch. */
async function loadContent(): Promise<Map<string, Record<string, ToolContent>>> {
  const dir = join(APP, 'src/data/toolContent');
  const batches = new Map<string, Record<string, ToolContent>>();
  for (const file of readdirSync(dir).filter((name) => /^batch\d+\.ts$/.test(name)).sort()) {
    const module = (await import(join(dir, file))) as Record<string, Record<string, ToolContent>>;
    const key = Object.keys(module).find((name) => name.endsWith('_CONTENT'));
    if (key) batches.set(file.replace('.ts', ''), module[key]);
  }
  return batches;
}

function loadTools(): Tool[] {
  const file = join(APP, 'dist/tools-registry.json');
  if (!existsSync(file)) throw new Error(`Missing ${file}. Run \`yarn build\` in the app first: the registry is a build output.`);
  return readJson<{tools: Tool[]}>(file).tools;
}

/** Whether the app's build has a page at this route. */
function isBuilt(route: string): boolean {
  const page = join(APP, 'dist', route);
  return /^\/[a-z0-9][a-z0-9\-/]*$/.test(route) && (existsSync(`${page}.html`) || existsSync(join(page, 'index.html')));
}

/** What MDX would read as code, a tag, a picture or a link, as the characters they are. */
const escapeMdx = (text: string): string =>
  text
    .replace(/\\/g, '\\\\')
    .replace(/\{/g, '\\{')
    .replace(/\}/g, '\\}')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/!\[/g, '\\![')
    .replace(/\]\(/g, '\\]\\(');
/** A front matter text, without backslashes: Docusaurus writes them into a script unescaped, and `\\uXXXX` stops the build. */
const yaml = (text: string): string => `"${text.replace(/\\/g, '').replace(/"/g, '\\"')}"`;
/** A tag, not `**`: Markdown can't close `**` between a full stop and a Chinese or Japanese letter. */
const strong = (text: string): string => `<strong>${text}</strong>`;

/**
 * One side of an example. It is a sample, English in every language as in the app. A sample of several rows or with
 * its own spacing is a `<pre>`: anywhere else the build squeezes its spaces, and React finds another text than its own.
 */
function sample(label: string, text: string, code: LocaleCode): string {
  const isTyped = /\n|\t| {2}/.test(text);
  const english = code === DEFAULT_LOCALE ? '' : ' lang="en" dir="ltr" translate="no"';
  if (isTyped) return `${strong(label)}\n\n<pre className="typedSample"${english}>{${JSON.stringify(text)}}</pre>`;
  return code === DEFAULT_LOCALE ? `${strong(label)} ${escapeMdx(text)}` : `<p>${strong(label)} <bdi${english}>{${JSON.stringify(text)}}</bdi></p>`;
}

const fill = (text: string, values: Record<string, string>): string => text.replace(/\{(\w+)\}/g, (place, name: string) => values[name] ?? place);

/** The `one|other` form of a line for a number, in the order Docusaurus reads them. */
function plural(line: string, count: number, code: LocaleCode): string {
  const rules = new Intl.PluralRules(code);
  const forms = ['zero', 'one', 'two', 'few', 'many', 'other'].filter((form) => (rules.resolvedOptions().pluralCategories as string[]).includes(form));
  return line.split('|')[forms.indexOf(rules.select(count))] ?? line;
}

/** A tool's address in the app, in this language once the app is published in it. */
const appAddress = (tool: Tool, code: LocaleCode): string => `${APP_URL}${WEBSITE_LOCALES.includes(code) ? localePrefix(code) : ''}${tool.route}`;

/**
 * The questions as structured data. `seo/finish.mjs` adds it to a page whose heading it can read, which is English, so
 * the other languages bring their own.
 */
function questionData(questions: {name: string; text: string}[]): string {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map(({name, text}) => ({'@type': 'Question', name, acceptedAnswer: {'@type': 'Answer', text}})),
  };
  return `<head>\n  <script type="application/ld+json">{${JSON.stringify(JSON.stringify(data).replaceAll('<', '\\u003c'))}}</script>\n</head>\n`;
}

const pagesDir = (code: LocaleCode): string =>
  code === DEFAULT_LOCALE ? 'docs/tools' : `i18n/${code}/docusaurus-plugin-content-docs/current/tools`;

/** Search results cut a longer title; `plugins/seo-contract.ts` holds every page to it. */
const TITLE_LIMIT = 60;

/**
 * A page title that fits. A translation often runs longer than its English, so what comes last goes first: a closing
 * bracket, a single last word after a comma, then everything after the last colon or dash. A title none of that
 * shortens enough gives way to the tool's name.
 */
function fittingTitle(title: string, name: string): string {
  let fitted = title;
  for (const tail of [/\s*[(（][^()（）]*[)）]$/u, /\s*[,،、，]\s*[^\s,،、，]+$/u, /\s*(?:[:：]|\s[–—|])\s[^:：–—|]*$/u]) {
    if (fitted.length <= TITLE_LIMIT) break;
    fitted = fitted.replace(tail, '').trim();
  }
  return fitted.length <= TITLE_LIMIT ? fitted : name;
}

function toolPage(tool: Tool, content: ToolContent, sayText: Say, page: Page): string {
  const {code, frame, say} = page;
  const text = (english: string): string => escapeMdx(sayText(english));
  const name = say(tool.title);
  const url = appAddress(tool, code);
  const link = `[${url}](${url})`;
  const kind = tool.isPaid ? 'paid' : tool.usesServer ? 'server' : 'browser';
  const parts: [string, string][] = [
    ['useCases', content.useCases.map((use) => `### ${text(use.title)}\n\n${text(use.body)}`).join('\n\n')],
    ['howItWorks', content.howItWorks.map((step, i) => `${i + 1}. ${frame('step', {step: strong(text(step.step)), detail: text(step.detail)})}`).join('\n')],
    ['examples', content.examples.map((it) => `${sample(frame('input'), it.input, code)}\n\n${sample(frame('output'), it.output, code)}`).join('\n\n---\n\n')],
    ['faq', content.faq.map((it) => `<details>\n<summary>${strong(text(it.q))}</summary>\n\n${text(it.a)}\n\n</details>`).join('\n\n')],
    ['tips', content.tips.map((tip) => `- ${text(tip)}`).join('\n')],
    ['tryIt', `${frame(`open.${kind}`, {tool: name, link: strong(link)})}\n\n[${frame('open.button')} ↗](${url})`],
  ];
  const edit = `[${frame('edit')}](${GITHUB}/edit/main/${pagesDir(code)}/${tool.category}/${tool.id}.mdx)`;
  return `---
id: ${tool.id}
title: ${yaml(fittingTitle(sayText(content.distinctTitle), name))}
description: ${yaml(sayText(content.distinctDescription))}
sidebar_label: ${yaml(name)}
keywords:
${content.keywords.map((word) => `  - ${yaml(word)}`).join('\n')}
last_update:
  date: ${content.lastUpdated}
  author: ${yaml(frame('team'))}
---

import ToolCTA from '@site/src/components/ToolCTA';

# ${escapeMdx(name)}

${text(content.intro)}
${tool.isPaid ? `\n:::info Growth Suite\n${frame('growth.notice', {tool: name})}\n:::\n` : ''}
<ToolCTA href="${APP_URL}${tool.route}" toolName=${yaml(name)} kind="${kind}" />
${code === DEFAULT_LOCALE ? '' : `\n${questionData(content.faq.map((it) => ({name: sayText(it.q), text: sayText(it.a).replaceAll('`', '')})))}`}
${parts.map(([key, body]) => `## ${frame(key)}\n\n${body}`).join('\n\n')}

---

<small>${frame('updated', {date: content.lastUpdated, team: frame('team'), link: edit})}</small>
`;
}

const listed = (tools: Tool[], {frame, say}: Page): string =>
  tools.map((tool) => `- ${frame('listed', {tool: `[${escapeMdx(say(tool.title))}](/docs/tools/${tool.category}/${tool.id})`, about: escapeMdx(say(tool.description ?? '').replace(/\s+/g, ' ').trim())})}`).join('\n');

/** What stands between the names of a list, where it is not a comma and a space. */
const COMMA: Partial<Record<LocaleCode, string>> = {'zh-Hans': '、', ja: '、', ar: '، ', ur: '، '};

/**
 * A category's meta description: tool names in their order until it is 140 characters long, passing over a name that
 * would take it past 160.
 */
function categoryDescription(category: string, tools: Tool[], {code, frame, say}: Page): string {
  const line = (names: string[]): string => frame('category.description', {category, tools: names.join(COMMA[code] ?? ', ')});
  const named: string[] = [];
  for (const name of tools.map((tool) => say(tool.title))) {
    if (named.length > 0 && line(named).length >= 140) break;
    if (named.length === 0 || line([...named, name]).length <= 160) named.push(name);
  }
  return line(named);
}

function categoryPage(id: string, tools: Tool[], page: Page): string {
  const {code, frame} = page;
  const category = frame(`category.${id}`);
  const isGrowth = id === 'growth';
  return `---
id: index
title: ${yaml(frame('category.title', {category}))}
description: ${yaml(isGrowth ? frame('category.growth.description') : categoryDescription(category, tools, page))}
sidebar_label: ${yaml(category)}
sidebar_position: 0
slug: /tools/${id}
---

# ${category}

${isGrowth ? `:::info Growth Suite\n${frame('category.growth.notice')}\n:::\n\n` : ''}${fill(plural(frame('category.count'), tools.length, code), {count: String(tools.length)})}

${listed(tools, page)}
`;
}

function allToolsPage(categories: [string, Tool[]][], page: Page): string {
  const {frame} = page;
  const counts = {total: String(categories.reduce((sum, [, tools]) => sum + tools.length, 0)), categories: String(categories.length)};
  return `---
id: index
title: ${yaml(frame('all.title', counts))}
description: ${yaml(frame('all.description', counts))}
sidebar_label: ${yaml(frame('all.label'))}
sidebar_position: 0
slug: /tools
---

# ${frame('all.heading')}

${frame('all.lead', counts)} ${frame('all.growth')}

${categories.map(([id, tools]) => `## ${frame(`category.${id}`)}\n\n${listed(tools, page)}`).join('\n\n')}

---

[${frame('all.open')}](${APP_URL}) · [GitHub](${GITHUB})
`;
}

async function main(): Promise<void> {
  const asked = process.argv.slice(2);
  const unknown = asked.filter((code) => !isLocale(code));
  if (unknown.length > 0) throw new Error(`${unknown.join(', ')}: not a language of this site`);
  const codes = asked.length > 0 ? asked.filter(isLocale) : [DEFAULT_LOCALE];

  const batches = await loadContent();
  const {fingerprint} = (await import(join(APP, 'src/i18n/content.ts'))) as {fingerprint: (text: string) => string};
  const tools = loadTools();
  const byId = new Map(tools.map((tool) => [tool.id, tool]));
  const batchOf = new Map([...batches].flatMap(([batch, texts]) => Object.keys(texts).map((id) => [id, batch] as const)));
  const faults = [
    ...[...batchOf.keys()].filter((id) => !byId.has(id)).map((id) => `the texts of "${id}" have no registry row`),
    ...tools.filter((tool) => !batchOf.has(tool.id)).map((tool) => `"${tool.id}" has no texts`),
    ...tools.filter((tool) => !isBuilt(tool.route)).map((tool) => `"${tool.id}" links to ${tool.route}, which the app's build does not contain`),
  ];

  const files = new Map<string, string>();
  for (const code of codes) {
    const words = readJson<Frame>(join(ROOT, 'i18n', code, 'site/tool-pages.json'));
    const area = (name: string): Say => {
      if (code === DEFAULT_LOCALE) return (english) => english;
      const file = join(APP, 'src/locales', code, 'content', `${name}.json`);
      const said = existsSync(file) ? readJson<Frame>(file) : {};
      return (english) => {
        const text = said[fingerprint(english)];
        // A text without two letters in a row, "1, 2, 3", is the same in every language, and has no translation.
        if (text === undefined && /[A-Za-z]{2,}/.test(english)) faults.push(`${code}: ${name} has no "${english.slice(0, 70)}"`);
        return text ?? english;
      };
    };
    const page: Page = {
      code,
      say: area('tools'),
      frame: (key, values = {}) => {
        const line = words[key];
        if (line === undefined) throw new Error(`i18n/${code}/site/tool-pages.json has no "${key}"`);
        return fill(line, values);
      },
    };
    const texts = new Map([...batches.keys()].map((batch) => [batch, area(batch)]));
    const categories = new Map<string, Tool[]>();
    for (const id of [...batchOf.keys()].sort()) {
      const tool = byId.get(id);
      const batch = batchOf.get(id) ?? '';
      const content = batches.get(batch)?.[id];
      const sayText = texts.get(batch);
      if (!tool || !content || !sayText) continue;
      files.set(`${pagesDir(code)}/${tool.category}/${id}.mdx`, toolPage(tool, content, sayText, page));
      categories.set(tool.category, [...(categories.get(tool.category) ?? []), tool]);
    }
    const sorted = [...categories].sort(([a], [b]) => a.localeCompare(b));
    for (const [id, list] of sorted) files.set(`${pagesDir(code)}/${id}/index.mdx`, categoryPage(id, list, page));
    files.set(`${pagesDir(code)}/index.mdx`, allToolsPage(sorted, page));
  }
  if (faults.length > 0) throw new Error(`Nothing was written. ${faults.length} fault(s):\n${faults.slice(0, 40).join('\n')}`);

  for (const code of codes) rmSync(join(ROOT, pagesDir(code)), {recursive: true, force: true});
  for (const [file, text] of files) {
    mkdirSync(dirname(join(ROOT, file)), {recursive: true});
    writeFileSync(join(ROOT, file), text);
  }
  process.stdout.write(`Tool pages: ${files.size} files, ${codes.join(', ')}\n`);
}

main().catch((error: unknown) => {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exit(1);
});
