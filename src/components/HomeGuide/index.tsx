/**
 * One section of the long docs home (projects-finalization-record#4): its heading and blocks from
 * `src/data/homeGuideSetup.ts` / `homeGuideReference.ts`, in the home's own section style. Prices come from the
 * vendored copy of the app's price list (`src/data/plans.json`) with the day it was read; the tool count from the
 * app's registry. Our own sites open in a new tab and stay followed (the link law).
 */
import React from 'react';
import Link from '@docusaurus/Link';
import {TOOL_COUNT, formatDate} from '@site/src/components/Ecosystem/data';
import plans from '@site/src/data/plans.json';
import {parseInline, type GuideBlock, type GuideSection} from '@site/src/data/homeGuideTypes';
import styles from '@site/src/pages/index.module.css';

function Inline({text}: {text: string}): React.ReactElement {
  return (
    <>
      {parseInline(text, TOOL_COUNT).map((part, index) => {
        if (part.kind === 'text') return <React.Fragment key={index}>{part.text}</React.Fragment>;
        if (part.href.startsWith('https://')) return <a key={index} href={part.href} target="_blank" rel="noopener">{part.label}</a>;
        return <Link key={index} to={part.href}>{part.label}</Link>;
      })}
    </>
  );
}

const usd = (price: string): string => new Intl.NumberFormat('en-US', {style: 'currency', currency: plans.currency}).format(Number(price));

function Block({block}: {block: GuideBlock}): React.ReactElement {
  switch (block.kind) {
    case 'p':
      return <p className={styles.guideText}><Inline text={block.text} /></p>;
    case 'steps':
      return (
        <ol className={styles.guideSteps}>
          {block.items.map((step) => (
            <li key={step.title}>
              <h3>{step.title}</h3>
              <p><Inline text={step.text} /></p>
            </li>
          ))}
        </ol>
      );
    case 'cards':
      return (
        <div className={styles.guideCards}>
          {block.items.map((card) => (
            <div key={card.title}>
              <h3>{card.title}</h3>
              <p><Inline text={card.text} /></p>
            </div>
          ))}
        </div>
      );
    case 'terms':
      return (
        <dl className={styles.guideTerms}>
          {block.items.map((term) => (
            <div key={term.title}>
              <dt><Inline text={term.title} /></dt>
              <dd><Inline text={term.text} /></dd>
            </div>
          ))}
        </dl>
      );
    case 'plans':
      return (
        <>
          <ul className={styles.guidePlans}>
            {plans.offers.map((offer) => <li key={offer.name}><strong>{offer.name}</strong>: {usd(offer.price)}</li>)}
          </ul>
          <p className={styles.guideText}>
            Prices in US dollars, as <a href={plans.source} target="_blank" rel="noopener">the ZTools price list</a> stated them on{' '}
            <time dateTime={plans.checked}>{formatDate(plans.checked)}</time>.
          </p>
        </>
      );
  }
}

/** A docs home section: an `<h2>` with its anchor, then its blocks. */
export default function GuideSection({section}: {section: GuideSection}): React.ReactElement {
  return (
    <section className={styles.section} aria-labelledby={section.id}>
      <h2 id={section.id} className={styles.sectionTitle}>{section.title}</h2>
      {section.blocks.map((block, index) => <Block key={index} block={block} />)}
    </section>
  );
}
