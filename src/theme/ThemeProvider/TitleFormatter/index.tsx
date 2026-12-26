/**
 * The browser title of every page, at most 60 characters: search results cut a longer one, and Bing reports it
 * (ztools-docs#2). The site's name is written in full where it fits, shorter where it does not, and left out last.
 * `plugins/seo-contract.ts` fails the build on a longer title.
 */
import React, {type ReactNode} from 'react';
import {TitleFormatterProvider} from '@docusaurus/theme-common/internal';
import {siteNames} from '@site/src/components/site-words';

const TITLE_LIMIT = 60;

type Formatter = React.ComponentProps<typeof TitleFormatterProvider>['formatter'];

const formatter: Formatter = (params) => {
  const names = siteNames();
  const full = params.defaultFormatter({...params, siteTitle: names.full});
  const title = params.title?.trim();
  if (!title || full.length <= TITLE_LIMIT) return full;
  return [names.short, names.shortest].map((name) => `${title} ${params.titleDelimiter} ${name}`).find((text) => text.length <= TITLE_LIMIT) ?? title;
};

export default function TitleFormatter({children}: {children: ReactNode}): ReactNode {
  return <TitleFormatterProvider formatter={formatter}>{children}</TitleFormatterProvider>;
}
