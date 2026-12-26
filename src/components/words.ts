import type {ReactNode} from 'react';
import {interpolate} from '@docusaurus/Interpolate';

type Texts = Readonly<Record<string, string | number>>;
type Nodes = Readonly<Record<string, ReactNode>>;

/** Looks a key up and fills its `{name}` places: a string for strings, nodes when a value is markup. */
export interface Words {
  (key: string, values?: Texts): string;
  (key: string, values: Nodes): ReactNode;
}

/**
 * The lookup over one of the `@words/*` files. A missing key throws, and every page is prerendered, so the build stops
 * before an empty line is published.
 *
 * @param catalogue - the file's keys and words, in the language being built
 */
export function wordsOf(catalogue: Readonly<Record<string, string>>): Words {
  return ((key: string, values?: Nodes) => {
    const text = catalogue[key];
    if (text === undefined) throw new Error(`words: no "${key}"`);
    return interpolate(text, values as Record<string, string> | undefined);
  }) as Words;
}
