/**
 * Every sitemap address with its other languages (`xhtml:link`), the same set each page names in its own head. Nothing
 * is added while the site has one language.
 */
import {DEFAULT_LOCALE, OFFERED_LOCALES, localePrefix} from './locales.ts';

/** One `xhtml:link rel="alternate"`, as the sitemap library takes it. */
export interface Alternate {
  readonly lang: string;
  readonly url: string;
}

/**
 * @param items - the sitemap's entries for one language
 * @param siteUrl - the site origin
 * @param prefix - that language's path prefix (`''` or `/fr`)
 * @returns the same entries, each with a link per offered language and `x-default` for English
 */
export function withAlternates<Item extends {readonly url: string}>(items: readonly Item[], siteUrl: string, prefix: string): (Item & {links?: Alternate[]})[] {
  if (OFFERED_LOCALES.length < 2) return [...items];
  return items.map((item) => {
    const route = item.url.slice(siteUrl.length + prefix.length);
    const links = OFFERED_LOCALES.map((code): Alternate => ({lang: code, url: `${siteUrl}${localePrefix(code)}${route}`}));
    return {...item, links: [...links, {lang: 'x-default', url: `${siteUrl}${localePrefix(DEFAULT_LOCALE)}${route}`}]};
  });
}
