import { translate } from '@docusaurus/Translate';

/**
 * The feed page's words: the fleet's docs pattern (Rent Party, 2026-10-12, ported from LifeWell), in plain US
 * English. Each goes through Docusaurus's `translate`, so a second locale needs a translation file and no edit here. "Published
 * {published_date}" lives in the page itself, because its date is a `<time>` element. The sitemap page reads the title
 * and meta description for the feed's own card.
 *
 * @returns the page's words
 */
export function feedWords() {
  return {
    title: translate({ id: 'docs.feed.title', message: 'Feed' }),
    metaTitle: translate({ id: 'docs.feed.meta.title', message: 'ZTools blog feed: every post, with RSS and Atom' }),
    metaDescription: translate({
      id: 'docs.feed.meta.description',
      message:
        'Every post on the ZTools docs blog, newest first, with RSS and Atom links for your feed reader: release notes, tool spotlights and the dev journal, each dated.',
    }),
    intro: translate({ id: 'docs.feed.intro', message: 'Every post on the ZTools blog, newest first.' }),
    rssHeading: translate({ id: 'docs.feed.rss.heading', message: 'Follow by RSS' }),
    rssBody: translate({
      id: 'docs.feed.rss.body',
      message:
        'RSS is a plain list of new posts that a feed reader checks for you. Copy the link below into yours, and new posts appear there by themselves.',
    }),
    rssLinkLabel: translate({ id: 'docs.feed.rss.link_label', message: 'RSS link' }),
    copy: translate({ id: 'docs.feed.copy', message: 'Copy link' }),
    copied: translate({ id: 'docs.feed.copied', message: 'Copied' }),
    copyFailed: translate({
      id: 'docs.feed.copy_failed',
      message: 'The link could not be copied. Select it and copy it yourself.',
    }),
    atomLabel: translate({ id: 'docs.feed.atom.label', message: 'Atom feed' }),
    atomHint: translate({ id: 'docs.feed.atom.hint', message: 'The same posts in Atom.' }),
    read: translate({ id: 'docs.feed.item.read', message: 'Read the post' }),
    emptyTitle: translate({ id: 'docs.feed.empty.title', message: 'No posts yet' }),
    emptyBody: translate({
      id: 'docs.feed.empty.body',
      message: 'The first one appears here, and in your feed reader, when it is published.',
    }),
  };
}
