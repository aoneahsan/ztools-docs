/**
 * The theme's tags for every page, then the ones it gets wrong or cannot know: Open Graph wants a language with its
 * country (`fr_FR`), which the theme builds from `<html lang>`, and the site's name and picture text have words in them.
 */
import React, {type ReactNode} from 'react';
import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import SiteMetadata from '@theme-original/SiteMetadata';
import {shareImageText, siteNames} from '@site/src/components/site-words';

export default function SiteMetadataWrapper(): ReactNode {
  const {siteConfig, i18n: {currentLocale, locales}} = useDocusaurusContext();
  const openGraph = siteConfig.customFields?.ogLocales as Readonly<Record<string, string>>;
  const {full} = siteNames();
  const picture = shareImageText();
  return (
    <>
      <SiteMetadata />
      <Head>
        <meta property="og:locale" content={openGraph[currentLocale]} />
        {locales.filter((locale) => locale !== currentLocale).map((locale) => <meta key={locale} property="og:locale:alternate" content={openGraph[locale]} />)}
        <meta property="og:image:alt" content={picture} />
        <meta name="twitter:image:alt" content={picture} />
        <meta name="apple-mobile-web-app-title" content={full} />
        <meta name="application-name" content={full} />
      </Head>
    </>
  );
}
