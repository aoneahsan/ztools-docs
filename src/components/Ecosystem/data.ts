/**
 * "More from Zaions" on the docs site: the rows vendored from the ZTools app (`ztools/src/data/ecosystem.json`). ZTools
 * itself is never in the roster; `PRODUCTS` filters it again, so either layer alone keeps it out. The words are in
 * `./words.ts`, apart from this file because the site config reads it.
 */
import raw from '../../data/ecosystem.json';

export const SELF_PRODUCT_ID = 'ztools';
export const WEB_ORIGIN: string = raw.webOrigin;

export interface EcosystemProduct {
  id: string;
  name: string;
  /** What the visit button says when the name does not fit it (a person's site). */
  visitName?: string;
  /** Place in the owner's order; only rows with one are in the band. */
  mainOrder?: number;
  /** `person`: the owner's own site, never software. */
  subject?: string;
  url: string;
  platforms: string[];
  logo: string;
  /** How many questions its detail page answers. */
  questions: number;
}

export const PRODUCTS: EcosystemProduct[] = (raw.products as EcosystemProduct[]).filter((p) => p.id !== SELF_PRODUCT_ID);
/** The band: the main products in the owner's order. */
export const MAIN_PRODUCTS: EcosystemProduct[] = PRODUCTS.filter((p) => p.mainOrder !== undefined);

/** Our products and the owner's sites are followed links (the link law). */
export const OWN_REL = 'noopener';

/** The live catalogue size, read from the app's tools registry when the roster was vendored. */
export const TOOL_COUNT: number = raw.toolCount;

/** The dated journey on `/about-developer` (sources: `ztools/docs/story/gate4/2026-11-26-ecosystem-about-developer.md`). */
export const JOURNEY_DATES = ['2026-01-15', '2026-05-06', '2026-09-25', '2026-10-03', '2026-10-20', '2026-10-27', '2026-11-05', '2026-11-21', '2026-11-22'];

/** The owner as a Person (`projects-finalization-record/ecosystem/owner-profile.json`). */
export const OWNER_PERSON = {
  '@type': 'Person',
  '@id': 'https://aoneahsan.com/#person',
  name: 'Ahsan Mahmood',
  alternateName: ['Ahsan', 'aoneahsan', 'a1ahsan', 'A1 Ahsan', 'AOne Ahsan'],
  url: 'https://aoneahsan.com',
  jobTitle: 'Founder and developer, Zaions',
  worksFor: {'@type': 'Organization', name: 'Zaions', url: 'https://zaions.com'},
  sameAs: ['https://aoneahsan.com', 'https://zaions.com', 'https://github.com/aoneahsan', 'https://www.linkedin.com/in/aoneahsan'],
};
