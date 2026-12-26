/**
 * The words of the "More from Zaions" band and `/ecosystem`. The card lines are this site's own; a product's detail page
 * repeats the website's words (`@words/products`), so a line changed there changes here too.
 */
import texts from '@words/ecosystem';
import {wordsOf} from '../words';
import {OWNER_PERSON, type EcosystemProduct} from './data';

export const copy = wordsOf(texts);

/** Where a product runs, in the page's language: `Windows desktop` is under `platform.windows-desktop`. */
export const platformNames = (product: EcosystemProduct): string[] => product.platforms.map((name) => copy(`platform.${name.toLowerCase().replaceAll(' ', '-')}`));

/** The line on a product's card. */
export const cardLine = (product: EcosystemProduct): string => copy(`card.${product.id}`);

/** A product as structured data: software, or a website about the owner. */
export const productNode = (product: EcosystemProduct): object =>
  product.subject === 'person'
    ? {'@type': 'WebSite', name: product.visitName ?? product.name, url: product.url, description: cardLine(product), about: {'@id': OWNER_PERSON['@id']}}
    : {'@type': 'SoftwareApplication', name: product.name, url: product.url, description: cardLine(product), applicationCategory: 'UtilitiesApplication', operatingSystem: product.platforms.join(', '), creator: {'@id': OWNER_PERSON['@id']}};
