import React, {type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {JOURNEY_DATES, OWNER_PERSON, OWN_REL, TOOL_COUNT, WEB_ORIGIN} from '@site/src/components/Ecosystem/data';
import {copy} from '@site/src/components/Ecosystem/words';
import {useWebsitePage} from '@site/src/components/Ecosystem/useWebsitePage';
import {useFormats} from '@site/src/components/formats';
import {wordsOf} from '@site/src/components/words';
import texts from '@words/about';
import styles from '@site/src/components/Ecosystem/styles.module.css';

const about = wordsOf(texts);

/** A followed link to one of the owner's places, in a new tab. */
function Own({href, children, className}: {href: string; children: ReactNode; className?: string}): ReactNode {
  return (
    <a className={className} href={href} target="_blank" rel={OWN_REL}>
      {children} <span aria-hidden="true">↗</span><span className="sr-only"> {copy('newTab')}</span>
    </a>
  );
}

/** `/about-developer` on the docs site (dummy `about-developer.html`): the website's words. */
export default function AboutDeveloper(): ReactNode {
  const {date} = useFormats();
  const page = useWebsitePage('/about-developer');
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: about('seoTitle'),
    description: about('seoDescription', {toolCount: TOOL_COUNT}),
    url: page.url,
    about: {'@type': 'SoftwareApplication', name: 'ZTools', url: WEB_ORIGIN},
    mainEntity: OWNER_PERSON,
  };
  return (
    <Layout title={about('seoTitle')} description={about('seoDescription', {toolCount: TOOL_COUNT})}>
      <Head>
        {page.shared && <link rel="canonical" href={page.url} />}
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Head>
      <main className={`container ${styles.page}`}>
        <p>{about('eyebrow')}</p>
        <Heading as="h1">{about('title')}</Heading>
        <p className={styles.lead}>{about('lead', {toolCount: TOOL_COUNT})}</p>
        <div className={styles.actions}>
          <Own href="https://aoneahsan.com" className={styles.primary}>{about('portfolio')}</Own>
          <Own href="https://zaions.com" className={styles.quiet}>{about('zaions')}</Own>
        </div>

        <Heading as="h2" className="margin-top--xl">{about('ideaTitle')}</Heading>
        <p className={styles.lead}>{about('ideaBody')}</p>
        <blockquote className={styles.quote}>
          <p>{about('quote')}</p>
          <p>{about('quoteBy', {date: date('2026-11-07')})}</p>
        </blockquote>

        <Heading as="h2" className="margin-top--xl">{about('journeyTitle')}</Heading>
        <ol className={styles.journey}>
          {JOURNEY_DATES.map((day) => (
            <li key={day}><time dateTime={day}>{date(day)}</time><p>{about(`j.${day}`)}</p></li>
          ))}
        </ol>

        <Heading as="h2" className="margin-top--xl">{about('builtTitle')}</Heading>
        <ul>{['built1', 'built2', 'built3', 'built4'].map((key) => <li key={key}>{about(key)}</li>)}</ul>

        <Heading as="h2" className="margin-top--xl">{about('moreTitle')}</Heading>
        <ul>
          <li><Link to="/ecosystem">{about('moreProducts')}</Link></li>
          <li><Own href="https://aoneahsan.com/projects">{about('moreProjects')}</Own></li>
          <li><Own href="https://zaions.com">{about('moreZaions')}</Own></li>
          <li><Own href="https://github.com/aoneahsan">{about('moreGithub')}</Own></li>
          <li><Own href="https://www.linkedin.com/in/aoneahsan">{about('moreLinkedin')}</Own></li>
        </ul>

        <Heading as="h2" className="margin-top--xl">{about('contactTitle')}</Heading>
        <p>{about('contactBody')}</p>
        <div className={styles.actions}>
          <a className={styles.primary} href={`${WEB_ORIGIN}/contact`}>{about('contact')}</a>
          <a className={styles.quiet} href={`${WEB_ORIGIN}/support`}>{about('support')}</a>
        </div>
      </main>
    </Layout>
  );
}
