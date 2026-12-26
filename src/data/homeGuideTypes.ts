/**
 * The long docs home's content model (projects-finalization-record#4, 2026-12-22). `src/pages/index.tsx` draws the
 * sections of `homeGuide.ts`; the words live in `i18n/<language>/site/home.json`.
 *
 * A line may carry `{count}` (the live tool count from the app's registry) and `[words](/path)` links. A path that starts
 * with `/` is a page of these docs; an `https://` address is one of our own sites (followed, new tab).
 */

/** A block names its words by key: `<section>.<key>`, and `.title` and `.text` under it for an item. */
export type GuideBlock =
  | {readonly kind: 'p'; readonly key: string}
  /** Numbered steps, in order. */
  | {readonly kind: 'steps'; readonly items: readonly string[]}
  /** Short notes under their own small heading. */
  | {readonly kind: 'cards'; readonly items: readonly string[]}
  /** A term or a symptom, and what it means or what to do. */
  | {readonly kind: 'terms'; readonly items: readonly string[]}
  /** The plan prices, from the vendored copy of the app's pricing.md (`plans.json`). */
  | {readonly kind: 'plans'};

export interface GuideSection {
  /** The heading's anchor, the same in every language, and the first part of its words' keys. */
  readonly id: string;
  readonly blocks: readonly GuideBlock[];
}

export type InlinePart = {readonly kind: 'text'; readonly text: string} | {readonly kind: 'link'; readonly href: string; readonly label: string};

const MARK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/**
 * Split a guide line into text and links, with `{count}` filled in.
 * @param count the live number of tools
 */
export function parseInline(text: string, count: number): InlinePart[] {
  const filled = text.replaceAll('{count}', String(count));
  const parts: InlinePart[] = [];
  let at = 0;
  for (const match of filled.matchAll(MARK)) {
    if (match.index > at) parts.push({kind: 'text', text: filled.slice(at, match.index)});
    parts.push({kind: 'link', label: match[1], href: match[2]});
    at = match.index + match[0].length;
  }
  if (at < filled.length) parts.push({kind: 'text', text: filled.slice(at)});
  return parts;
}
