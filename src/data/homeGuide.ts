/**
 * The long docs home (projects-finalization-record#4, 2026-12-22): its sections and their blocks, in order. The words are
 * in `i18n/<language>/site/home.json`: `<section>.heading`, `<section>.p1`, `<section>.<item>.title` and `.text`.
 * Their sources: the guides in `docs/guides/`, the generated Merge PDF page, `docs/developers/`, the privacy page, the
 * app's `/keyboard-shortcuts` and account-deletion pages, its Story Bible glossary, and `plans.json` for the prices.
 */
import type {GuideSection} from './homeGuideTypes';

/** Setting ZTools up on each device, a first task done end to end, and how to read a tool page. */
export const SETUP_SECTIONS: readonly GuideSection[] = [
  {
    id: 'set-up',
    blocks: [
      {kind: 'p', key: 'p1'},
      {
        kind: 'cards',
        items: [
          'on-a-computer',
          'on-an-android-phone',
          'in-chromes-toolbar',
          'on-an-iphone-or-ipad',
        ],
      },
      {kind: 'p', key: 'p2'},
      {kind: 'p', key: 'p3'},
    ],
  },
  {
    id: 'first-task',
    blocks: [
      {kind: 'p', key: 'p1'},
      {
        kind: 'steps',
        items: [
          'find-it',
          'check-where-it-runs',
          'add-the-files',
          'put-them-in-order',
          'merge-and-look',
          'download',
        ],
      },
      {kind: 'p', key: 'p2'},
    ],
  },
  {
    id: 'tool-pages',
    blocks: [
      {kind: 'p', key: 'p1'},
      {
        kind: 'terms',
        items: [
          'the-opening-paragraph',
          'the-open-box',
          'use-cases',
          'how-it-works',
          'examples',
          'questions',
          'tips',
        ],
      },
      {kind: 'p', key: 'p2'},
    ],
  },
];

/** The ideas and the plans, after Popular guides. */
export const IDEA_SECTIONS: readonly GuideSection[] = [
  {
    id: 'concepts',
    blocks: [
      {
        kind: 'cards',
        items: [
          'where-the-work-happens',
          'allowances',
          'your-own-key',
          'review-before-save',
          'two-plan-families',
        ],
      },
    ],
  },
  {
    id: 'plans-and-prices',
    blocks: [
      {kind: 'p', key: 'p1'},
      {kind: 'plans'},
      {kind: 'p', key: 'p2'},
    ],
  },
];

/** The account and its data, working faster, and the developer surface in brief. */
export const ACCOUNT_SECTIONS: readonly GuideSection[] = [
  {
    id: 'account-and-data',
    blocks: [
      {kind: 'p', key: 'p1'},
      {
        kind: 'terms',
        items: [
          'favorites',
          'history',
          'presets',
          'collections-and-workflows',
          'speak-recordings',
          'two-step-sign-in',
          'leaving',
        ],
      },
      {kind: 'p', key: 'p2'},
    ],
  },
  {
    id: 'working-faster',
    blocks: [
      {kind: 'p', key: 'p1'},
      {
        kind: 'terms',
        items: [
          'ctrl-k',
          'ctrl-slash',
          'ctrl-enter',
          'ctrl-shift-c-and-ctrl-shift-d',
          'ctrl-shift-s-and-ctrl-shift-x',
          'alt-s',
          'question-mark',
        ],
      },
      {kind: 'p', key: 'p2'},
    ],
  },
  {
    id: 'developers-in-brief',
    blocks: [
      {kind: 'p', key: 'p1'},
      {
        kind: 'cards',
        items: [
          'access-keys-and-the-api',
          'assistants',
          'webhooks',
        ],
      },
    ],
  },
];

/** Help when something goes wrong, the glossary and a map of these docs, before the questions. */
export const HELP_SECTIONS: readonly GuideSection[] = [
  {
    id: 'troubleshooting',
    blocks: [
      {kind: 'p', key: 'p1'},
      {
        kind: 'terms',
        items: [
          'ztools-wont-open-without-wi-fi',
          'an-update-screen-appeared',
          'a-tool-asks-me-to-sign-in',
          'shared-ai-is-paused',
          'my-allowance-ran-out',
          'no-live-transcript-on-android',
          'the-extension-opened-the-website',
          'i-lost-the-phone-with-my-sign-in-codes',
          'a-docs-page-is-wrong',
        ],
      },
    ],
  },
  {
    id: 'glossary',
    blocks: [
      {
        kind: 'terms',
        items: [
          'browser-tool',
          'server-tool',
          'route',
          'category',
          'shared-ai',
          'your-own-key',
          'speak-extraction',
          'preset',
          'collection',
          'workflow',
          'ztools-pro',
          'growth-suite',
          'access-key',
          'webhook',
        ],
      },
    ],
  },
  {
    id: 'docs-map',
    blocks: [
      {
        kind: 'terms',
        items: [
          'tools',
          'guides',
          'getting-started',
          'compare',
          'developers',
          'white-label',
          'changelog-and-blog',
          'privacy',
        ],
      },
      {kind: 'p', key: 'p1'},
    ],
  },
];
