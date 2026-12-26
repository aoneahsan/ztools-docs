import {translate} from '@docusaurus/Translate';

/** The site's own name, in full and in the two shorter forms a long page title leaves room for. */
export function siteNames() {
  return {
    full: translate({id: 'docs.site.name', message: 'ZTools Documentation', description: 'The site name after a page title'}),
    short: translate({id: 'docs.site.name.short', message: 'ZTools Docs', description: 'The site name after a long page title'}),
    shortest: translate({id: 'docs.site.name.shortest', message: 'Docs', description: 'The site name after a very long page title'}),
  };
}

/** What the picture on a shared link says to someone who cannot see it. */
export function shareImageText(): string {
  return translate({id: 'docs.site.share_image', message: 'ZTools Docs: useful digital tools in one place.', description: 'The description of the picture shown when a page is shared'});
}
