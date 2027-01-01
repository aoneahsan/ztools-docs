/**
 * What makes a translated line right, wherever it stands: a page's words (`i18n/<code>/site/*.json`), Docusaurus' own
 * files (`{message, description}` per key) and a Markdown page. Pure functions; `i18n-gate.ts` reads the files.
 */
import type {LocaleCode} from './locales.ts';

/** Key → words, one file. */
export type Catalogue = Readonly<Record<string, string>>;

/** Words a translated line may share with the English: `everywhere`, and per language the lines spelled the same. */
export type Kept = Readonly<Record<string, readonly string[]>>;

/** The script a line of each language has to show at least once, for the languages not written in Latin letters. */
const SCRIPT: Partial<Record<LocaleCode, RegExp>> = {
  'zh-Hans': /\p{Script=Han}/u,
  hi: /\p{Script=Devanagari}/u,
  ar: /\p{Script=Arabic}/u,
  ru: /\p{Script=Cyrillic}/u,
  ja: /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u,
  ur: /\p{Script=Arabic}/u,
};

/** So many English words in the same order are a piece nobody translated, not a name or a term. */
const ENGLISH_RUN = 5;

const escaped = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const sorted = (text: string, pattern: RegExp): string => [...new Set(text.match(pattern) ?? [])].sort().join(' ');
const PLACES = /\{\w+\}/g;
const targets = (text: string): string => [...text.matchAll(/\]\(([^)\s]+)\)/g)].map((match) => match[1]).sort().join(' ');

/**
 * Takes out everything that is never translated: places, addresses, code, key combinations and the kept words.
 *
 * @param text - a line
 * @param kept - the words that stay as they are, for this language
 */
export function withoutKept(text: string, kept: readonly string[]): string {
  const bare = text
    .replace(/`[^`]*`/g, ' ')
    .replace(/\]\([^)\s]+\)/g, ' ')
    .replace(PLACES, ' ')
    .replace(/\bhttps?:\/\/\S+|\b(?:[\w-]+\.)+(?:com|xml|txt|json|pdf|md)\b/g, ' ')
    .replace(/\b(?:Ctrl|Alt|Shift|Cmd|Enter|Tab|Esc)(?:\+(?:[A-Za-z]+|\S))*/g, ' ');
  return [...kept]
    .sort((a, b) => b.length - a.length)
    .reduce((rest, word) => rest.replace(new RegExp(`(?<![\\p{L}\\p{N}])${escaped(word)}(?![\\p{L}\\p{N}])`, 'giu'), ' '), bare);
}

const latinWords = (text: string): string[] => text.toLowerCase().match(/[a-z][a-z'’]*/g) ?? [];

/**
 * Whether a translated line is English still, whole or in part.
 *
 * @returns what is wrong, or null
 */
export function englishLeft(english: string, text: string, code: LocaleCode, kept: readonly string[]): string | null {
  const source = withoutKept(english, kept);
  if (latinWords(source).join('').length < 2) return null;
  if (text.trim() === english.trim()) return 'is the English line';
  const rest = withoutKept(text, kept);
  const script = SCRIPT[code];
  if (script && !script.test(rest)) return `has no letter of ${code}`;
  const words = latinWords(source);
  const shown = ` ${latinWords(rest).join(' ')} `;
  for (let at = 0; at + ENGLISH_RUN <= words.length; at += 1) {
    const run = words.slice(at, at + ENGLISH_RUN).join(' ');
    if (shown.includes(` ${run} `)) return `still says "${run}"`;
  }
  return null;
}

/** The plural forms a language's `one|other` line has, in the order Docusaurus reads them. */
export function pluralForms(code: LocaleCode): string[] {
  const has = new Intl.PluralRules(code).resolvedOptions().pluralCategories;
  return ['zero', 'one', 'two', 'few', 'many', 'other'].filter((form) => (has as string[]).includes(form));
}

/** The problems of one line, empty when it is right. */
export function lineProblems(english: string, text: string, code: LocaleCode, kept: readonly string[]): string[] {
  const problems: string[] = [];
  if (text.trim() === '' && english.trim() !== '') return ['is empty'];
  const [wanted, found] = [sorted(english, PLACES), sorted(text, PLACES)];
  if (wanted !== found) problems.push(`has the places ${found || 'none'}, not ${wanted || 'none'}`);
  if (targets(english) !== targets(text)) problems.push(`links to ${targets(text) || 'nothing'}, not ${targets(english) || 'nothing'}`);
  if (english.includes('|')) {
    const forms = pluralForms(code);
    const count = text.split('|').length;
    if (count !== forms.length) problems.push(`has ${count} plural form(s), ${code} has ${forms.length}: ${forms.join('|')}`);
  }
  const left = englishLeft(english, text, code, kept);
  if (left !== null) problems.push(left);
  return problems;
}

/**
 * Compares two files key by key.
 *
 * @param english - the source file
 * @param translated - the same file in another language
 * @returns one problem per line, each starting with its key
 */
export function catalogueProblems(english: Catalogue, translated: Catalogue, code: LocaleCode, kept: readonly string[]): string[] {
  const missing = Object.keys(english).filter((key) => !(key in translated)).map((key) => `"${key}" is missing`);
  const extra = Object.keys(translated).filter((key) => !(key in english)).map((key) => `"${key}" is not in the English file`);
  const wrong = Object.entries(english).flatMap(([key, line]) =>
    key in translated ? lineProblems(line, translated[key] ?? '', code, kept).map((problem) => `"${key}" ${problem}`) : [],
  );
  return [...missing, ...extra, ...wrong];
}

const FENCE = /^(\s*)(`{3,}|~{3,})[\s\S]*?^\s*\2\s*$/gm;
/** What has to be the same in both copies of a page: each tool box's address and kind, the imports, the code samples. */
const FIXED: readonly {readonly what: string; readonly pattern: RegExp}[] = [
  {what: 'imports', pattern: /^import .+$/gm},
  {what: 'tool boxes', pattern: /(?<=<[A-Z]\w*\s[^<>]*)\b(?:href|kind)="[^"]*"/g},
];

/**
 * Checks one translated Markdown page against its English one.
 *
 * @returns the problems found
 */
export function pageProblems(english: string, translated: string, code: LocaleCode, kept: readonly string[]): string[] {
  const problems: string[] = [];
  for (const {what, pattern} of FIXED) {
    if ((english.match(pattern) ?? []).join('\n') !== (translated.match(pattern) ?? []).join('\n')) problems.push(`its ${what} differ from the English page`);
  }
  if ((english.match(FENCE) ?? []).length !== (translated.match(FENCE) ?? []).length) problems.push('it has another number of code samples');
  const prose = (page: string): string[] => page.replace(FENCE, '').split('\n').map((line) => line.trim());
  const source = new Set(prose(english).filter((line) => latinWords(withoutKept(line, kept)).length >= ENGLISH_RUN && !/^(?:import|<|keywords:|topics:|id:|- ")/.test(line)));
  const left = prose(translated).filter((line) => source.has(line));
  if (left.length > 0) problems.push(`${left.length} line(s) are English still, the first: ${left[0]?.slice(0, 80)}`);
  const script = SCRIPT[code];
  if (script && !script.test(translated)) problems.push(`it has no letter of ${code}`);
  return problems;
}
