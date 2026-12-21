/**
 * The long docs home's content model (projects-finalization-record#4, 2026-12-22). `src/pages/index.tsx` draws the
 * sections; the words live in `homeGuideSetup.ts` and `homeGuideReference.ts`.
 *
 * A line may carry `{count}` (the live tool count from the app's registry) and `[words](/path)` links. A path that starts
 * with `/` is a page of these docs; an `https://` address is one of our own sites (followed, new tab).
 */

export interface GuideItem {
  readonly title: string;
  readonly text: string;
}

export type GuideBlock =
  | {readonly kind: 'p'; readonly text: string}
  /** Numbered steps, in order. */
  | {readonly kind: 'steps'; readonly items: readonly GuideItem[]}
  /** Short notes under their own small heading. */
  | {readonly kind: 'cards'; readonly items: readonly GuideItem[]}
  /** A term or a symptom, and what it means or what to do. */
  | {readonly kind: 'terms'; readonly items: readonly GuideItem[]}
  /** The plan prices, from the vendored copy of the app's pricing.md (`plans.json`). */
  | {readonly kind: 'plans'};

export interface GuideSection {
  /** The heading's anchor. */
  readonly id: string;
  readonly title: string;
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
