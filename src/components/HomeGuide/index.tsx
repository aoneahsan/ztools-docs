/**
 * One section of the long docs home (projects-finalization-record#4): its heading and blocks from
 * `src/data/homeGuide.ts`, its words from the home's file, in the home's own section style. Prices come from the
 * vendored copy of the app's price list (`src/data/plans.json`) with the day it was read; the tool count from the
 * app's registry. Our own sites open in a new tab and stay followed (the link law).
 */
import React from 'react';
import Link from '@docusaurus/Link';
import {TOOL_COUNT} from '@site/src/components/Ecosystem/data';
import {useFormats} from '@site/src/components/formats';
import {wordsOf} from '@site/src/components/words';
import plans from '@site/src/data/plans.json';
import {parseInline, type GuideBlock, type GuideSection} from '@site/src/data/homeGuideTypes';
import texts from '@words/home';
import styles from '@site/src/pages/index.module.css';

/** The docs home's words, for its page and its sections. */
export const home = wordsOf(texts);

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

/** The plan's words are under its English name in lower case: "ZTools Pro, monthly" is `plan.ztools-pro-monthly`. */
const planKey = (name: string): string => `plan.${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

function Plans(): React.ReactElement {
  const {date, money} = useFormats();
  return (
    <>
      <ul className={styles.guidePlans}>
        {plans.offers.map((offer) => <li key={offer.name}>{home('plan.line', {plan: <strong>{home(planKey(offer.name))}</strong>, price: money(Number(offer.price), plans.currency)})}</li>)}
      </ul>
      <p className={styles.guideText}>
        {home('plan.source', {
          source: <a href={plans.source} target="_blank" rel="noopener">{home('plan.source.link')}</a>,
          date: <time dateTime={plans.checked}>{date(plans.checked)}</time>,
        })}
      </p>
    </>
  );
}

function Block({block, section}: {block: GuideBlock; section: string}): React.ReactElement {
  const title = (item: string): string => home(`${section}.${item}.title`);
  const text = (item: string): string => home(`${section}.${item}.text`);
  switch (block.kind) {
    case 'p':
      return <p className={styles.guideText}><Inline text={home(`${section}.${block.key}`)} /></p>;
    case 'steps':
      return (
        <ol className={styles.guideSteps}>
          {block.items.map((step) => (
            <li key={step}>
              <h3>{title(step)}</h3>
              <p><Inline text={text(step)} /></p>
            </li>
          ))}
        </ol>
      );
    case 'cards':
      return (
        <div className={styles.guideCards}>
          {block.items.map((card) => (
            <div key={card}>
              <h3>{title(card)}</h3>
              <p><Inline text={text(card)} /></p>
            </div>
          ))}
        </div>
      );
    case 'terms':
      return (
        <dl className={styles.guideTerms}>
          {block.items.map((term) => (
            <div key={term}>
              <dt><Inline text={title(term)} /></dt>
              <dd><Inline text={text(term)} /></dd>
            </div>
          ))}
        </dl>
      );
    case 'plans':
      return <Plans />;
  }
}

/** A docs home section: an `<h2>` with its anchor, then its blocks. */
export default function GuideSection({section}: {section: GuideSection}): React.ReactElement {
  return (
    <section className={styles.section} aria-labelledby={section.id}>
      <h2 id={section.id} className={styles.sectionTitle}>{home(`${section.id}.heading`)}</h2>
      {section.blocks.map((block, index) => <Block key={index} block={block} section={section.id} />)}
    </section>
  );
}
