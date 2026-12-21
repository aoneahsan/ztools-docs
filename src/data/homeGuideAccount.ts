/**
 * Docs home, part 3: your account and your data, working faster, and the developer surface in brief. Sources: the
 * app's `/keyboard-shortcuts` page, the Developers section (`docs/developers/`), the Speak and extension guides, and
 * the app's account-deletion page.
 */
import type {GuideSection} from './homeGuideTypes';

export const ACCOUNT_SECTIONS: readonly GuideSection[] = [
  {
    id: 'account-and-data',
    title: 'Your account and your data',
    blocks: [
      {
        kind: 'p',
        text: 'Sign-in is with Google, on the web and on Android. Nothing about a browser tool changes when you sign in: it still works on your device. What changes is that ZTools can now keep things for you.',
      },
      {
        kind: 'terms',
        items: [
          {title: 'Favorites', text: 'Tools you saved with the heart, in your own order. They can sync to the other devices you sign in on.'},
          {title: 'History', text: 'Tool runs you chose to keep, with their input and output. Add a note, tags or a pin later to find one again.'},
          {title: 'Presets', text: 'A tool’s settings saved under a name, so the next run starts the way you like it.'},
          {title: 'Collections and workflows', text: 'Tools grouped for one kind of job, and chains of tools where each step feeds the next. A workflow can be shared by link.'},
          {title: 'Speak recordings', text: 'Audio stored privately on FilesHub, our file service, with its transcript and suggestions in your account. Deleting a recording removes its audio, transcript and unsaved suggestions; notes and tasks you already saved stay until you delete them.'},
          {title: 'Two-step sign-in', text: 'Optional codes from an authenticator app, with ten recovery codes shown once. [The two-step guide](/docs/developers/two-step-sign-in) covers lost phones and remembered browsers.'},
          {title: 'Leaving', text: 'Account deletion is an email request; [the account deletion page](https://ztools.zaions.com/account-deletion) explains what it covers. Data kept only in your browser stays until you clear it there.'},
        ],
      },
      {
        kind: 'p',
        text: 'The browser extension keeps its own settings, favorites and history in your browser’s storage. It reaches the network only when a tool needs to, such as fetching an address you gave it.',
      },
    ],
  },
  {
    id: 'working-faster',
    title: 'Working faster',
    blocks: [
      {
        kind: 'p',
        text: 'A few habits save most of the clicks. These are the defaults in the app; signed in, you can change them, keep them in profiles and have them follow you to another device.',
      },
      {
        kind: 'terms',
        items: [
          {title: 'Ctrl+K', text: 'The quick switcher, from any page. Type a tool or a job and press Enter. The same keys search these docs.'},
          {title: 'Ctrl+/', text: 'Jumps to the search box.'},
          {title: 'Ctrl+Enter', text: 'Runs the tool you are in, for tools that wait for the action button.'},
          {title: 'Ctrl+Shift+C and Ctrl+Shift+D', text: 'Copy the result, or download it.'},
          {title: 'Ctrl+Shift+S and Ctrl+Shift+X', text: 'Swap the input and output, or clear both.'},
          {title: 'Alt+S', text: 'Starts a Speak recording.'},
          {title: '?', text: 'Shows the full list of shortcuts inside the app.'},
        ],
      },
      {
        kind: 'p',
        text: 'In Chrome with the extension installed, type zt in the address bar to search the tools without opening the site. And a bookmark on a tool page is often the fastest route of all, because every tool keeps the same address.',
      },
    ],
  },
  {
    id: 'developers-in-brief',
    title: 'For developers, in brief',
    blocks: [
      {
        kind: 'p',
        text: 'Your ZTools data can be reached from outside the app, by things you connect yourself, on every plan including Free. Each connection acts as you and sees nothing you couldn’t see in ZTools.',
      },
      {
        kind: 'cards',
        items: [
          {title: 'Access keys and the API', text: 'A script lists your presets, saves a run to history or points a dynamic QR code somewhere new. [Access keys](/docs/developers/access-keys) and [the API](/docs/developers/api).'},
          {title: 'Assistants', text: 'Claude, ChatGPT, Claude Code or Cursor can read and tidy your data. Removing anything waits for your yes on ZTools. [Assistants](/docs/developers/assistants).'},
          {title: 'Webhooks', text: 'ZTools signs a message to your server when something changes, such as a scan on one of your QR codes. [Webhooks](/docs/developers/webhooks).'},
        ],
      },
    ],
  },
];
