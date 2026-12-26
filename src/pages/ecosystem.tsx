import React, {useEffect, useState, type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useHistory, useLocation} from '@docusaurus/router';
import {Logo, Visit} from '@site/src/components/Ecosystem';
import {OWNER_PERSON, PRODUCTS, type EcosystemProduct} from '@site/src/components/Ecosystem/data';
import {cardLine, copy, platformNames, productNode} from '@site/src/components/Ecosystem/words';
import styles from '@site/src/components/Ecosystem/styles.module.css';

const VIEWS = ['grid', 'list', 'table'] as const;
type View = (typeof VIEWS)[number];

function Actions({product}: {product: EcosystemProduct}): ReactNode {
  return (
    <div className={styles.actions}>
      <Visit product={product} className={styles.primary} />
      <Link className={styles.quiet} to={`/ecosystem/${product.id}`} aria-label={copy('detailsLabel', {name: product.name})}>{copy('details')}</Link>
    </div>
  );
}

/** `/ecosystem` on the docs site (dummy `ecosystem.html`): every product, the main ones first, in this site's own words. */
export default function Ecosystem(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const location = useLocation();
  const history = useHistory();
  // The prerendered HTML is the grid; the URL's view applies after hydration, so server and client agree first.
  const [view, setViewState] = useState<View>('grid');
  useEffect(() => {
    const requested = new URLSearchParams(location.search).get('view');
    setViewState((VIEWS as readonly string[]).includes(requested ?? '') ? (requested as View) : 'grid');
  }, [location.search]);
  const setView = (next: View) => history.replace({search: next === 'grid' ? '' : `?view=${next}`});
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: copy('page.title'),
    url: `${siteConfig.url}${siteConfig.baseUrl}ecosystem/`,
    author: OWNER_PERSON,
    mainEntity: {'@type': 'ItemList', numberOfItems: PRODUCTS.length, itemListElement: PRODUCTS.map((p, i) => ({'@type': 'ListItem', position: i + 1, item: productNode(p)}))},
  };
  return (
    <Layout title={copy('page.seoTitle')} description={copy('page.seoDescription')}>
      <Head>
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Head>
      <main className={`container ${styles.page}`}>
        <Heading as="h1">{copy('page.title')}</Heading>
        <p className={styles.lead}>{copy('page.lead', {count: PRODUCTS.length})}</p>
        <div className={styles.bar}>
          <div className={styles.views} role="group" aria-label={copy('page.view')}>
            {VIEWS.map((option) => (
              <button key={option} type="button" aria-pressed={view === option} onClick={() => setView(option)}>{copy(`page.${option}`)}</button>
            ))}
          </div>
          <Link to="/about-developer">{copy('page.who')} <span className="flip-rtl">→</span></Link>
        </div>
        {view === 'grid' && (
          <div className={styles.grid}>
            {PRODUCTS.map((p) => (
              <article key={p.id} className={styles.item}>
                <Logo product={p} />
                <Heading as="h2">{p.name}</Heading>
                <div className={styles.tags}>{platformNames(p).map((t) => <span key={t}>{t}</span>)}</div>
                <p>{cardLine(p)}</p>
                <Actions product={p} />
              </article>
            ))}
          </div>
        )}
        {view === 'list' && (
          <div className={styles.list}>
            {PRODUCTS.map((p) => (
              <article key={p.id} className={styles.row}>
                <Logo product={p} />
                <div><Heading as="h2">{p.name}</Heading><p>{cardLine(p)}</p><div className={styles.tags}>{platformNames(p).map((t) => <span key={t}>{t}</span>)}</div></div>
                <Actions product={p} />
              </article>
            ))}
          </div>
        )}
        {view === 'table' && (
          <div className={styles.tableWrap}>
            <table>
              <caption className="sr-only">{copy('page.title')}</caption>
              <thead><tr><th scope="col">{copy('page.colProduct')}</th><th scope="col">{copy('page.colFor')}</th><th scope="col">{copy('page.colWhere')}</th><th scope="col">{copy('page.colLinks')}</th></tr></thead>
              <tbody>
                {PRODUCTS.map((p) => (
                  <tr key={p.id}><th scope="row">{p.name}</th><td>{cardLine(p)}</td><td>{platformNames(p).join(', ')}</td><td><Actions product={p} /></td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </Layout>
  );
}
