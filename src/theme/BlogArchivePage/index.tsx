/**
 * Ejected from `@docusaurus/theme-classic` for three reasons, all search ones: the theme's year headings are `<h3>`
 * straight under the page's `<h1>` (a skipped level), its title and description are the one word "Archive", and the
 * page names nothing about ZTools. The edits against the theme's source: `Heading as="h2"`, the words from
 * `archiveWords()`, and the closing line linking the blog and the feed. Everything else is the theme's code.
 *
 * This is forked theme code. Re-check it against
 * `node_modules/@docusaurus/theme-classic/src/theme/BlogArchivePage/index.tsx` on every Docusaurus upgrade.
 */
import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import {PageMetadata} from '@docusaurus/theme-common';
import {useDateTimeFormat} from '@docusaurus/theme-common/internal';
import Layout from '@theme/Layout';
import type {ArchiveBlogPost, Props} from '@theme/BlogArchivePage';
import Heading from '@theme/Heading';
import {archiveWords} from '@site/src/components/BlogArchive/words';

type YearProp = {
  year: string;
  posts: ArchiveBlogPost[];
};

function Year({year, posts}: YearProp) {
  const dateTimeFormat = useDateTimeFormat({day: 'numeric', month: 'long', timeZone: 'UTC'});
  const formatDate = (lastUpdated: string) => dateTimeFormat.format(new Date(lastUpdated));
  return (
    <>
      <Heading as="h2" id={year}>
        {year}
      </Heading>
      <ul>
        {posts.map((post) => (
          <li key={post.metadata.date}>
            <Link to={post.metadata.permalink}>
              {formatDate(post.metadata.date)} - {post.metadata.title}
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

function YearsSection({years}: {years: YearProp[]}) {
  return (
    <section className="margin-vert--lg">
      <div className="container">
        <div className="row">
          {years.map((_props, idx) => (
            <div key={idx} className="col col--4 margin-vert--lg">
              <Year {..._props} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function listPostsByYears(blogPosts: readonly ArchiveBlogPost[]): YearProp[] {
  const postsByYear = blogPosts.reduce((posts, post) => {
    const year = post.metadata.date.split('-')[0]!;
    const yearPosts = posts.get(year) ?? [];
    return posts.set(year, [post, ...yearPosts]);
  }, new Map<string, ArchiveBlogPost[]>());
  return Array.from(postsByYear, ([year, posts]) => ({year, posts}));
}

export default function BlogArchive({archive}: Props): ReactNode {
  const {title, description} = archiveWords();
  const years = listPostsByYears(archive.blogPosts);
  return (
    <>
      <PageMetadata title={title} description={description} />
      <Layout>
        <header className="hero hero--primary">
          <div className="container">
            <Heading as="h1" className="hero__title">
              {title}
            </Heading>
            <p className="hero__subtitle">{description}</p>
          </div>
        </header>
        <main>
          {years.length > 0 && <YearsSection years={years} />}
          <div className="container margin-bottom--lg">
            <p>
              <Link to="/blog"><Translate id="docs.blog.archive.blog">The blog</Translate></Link> · <Link to="/feed"><Translate id="docs.blog.archive.feed">The feed</Translate></Link> · <Link to="/docs/changelog"><Translate id="docs.blog.archive.changelog">The changelog</Translate></Link>
            </p>
          </div>
        </main>
      </Layout>
    </>
  );
}
