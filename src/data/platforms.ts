/**
 * Every place ZTools is released — the ONLY place a store or surface URL lives in this docs site
 * (standard aoneahsan-cccs-platform-links). Each surface passed its release proof on `verified`:
 * the web app and the Chrome listing answered 200, the Play listing is on the owner's developer page.
 * The words (`<id>.name`, `.title`, `.text`, `.cta`) are in `i18n/<language>/site/apps.json`.
 */
import english from '../../i18n/en/site/apps.json';

export type PlatformId = 'web' | 'android' | 'chrome' | 'docs';

export interface Platform {
  id: PlatformId;
  /** The English name, for the navbar and footer in the site config (translated in `navbar.json` and `footer.json`). */
  name: string;
  href: string;
  primary?: boolean;
  verified: string;
}

export const PLATFORMS: readonly Platform[] = [
  {id: 'web', name: english['web.name'], href: 'https://ztools.zaions.com', primary: true, verified: '2026-11-20'},
  {id: 'android', name: english['android.name'], href: 'https://play.google.com/store/apps/details?id=com.zaions.ztools', verified: '2026-11-20'},
  {id: 'chrome', name: english['chrome.name'], href: 'https://chromewebstore.google.com/detail/ztools-text-utility-tools/olkionpeobbpgmlfigafppbkniomelle', verified: '2026-11-20'},
  {id: 'docs', name: english['docs.name'], href: 'https://ztools-docs.zaions.com', verified: '2026-11-20'},
];

/** This site is the docs surface. */
export const CURRENT_SURFACE: PlatformId = 'docs';
export const OTHER_PLATFORMS: readonly Platform[] = PLATFORMS.filter((platform) => platform.id !== CURRENT_SURFACE);
export const PRIMARY_PLATFORM: Platform = PLATFORMS.find((platform) => platform.primary) ?? PLATFORMS[0];
export function platformHref(id: PlatformId): string {
  const found = PLATFORMS.find((platform) => platform.id === id);
  if (!found) throw new Error(`Unknown platform: ${id}`);
  return found.href;
}
/** `/apps` changes only when this list does: its sitemap date is the newest proof date. */
export const APPS_LASTMOD: string = PLATFORMS.map((platform) => platform.verified).sort().at(-1) ?? '2026-11-20';
