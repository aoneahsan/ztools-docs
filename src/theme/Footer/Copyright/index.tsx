/** The footer's last line: the language button first, then the credit with this build's year. */
import React, {type ReactNode} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import type {Props} from '@theme/Footer/Copyright';
import LanguageSwitch from '@site/src/components/LanguageSwitch';
import styles from './styles.module.css';

export default function FooterCopyright({copyright}: Props): ReactNode {
  const year = String(useDocusaurusContext().siteConfig.customFields?.buildYear);
  return (
    <div className={styles.line}>
      <LanguageSwitch look="named" />
      <div className="footer__copyright">{copyright.replace('{year}', year)}</div>
    </div>
  );
}
