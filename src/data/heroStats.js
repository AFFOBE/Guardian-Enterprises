/*
  Hero highlight lines (value + label under the hero form) for pages whose text is not in pages.js.
  The admin panel can change any page's lines; it stores them under `hero:<page path>`.
*/
import { allInsurerIds } from './insurance';
import { ipoDefaults } from './ipo';

export const heroKey = (path) => `hero:${path}`;
export const HERO_STATS_MIN = 2;
export const HERO_STATS_MAX = 5;

/** Grid and text size for 2–5 lines, so they stay aligned on phone and desktop. */
export const heroStatsLayout = (count) => ({
  grid: { 2: 'grid-cols-2 max-w-sm', 3: 'grid-cols-3', 4: 'grid-cols-2 sm:grid-cols-4', 5: 'grid-cols-2 sm:grid-cols-3' }[count] || 'grid-cols-3',
  value: count > 3 ? 'text-xl' : 'text-lg sm:text-2xl',
});

export const hubHeroStats = {
  '/products/insurance': [{ v: String(allInsurerIds.length), l: 'Partners' }, { v: '50,000+', l: 'Policies serviced' }, { v: '₹0', l: 'Advisory fee' }],
  '/products/loans': [{ v: '8.35%', l: 'Rates from' }, { v: '₹500 Cr+', l: 'Loans facilitated' }, { v: '24 hrs', l: 'Disbursal' }],
  '/products/ipo': [
    { v: String(ipoDefaults.filter((i) => i.status === 'current').length), l: 'Open now' },
    { v: String(ipoDefaults.filter((i) => i.status === 'upcoming').length), l: 'Upcoming' },
    { v: '₹0', l: 'Charges to apply' },
  ],
  '/products/mtf': [{ v: '4x', l: 'Max leverage' }, { v: '0.039%', l: 'Interest per day' }, { v: '1,400+', l: 'Eligible stocks' }],
  '/products/corporate-bonds': [{ v: '12%', l: 'Yields up to' }, { v: '₹10,000', l: 'Min. investment' }, { v: '100+', l: 'Bonds listed' }],
};
