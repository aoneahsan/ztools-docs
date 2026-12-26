import React from 'react';
import Translate, {translate} from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './styles.module.css';

type ToolKind = 'browser' | 'paid' | 'server';

interface ToolCTAProps {
  /** The tool's English address in the app: its route, never its id. The page's own language is added here. */
  href: string;
  toolName: string;
  kind?: ToolKind;
}

/** One whole sentence per kind of tool, so each language can order it its own way. */
function Lead({kind, tool}: {kind: ToolKind; tool: React.ReactNode}): React.ReactElement {
  switch (kind) {
    case 'browser':
      return <Translate id="docs.tool.open.browser" description="The box on a tool page, for a tool that runs in the browser" values={{tool}}>{'Open {tool} in ZTools.'}</Translate>;
    case 'paid':
      return <Translate id="docs.tool.open.paid" description="The box on a tool page, for a Growth Suite tool" values={{tool}}>{'Open {tool} in Growth Suite. Sign-in required.'}</Translate>;
    case 'server':
      return <Translate id="docs.tool.open.server" description="The box on a tool page, for a tool that may use a server" values={{tool}}>{'Open {tool} in ZTools. This tool may process input on a server.'}</Translate>;
  }
}

export default function ToolCTA({href, toolName, kind = 'browser'}: ToolCTAProps): React.ReactElement {
  const {siteConfig: {customFields}} = useDocusaurusContext();
  const {origin, pathname} = new URL(href);
  return (
    <aside className={styles.cta} aria-label={translate({id: 'docs.tool.open.label', message: 'Open {tool}', description: 'The name of the box on a tool page, read aloud'}, {tool: toolName})}>
      <div className={styles.body}>
        <p className={styles.kicker}><Translate id="docs.tool.open.kicker" description="The small line above the sentence in the box on a tool page">Try it now</Translate></p>
        <p className={styles.lead}>
          <Lead kind={kind} tool={<strong>{toolName}</strong>} />
        </p>
      </div>
      <a className={styles.button} href={`${origin}${customFields?.websitePrefix ?? ''}${pathname}`} target="_blank" rel="noopener">
        <Translate id="docs.tool.open.button" description="The button in the box on a tool page">Open ZTools</Translate>&nbsp;<span aria-hidden>↗</span>
      </a>
    </aside>
  );
}
