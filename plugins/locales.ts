/**
 * The languages of these docs. `LOCALES` is the ten we write for, in the standard's order, the same table as the app's.
 * `OFFERED_LOCALES` is the one switch: the build, the language list, the hreflang links and the sitemaps read it.
 *
 * Add a language to `OFFERED_LOCALES` when `yarn i18n:check <code>` passes for it, never before: Docusaurus shows the
 * English page wherever a translation is missing, without a word.
 */
export const LOCALES = [
  {code: 'en', format: 'en-US', og: 'en_US', name: 'English', direction: 'ltr', search: ['en']},
  {code: 'zh-Hans', format: 'zh-Hans-CN', og: 'zh_CN', name: '简体中文', direction: 'ltr', search: ['en', 'zh']},
  {code: 'hi', format: 'hi-IN', og: 'hi_IN', name: 'हिन्दी', direction: 'ltr', search: ['en', 'hi']},
  {code: 'es', format: 'es-419', og: 'es_ES', name: 'Español', direction: 'ltr', search: ['en', 'es']},
  {code: 'ar', format: 'ar', og: 'ar_AR', name: 'العربية', direction: 'rtl', search: ['en', 'ar']},
  {code: 'fr', format: 'fr-FR', og: 'fr_FR', name: 'Français', direction: 'ltr', search: ['en', 'fr']},
  {code: 'pt-BR', format: 'pt-BR', og: 'pt_BR', name: 'Português (Brasil)', direction: 'ltr', search: ['en', 'pt']},
  {code: 'ru', format: 'ru-RU', og: 'ru_RU', name: 'Русский', direction: 'ltr', search: ['en', 'ru']},
  {code: 'ja', format: 'ja-JP', og: 'ja_JP', name: '日本語', direction: 'ltr', search: ['en', 'ja']},
  // The search library has no Urdu. Its Persian reads every Urdu letter and folds the same spellings together.
  {code: 'ur', format: 'ur-PK', og: 'ur_PK', name: 'اردو', direction: 'rtl', search: ['en', 'fa']},
] as const;

export type LocaleCode = (typeof LOCALES)[number]['code'];
export type LocaleRow = (typeof LOCALES)[number];

/** English is the source: its pages stand at the root, every other language under `/<code>/`. */
export const DEFAULT_LOCALE: LocaleCode = 'en';

/** The languages this site is published in, in the order of `LOCALES`. */
export const OFFERED_LOCALES: readonly LocaleCode[] = LOCALES.map(({code}) => code);

/**
 * The languages ztools.zaions.com itself is published in. A page that repeats the website's words names the website's
 * page as its canonical only in these.
 */
export const WEBSITE_LOCALES: readonly LocaleCode[] = LOCALES.map(({code}) => code);

/** Whether a string names one of the ten languages. */
export function isLocale(code: string | undefined): code is LocaleCode {
  return LOCALES.some((locale) => locale.code === code);
}

/** A language's row of the table. */
export function localeRow(code: LocaleCode): LocaleRow {
  const row = LOCALES.find((locale) => locale.code === code);
  if (row === undefined) throw new Error(`locales: ${code} is not one of the ten languages`);
  return row;
}

/** A language's path prefix: `''` for English, `/fr` for French. */
export function localePrefix(code: LocaleCode): string {
  return code === DEFAULT_LOCALE ? '' : `/${code}`;
}
