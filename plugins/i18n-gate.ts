/**
 * The language gate, first in `yarn build`: nothing half-translated can be published.
 *
 *   node plugins/i18n-gate.ts           the English files, then every language in OFFERED_LOCALES
 *   node plugins/i18n-gate.ts fr ja     the same checks for languages that are still being written
 *
 * - `i18n/en` holds every word a translator needs. The page words (`site/*.json`) are the English itself; the other files
 *   come from `yarn write-translations`, so the gate writes them again to a scratch folder and fails when they differ.
 * - A language needs every file and key of `i18n/en`, no key of its own, the same places, links and plural forms, and no
 *   English left but the words in `i18n/kept.json`.
 * - It needs every page of `docs/` and `blog/` too: Docusaurus shows the English page where one is missing.
 */
import {spawnSync} from 'node:child_process';
import {existsSync, readdirSync, readFileSync, rmSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {type Catalogue, type Kept, catalogueProblems, pageProblems} from './i18n-rules.ts';
import {DEFAULT_LOCALE, LOCALES, OFFERED_LOCALES, type LocaleCode, isLocale} from './locales.ts';

const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SCRATCH = '.docusaurus/i18n-source';
const SHOWN = 40;
/** The Markdown a reader sees, and where a language keeps its copy. */
const PAGES = [
  {from: 'docs', to: 'docusaurus-plugin-content-docs/current'},
  {from: 'blog', to: 'docusaurus-plugin-content-blog'},
];
/** The docs plugin's `exclude`: files that live in `docs/` and are never published. */
const UNPUBLISHED = /(?:^|\/)_|^MANUAL-TASKS\.md$|^PACKAGES\.md$|^search-consoles\//;

const filesIn = (dir: string, pattern: RegExp): string[] =>
  existsSync(dir) ? readdirSync(dir, {recursive: true, encoding: 'utf8'}).map((file) => file.split(path.sep).join('/')).filter((file) => pattern.test(file)).sort() : [];

/** Reads either kind of file into key → words. */
function read(file: string): Catalogue {
  const content = JSON.parse(readFileSync(file, 'utf8')) as Record<string, string | {message: string}>;
  return Object.fromEntries(Object.entries(content).map(([key, value]) => [key, typeof value === 'string' ? value : value.message]));
}

/** Whether `i18n/en` is what the source says today. */
function englishProblems(): string[] {
  const scratch = path.join(siteDir, SCRATCH);
  rmSync(scratch, {recursive: true, force: true});
  const {status, stdout, stderr} = spawnSync(
    process.execPath,
    [path.join(siteDir, 'node_modules/@docusaurus/core/bin/docusaurus.mjs'), 'write-translations', '--locale', DEFAULT_LOCALE],
    {cwd: siteDir, env: {...process.env, ZTOOLS_I18N_PATH: SCRATCH}, encoding: 'utf8'},
  );
  if (status !== 0) return [`the English keys could not be read:\n${stdout}${stderr}`];
  const committed = path.join(siteDir, 'i18n', DEFAULT_LOCALE);
  const written = path.join(scratch, DEFAULT_LOCALE);
  const [have, want] = [filesIn(committed, /^(?!site\/).+\.json$/), filesIn(written, /\.json$/)];
  const stale = [...new Set([...have, ...want])].flatMap((file) => {
    if (!want.includes(file)) return [`i18n/en/${file} is not written any more: delete it`];
    if (!have.includes(file)) return [`i18n/en/${file} is missing`];
    const [old, now] = [read(path.join(committed, file)), read(path.join(written, file))];
    return [...new Set([...Object.keys(old), ...Object.keys(now)])].flatMap((key) => {
      if (!(key in now)) return [`i18n/en/${file}: "${key}" is not in the source any more: delete it`];
      return old[key] === now[key] ? [] : [`i18n/en/${file}: "${key}" is ${key in old ? 'another line' : 'new'} in the source`];
    });
  });
  rmSync(scratch, {recursive: true, force: true});
  return stale.length > 0 ? [...stale, 'run `yarn write-translations`, then translate what changed'] : [];
}

/** One language against `i18n/en`, `docs/` and `blog/`. */
function languageProblems(code: LocaleCode): string[] {
  const kept = JSON.parse(readFileSync(path.join(siteDir, 'i18n/kept.json'), 'utf8')) as Kept;
  const words = [...(kept.everywhere ?? []), ...(kept[code] ?? [])];
  const own = path.join(siteDir, 'i18n', code);
  if (!existsSync(own)) return [`i18n/${code} does not exist`];
  const english = path.join(siteDir, 'i18n', DEFAULT_LOCALE);
  const [want, have] = [filesIn(english, /\.json$/), filesIn(own, /\.json$/)];
  const problems = [
    ...want.filter((file) => !have.includes(file)).map((file) => `${file} is missing`),
    ...have.filter((file) => !want.includes(file)).map((file) => `${file} is not in i18n/en`),
    ...want.filter((file) => have.includes(file)).flatMap((file) =>
      catalogueProblems(read(path.join(english, file)), read(path.join(own, file)), code, words).map((problem) => `${file}: ${problem}`),
    ),
  ];
  for (const {from, to} of PAGES) {
    const source = filesIn(path.join(siteDir, from), /\.mdx?$/).filter((file) => !UNPUBLISHED.test(file));
    const copies = filesIn(path.join(own, to), /\.mdx?$/);
    const missing = source.filter((file) => !copies.includes(file));
    if (missing.length > 0) problems.push(`${from}/: ${missing.length} of ${source.length} pages have no translation, the first: ${missing[0]}`);
    problems.push(...copies.filter((file) => !source.includes(file)).map((file) => `${to}/${file} has no English page`));
    for (const file of source.filter((page) => copies.includes(page))) {
      const [before, after] = [path.join(siteDir, from, file), path.join(own, to, file)].map((full) => readFileSync(full, 'utf8'));
      problems.push(...pageProblems(before ?? '', after ?? '', code, words).map((problem) => `${from}/${file}: ${problem}`));
    }
  }
  // Lines nobody has translated yet come last, so a wrong key is not lost among them.
  const untranslated = (problem: string): boolean => problem.endsWith(' is the English line');
  return [...problems.filter((problem) => !untranslated(problem)), ...problems.filter(untranslated)].map((problem) => `[${code}] ${problem}`);
}

const asked = process.argv.slice(2);
const unknown = asked.filter((code) => !isLocale(code));
if (unknown.length > 0) {
  process.stderr.write(`i18n-gate: ${unknown.join(', ')} is not one of ${LOCALES.map(({code}) => code).join(', ')}\n`);
  process.exit(1);
}
const codes = (asked.length > 0 ? asked.filter(isLocale) : OFFERED_LOCALES).filter((code) => code !== DEFAULT_LOCALE);
const problems = [...englishProblems(), ...codes.flatMap(languageProblems)];
if (problems.length > 0) {
  const more = problems.length > SHOWN ? `\n… and ${problems.length - SHOWN} more` : '';
  process.stderr.write(`i18n-gate: ${problems.length} problem(s)\n${problems.slice(0, SHOWN).join('\n')}${more}\n`);
  process.exit(1);
}
process.stdout.write(`i18n-gate: English is current${codes.length > 0 ? `, ${codes.join(', ')} complete` : ', no other language offered'}\n`);
