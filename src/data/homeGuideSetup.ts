/**
 * Docs home, part 1: setting ZTools up on each device, a first task done end to end, and how to read a tool page.
 * Sources: the guides in `docs/guides/` (install-as-app, android-app, browser-extension, updates), the generated
 * Merge PDF page (`docs/tools/pdf/merge-pdf.mdx`), the ToolCTA labels (`src/components/ToolCTA`) and
 * `src/data/platforms.ts`.
 */
import type {GuideSection} from './homeGuideTypes';

export const SETUP_SECTIONS: readonly GuideSection[] = [
  {
    id: 'set-up',
    title: 'Set up ZTools where you work',
    blocks: [
      {
        kind: 'p',
        text: 'You don’t have to install anything to use ZTools. Open [ztools.zaions.com](https://ztools.zaions.com) in a browser and every one of the {count} tools is there. The rest of this section is for when you want it a click or a tap closer.',
      },
      {
        kind: 'cards',
        items: [
          {
            title: 'On a computer',
            text: 'In Chrome, Edge or Brave, click the install icon in the address bar, or open the browser menu and choose Install ZTools. It opens in its own window and gets a dock or taskbar icon. [Install as an app](/docs/guides/install-as-app) has the details.',
          },
          {
            title: 'On an Android phone',
            text: 'Get the app from Google Play. It runs on Android 8.0 and later and carries the same tools as the website. [The Android guide](/docs/guides/android-app) covers sign-in and what differs from the web.',
          },
          {
            title: 'In Chrome’s toolbar',
            text: 'Add the extension from the Chrome Web Store, then pin it from the puzzle icon. Its popup, side panel and right-click menu hold the text, encoding, formatting and generator tools. [The extension guide](/docs/guides/browser-extension) explains the rest.',
          },
          {
            title: 'On an iPhone or iPad',
            text: 'There is no App Store app. Open the website in Safari, tap Share, then Add to Home Screen, and ZTools opens from its own icon after that.',
          },
        ],
      },
      {
        kind: 'p',
        text: 'Whichever you choose, ZTools needs a connection to open. It keeps no offline copy, on purpose, so you always get the current release. New releases load by themselves; [How ZTools stays up to date](/docs/guides/updates) explains what the update screen means when one appears.',
      },
      {
        kind: 'p',
        text: 'An account is optional. Browser tools work signed out with no usage limit. Sign in with Google when you want favorites, saved runs and presets to follow you, or when you use something with an allowance: the AI assistant, Speak, a server tool or the Growth Suite.',
      },
    ],
  },
  {
    id: 'first-task',
    title: 'Your first task, start to finish: merging two PDFs',
    blocks: [
      {
        kind: 'p',
        text: 'Merge PDF is a good tool to learn on. It works in your browser, needs no account, and shows every part of the routine you’ll use with the other tools.',
      },
      {
        kind: 'steps',
        items: [
          {
            title: 'Find it',
            text: 'In ZTools, type "merge pdf" into search, or open the PDF category. In these docs, press Ctrl+K and type the same words to reach [the Merge PDF page](/docs/tools/pdf/merge-pdf).',
          },
          {
            title: 'Check where it runs',
            text: 'The box near the top of the docs page says "Open Merge PDF in ZTools." with no server note, which means the files stay in your browser. A tool that may use a server says so in that same box.',
          },
          {
            title: 'Add the files',
            text: 'Drop two or more PDFs into the upload area, or pick them from your files. Each one shows as a card with its name and page count.',
          },
          {
            title: 'Put them in order',
            text: 'Drag the cards until the order is right. If you only need some pages from one file, select them on its card.',
          },
          {
            title: 'Merge and look',
            text: 'Choose Merge, then page through the preview. This is the moment to catch a page in the wrong place, before anyone else sees it.',
          },
          {
            title: 'Download',
            text: 'Save the merged file. It is named merged.pdf unless you rename it in the save dialog.',
          },
        ],
      },
      {
        kind: 'p',
        text: 'Most tools follow the same shape: input, options, output, then copy or download. If a result looks wrong, the Examples section on the tool’s docs page shows what a good input and output look like side by side.',
      },
    ],
  },
  {
    id: 'tool-pages',
    title: 'How to read a tool page in these docs',
    blocks: [
      {
        kind: 'p',
        text: 'Each of the {count} tools has one page here, written from the app’s own content for that tool. They share a layout, so once you know one you can skim the rest.',
      },
      {
        kind: 'terms',
        items: [
          {title: 'The opening paragraph', text: 'What the tool does and the kind of file or text it expects.'},
          {title: 'The Open box', text: 'A button that opens the tool in ZTools, and the line that tells you how it runs: in your browser, possibly on a server, or in the Growth Suite with sign-in.'},
          {title: 'Use cases', text: 'Real situations the tool is for, so you can tell quickly whether it fits your job.'},
          {title: 'How it works', text: 'The steps in the app, in order, with the options you’ll see.'},
          {title: 'Examples', text: 'A sample input next to the output it produces.'},
          {title: 'Questions', text: 'What people ask about that tool, such as limits, formats and whether files are uploaded.'},
          {title: 'Tips', text: 'Small things that save a second attempt.'},
        ],
      },
      {
        kind: 'p',
        text: 'A tool’s address in the app is its route, which isn’t always the same as its id. Use the button on its docs page, or bookmark the tool once it is open, and you’ll always land in the right place.',
      },
    ],
  },
];
