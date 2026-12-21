/**
 * Search-result titles and descriptions for the `/ecosystem/<id>` pages whose approved title or intro (GATE 4 OD-035,
 * `ecosystemProducts.en.ts`) falls outside 30-60 or 140-160 characters. Meta only: the page's heading and intro stay
 * the approved lines. Each line is recombined from that product's approved intro and answers, so no new fact appears.
 * The same lines as the website's `src/data/ecosystemSeo.ts`, since this page names the website's page as canonical; change
 * both together. Dependency-free.
 */
export const ECOSYSTEM_SEO_TITLES: Readonly<Record<string, string>> = {
  achat: 'AchatAI: messaging without sharing a phone number',
  clearhire: 'ClearHire: ATS-friendly resumes and 50+ career tools',
  netcage: 'NetCage: keep one Android app offline, the rest online',
  empora: 'Empora: one plugin in place of many WooCommerce plugins',
  callvault: 'CallVault: record, search and note your Android calls',
  'linux-cleanup': 'linux-cleanup: free disk space on a Linux dev machine',
  'capacitor-auth-manager': 'Capacitor Auth Manager: one Google sign-in, three platforms',
};

export const ECOSYSTEM_SEO_DESCRIPTIONS: Readonly<Record<string, string>> = {
  'native-update': 'Native Update lets a Capacitor app take updates without waiting on the store. The ZTools Android app uses it to get website fixes as live bundle updates.',
  labflow: 'LabFlow runs a diagnostic lab end to end: patients, orders, samples and results in one system, with billing, inventory and quality control, on web and Android.',
  windowsweep: 'windowsweep is a Windows cleanup command line you run with npx, so there is nothing to install. It names every path before it touches one and dry-runs first.',
  achat: 'AchatAI is a messaging app on the web and Android. You find people by username, invite link or QR code, so a phone number never has to change hands.',
  habitforge: 'HabitForge shows your consistency as a rope that thickens with every check-in and frays where you stopped. Friends, challenges and leaderboard, web and Android.',
  empora: 'Empora puts WooCommerce store modules into one WordPress plugin. You switch on only the modules your store needs and manage them from one web dashboard.',
  trizlink: 'Trizlink makes short links with a slug you choose and counts the clicks on them as best it can. It also builds link-in-bio pages, and every link has a QR code.',
  callvault: 'CallVault records calls on Android through the audio source your phone makes available, then lets you play each call back, search it, add notes and export it.',
  pregnancypal: 'PregnancyPal tracks a pregnancy week by week, with nutrition and exercise each week and a log of blood pressure, symptoms, kicks and visits. Web and Android.',
  macleanup: 'macleanup splits a Mac cleanup into 28 numbered sections. Look at a section before it runs; a dry run shows what would go without deleting anything.',
  'linux-cleanup': 'linux-cleanup previews the cache paths it can remove on a Linux machine. Scan and dry run never delete; use it as a desktop app or a command line through npx.',
  eatthis: 'Eat This finds food by nutrient, by how you feel or by the time of day, and shows how much of a nutrient one serving gives. It also points out a cheap pick.',
  slackvault: 'SlackVault copies the messages, threads and reactions your Slack plan still returns into a Firebase project your team owns, with read-only Slack permissions.',
};
