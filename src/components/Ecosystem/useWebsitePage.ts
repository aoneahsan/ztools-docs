import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {WEB_ORIGIN} from './data';

/**
 * Who owns a page that repeats the website's words. In a language the website has, that is the website's page, and ours
 * names it as canonical (`shared`). In any other language only ours exists, so it stands for itself.
 *
 * @param route - the page's path on both sites, such as `/about-developer`
 */
export function useWebsitePage(route: string): {url: string; shared: boolean} {
  const prefix = useDocusaurusContext().siteConfig.customFields?.websitePrefix;
  const own = useBaseUrl(`${route}/`, {absolute: true});
  return typeof prefix === 'string' ? {url: `${WEB_ORIGIN}${prefix}${route}`, shared: true} : {url: own, shared: false};
}
