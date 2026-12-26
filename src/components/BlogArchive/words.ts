import { translate } from '@docusaurus/Translate';

/**
 * The blog archive's title and description, read by the archive page (`src/theme/BlogArchivePage`) and by its card
 * on `/sitemap`, so both name the page the same way.
 *
 * The ids are ours: under the theme's own ids `write-translations` keeps the theme's one word, "Archive".
 *
 * @returns the page's words
 */
export function archiveWords() {
  return {
    title: translate({
      id: 'docs.blog.archive.title',
      message: 'ZTools blog archive, every post by year',
      description: 'The page & hero title of the blog archive page',
    }),
    description: translate({
      id: 'docs.blog.archive.description',
      message:
        'Every post on the ZTools documentation blog by year, newest first: release notes, tool spotlights and the dev journal, each linked with the day it went out.',
      description: 'The page & hero description of the blog archive page',
    }),
    link: translate({ id: 'docs.blog.archive.link', message: 'Every post by year' }),
  };
}
