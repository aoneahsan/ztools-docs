/**
 * The words of the docs home page (`src/pages/index.tsx`): read by the page and, for its date, by the sitemap.
 * Change `HOME_UPDATED` only when the words below change.
 */
export const HOME_UPDATED = '2026-12-22';

/** One entry of a home list: a link and the line that says why to follow it. */
export interface HomeLink {
  readonly to: string;
  readonly title: string;
  readonly text: string;
}

export const HOME_TITLE = 'ZTools docs: tool guides, plans, API and extension help';
export const HOME_DESCRIPTION =
  'How each ZTools tool works, with examples and common questions, plus setup guides for the Android app and the Chrome extension, the plans, and the API.';

/** The introduction, one string per paragraph. `{count}` is the live number of tools. */
export const HOME_INTRO: readonly string[] = [
  'ZTools brings text, image, PDF, code, and everyday tools into one place—and helps the work move between them. It is a website, an Android app and a Chrome extension that hold {count} small digital tools: merge a PDF, shrink a photo, format JSON, make a QR code, work out a loan. These docs explain how to use them.',
  'Every tool has its own page here. It says what the tool does, walks through the steps, shows sample input next to the output it gives, and answers the questions people tend to ask. It also tells you where the work happens. Most tools run inside your browser, so the file or text stays on your device. Some, such as OCR, exact-layout Office conversion and the AI helpers, send what you give them to a server, and their pages say so before you start.',
  'The guides cover what a single tool page cannot: installing ZTools on a phone, recording with Speak, or choosing a Growth Suite tool. Developers get the API, webhooks and the MCP server, with examples to copy. If you are coming from another tool site, the comparison pages set ZTools beside it, with prices and the date each one was checked.',
];

export const START_STEPS: readonly HomeLink[] = [
  {to: '/docs/tools', title: 'Find the tool', text: 'Browse the 20 categories, or press Ctrl+K and type the job, such as "split pdf".'},
  {to: '/docs/tools/pdf/merge-pdf', title: 'Read how it works', text: 'Open its page for the steps and an example. Merge PDF is a good one to look at first.'},
  {to: 'https://ztools.zaions.com', title: 'Open it in ZTools', text: 'The button on each page opens the tool itself. Browser tools need no account.'},
  {to: '/docs/guides/get-the-most-from-ztools', title: 'Sign in if you want to keep things', text: 'An account holds your favourites and saved work, and AI and server tools count against its allowance.'},
];

export const POPULAR_GUIDES: readonly HomeLink[] = [
  {to: '/docs/guides/android-app', title: 'Install the Android app', text: 'Get it from Google Play, and what to do on an iPhone.'},
  {to: '/docs/guides/browser-extension', title: 'Install the browser extension', text: 'Text and generator tools from the Chrome toolbar.'},
  {to: '/docs/guides/speak', title: 'Record a thought with Speak', text: 'Where a recording is kept and how to review its notes.'},
  {to: '/docs/guides/growth-suite-byok', title: 'Use the Growth Suite', text: 'Which SEO tools need a provider key and which share one.'},
  {to: '/docs/tools/data/json-formatter', title: 'JSON Formatter', text: 'Find the line that breaks, then indent or shrink the rest.'},
  {to: '/docs/tools/image/image-compressor', title: 'Image Compressor', text: 'Pick a quality and see the size before you save.'},
  {to: '/docs/tools/encoding/qr-generator', title: 'QR Code Generator', text: 'Codes for links, Wi-Fi and contact cards.'},
  {to: '/docs/tools/utility/regex-tester', title: 'Regex Tester', text: 'Try a pattern on real text and see each match.'},
  {to: '/docs/developers/api', title: 'The ZTools API', text: 'Base address, keys, pages of results and errors, with curl.'},
  {to: '/docs/developers/assistants', title: 'Connect Claude, ChatGPT or Cursor', text: 'Choose what an assistant may read and change.'},
];

/** The questions shown on the page; its FAQPage data is built from the same strings. */
export const HOME_QUESTIONS: readonly {readonly question: string; readonly answer: string; readonly link?: HomeLink}[] = [
  {
    question: 'Is ZTools free to use?',
    answer: 'Tools that run in your browser are free, need no account and have no usage limit. Daily or monthly allowances apply to the AI assistant, Speak, Growth Suite and tools that process files on our server. Paid plans raise those allowances.',
    link: {to: 'https://ztools.zaions.com/growth/pricing', title: 'See the plans', text: ''},
  },
  {
    question: 'Are my files uploaded?',
    answer: 'Not by tools that work in your browser. Tools that use a server or an outside provider do send your input, and each one says so on its page. Check there before you use a private document.',
    link: {to: 'https://ztools.zaions.com/privacy-policy', title: 'Read the privacy policy', text: ''},
  },
  {
    question: 'Does ZTools work without an internet connection?',
    answer: 'No. You need a connection to open it, even when it is installed as an app. A browser tool then does its work on your device.',
    link: {to: '/docs/guides/install-as-app', title: 'Install ZTools as an app', text: ''},
  },
  {
    question: 'Is there an iPhone app?',
    answer: 'No. On an iPhone or iPad, open ZTools in Safari and add it to the home screen. The Android app is on Google Play.',
    link: {to: '/apps', title: 'Every place ZTools runs', text: ''},
  },
  {
    question: 'I found a mistake in these docs. Where do I report it?',
    answer: 'Open an issue on GitHub with the address of the page and what is wrong, or use the Edit this page link at the foot of a guide.',
    link: {to: 'https://github.com/aoneahsan/ztools-docs/issues', title: 'Open an issue', text: ''},
  },
];
