import React from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {OTHER_PLATFORMS, PRIMARY_PLATFORM} from '@site/src/data/platforms';
import {TOOL_COUNT, formatDate} from '@site/src/components/Ecosystem/data';
import {HOME_DESCRIPTION, HOME_INTRO, HOME_QUESTIONS, HOME_TITLE, HOME_UPDATED, POPULAR_GUIDES, START_STEPS} from '@site/src/data/home';
import {SETUP_SECTIONS} from '@site/src/data/homeGuideSetup';
import {HELP_SECTIONS, IDEA_SECTIONS} from '@site/src/data/homeGuideReference';
import {ACCOUNT_SECTIONS} from '@site/src/data/homeGuideAccount';
import GuideSection from '@site/src/components/HomeGuide';
import styles from './index.module.css';

const APP_URL = PRIMARY_PLATFORM.href;

/** The questions on the page as FAQPage data, from the same strings. */
const FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  dateModified: HOME_UPDATED,
  mainEntity: HOME_QUESTIONS.map(({question, answer}) => ({'@type': 'Question', name: question, acceptedAnswer: {'@type': 'Answer', text: answer}})),
};

/**
 * The docs home: what ZTools is, where to start, setting it up, a first task, how a tool page reads, the guides people
 * open most, the ideas and plans behind it, a troubleshooting map, a glossary, a map of the docs, and the questions.
 */
export default function Home(): React.ReactElement {
  return (
    <Layout title={HOME_TITLE} description={HOME_DESCRIPTION}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(FAQ_JSON_LD)}</script>
      </Head>
      <main className={styles.shell}>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <p className={styles.eyebrow}>ZTools docs</p>
            <h1 className={styles.title}>
              How to use <span className={styles.titleAccent}>ZTools</span>
            </h1>
            <div className={styles.intro}>
              {HOME_INTRO.map((paragraph) => <p key={paragraph}>{paragraph.replace('{count}', String(TOOL_COUNT))}</p>)}
            </div>
            <div className={styles.actions}>
              <Link to="/docs/tools" className={styles.btnPrimary}>Browse the tools</Link>
              <a href={APP_URL} className={styles.btnGhost} target="_blank" rel="noopener">Open ZTools</a>
              <a href={`${APP_URL}/growth/pricing`} className={styles.btnGhost} target="_blank" rel="noopener">See the plans</a>
            </div>
            <p className={styles.also}>
              <span>Also on</span>
              {OTHER_PLATFORMS.filter((platform) => !platform.primary).map((platform) => (
                <Link key={platform.id} href={platform.href}>{platform.name}</Link>
              ))}
              <Link to="/apps">All apps →</Link>
            </p>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="start-here">
          <h2 id="start-here" className={styles.sectionTitle}>Start here</h2>
          <ol className={styles.steps}>
            {START_STEPS.map((step) => (
              <li key={step.to}>
                <Link to={step.to}>{step.title}</Link>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {SETUP_SECTIONS.map((section) => <GuideSection key={section.id} section={section} />)}

        <section className={styles.section} aria-labelledby="popular-guides">
          <h2 id="popular-guides" className={styles.sectionTitle}>Popular guides</h2>
          <ul className={styles.guides}>
            {POPULAR_GUIDES.map((guide) => (
              <li key={guide.to}>
                <Link to={guide.to}>{guide.title}</Link>
                <p>{guide.text}</p>
              </li>
            ))}
          </ul>
          <p className={styles.moreLink}><Link to="/docs/guides">All guides</Link> · <Link to="/docs/compare">ZTools beside other tool sites</Link> · <Link to="/docs/developers">For developers</Link></p>
        </section>

        {[...IDEA_SECTIONS, ...ACCOUNT_SECTIONS, ...HELP_SECTIONS].map((section) => <GuideSection key={section.id} section={section} />)}

        <section className={styles.section} aria-labelledby="questions">
          <h2 id="questions" className={styles.sectionTitle}>Questions</h2>
          <div className={styles.questions}>
            {HOME_QUESTIONS.map(({question, answer, link}) => (
              <div key={question}>
                <h3>{question}</h3>
                <p>{answer}{link && <> <Link to={link.to}>{link.title}</Link>.</>}</p>
              </div>
            ))}
          </div>
          <p className={styles.updated}>
            Written by the ZTools team. Last updated <time dateTime={HOME_UPDATED}>{formatDate(HOME_UPDATED)}</time>.
          </p>
        </section>
      </main>
    </Layout>
  );
}
