/**
 * What the docs home page (`src/pages/index.tsx`) shows and in which order. Its words are in `i18n/<language>/site/home.json`
 * under the keys named here. The sitemap reads the date: change `HOME_UPDATED` only when the English words change.
 */
export const HOME_UPDATED = '2026-12-22';

/** One entry of a home list: where it leads, and the key its words sit under. */
export interface HomeLink {
  readonly key: string;
  readonly to: string;
}

/** The introduction's paragraphs: `intro.<key>`. */
export const HOME_INTRO: readonly string[] = ['what', 'pages', 'guides'];

/** `start.<key>.title` and `.text`. */
export const START_STEPS: readonly HomeLink[] = [
  {key: 'find', to: '/docs/tools'},
  {key: 'read', to: '/docs/tools/pdf/merge-pdf'},
  {key: 'open', to: 'https://ztools.zaions.com'},
  {key: 'sign-in', to: '/docs/guides/get-the-most-from-ztools'},
];

/** `popular.<key>.title` and `.text`. */
export const POPULAR_GUIDES: readonly HomeLink[] = [
  {key: 'android-app', to: '/docs/guides/android-app'},
  {key: 'browser-extension', to: '/docs/guides/browser-extension'},
  {key: 'speak', to: '/docs/guides/speak'},
  {key: 'growth-suite-byok', to: '/docs/guides/growth-suite-byok'},
  {key: 'json-formatter', to: '/docs/tools/data/json-formatter'},
  {key: 'image-compressor', to: '/docs/tools/image/image-compressor'},
  {key: 'qr-generator', to: '/docs/tools/encoding/qr-generator'},
  {key: 'regex-tester', to: '/docs/tools/utility/regex-tester'},
  {key: 'api', to: '/docs/developers/api'},
  {key: 'assistants', to: '/docs/developers/assistants'},
];

/** The questions shown on the page (`questions.<key>.question`, `.answer`, `.link`); its FAQPage data is built from the same words. */
export const HOME_QUESTIONS: readonly HomeLink[] = [
  {key: 'free', to: 'https://ztools.zaions.com/growth/pricing'},
  {key: 'uploads', to: 'https://ztools.zaions.com/privacy-policy'},
  {key: 'offline', to: '/docs/guides/install-as-app'},
  {key: 'iphone', to: '/apps'},
  {key: 'mistake', to: 'https://github.com/aoneahsan/ztools-docs/issues'},
];
