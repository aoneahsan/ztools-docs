import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

/** Dates and prices as the page's language writes them, always with the digits 0-9 (`formatTag` in the site config). */
export function useFormats(): {date: (iso: string) => string; money: (amount: number, currency: string) => string} {
  const tag = String(useDocusaurusContext().siteConfig.customFields?.formatTag);
  const day = new Intl.DateTimeFormat(tag, {year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'});
  return {
    date: (iso) => day.format(new Date(`${iso}T00:00:00Z`)),
    money: (amount, currency) => new Intl.NumberFormat(tag, {style: 'currency', currency}).format(amount),
  };
}
