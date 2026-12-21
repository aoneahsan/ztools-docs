/**
 * Docs home, part 2: the ideas behind ZTools, the plans with their prices, a map for when something goes wrong, a
 * glossary and a map of these docs. Sources: the guides (`docs/guides/`), the Developers section, the privacy page,
 * `src/data/plans.json` (the app's pricing.md, dated) and the app's Story Bible glossary.
 */
import type {GuideSection} from './homeGuideTypes';

/** The ideas and the plans, after Popular guides. */
export const IDEA_SECTIONS: readonly GuideSection[] = [
  {
    id: 'concepts',
    title: 'Five ideas that explain most of ZTools',
    blocks: [
      {
        kind: 'cards',
        items: [
          {
            title: 'Where the work happens',
            text: 'A tool either works in your browser, uses our processing server, or sends text to an AI provider. Browser tools don’t upload your input. Server tools, such as OCR and exact-layout Office conversion, send the file to our server, and some let you choose between the two. Each tool page names its path, and [the ZTools Privacy Policy](https://ztools.zaions.com/privacy-policy) explains each one.',
          },
          {
            title: 'Allowances',
            text: 'Only a few things are counted: shared AI requests per day, Speak extractions per month, server-tool jobs per day and Growth Suite actions. Your plan sets each number, and the app shows what is left beside the feature. Browser tools are never counted.',
          },
          {
            title: 'Your own key',
            text: 'Some AI features accept your own provider key. With an OpenAI key saved, the AI assistant sends your request straight to OpenAI and leaves your shared allowance alone. [The Growth Suite guide](/docs/guides/growth-suite-byok) lists which Growth tools take which keys.',
          },
          {
            title: 'Review before save',
            text: 'Speak never files anything on its own. It suggests notes, tasks and related tools from a recording, and only what you confirm reaches Note Taking or Daily Planner. [The Speak guide](/docs/guides/speak) walks through it.',
          },
          {
            title: 'Two plan families',
            text: 'ZTools Pro raises the allowances for ZTools itself and turns off the in-app promotions. The Growth Suite has its own plans for its own tools, including team plans priced per seat. They are separate purchases.',
          },
        ],
      },
    ],
  },
  {
    id: 'plans-and-prices',
    title: 'Plans and prices, briefly',
    blocks: [
      {
        kind: 'p',
        text: 'Free is a real plan, not a trial: every browser tool, no account, no usage limit, plus small allowances for shared AI and Speak once you sign in. The paid plans below raise allowances. You never need one for a browser tool.',
      },
      {kind: 'plans'},
      {
        kind: 'p',
        text: 'Checkout happens on the website, and a plan starts once the payment is confirmed to ZTools. The Android app has no purchases in it. [The plans page](https://ztools.zaions.com/growth/pricing) shows every allowance side by side.',
      },
    ],
  },
];

/** Help when something goes wrong, the glossary and a map of these docs, before the questions. */
export const HELP_SECTIONS: readonly GuideSection[] = [
  {
    id: 'troubleshooting',
    title: 'When something doesn’t work',
    blocks: [
      {
        kind: 'p',
        text: 'Find the line that matches what you see. Each one points to the place that usually fixes it.',
      },
      {
        kind: 'terms',
        items: [
          {title: 'ZTools won’t open without Wi-Fi', text: 'That is expected. ZTools needs a connection to open, even when installed. Once a browser tool has loaded, it keeps working on your device. [Install as an app](/docs/guides/install-as-app) explains why.'},
          {title: 'An update screen appeared', text: 'A release you need is ready. Choose Update and carry on; drafts are kept across an update. [How ZTools stays up to date](/docs/guides/updates).'},
          {title: 'A tool asks me to sign in', text: 'It saves your own data or uses an allowance, such as AI, Speak, a server tool or a Growth tool. Browser tools never ask.'},
          {title: 'Shared AI is paused', text: 'Included AI is unavailable for the moment. Try again later, or save your own OpenAI key in the app. Browser tools keep working because they never use AI credit.'},
          {title: 'My allowance ran out', text: 'Daily allowances reset each day and Speak extractions each month. A paid plan raises them; the app shows the plan details before you try again.'},
          {title: 'No live transcript on Android', text: 'The Android app records and saves audio without live transcription. Choose Find suggestions to have it transcribed on the server.'},
          {title: 'The extension opened the website', text: 'PDF and image tools need the full website, so the extension opens them in a new tab. Text, encoding, formatting and generator tools stay in the extension.'},
          {title: 'I lost the phone with my sign-in codes', text: 'Sign in with Google and use one of your recovery codes, then set up the new phone within 10 minutes. [Two-step sign-in](/docs/developers/two-step-sign-in) has every case.'},
          {title: 'A docs page is wrong', text: 'Open an issue on GitHub with the page address and what is wrong, or use the Edit this page link at the foot of a guide.'},
        ],
      },
    ],
  },
  {
    id: 'glossary',
    title: 'Glossary',
    blocks: [
      {
        kind: 'terms',
        items: [
          {title: 'Browser tool', text: 'A tool that does its work on your device. No account, no usage limit, nothing uploaded.'},
          {title: 'Server tool', text: 'A tool that sends your file to our processing server, always or when you choose its "On our server" mode.'},
          {title: 'Route', text: 'A tool’s address in the app. Use it to link or bookmark a tool; it isn’t always the tool’s id.'},
          {title: 'Category', text: 'A group of related tools, such as PDF or Image. [The catalogue](/docs/tools) lists them all.'},
          {title: 'Shared AI', text: 'The AI included with ZTools, with no provider key needed, counted against a daily allowance.'},
          {title: 'Your own key', text: 'Your own AI provider key, sometimes called BYOK. Requests made with it don’t use the shared allowance.'},
          {title: 'Speak extraction', text: 'One request to turn a recording into a transcript and suggestions, counted per month.'},
          {title: 'Preset', text: 'A tool’s settings saved under a name for the next run.'},
          {title: 'Collection', text: 'Tools grouped for one kind of job, in your own order.'},
          {title: 'Workflow', text: 'A chain of tools where one step’s output becomes the next step’s input.'},
          {title: 'ZTools Pro', text: 'The paid plan for ZTools itself.'},
          {title: 'Growth Suite', text: 'The site and search tools, with their own plans. Sign-in required.'},
          {title: 'Access key', text: 'A key you make in the app so a script can reach your ZTools data. [Access keys](/docs/developers/access-keys).'},
          {title: 'Webhook', text: 'A signed message ZTools sends to your server when something you chose changes. [Webhooks](/docs/developers/webhooks).'},
        ],
      },
    ],
  },
  {
    id: 'docs-map',
    title: 'Where things are in these docs',
    blocks: [
      {
        kind: 'terms',
        items: [
          {title: 'Tools', text: '[One page for each of the {count} tools](/docs/tools), grouped by category, with steps, examples and questions.'},
          {title: 'Guides', text: '[Tasks that cross tools](/docs/guides): installing, Speak, the Growth Suite, updates and getting more from ZTools.'},
          {title: 'Getting started', text: '[The basics in six short steps](/docs/getting-started), from opening the app to sharing a result.'},
          {title: 'Compare', text: '[ZTools beside other tool sites](/docs/compare), with their prices, the pages we read and when each one is the better pick.'},
          {title: 'Developers', text: '[Access keys, the API, assistants and webhooks](/docs/developers), with examples to copy.'},
          {title: 'White-label', text: '[Putting ZTools under your own brand](/docs/white-label), from licence to delivery.'},
          {title: 'Changelog and blog', text: 'What changed, release by release, in [the changelog](/docs/changelog), and longer notes on [the blog](/blog).'},
          {title: 'Privacy', text: '[How analytics and error monitoring work on this docs site](/docs/privacy), and how to limit them.'},
        ],
      },
      {
        kind: 'p',
        text: 'These docs are written by the ZTools team at Zaions. [About the developer](/about-developer) tells how ZTools came to be, and [the other Zaions products](/ecosystem) are a click away.',
      },
    ],
  },
];
