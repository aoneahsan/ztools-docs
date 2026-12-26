/**
 * The language switch, as in the ZTools app: a globe in the navbar, and a button with the language's own name first on the
 * footer's last line. Both open the same list. A site with one language shows neither.
 */
import React, {Suspense, lazy, useCallback, useEffect, useId, useRef, useState, type ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {Icon} from './Icon';
import styles from './styles.module.css';

const LanguageList = lazy(() => import('./LanguageList'));

const GLOBE = ['M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0', 'M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20', 'M2 12h20'];
const CHEVRON = ['m6 9 6 6 6-6'];

interface LanguageSwitchProps {
  /** `globe` for the navbar, `named` for the footer. */
  look: 'globe' | 'named';
}

export default function LanguageSwitch({look}: LanguageSwitchProps): ReactNode {
  const {i18n: {currentLocale, locales, localeConfigs}} = useDocusaurusContext();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listId = useId();

  /** Closes the list; the button takes the focus back unless the reader has already moved on. */
  const close = useCallback((refocus: boolean) => {
    setOpen(false);
    if (refocus) buttonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event: PointerEvent): void => {
      if (!rootRef.current?.contains(event.target as Node)) close(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open, close]);

  if (locales.length < 2) return null;
  const label = translate({id: 'docs.language.label', message: 'Language', description: 'The name of the language button and of its list'});
  const name = localeConfigs[currentLocale]?.label;

  return (
    <div
      ref={rootRef}
      className={styles.root}
      onBlur={(event) => {
        if (open && event.relatedTarget !== null && !event.currentTarget.contains(event.relatedTarget)) close(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        className={look === 'globe' ? styles.globe : styles.named}
        aria-label={look === 'globe' ? label : `${label}: ${name}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        onClick={() => setOpen((shown) => !shown)}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
          event.preventDefault();
          setOpen(true);
        }}
      >
        <Icon paths={GLOBE} size={look === 'globe' ? 20 : 18} />
        {look === 'named' && <span lang={currentLocale} dir="auto">{name}</span>}
        {look === 'named' && <Icon paths={CHEVRON} size={15} className={styles.chevron} />}
      </button>
      {open && (
        <Suspense fallback={null}>
          <LanguageList id={listId} label={label} look={look} button={buttonRef} onClose={close} />
        </Suspense>
      )}
    </div>
  );
}
