import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {CURRENT_SURFACE, PLATFORMS} from '@site/src/data/platforms';
import {wordsOf} from '@site/src/components/words';
import texts from '@words/apps';
import styles from './apps.module.css';

const word = wordsOf(texts);

/** `/apps` — "Get {Product}": every released surface, from `src/data/platforms.ts`. */
export default function Apps(): ReactNode {
  return (
    <Layout title={word('title')} description={word('description')}>
      <main className="container margin-vert--xl">
        <Heading as="h1">{word('title')}</Heading>
        <p className={styles.lead}>{word('lead')}</p>
        <div className={styles.grid}>
          {PLATFORMS.map((platform) => {
            const current = platform.id === CURRENT_SURFACE;
            return (
              <article key={platform.id} className={styles.card}>
                <span className={styles.kicker}>{word(`${platform.id}.name`)}</span>
                <Heading as="h2" className={styles.title}>{word(`${platform.id}.title`)}</Heading>
                <p>{word(`${platform.id}.text`)}</p>
                {current
                  ? <span className={styles.here}>{word('here')}</span>
                  : <Link className={platform.primary ? 'button button--primary' : 'button button--secondary'} href={platform.href}>{word(`${platform.id}.cta`)}</Link>}
              </article>
            );
          })}
        </div>
      </main>
    </Layout>
  );
}
