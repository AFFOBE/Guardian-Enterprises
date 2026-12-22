/* Lists of the website pages the admin panel can edit, with their default values. */
import { tradePages, productPages, insurancePages, loanPages } from '../data/pages';
import { hubHeroStats } from '../data/heroStats';
import { insuranceCategories } from '../data/insurance';
import { loanTypes } from '../data/nav';

const label = (page, fallback) => page?.trail?.at(-1)?.label || fallback;

/** Pages with highlight lines under the hero form, grouped like the website menu. */
export const highlightGroups = [
  {
    title: 'Trade & Invest',
    pages: Object.entries(tradePages).map(([slug, p]) => ({ path: `/trade/${slug}`, label: label(p, slug), stats: p.stats })),
  },
  {
    title: 'Products',
    pages: [
      { path: '/products/demat-account', label: 'Demat Account', stats: productPages['demat-account'].stats },
      { path: '/products/mutual-funds', label: 'Mutual Funds', stats: productPages['mutual-funds'].stats },
      { path: '/products/ipo', label: 'IPO', stats: hubHeroStats['/products/ipo'] },
      { path: '/products/mtf', label: 'MTF', stats: hubHeroStats['/products/mtf'] },
      { path: '/products/corporate-bonds', label: 'Corporate Bonds', stats: hubHeroStats['/products/corporate-bonds'] },
      { path: '/products/pro-insights', label: 'Pro Insights', stats: productPages['pro-insights'].stats },
    ],
  },
  {
    title: 'Insurance',
    pages: [
      { path: '/products/insurance', label: 'Insurance (main page)', stats: hubHeroStats['/products/insurance'] },
      ...insuranceCategories.map((c) => ({ path: `/products/insurance/${c.slug}`, label: c.label, stats: insurancePages[c.slug].stats })),
    ],
  },
  {
    title: 'Loans',
    pages: [
      { path: '/products/loans', label: 'Loans (main page)', stats: hubHeroStats['/products/loans'] },
      ...loanTypes.map((l) => ({ path: `/products/loans/${l.slug}`, label: l.label, stats: loanPages[l.slug].stats })),
    ],
  },
].map((g) => ({ ...g, pages: g.pages.filter((p) => p.stats) }));

/** Link from the admin panel to the same page on the public website. */
export const siteUrl = (path = '/') => {
  const { protocol, host } = window.location;
  return `${protocol}//${host.replace(/^admin\./, '')}${path}`;
};
