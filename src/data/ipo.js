/*
  IPO listings — will be managed from admin.guardian-enterprises later (same shape).
  status: 'current' | 'upcoming' | 'closed' | 'listed'
  board:  'Mainboard' | 'SME'
  category: one of ipoCategories (used by the category filter)
  Dates are display strings; prices in ₹; issueSize in ₹ crore. null = to be announced.
  sample: true → placeholder listing for layout (replace with real data from admin).
*/

export const ipoTabs = [
  { key: 'current', label: 'Current IPOs', short: 'Open now' },
  { key: 'upcoming', label: 'Upcoming IPOs', short: 'Upcoming' },
  { key: 'closed', label: 'Recently Closed', short: 'Closed' },
  { key: 'listed', label: 'Listed IPOs', short: 'Listed' },
];

import { contentValue } from '../services/content';

export const ipoCategories = ['Technology', 'Finance', 'Healthcare', 'Consumer & Media', 'Infra & Energy', 'Travel & Hotels'];
export const ipoBoards = ['Mainboard', 'SME'];
export const ipoStatuses = ['current', 'upcoming', 'closed', 'listed'];

export const ipoDefaults = [
  // ── Upcoming (as announced, Dec 2026) ──
  { slug: 'ndr-invit-trust', category: 'Infra & Energy', name: 'NDR InvIT Trust', board: 'Mainboard', status: 'upcoming', sector: 'Infrastructure (InvIT)', open: '18 Dec 2026', close: '22 Dec 2026', allotment: '28 Dec 2026', listing: null, priceLow: 144, priceHigh: 145, lot: null, issueSize: 750 },
  { slug: 'anjali-labtech', category: 'Healthcare', name: 'Anjali Labtech', board: 'Mainboard', status: 'upcoming', sector: 'Healthcare & diagnostics', open: '18 Dec 2026', close: '22 Dec 2026', allotment: '23 Dec 2026', listing: null, priceLow: 512, priceHigh: 539, lot: null, issueSize: 1225 },
  { slug: 'apar-advertisers', category: 'Consumer & Media', name: 'Apar Advertisers', board: 'SME', status: 'upcoming', sector: 'Media & advertising', open: '18 Dec 2026', close: '22 Dec 2026', allotment: '23 Dec 2026', listing: null, priceLow: 71, priceHigh: 75, lot: null, issueSize: 18.74 },
  { slug: 'neptune-holidays', category: 'Travel & Hotels', name: 'Neptune Holidays', board: 'SME', status: 'upcoming', sector: 'Travel & tourism', open: '21 Dec 2026', close: '23 Dec 2026', allotment: '24 Dec 2026', listing: null, priceLow: 68, priceHigh: 72, lot: null, issueSize: 33.18 },
  { slug: 'navi', category: 'Finance', name: 'Navi Technologies', logo: 'navi', board: 'Mainboard', status: 'upcoming', sector: 'Fintech', open: null, close: null, allotment: null, listing: null, priceLow: null, priceHigh: null, lot: null, issueSize: 3000 },
  { slug: 'phonepe', category: 'Finance', name: 'PhonePe', logo: 'phonepe', board: 'Mainboard', status: 'upcoming', sector: 'Fintech & payments', open: null, close: null, allotment: null, listing: null, priceLow: null, priceHigh: null, lot: null, issueSize: null },
  { slug: 'flipkart', category: 'Consumer & Media', name: 'Flipkart', logo: 'flipkart', board: 'Mainboard', status: 'upcoming', sector: 'E-commerce', open: null, close: null, allotment: null, listing: null, priceLow: null, priceHigh: null, lot: null, issueSize: null },
  { slug: 'zepto', category: 'Consumer & Media', name: 'Zepto', logo: 'zepto', board: 'Mainboard', status: 'upcoming', sector: 'Quick commerce', open: null, close: null, allotment: null, listing: null, priceLow: null, priceHigh: null, lot: null, issueSize: null },
  { slug: 'oyo', category: 'Travel & Hotels', name: 'OYO (PRISM)', logo: 'oyo', board: 'Mainboard', status: 'upcoming', sector: 'Hospitality tech', open: null, close: null, allotment: null, listing: null, priceLow: null, priceHigh: null, lot: null, issueSize: null },
  { slug: 'groma-global', category: 'Consumer & Media', name: 'Groma Global', board: 'Mainboard', status: 'upcoming', sector: 'Consumer', open: null, close: null, allotment: null, listing: null, priceLow: null, priceHigh: null, lot: null, issueSize: null },

  // ── Current (sample) ──
  { slug: 'nexora-tech', category: 'Technology', name: 'Nexora Tech', board: 'Mainboard', status: 'current', sector: 'IT services', open: '15 Dec 2026', close: '19 Dec 2026', allotment: '22 Dec 2026', listing: '24 Dec 2026', priceLow: 412, priceHigh: 434, lot: 34, issueSize: 1480, sample: true },
  { slug: 'velocity-ev', category: 'Infra & Energy', name: 'Velocity EV Motors', board: 'Mainboard', status: 'current', sector: 'Electric vehicles', open: '16 Dec 2026', close: '18 Dec 2026', allotment: '19 Dec 2026', listing: '23 Dec 2026', priceLow: 268, priceHigh: 282, lot: 53, issueSize: 960, sample: true },
  { slug: 'aarav-foods', category: 'Consumer & Media', name: 'Aarav Foods', board: 'SME', status: 'current', sector: 'Packaged foods', open: '16 Dec 2026', close: '19 Dec 2026', allotment: '22 Dec 2026', listing: '24 Dec 2026', priceLow: 96, priceHigh: 101, lot: 1200, issueSize: 42.5, sample: true },

  // ── Recently closed (sample) ──
  { slug: 'kaveri-renewables', category: 'Infra & Energy', name: 'Kaveri Renewables', board: 'Mainboard', status: 'closed', sector: 'Solar energy', open: '10 Dec 2026', close: '12 Dec 2026', allotment: '15 Dec 2026', listing: '17 Dec 2026', priceLow: 185, priceHigh: 195, lot: 76, issueSize: 1150, sample: true },
  { slug: 'sahyadri-pharma', category: 'Healthcare', name: 'Sahyadri Pharma', board: 'SME', status: 'closed', sector: 'Pharmaceuticals', open: '11 Dec 2026', close: '15 Dec 2026', allotment: '16 Dec 2026', listing: '18 Dec 2026', priceLow: 120, priceHigh: 126, lot: 1000, issueSize: 28.9, sample: true },
  { slug: 'trident-logistics', category: 'Infra & Energy', name: 'Trident Logistics', board: 'Mainboard', status: 'closed', sector: 'Logistics', open: '9 Dec 2026', close: '11 Dec 2026', allotment: '12 Dec 2026', listing: '16 Dec 2026', priceLow: 340, priceHigh: 358, lot: 41, issueSize: 720, sample: true },

  // ── Listed (sample) ──
  { slug: 'orbit-fintech', category: 'Finance', name: 'Orbit Fintech', board: 'Mainboard', status: 'listed', sector: 'Fintech', open: '1 Dec 2026', close: '3 Dec 2026', allotment: '4 Dec 2026', listing: '8 Dec 2026', priceLow: 290, priceHigh: 305, lot: 49, issueSize: 1320, listingPrice: 362, currentPrice: 388, sample: true },
  { slug: 'greenleaf-agro', category: 'Consumer & Media', name: 'Greenleaf Agro', board: 'SME', status: 'listed', sector: 'Agri inputs', open: '2 Dec 2026', close: '4 Dec 2026', allotment: '5 Dec 2026', listing: '9 Dec 2026', priceLow: 84, priceHigh: 88, lot: 1600, issueSize: 22.4, listingPrice: 167.2, currentPrice: 175.5, sample: true },
  { slug: 'meridian-housing', category: 'Finance', name: 'Meridian Housing Finance', board: 'Mainboard', status: 'listed', sector: 'Housing finance', open: '25 Nov 2026', close: '27 Nov 2026', allotment: '28 Nov 2026', listing: '2 Dec 2026', priceLow: 520, priceHigh: 548, lot: 27, issueSize: 2400, listingPrice: 531, currentPrice: 552, sample: true },
  { slug: 'skyline-hotels', category: 'Travel & Hotels', name: 'Skyline Hotels', board: 'Mainboard', status: 'listed', sector: 'Hospitality', open: '20 Nov 2026', close: '24 Nov 2026', allotment: '25 Nov 2026', listing: '27 Nov 2026', priceLow: 150, priceHigh: 158, lot: 94, issueSize: 860, listingPrice: 171, currentPrice: 149, sample: true },
];

/** Live IPO list: admin changes from the panel, otherwise the defaults above. */
export const getIpos = () => contentValue('data.ipos', ipoDefaults);
export const getIpo = (slug) => getIpos().find((i) => i.slug === slug);

export const priceBand = (i) => (i.priceLow ? `₹${i.priceLow} – ₹${i.priceHigh}` : 'To be announced');
export const minInvest = (i) => (i.lot && i.priceHigh ? i.lot * i.priceHigh : null);
export const issueSizeText = (i) => (i.issueSize ? `₹${i.issueSize.toLocaleString('en-IN')} Cr` : 'TBA');
export const listingGain = (i) => (i.listingPrice ? ((i.listingPrice - i.priceHigh) / i.priceHigh) * 100 : null);

/** Sub-pages under /products/ipo/:view */
export const ipoViews = {
  current: { tab: 'current', title: 'Current IPOs', sub: 'IPOs open for subscription right now. Apply via UPI in 2 clicks.' },
  upcoming: { tab: 'upcoming', title: 'Upcoming IPOs', sub: 'IPOs opening soon — pre-apply now and your bid is placed on day one.' },
  closed: { tab: 'closed', title: 'Recently Closed IPOs', sub: 'Subscription closed — check allotment and listing dates.' },
  listed: { tab: 'listed', title: 'Listed IPOs', sub: 'Recently listed IPOs with listing gains and current price.' },
};
