/**
 * What each language's build takes from the repository, and what it leaves behind.
 *
 * - `@words/<name>` is `i18n/<language>/site/<name>.json`: the words of the pages written in `src/`. They reach only the
 *   pages that show them, while everything in `code.json` is in the start-up script of every page.
 * - The files GitHub Pages and search engines read at the root only (CNAME, robots.txt, llms.txt, the IndexNow key) are
 *   taken out of the other languages' folders, and the root `robots.txt` names each language's sitemap.
 */
import {existsSync, readdirSync, rmSync} from 'node:fs';
import {appendFile} from 'node:fs/promises';
import path from 'node:path';
import type {LoadContext, Plugin} from '@docusaurus/types';
import {DEFAULT_LOCALE, OFFERED_LOCALES, localePrefix} from './locales.ts';

const ROOT_ONLY = /^(?:CNAME|browserconfig\.xml|site\.webmanifest|.+\.txt)$/;

/** The folder of a language's page words; English while a language has none (the i18n gate never lets that be published). */
function wordsDir({siteDir, i18n}: LoadContext): string {
  const own = path.join(siteDir, 'i18n', i18n.currentLocale, 'site');
  return existsSync(own) ? own : path.join(siteDir, 'i18n', DEFAULT_LOCALE, 'site');
}

export default function localeFiles(context: LoadContext): Plugin {
  return {
    name: 'locale-files',
    configureWebpack: () => ({resolve: {alias: {'@words': wordsDir(context)}}}),
    async postBuild({outDir, siteConfig}) {
      if (context.i18n.currentLocale !== DEFAULT_LOCALE) {
        for (const file of readdirSync(outDir).filter((name) => ROOT_ONLY.test(name))) rmSync(path.join(outDir, file));
        return;
      }
      const sitemaps = OFFERED_LOCALES.filter((code) => code !== DEFAULT_LOCALE).map((code) => `Sitemap: ${siteConfig.url}${localePrefix(code)}/sitemap.xml\n`);
      if (sitemaps.length > 0) await appendFile(path.join(outDir, 'robots.txt'), `\n${sitemaps.join('')}`);
    },
  };
}
