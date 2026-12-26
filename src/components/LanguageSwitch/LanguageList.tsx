/**
 * The one list of languages, each in its own script, the one in use marked. A menu of real links: the arrow keys, Home, End
 * and a first letter move through it, Escape goes back to the button. Loaded when a person first opens it.
 */
import React, {useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode, type RefObject} from 'react';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {useAlternatePageUtils} from '@docusaurus/theme-common/internal';
import {Icon} from './Icon';
import {chooseLanguage} from './choice';
import styles from './styles.module.css';

const CHECK = ['M20 6 9 17l-5-5'];
/** Room kept between the list and the button, and between the list and the window's edges. */
const GAP = 6;
const EDGE = 8;

interface LanguageListProps {
  readonly id: string;
  readonly label: string;
  readonly look: 'globe' | 'named';
  readonly button: RefObject<HTMLButtonElement | null>;
  readonly onClose: (refocus: boolean) => void;
}

/**
 * Where the list goes: under the globe and over the footer's button, or on the other side when that one has more room and
 * the list does not fit; the globe's list ends where the button ends, the footer's starts where it starts, and both stay
 * inside the window.
 */
function placeList(list: HTMLElement, button: HTMLElement, look: 'globe' | 'named'): CSSProperties {
  const at = button.getBoundingClientRect();
  const {clientWidth, clientHeight} = document.documentElement;
  const over = at.top - GAP - EDGE;
  const under = clientHeight - at.bottom - GAP - EDGE;
  const height = list.scrollHeight + list.offsetHeight - list.clientHeight;
  const wanted = look === 'globe' ? under : over;
  const above = height <= wanted ? look === 'named' : over > under;
  const rtl = getComputedStyle(button).direction === 'rtl';
  const start = (look === 'globe') === rtl ? at.left : at.right - list.offsetWidth;
  const left = Math.max(EDGE, Math.min(start, clientWidth - EDGE - list.offsetWidth));
  return {
    position: 'absolute',
    left: left - at.left,
    right: 'auto',
    ...(above ? {top: 'auto', bottom: at.height + GAP} : {top: at.height + GAP}),
    maxHeight: Math.max(above ? over : under, 0),
    visibility: 'visible',
  };
}

export default function LanguageList({id, label, look, button, onClose}: LanguageListProps): ReactNode {
  const {i18n: {currentLocale, locales, localeConfigs}} = useDocusaurusContext();
  const {createUrl} = useAlternatePageUtils();
  const listRef = useRef<HTMLDivElement>(null);
  const [place, setPlace] = useState<CSSProperties>();

  useLayoutEffect(() => {
    if (listRef.current && button.current) setPlace(placeList(listRef.current, button.current, look));
  }, [button, look]);
  // Hidden things take no focus, so the focus waits for the place.
  useLayoutEffect(() => {
    if (place) listRef.current?.querySelector<HTMLElement>('[aria-checked="true"]')?.focus({preventScroll: true});
  }, [place]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>): void => {
    const items = [...event.currentTarget.querySelectorAll<HTMLElement>('[role="menuitemradio"]')];
    const at = items.indexOf(document.activeElement as HTMLElement);
    const go = (index: number): void => {
      event.preventDefault();
      items[(index + items.length) % items.length]?.focus();
    };
    if (event.key === 'ArrowDown') go(at + 1);
    else if (event.key === 'ArrowUp') go(at - 1);
    else if (event.key === 'Home') go(0);
    else if (event.key === 'End') go(-1);
    else if (event.key === 'Escape') {
      event.preventDefault();
      onClose(true);
    } else if (event.key === 'Tab') onClose(true);
    else if (event.key === ' ') {
      event.preventDefault();
      items[at]?.click();
    } else if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const letter = event.key.toLocaleLowerCase();
      const next = [...items.slice(at + 1), ...items.slice(0, at + 1)].find((item) => item.textContent?.toLocaleLowerCase().startsWith(letter));
      if (next) go(items.indexOf(next));
    }
  };

  return (
    <div ref={listRef} id={id} className={styles.list} role="menu" aria-label={label} style={place} onKeyDown={onKeyDown}>
      {locales.map((code) => {
        const page = createUrl({locale: code, fullyQualified: false});
        const current = code === currentLocale;
        return (
          <a
            key={code}
            href={page}
            className={styles.item}
            role="menuitemradio"
            aria-checked={current}
            tabIndex={-1}
            lang={code}
            hrefLang={code}
            dir="auto"
            onClick={(event) => {
              // A new tab or window opens the link itself and keeps nothing.
              if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              onClose(true);
              if (!current) chooseLanguage(code, page);
            }}
          >
            <span className={styles.name}>{localeConfigs[code]?.label}</span>
            {current && <Icon paths={CHECK} size={18} className={styles.check} />}
          </a>
        );
      })}
    </div>
  );
}
