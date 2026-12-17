/*
  Mutual fund catalogue — ROUGH / INDICATIVE data for the pre-launch website.
  Later this will come from admin.guardian-enterprises or an AMFI/NAV feed (keep the same shape).
*/

export const amcs = [
  { id: 'sbi-mf', name: 'SBI Mutual Fund', short: 'SBI', aum: '₹11.2 L Cr' },
  { id: 'icici-mf', name: 'ICICI Prudential MF', short: 'ICICI Pru', aum: '₹9.4 L Cr' },
  { id: 'hdfc-mf', name: 'HDFC Mutual Fund', short: 'HDFC', aum: '₹7.9 L Cr', color: '#E31E24' },
  { id: 'nippon-mf', name: 'Nippon India MF', short: 'Nippon India', aum: '₹6.1 L Cr' },
  { id: 'kotak-mf', name: 'Kotak Mutual Fund', short: 'Kotak', aum: '₹5.0 L Cr' },
  { id: 'absl-mf', name: 'Aditya Birla Sun Life MF', short: 'ABSL', aum: '₹4.1 L Cr' },
  { id: 'axis-mf', name: 'Axis Mutual Fund', short: 'Axis', aum: '₹3.4 L Cr' },
  { id: 'uti-mf', name: 'UTI Mutual Fund', short: 'UTI', aum: '₹3.3 L Cr', color: '#1F4E9C' },
  { id: 'mirae-mf', name: 'Mirae Asset MF', short: 'Mirae Asset', aum: '₹2.0 L Cr', color: '#F58220' },
  { id: 'dsp-mf', name: 'DSP Mutual Fund', short: 'DSP', aum: '₹1.9 L Cr' },
  { id: 'tata-mf', name: 'Tata Mutual Fund', short: 'Tata', aum: '₹1.8 L Cr' },
  { id: 'motilal-mf', name: 'Motilal Oswal MF', short: 'Motilal Oswal', aum: '₹1.3 L Cr' },
  { id: 'ppfas-mf', name: 'PPFAS Mutual Fund', short: 'Parag Parikh', aum: '₹1.1 L Cr' },
  { id: 'quant-mf', name: 'Quant Mutual Fund', short: 'Quant', aum: '₹0.9 L Cr' },
  { id: 'bandhan-mf', name: 'Bandhan Mutual Fund', short: 'Bandhan', aum: '₹1.5 L Cr' },
  { id: 'canara-mf', name: 'Canara Robeco MF', short: 'Canara Robeco', aum: '₹1.1 L Cr' },
];

export const fundCategories = [
  { key: 'equity', label: 'Equity', desc: 'Long-term wealth creation', subs: ['Large Cap', 'Mid Cap', 'Small Cap', 'Flexi Cap', 'Multi Cap', 'Large & Mid Cap', 'Sectoral'] },
  { key: 'debt', label: 'Debt', desc: 'Stable, lower-risk returns', subs: ['Liquid', 'Short Duration', 'Corporate Bond', 'Gilt'] },
  { key: 'hybrid', label: 'Hybrid', desc: 'Mix of equity & debt', subs: ['Aggressive Hybrid', 'Balanced Advantage', 'Multi Asset'] },
  { key: 'elss', label: 'ELSS (Tax Saver)', desc: 'Save tax u/s 80C', subs: ['ELSS'] },
  { key: 'index', label: 'Index & ETF', desc: 'Low-cost passive investing', subs: ['Nifty 50 Index', 'Nifty Next 50 Index', 'Nasdaq 100 FoF'] },
  { key: 'commodity', label: 'Gold & Silver', desc: 'Hedge against inflation', subs: ['Gold FoF', 'Silver FoF'] },
];

// [amc, sub-category, fund name suffix]
const lineup = [
  ['sbi-mf', 'Large Cap', 'Bluechip Fund'], ['sbi-mf', 'Small Cap', 'Small Cap Fund'], ['sbi-mf', 'ELSS', 'Long Term Equity Fund'], ['sbi-mf', 'Liquid', 'Liquid Fund'], ['sbi-mf', 'Balanced Advantage', 'Balanced Advantage Fund'],
  ['icici-mf', 'Large Cap', 'Bluechip Fund'], ['icici-mf', 'Multi Asset', 'Multi-Asset Fund'], ['icici-mf', 'Corporate Bond', 'Corporate Bond Fund'], ['icici-mf', 'Nifty 50 Index', 'Nifty 50 Index Fund'],
  ['hdfc-mf', 'Flexi Cap', 'Flexi Cap Fund'], ['hdfc-mf', 'Mid Cap', 'Mid-Cap Opportunities Fund'], ['hdfc-mf', 'Aggressive Hybrid', 'Hybrid Equity Fund'], ['hdfc-mf', 'Balanced Advantage', 'Balanced Advantage Fund'],
  ['nippon-mf', 'Small Cap', 'Small Cap Fund'], ['nippon-mf', 'Large Cap', 'Large Cap Fund'], ['nippon-mf', 'Gold FoF', 'Gold Savings Fund'], ['nippon-mf', 'Silver FoF', 'Silver ETF FoF'],
  ['kotak-mf', 'Large & Mid Cap', 'Emerging Equity Fund'], ['kotak-mf', 'Flexi Cap', 'Flexicap Fund'], ['kotak-mf', 'Gilt', 'Gilt Fund'],
  ['absl-mf', 'ELSS', 'ELSS Tax Saver Fund'], ['absl-mf', 'Short Duration', 'Short Term Fund'],
  ['axis-mf', 'Large Cap', 'Bluechip Fund'], ['axis-mf', 'ELSS', 'ELSS Tax Saver Fund'], ['axis-mf', 'Mid Cap', 'Midcap Fund'],
  ['uti-mf', 'Nifty 50 Index', 'Nifty 50 Index Fund'], ['uti-mf', 'Nifty Next 50 Index', 'Nifty Next 50 Index Fund'],
  ['mirae-mf', 'Large & Mid Cap', 'Large & Midcap Fund'], ['mirae-mf', 'ELSS', 'ELSS Tax Saver Fund'],
  ['dsp-mf', 'Small Cap', 'Small Cap Fund'], ['dsp-mf', 'Sectoral', 'Healthcare Fund'],
  ['tata-mf', 'Sectoral', 'Digital India Fund'], ['tata-mf', 'Small Cap', 'Small Cap Fund'],
  ['motilal-mf', 'Mid Cap', 'Midcap Fund'], ['motilal-mf', 'Nasdaq 100 FoF', 'Nasdaq 100 FoF'],
  ['ppfas-mf', 'Flexi Cap', 'Flexi Cap Fund'],
  ['quant-mf', 'Small Cap', 'Small Cap Fund'], ['quant-mf', 'Multi Cap', 'Active Fund'], ['quant-mf', 'ELSS', 'ELSS Tax Saver Fund'],
  ['bandhan-mf', 'Sectoral', 'Infrastructure Fund'], ['bandhan-mf', 'Liquid', 'Liquid Fund'],
  ['canara-mf', 'Large & Mid Cap', 'Emerging Equities Fund'], ['canara-mf', 'Flexi Cap', 'Flexi Cap Fund'],
];

const subMeta = {
  'Large Cap': ['equity', 'Very High', [11, 16], [13, 18], 'NIFTY 100 TRI'],
  'Mid Cap': ['equity', 'Very High', [18, 28], [20, 28], 'NIFTY Midcap 150 TRI'],
  'Small Cap': ['equity', 'Very High', [20, 32], [24, 34], 'NIFTY Smallcap 250 TRI'],
  'Flexi Cap': ['equity', 'Very High', [14, 22], [16, 24], 'NIFTY 500 TRI'],
  'Multi Cap': ['equity', 'Very High', [17, 25], [20, 30], 'NIFTY 500 Multicap 50:25:25 TRI'],
  'Large & Mid Cap': ['equity', 'Very High', [15, 22], [17, 24], 'NIFTY LargeMidcap 250 TRI'],
  Sectoral: ['equity', 'Very High', [14, 26], [16, 26], 'Sector TRI'],
  ELSS: ['elss', 'Very High', [14, 22], [16, 24], 'NIFTY 500 TRI'],
  Liquid: ['debt', 'Low to Moderate', [6.8, 7.2], [5.6, 6.0], 'NIFTY Liquid Index'],
  'Short Duration': ['debt', 'Moderate', [7.0, 7.8], [6.0, 6.8], 'CRISIL Short Duration Index'],
  'Corporate Bond': ['debt', 'Moderate', [7.2, 8.0], [6.3, 7.0], 'NIFTY Corporate Bond Index'],
  Gilt: ['debt', 'Moderate', [7.0, 8.4], [5.8, 6.8], 'CRISIL Dynamic Gilt Index'],
  'Aggressive Hybrid': ['hybrid', 'Very High', [12, 18], [14, 19], 'CRISIL Hybrid 35+65 Aggressive'],
  'Balanced Advantage': ['hybrid', 'High', [10, 14], [11, 15], 'NIFTY 50 Hybrid Composite'],
  'Multi Asset': ['hybrid', 'High', [13, 19], [15, 20], 'Multi-asset composite'],
  'Nifty 50 Index': ['index', 'Very High', [11, 13], [13, 15], 'NIFTY 50 TRI'],
  'Nifty Next 50 Index': ['index', 'Very High', [14, 19], [15, 19], 'NIFTY Next 50 TRI'],
  'Nasdaq 100 FoF': ['index', 'Very High', [15, 22], [17, 22], 'NASDAQ-100 TRI (INR)'],
  'Gold FoF': ['commodity', 'High', [14, 18], [12, 15], 'Domestic price of gold'],
  'Silver FoF': ['commodity', 'Very High', [16, 24], [12, 18], 'Domestic price of silver'],
};

const holdingsPool = ['HDFC Bank', 'ICICI Bank', 'Reliance Industries', 'Infosys', 'Bharti Airtel', 'Larsen & Toubro', 'TCS', 'Axis Bank', 'ITC', 'State Bank of India', 'Sun Pharma', 'Maruti Suzuki', 'NTPC', 'Titan Company'];
const sectorsPool = ['Financial Services', 'IT', 'Energy', 'Consumer', 'Healthcare', 'Industrials', 'Auto'];

// deterministic pseudo-random so numbers stay the same on every load
function rng(seed) {
  let h = 2166136261;
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}
const between = (r, [a, b], d = 1) => +(a + r() * (b - a)).toFixed(d);
const slugify = (s) => s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const funds = lineup.map(([amcId, sub, suffix]) => {
  const amc = amcs.find((a) => a.id === amcId);
  const [cat, risk, r3, r5, benchmark] = subMeta[sub];
  const name = `${amc.short} ${suffix}`;
  const r = rng(name);
  const y3 = between(r, r3);
  const y5 = between(r, r5);
  const y1 = cat === 'debt' ? between(r, [6.8, 8.2]) : between(r, [y3 - 8, y3 + 10]);
  const equityLike = ['equity', 'elss', 'hybrid', 'index'].includes(cat) && !sub.includes('Nasdaq');
  const pick = (pool, n) => [...pool].sort(() => r() - 0.5).slice(0, n);
  let left = 100;
  const sectors = equityLike ? pick(sectorsPool, 4).map((s, i) => { const v = i < 3 ? Math.round(between(r, [12, 30], 0)) : left; left -= v; return { name: s, pct: Math.max(v, 5) }; }) : null;
  return {
    slug: slugify(name),
    name,
    amc: amcId,
    category: cat,
    sub,
    risk,
    plan: 'Direct · Growth',
    returns: { y1, y3, y5 },
    nav: +(cat === 'debt' ? between(r, [1800, 4200], 2) : between(r, [28, 420], 2)),
    aum: Math.round(between(r, [1800, 62000], 0)),
    expense: +(cat === 'index' ? between(r, [0.1, 0.3], 2) : cat === 'debt' ? between(r, [0.15, 0.45], 2) : between(r, [0.45, 1.1], 2)),
    rating: Math.max(3, Math.min(5, Math.round(2.6 + r() * 2.6))),
    minSip: cat === 'debt' ? 500 : 100,
    minLumpsum: cat === 'debt' ? 1000 : 500,
    exitLoad: cat === 'elss' ? 'Nil (3-year lock-in)' : cat === 'debt' ? 'Nil' : '1% if redeemed within 1 year',
    lockIn: cat === 'elss' ? '3 years' : 'None',
    benchmark,
    launched: `${2006 + Math.floor(r() * 14)}`,
    holdings: equityLike ? pick(holdingsPool, 5).map((h) => ({ name: h, pct: between(r, [3.2, 9.5]) })).sort((a, b) => b.pct - a.pct) : null,
    sectors,
    history: Array.from({ length: 24 }, (_, i) => +(100 * (1 + y3 / 100) ** (i / 12) * (1 + (r() - 0.5) * (cat === 'debt' ? 0.004 : 0.06))).toFixed(2)),
  };
});

export const getFund = (slug) => funds.find((f) => f.slug === slug);
export const getAmc = (id) => amcs.find((a) => a.id === id);

export const collections = [
  { key: 'top-sip', label: 'Best SIP funds', desc: 'Consistent 5-year performers', filter: (f) => ['equity', 'index'].includes(f.category) && f.rating >= 4 },
  { key: 'tax-saver', label: 'Save tax (ELSS)', desc: 'Up to ₹46,800 saved u/s 80C', filter: (f) => f.category === 'elss' },
  { key: 'low-risk', label: 'Low risk', desc: 'Debt funds for stability', filter: (f) => f.category === 'debt' },
  { key: 'high-return', label: 'High return', desc: '3Y returns above 20%', filter: (f) => f.returns.y3 >= 20 },
  { key: 'index', label: 'Index funds', desc: 'Lowest expense ratios', filter: (f) => f.category === 'index' },
  { key: 'gold', label: 'Gold & silver', desc: 'Hedge against inflation', filter: (f) => f.category === 'commodity' },
];
