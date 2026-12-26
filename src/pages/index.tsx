import React from 'react';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import {OTHER_PLATFORMS, PRIMARY_PLATFORM} from '@site/src/data/platforms';
import {TOOL_COUNT} from '@site/src/components/Ecosystem/data';
import {HOME_INTRO, HOME_QUESTIONS, HOME_UPDATED, POPULAR_GUIDES, START_STEPS} from '@site/src/data/home';
import {ACCOUNT_SECTIONS, HELP_SECTIONS, IDEA_SECTIONS, SETUP_SECTIONS} from '@site/src/data/homeGuide';
import GuideSection, {home} from '@site/src/components/HomeGuide';
import {useFormats} from '@site/src/components/formats';
import {wordsOf} from '@site/src/components/words';
import apps from '@words/apps';
import styles from './index.module.css';

const app = wordsOf(apps);

const APP_URL = PRIMARY_PLATFORM.href;

/** The questions on the page as FAQPage data, from the same words. */
const FAQ_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  dateModified: HOME_UPDATED,
  mainEntity: HOME_QUESTIONS.map(({key}) => ({'@type': 'Question', name: home(`questions.${key}.question`), acceptedAnswer: {'@type': 'Answer', text: home(`questions.${key}.answer`)}})),
};

/**
 * The docs home: what ZTools is, where to start, setting it up, a first task, how a tool page reads, the guides people
 * open most, the ideas and plans behind it, a troubleshooting map, a glossary, a map of the docs, and the questions.
 */
export default function Home(): React.ReactElement {
  const {date} = useFormats();
  return (
    <Layout title={home('meta.title')} description={home('meta.description')}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(FAQ_JSON_LD)}</script>
      </Head>
      <main className={styles.shell}>
        <section className={styles.hero}>
          <div className={styles.heroInner}>
            <p className={styles.eyebrow}>{home('eyebrow')}</p>
            <h1 className={styles.title}>
              {home('heading', {product: <span className={styles.titleAccent}>ZTools</span>})}
            </h1>
            <div className={styles.intro}>
              {HOME_INTRO.map((key) => <p key={key}>{home(`intro.${key}`, {count: TOOL_COUNT})}</p>)}
            </div>
            <div className={styles.actions}>
              <Link to="/docs/tools" className={styles.btnPrimary}>{home('action.browse')}</Link>
              <a href={APP_URL} className={styles.btnGhost} target="_blank" rel="noopener">{home('action.open')}</a>
              <a href={`${APP_URL}/growth/pricing`} className={styles.btnGhost} target="_blank" rel="noopener">{home('action.plans')}</a>
            </div>
            <p className={styles.also}>
              <span>{home('also.lead')}</span>
              {OTHER_PLATFORMS.filter((platform) => !platform.primary).map((platform) => (
                <Link key={platform.id} href={platform.href}>{app(`${platform.id}.name`)}</Link>
              ))}
              <Link to="/apps">{home('also.all')} <span className="flip-rtl">→</span></Link>
            </p>
          </div>
        </section>

        <section className={styles.section} aria-labelledby="start-here">
          <h2 id="start-here" className={styles.sectionTitle}>{home('start.heading')}</h2>
          <ol className={styles.steps}>
            {START_STEPS.map((step) => (
              <li key={step.to}>
                <Link to={step.to}>{home(`start.${step.key}.title`)}</Link>
                <p>{home(`start.${step.key}.text`)}</p>
              </li>
            ))}
          </ol>
        </section>

        {SETUP_SECTIONS.map((section) => <GuideSection key={section.id} section={section} />)}

        <section className={styles.section} aria-labelledby="popular-guides">
          <h2 id="popular-guides" className={styles.sectionTitle}>{home('popular.heading')}</h2>
          <ul className={styles.guides}>
            {POPULAR_GUIDES.map((guide) => (
              <li key={guide.to}>
                <Link to={guide.to}>{home(`popular.${guide.key}.title`)}</Link>
                <p>{home(`popular.${guide.key}.text`)}</p>
              </li>
            ))}
          </ul>
          <p className={styles.moreLink}><Link to="/docs/guides">{home('popular.all')}</Link> · <Link to="/docs/compare">{home('popular.compare')}</Link> · <Link to="/docs/developers">{home('popular.developers')}</Link></p>
        </section>

        {[...IDEA_SECTIONS, ...ACCOUNT_SECTIONS, ...HELP_SECTIONS].map((section) => <GuideSection key={section.id} section={section} />)}

        <section className={styles.section} aria-labelledby="questions">
          <h2 id="questions" className={styles.sectionTitle}>{home('questions.heading')}</h2>
          <div className={styles.questions}>
            {HOME_QUESTIONS.map(({key, to}) => (
              <div key={key}>
                <h3>{home(`questions.${key}.question`)}</h3>
                <p>{home(`questions.${key}.answer`)} {home('questions.more', {link: <Link to={to}>{home(`questions.${key}.link`)}</Link>})}</p>
              </div>
            ))}
          </div>
          <p className={styles.updated}>
            {home('updated', {date: <time dateTime={HOME_UPDATED}>{date(HOME_UPDATED)}</time>})}
          </p>
        </section>
      </main>
    </Layout>
  );
}
