import {createStorageSlot} from '@docusaurus/theme-common';

/** Read before paint by `languageScript` in docusaurus.config.ts, which carries the same key. */
export const LOCALE_KEY = 'locale';

/**
 * Choosing a language: the one function behind the globe and the footer's button. It keeps the choice on this device,
 * then opens the same page in that language, with its search and its section.
 *
 * @param code - the language chosen
 * @param page - this page's address in that language
 */
export function chooseLanguage(code: string, page: string): void {
  createStorageSlot(LOCALE_KEY).set(code);
  window.location.assign(page + window.location.search + window.location.hash);
}
