// Load .env BEFORE any process.env reads below: a local, gitignored .env with the keys you want active.
// The site is built and published by hand (no GitHub Actions); an absent key skips its service.
import 'dotenv/config';
import {existsSync} from 'node:fs';
import path from 'node:path';
import localeFiles from './plugins/locale-files';
import {DEFAULT_LOCALE, LOCALES, OFFERED_LOCALES, WEBSITE_LOCALES, isLocale, localePrefix, localeRow} from './plugins/locales';
import noGlobalHighlighter from './plugins/no-global-highlighter';
import plainSamples from './plugins/plain-samples';
import reactApart from './plugins/react-apart';
import {seoRedirects} from './plugins/seo-redirects';

import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import sitePages, {withLastmod} from './plugins/site-pages';
import {withAlternates} from './plugins/sitemap-alternates';
import ecosystemPages from './plugins/ecosystem-pages';
import {OWNER_PERSON} from './src/components/Ecosystem/data';
import {OTHER_PLATFORMS, platformHref} from './src/data/platforms';
import plans from './src/data/plans.json';

const SITE_URL = 'https://ztools-docs.zaions.com';
const APP_URL = platformHref('web');
const GH_REPO = 'https://github.com/aoneahsan/ztools-docs';
const BLOG_PATH = '/blog';

// Docusaurus reads this file once per language it builds and names the language here. Which languages exist:
// OFFERED_LOCALES in plugins/locales.ts.
const CURRENT = process.env.DOCUSAURUS_CURRENT_LOCALE;
const LOCALE = isLocale(CURRENT) ? CURRENT : DEFAULT_LOCALE;
const PREFIX = localePrefix(LOCALE);
// The language's own script, self-hosted: `src/fonts/<code>/fonts/face.css` beside its files, for that language only.
const FONTS = path.join('src/fonts', LOCALE);
const HAS_FONTS = existsSync(path.join(__dirname, FONTS));

/**
 * A reader who chose another language gets it back on an English address, before the page is painted. Only a choice made
 * in the language list counts, never the browser's own languages. The key is `LOCALE_KEY` in LanguageSwitch/choice.ts.
 */
const languageScript = (codes: readonly string[]) => `
(function(){try{
  var c=localStorage.getItem("locale"),p=location.pathname,o=${JSON.stringify(codes)};
  if(o.indexOf(c)<0||o.some(function(l){return p==="/"+l||p.indexOf("/"+l+"/")===0}))return;
  location.replace("/"+c+p+location.search+location.hash);
}catch(e){}})();
`.trim();

// Third-party tracking / monitoring — all optional via env vars in the local build's .env; absent vars cause
// the related script / SDK to be skipped entirely (no broken state, no console errors). Privacy disclosure at
// /docs/privacy.
const GA_MEASUREMENT_ID = process.env.GA_MEASUREMENT_ID || '';
const CLARITY_PROJECT_ID = process.env.CLARITY_PROJECT_ID || '';
const AMPLITUDE_API_KEY = process.env.AMPLITUDE_API_KEY || '';
const SENTRY_DSN = process.env.SENTRY_DSN || '';

// Microsoft Clarity's inline snippet. The queue exists at once; the tag comes with the reader's first touch, key or
// scroll, never with the page (owner, 2026-12-21), because it sets third-party cookies as it starts.
// Only emitted when CLARITY_PROJECT_ID is set.
const clarityScript = (id: string) => `
(function(c,l,a,r,i,t,y){
  c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
  var e=["pointerdown","keydown","wheel","touchstart"];
  y=function(){e.forEach(function(n){c.removeEventListener(n,y,true)});t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;l.head.appendChild(t)};
  e.forEach(function(n){c.addEventListener(n,y,{capture:true,passive:true})});
})(window, document, "clarity", "script", "${id}");
`.trim();

const config: Config = {
  title: 'ZTools Documentation',
  tagline: 'Useful digital tools in one place, with tool pages and task guides.',
  favicon: 'img/favicon.ico',

  url: SITE_URL,
  baseUrl: '/',
  // Every page is `<route>/index.html`: GitHub Pages then 301s `/x` to `/x/`. With `false` it served `x.html` and
  // 404ed every slashed link (114 tool URLs in Search Console, ztools-docs#2, SA-P26).
  trailingSlash: true,

  organizationName: 'aoneahsan',
  projectName: 'ztools-docs',

  // Fail the build on broken links/markdown, so the build is the link checker. Bumped from
  // 'warn' to 'throw' after audit confirmed clean state on 2026-05-06.
  onBrokenLinks: 'throw',

  i18n: {
    // `yarn build` writes the English keys to a scratch folder to compare them with i18n/en (plugins/i18n-gate.ts).
    path: process.env.ZTOOLS_I18N_PATH || 'i18n',
    defaultLocale: DEFAULT_LOCALE,
    locales: [...OFFERED_LOCALES],
    localeConfigs: Object.fromEntries(
      LOCALES.map(({code, name, direction}) => [
        code,
        {
          label: name,
          direction,
          htmlLang: code,
          // Named, because a build of one language would otherwise put it at the root.
          baseUrl: `${localePrefix(code)}/`,
          // English is written in the source. i18n/en is for translators: a build must not read it, or its copy would
          // stand in for the source and add every key to each page's start-up script. Only write-translations, which
          // Docusaurus runs without naming a language, gets the real folder.
          ...(code === DEFAULT_LOCALE ? {translate: false, ...(CURRENT === undefined ? {} : {path: 'in-the-source'})} : {}),
        },
      ]),
    ),
  },

  staticDirectories: ['static', ...(HAS_FONTS ? [FONTS] : [])],

  plugins: [
    localeFiles,
    reactApart,
    noGlobalHighlighter,
    // `/sitemap` and `/feed` for people, and `/feed.xml` beside `/sitemap.xml` for machines.
    sitePages({blogPath: BLOG_PATH}),
    // "More from Zaions": one route per product at /ecosystem/<id> (the website's words, its canonical).
    ecosystemPages,
    // The API, the OpenAPI document and the MCP server name `/developers` as the docs address.
    // Old addresses, re-checked after every build by plugins/seo-contract.ts. They were only ever English.
    ['@docusaurus/plugin-client-redirects', {redirects: LOCALE === DEFAULT_LOCALE ? seoRedirects(__dirname) : []}],
  ],

  headTags: [
    ...(LOCALE === DEFAULT_LOCALE && OFFERED_LOCALES.length > 1
      ? [{tagName: 'script' as const, attributes: {}, innerHTML: languageScript(OFFERED_LOCALES.filter((code) => code !== DEFAULT_LOCALE))}]
      : []),
    ...(HAS_FONTS ? [{tagName: 'link' as const, attributes: {rel: 'stylesheet', href: `${PREFIX}/fonts/face.css`}}] : []),
    // The owner and Zaions on every page, the same entity as every Zaions site (owner-entity standard, 2026-11-25).
    {tagName: 'meta', attributes: {name: 'author', content: 'Ahsan Mahmood (aoneahsan)'}},
    {
      tagName: 'meta',
      attributes: {
        name: 'keywords',
        content:
          'ztools docs, online tools guide, ztools api, ahsan, ahsan mahmood, a1, aone, aoneahsan, a1ahsan, zaions, aoneahsan.com, zaions.com, ahsan projects, zaions projects, zaions products, ahsan products',
      },
    },
    {
      tagName: 'script',
      attributes: {type: 'application/ld+json'},
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@graph': [
          {...OWNER_PERSON, worksFor: {'@id': 'https://zaions.com/#organization'}},
          {'@type': 'Organization', '@id': 'https://zaions.com/#organization', name: 'Zaions', alternateName: ['Zaions products', 'Zaions projects'], url: 'https://zaions.com', founder: {'@id': 'https://aoneahsan.com/#person'}, sameAs: ['https://zaions.com', 'https://github.com/aoneahsan']},
          // ZTools with the prices its own price list states (`src/data/plans.json` names the source and the day).
          {
            '@type': 'SoftwareApplication',
            '@id': 'https://ztools.zaions.com/#software',
            name: 'ZTools',
            url: 'https://ztools.zaions.com',
            applicationCategory: 'UtilitiesApplication',
            operatingSystem: 'Web, Android, Chrome',
            creator: {'@id': 'https://aoneahsan.com/#person'},
            publisher: {'@id': 'https://zaions.com/#organization'},
            offers: plans.offers.map((offer) => ({'@type': 'Offer', ...offer, priceCurrency: plans.currency, url: 'https://ztools.zaions.com/growth/pricing'})),
          },
        ],
      }),
    },

    // ----- Favicons + iOS / Android home-screen icons ---------------------
    {tagName: 'link', attributes: {rel: 'icon', type: 'image/x-icon', href: '/img/favicon.ico'}},
    {tagName: 'link', attributes: {rel: 'icon', type: 'image/png', sizes: '16x16', href: '/img/favicon-16x16.png'}},
    {tagName: 'link', attributes: {rel: 'icon', type: 'image/png', sizes: '32x32', href: '/img/favicon-32x32.png'}},
    {tagName: 'link', attributes: {rel: 'icon', type: 'image/png', sizes: '48x48', href: '/img/favicon-48x48.png'}},
    {tagName: 'link', attributes: {rel: 'icon', type: 'image/png', sizes: '192x192', href: '/img/favicon-192x192.png'}},
    {tagName: 'link', attributes: {rel: 'icon', type: 'image/png', sizes: '512x512', href: '/img/favicon-512x512.png'}},
    {tagName: 'link', attributes: {rel: 'apple-touch-icon', sizes: '180x180', href: '/img/apple-touch-icon.png'}},
    {tagName: 'link', attributes: {rel: 'mask-icon', href: '/img/logo.svg', color: '#18163B'}},
    {tagName: 'link', attributes: {rel: 'manifest', href: '/site.webmanifest'}},

    // ----- Theme + Microsoft tile color -----------------------------------
    {tagName: 'meta', attributes: {name: 'theme-color', content: '#ffa840'}},
    {tagName: 'meta', attributes: {name: 'msapplication-TileColor', content: '#18163B'}},
    {tagName: 'meta', attributes: {name: 'msapplication-config', content: '/browserconfig.xml'}},

    // ----- Open Graph (Facebook, LinkedIn, Slack, Discord, iMessage) -----
    // og:url, og:image and twitter:image come per page from Docusaurus (themeConfig.image); never repeat them here. The
    // tags with words in them, and og:locale, are in src/theme/SiteMetadata.
    {tagName: 'meta', attributes: {property: 'og:type', content: 'website'}},
    {tagName: 'meta', attributes: {property: 'og:site_name', content: 'ZTools Docs'}},
    {tagName: 'meta', attributes: {property: 'og:image:type', content: 'image/png'}},
    {tagName: 'meta', attributes: {property: 'og:image:width', content: '1800'}},
    {tagName: 'meta', attributes: {property: 'og:image:height', content: '945'}},

    // ----- Twitter / X card ----------------------------------------------
    {tagName: 'meta', attributes: {name: 'twitter:card', content: 'summary_large_image'}},
    {tagName: 'meta', attributes: {name: 'twitter:site', content: '@aoneahsan'}},
    {tagName: 'meta', attributes: {name: 'twitter:creator', content: '@aoneahsan'}},

    // Clarity — emitted only when CLARITY_PROJECT_ID env var is set
    ...(CLARITY_PROJECT_ID
      ? [
          {
            tagName: 'script' as const,
            attributes: {type: 'text/javascript'},
            innerHTML: clarityScript(CLARITY_PROJECT_ID),
          },
        ]
      : []),
  ],

  // Pass env-driven config to the client. Read from clientModules.
  customFields: {
    // Dates and prices: the language's own conventions, with the digits 0-9 (src/components/formats.ts).
    formatTag: `${localeRow(LOCALE).format}-u-nu-latn`,
    ogLocales: Object.fromEntries(LOCALES.map(({code, og}) => [code, og])),
    // Where the website has this language; null where it does not, and a page that shares its words stands on its own.
    websitePrefix: WEBSITE_LOCALES.includes(LOCALE) ? PREFIX : null,
    buildYear: new Date().getFullYear(),
    pageCount: { id: GA_MEASUREMENT_ID },
    AMPLITUDE_API_KEY,
    SENTRY_DSN,
    CLARITY_PROJECT_ID,
  },

  // Client modules run in every page's bundle; we use one to init
  // Amplitude + Sentry when their respective env vars are set.
  // Relative to the site folder, never require.resolve(): Docusaurus ships the site config to the browser, and a
  // resolved path would publish this machine's folders in main.js (the site-pages gate fails the build if it does).
  clientModules: ['./src/clientModules/pageCount.ts', './src/clientModules/quietPrefetch.ts', './src/clientModules/wholePageForLinks.ts', './src/clientModules/third-party-analytics.ts'],

  markdown: {
    // Docusaurus v4 moves onBrokenMarkdownLinks under markdown.hooks.
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },

  themes: [
    [
      '@easyops-cn/docusaurus-search-local',
      /** @type {import('@easyops-cn/docusaurus-search-local').PluginOptions} */
      ({
        // Indexes both docs and blog
        hashed: true,
        indexBlog: true,
        indexDocs: true,
        indexPages: true,
        docsRouteBasePath: '/docs',
        blogRouteBasePath: '/blog',
        language: [...localeRow(LOCALE).search],
        highlightSearchTermsOnTargetPage: true,
        searchResultLimits: 12,
        searchResultContextMaxLength: 60,
        explicitSearchResultPath: true,
        // The full text of 600 pages makes a 17 MB file, which GitHub Pages (1 GB a site) has no room for ten times over.
        // English keeps it; the other languages find a page by its title, headings, keywords and description.
        ignoreCssSelectors: LOCALE === DEFAULT_LOCALE ? [] : ['article p', 'article li', 'article table', 'article pre'],
      }),
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          beforeDefaultRemarkPlugins: [plainSamples],
          // `docs/` is BOTH the published content dir and the home of the
          // fixed-path internal file docs/MANUAL-TASKS.md. Keep the path (the
          // global rule fixes it) but never publish it — this repo is public.
          // NOTE: `exclude` REPLACES the plugin defaults, so they are restated.
          exclude: [
            '**/_*.{js,jsx,ts,tsx,md,mdx}',
            '**/_*/**',
            '**/*.test.{js,jsx,ts,tsx}',
            '**/__tests__/**',
            'MANUAL-TASKS.md',
            // docs/PACKAGES.md is the fleet's fixed-path dependency record, an internal file like the one above.
            'PACKAGES.md',
            // docs/search-consoles/ is the fleet's fixed-path record of search-console work, never a page.
            'search-consoles/**',
          ],
          editUrl: `${GH_REPO}/edit/main/`,
          editLocalizedFiles: true,
          showLastUpdateTime: true,
          showLastUpdateAuthor: true,
        },
        blog: {
          showReadingTime: true,
          // A post's last update comes from git: its sitemap lastmod.
          showLastUpdateTime: true,
          // No tags and no authors file: the blog has one author, the team, written inline in each post, and its tag
          // and author pages were thin lists of the same posts (ztools-docs#2, SA-P32). Old addresses redirect to /blog.
          onInlineAuthors: 'ignore',
          onInlineTags: 'throw',
          editUrl: `${GH_REPO}/edit/main/`,
          editLocalizedFiles: true,
          feedOptions: {type: ['rss', 'atom'], xslt: true},
          blogTitle: 'ZTools Blog',
          blogDescription: 'Release notes, tool spotlights and a dev journal from the ZTools team: what changed in each release, how a tool solves a job, and the choices behind it.',
          postsPerPage: 10,
        },
        sitemap: {
          // Every URL carries a truthful lastmod and nothing else: search engines ignore changefreq and priority.
          lastmod: 'date',
          changefreq: null,
          priority: null,
          // A product's detail page and /about-developer repeat the website's words and name its pages as canonical, so
          // they are listed in the website's sitemap, not here (every URL in a sitemap carries one self-canonical).
          ignorePatterns: ['/tags/**', '/docs/tags/**', '/blog/tags/**', '/blog/archive', '/blog/authors/**', '/search', '/ecosystem/*/**', '/ecosystem/*', '/about-developer', '/about-developer/'].map((pattern) => PREFIX + pattern),
          filename: 'sitemap.xml',
          // A page git cannot date (the blog list, /sitemap, /feed, the home page) takes the newest date it lists.
          createSitemapItems: async ({defaultCreateSitemapItems, ...params}) =>
            withAlternates(withLastmod(await defaultCreateSitemapItems(params), BLOG_PATH, PREFIX), SITE_URL, PREFIX),
        },
        theme: {customCss: './src/css/custom.css'},
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/social-card.png',
    announcementBar: {
      id: 'launch-2026-05',
      // The bar needs a text here; the one shown is in src/theme/AnnouncementBar/Content.
      content:
        'Find the tool for your next task. <a href="/docs/tools">Browse tools →</a>',
      backgroundColor: '#ffa840',
      textColor: '#0a0a0a',
      isCloseable: true,
    },
    metadata: [
      { name: 'yandex-verification', content: 'ffc2cf741c9b8c71' },
      {name: 'keywords', content: 'ZTools, online tools, browser tools, developer tools, creator tools, JSON formatter, password generator, QR code generator, image compressor'},
      {name: 'twitter:card', content: 'summary_large_image'},
    ],
    colorMode: {defaultMode: 'dark', respectPrefersColorScheme: true},
    navbar: {
      title: 'ZTools',
      logo: {alt: 'ZTools', src: 'img/logo.svg', width: 32, height: 32},
      items: [
        {type: 'docSidebar', sidebarId: 'toolsSidebar', position: 'left', label: 'Tools'},
        {to: '/docs/intro', label: 'Get started', position: 'left'},
        {to: '/docs/guides', label: 'Guides', position: 'left'},
        {to: '/blog', label: 'Blog', position: 'left'},
        {
          type: 'dropdown',
          label: 'Get ZTools',
          position: 'right',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({label: platform.name, href: platform.href})),
            {label: 'All apps', to: '/apps'},
          ],
        },
        {href: GH_REPO, label: 'GitHub', position: 'right'},
        // Drawn by src/theme/NavbarItem/LocaleDropdownNavbarItem: the globe, once a second language is offered.
        {type: 'localeDropdown', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Get ZTools',
          items: [
            ...OTHER_PLATFORMS.map((platform) => ({label: platform.name, href: platform.href})),
            {label: 'All apps', to: '/apps'},
          ],
        },
        {
          title: 'Docs',
          items: [
            {label: 'Get started', to: '/docs/intro'},
            {label: 'All tools', to: '/docs/tools'},
            {label: 'Guides', to: '/docs/guides'},
            {label: 'Developers', to: '/docs/developers'},
            {label: 'Privacy', to: '/docs/privacy'},
          ],
        },
        {
          title: 'Product',
          items: [
            {label: 'Privacy', href: `${APP_URL}/privacy-policy`},
            {label: 'Terms', href: `${APP_URL}/terms`},
            {label: 'Support the project', href: 'https://aoneahsan.com/payment?project-id=ztools&project-identifier=com.zaions.ztools'},
          ],
        },
        {
          title: 'Open source',
          items: [
            {label: 'GitHub', href: GH_REPO},
            {label: 'Issues', href: `${GH_REPO}/issues`},
            {label: 'Sitemap', to: '/sitemap'},
            {label: 'Feed', to: '/feed'},
            // Written after the build, so the link checker cannot see them: absolute addresses.
            {label: 'sitemap.xml', href: `${SITE_URL}${PREFIX}/sitemap.xml`},
            {label: 'feed.xml', href: `${SITE_URL}${PREFIX}/feed.xml`},
          ],
        },
        {
          title: 'Zaions',
          items: [
            {label: 'Products from Zaions', to: '/ecosystem'},
            {label: 'About the developer', to: '/about-developer'},
            {label: 'The ZTools project page', href: 'https://aoneahsan.com/projects/com.zaions.ztools'},
          ],
        },
        {
          title: 'Contact',
          items: [
            {label: 'About the ZTools team', href: 'https://ztools.zaions.com/about'},
            {label: 'Contact form', href: 'https://ztools.zaions.com/contact'},
          ],
        },
      ],
      // `{year}` is filled by src/theme/Footer/Copyright, so a translation never holds last year.
      copyright: '© {year} ZTools · ZTools — developed with love by the Zaions team',
    },
    prism: {
      theme: prismThemes.oneLight,
      darkTheme: prismThemes.oneDark,
      additionalLanguages: ['bash', 'json', 'yaml', 'toml', 'diff', 'tsx', 'jsx'],
    },
    docs: {
      sidebar: {hideable: true, autoCollapseCategories: false},
      // Show breadcrumbs at the top of every doc page.
      // (Built into Docusaurus 3 — explicit declaration here for clarity.)
    },
    // Built-in TOC; tweak depth on long pages
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 4,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
