/**
 * The announcement bar's line. The theme prints the config's HTML as it is, so neither its words nor its link could
 * follow the language; here they do.
 */
import React, {type ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import type {Props} from '@theme/AnnouncementBar/Content';
import styles from './styles.module.css';

export default function AnnouncementBarContent(props: Props): ReactNode {
  return (
    <div {...props} className={clsx(styles.content, props.className)}>
      <Translate
        id="docs.announcement"
        description="The bar at the top of every page"
        values={{link: <Link to="/docs/tools"><Translate id="docs.announcement.link" description="The link inside the bar at the top of every page">Browse tools</Translate> <span className="flip-rtl">→</span></Link>}}
      >
        {'Find the tool for your next task. {link}'}
      </Translate>
    </div>
  );
}
