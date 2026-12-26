/**
 * `/ecosystem/<id>` on the docs site (dummy `ecosystem-detail.html`). `plugins/ecosystem-pages.ts` adds one route per
 * product and hands it the product's row; the words are the website's (`useWebsitePage` says whose address is canonical).
 */
import React, {type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import {Logo, Visit} from '@site/src/components/Ecosystem';
import {WEB_ORIGIN, type EcosystemProduct} from '@site/src/components/Ecosystem/data';
import {copy, platformNames, productNode} from '@site/src/components/Ecosystem/words';
import {useWebsitePage} from '@site/src/components/Ecosystem/useWebsitePage';
import {wordsOf} from '@site/src/components/words';
import texts from '@words/products';
import styles from '@site/src/components/Ecosystem/styles.module.css';

/** The website's words about each product: `<id>.title`, `.intro`, `.question1`, `.answer1`, and the search-result lines. */
const detail = wordsOf(texts);

export default function EcosystemDetail({product}: {product: EcosystemProduct}): ReactNode {
  const page = useWebsitePage(`/ecosystem/${product.id}`);
  const list = useWebsitePage('/ecosystem');
  const word = (key: string): string => detail(`${product.id}.${key}`);
  const jsonLd = [
    {'@context': 'https://schema.org', ...productNode(product)},
    {'@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'ZTools', item: WEB_ORIGIN},
      {'@type': 'ListItem', position: 2, name: copy('page.title'), item: list.url},
      {'@type': 'ListItem', position: 3, name: product.name, item: page.url},
    ]},
  ];
  return (
    <Layout title={word('metaTitle')} description={word('metaDescription')}>
      <Head>
        {page.shared && <link rel="canonical" href={page.url} />}
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Head>
      <main className={`container ${styles.page}`}>
        <nav aria-label={copy('detail.breadcrumb')}>
          <Link to="/"><Translate id="docs.home.link" description="The link to the docs home in the row of links above a page">ZTools docs</Translate></Link> / <Link to="/ecosystem">{copy('page.title')}</Link> / <span aria-current="page">{product.name}</span>
        </nav>
        <div className={styles.detailHead}>
          <Logo product={product} eager />
          <div><p>{copy('detail.eyebrow')}</p><Heading as="h1">{word('title')}</Heading></div>
        </div>
        <p className={styles.lead}>{word('intro')}</p>
        <div className={styles.tags}>{platformNames(product).map((t) => <span key={t}>{t}</span>)}</div>
        <div className={styles.actions} style={{marginBlockStart: '1.5rem'}}>
          <Visit product={product} className={styles.primary} />
          <Link className={styles.quiet} to="/ecosystem">{copy('detail.all')}</Link>
        </div>
        <div className={styles.qa}>
          {Array.from({length: product.questions}, (_, index) => index + 1).map((n) => (
            <section key={n}><Heading as="h2">{word(`question${n}`)}</Heading><p>{word(`answer${n}`)}</p></section>
          ))}
        </div>
      </main>
    </Layout>
  );
}
