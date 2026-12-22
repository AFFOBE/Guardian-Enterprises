/*
  Tells the common form page (/apply?from=...&item=...) what to show.
  `from` = the section the visitor came from, `item` = the company / fund / IPO they picked (optional).
  resolveLead() always returns something usable, so an unknown or old link still shows a working form.
*/
import { TbChartPie, TbShieldCheck, TbRocket, TbReportMoney, TbCalculator, TbGauge, TbCertificate, TbBulb, TbId, TbChartCandle, TbDeviceMobile, TbBuildingBank } from 'react-icons/tb';
import { tradePages, productPages, insurancePages, insuranceFeatures, loanPages } from './pages';
import { tradeInvest, loanTypes } from './nav';
import { getCategory, getInsurer, getCategoryPartners } from './insurance';
import { getFund, getAmc } from './funds';
import { getHomeFund } from './homeFunds';
import { getIpo, priceBand, issueSizeText, minInvest } from './ipo';
import { getBonds } from './markets';
import { getFdBanks } from './fd';
import { calculators } from './calculators';
import { getStock, dayChange } from '../services/marketData';

const price = (n) => '₹' + n.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
const tradeIcons = Object.fromEntries(tradeInvest.columns.flatMap((c) => c.items).map((i) => [i.to, i.icon]));
const points = (features) => features.slice(0, 4).map((f) => ({ title: f.title, desc: f.desc }));
const plain = (label) => label.replace(/ \(.*\)/, '').toLowerCase();

const stockPoints = [
  { title: '₹0 delivery brokerage', desc: 'Buy and hold shares without paying brokerage.' },
  { title: 'Held in your own name', desc: 'Shares stay in your own demat account.' },
  { title: 'Research support', desc: 'Our team can walk you through the company before you buy.' },
  { title: 'Start with one share', desc: 'There is no minimum investment amount.' },
];
const fundPoints = [
  { title: 'Start a SIP from ₹100', desc: 'Invest every month, or make a one-time investment.' },
  { title: 'Professionally managed', desc: 'A fund manager spreads your money across many companies or bonds.' },
  { title: 'Pause or stop anytime', desc: 'No penalty for changing your SIP. ELSS funds have a 3-year lock-in.' },
  { title: 'Free portfolio review', desc: 'We help you match the fund to your goal and risk level.' },
];
const ipoPoints = [
  { title: 'Apply through UPI', desc: 'Approve the mandate on your UPI app.' },
  { title: 'Money is only blocked', desc: 'It is debited only if you get an allotment.' },
  { title: 'Help with the form', desc: 'Our team explains price band, lot size and investor category.' },
  { title: 'Allotment updates', desc: 'We tell you the allotment and listing dates.' },
];

function stocks(id) {
  const s = getStock(id);
  const base = { sourceLabel: 'Stocks', page: '/trade/stocks', icon: TbChartCandle, aboutTitle: 'Buying stocks with Guardian', points: stockPoints };
  if (!s) return { ...base, title: 'Start investing in stocks', subtitle: 'Share your details and our team will help you buy.', button: 'Start Investing' };
  const c = dayChange(s);
  return {
    ...base,
    itemId: s.symbol,
    itemName: s.name,
    logo: { id: s.logo, name: s.name, color: s.color },
    title: `Buy ${s.name}`,
    subtitle: `NSE: ${s.symbol} · ${s.sector}`,
    button: 'Buy Now',
    facts: [
      ['Price', price(s.ltp)],
      ['Today', `${c.value >= 0 ? '+' : '−'}${Math.abs(c.pct).toFixed(2)}%`, c.value >= 0 ? 'up' : 'down'],
      ['Day range', `${price(s.low)} – ${price(s.high)}`],
      ['Nifty 50 weight', `${s.weight}%`],
    ],
    note: 'Sample price, not live.',
  };
}

function mutualFunds(id) {
  const f = getFund(id) || getHomeFund(id);
  const amc = getAmc(f ? f.amc : id);
  const base = {
    sourceLabel: 'Mutual Funds', page: '/products/mutual-funds', icon: TbChartPie, button: 'Invest',
    aboutTitle: 'Investing in mutual funds', points: fundPoints,
    note: 'Mutual fund investments are subject to market risks. Read all scheme-related documents carefully.',
  };
  if (!amc) return { ...base, title: 'Invest in mutual funds', subtitle: 'Share your details and our team will help you choose a fund.' };
  const name = f ? f.name : amc.name;
  return { ...base, itemId: id, itemName: name, logo: { id: amc.id, name: amc.short, color: amc.color }, title: name, subtitle: f ? amc.name : 'Mutual fund house' };
}

function insurance(slug, id) {
  const cat = getCategory(slug);
  // Static insurer, or a partner added from the admin panel.
  const ins = getInsurer(id) || (cat && id ? getCategoryPartners(slug).find((p) => p.id === id) : null);
  const label = cat ? cat.label : 'Insurance';
  return {
    sourceLabel: label,
    page: cat ? `/products/insurance/${slug}` : '/products/insurance',
    icon: cat ? cat.icon : TbShieldCheck,
    ...(ins && { itemId: id, itemName: ins.name, logo: { id, name: ins.name, color: ins.color } }),
    title: ins ? ins.name : `Get ${plain(label)}`,
    subtitle: ins ? (ins.about ? `${label} · ${ins.about}` : label) : cat ? cat.desc : 'Life, health, motor and more',
    button: 'Apply Now',
    aboutTitle: cat ? `What ${plain(label)} covers` : 'Why buy insurance with Guardian',
    points: cat ? points(insuranceFeatures[slug]) : [
      { title: 'Same premium as the insurer', desc: 'You do not pay anything extra to us.' },
      { title: 'Compare in one place', desc: 'Plans from leading life, health and general insurers.' },
      { title: 'Free advice', desc: 'We help you work out how much cover you need.' },
      { title: 'Claim support', desc: 'Our team helps you file and follow up.' },
    ],
    note: 'Cover, premium and benefits depend on the plan and the insurer.',
  };
}

function ipo(id) {
  const i = getIpo(id);
  const base = { sourceLabel: 'IPO', page: '/products/ipo', icon: TbRocket, aboutTitle: 'Applying for an IPO', points: ipoPoints, button: 'Apply Now' };
  if (!i) return { ...base, title: 'Apply for an IPO', subtitle: 'Share your details and our team will help you apply.' };
  const min = minInvest(i);
  return {
    ...base,
    itemId: i.slug,
    itemName: `${i.name} IPO`,
    logo: { id: i.logo, name: i.name },
    title: `${i.name} IPO`,
    subtitle: `${i.category} · ${i.sector}`,
    button: { current: 'Apply Now', upcoming: i.open ? 'Pre-apply' : 'Notify Me' }[i.status] || 'Submit',
    facts: [
      ['Price band', priceBand(i)],
      ['Issue dates', i.open ? `${i.open.slice(0, -5)} – ${i.close}` : 'To be announced'],
      ['Min. investment', min ? inr(min) : 'TBA'],
      ['Issue size', issueSizeText(i)],
    ],
    note: i.sample ? 'Sample listing until live IPO data is connected.' : 'Check dates and price on NSE/BSE before applying.',
  };
}

function loan(slug) {
  const type = loanTypes.find((l) => l.slug === slug);
  const p = loanPages[slug] || loanPages.personal;
  return {
    sourceLabel: type ? type.label : 'Loans',
    page: type ? `/products/loans/${slug}` : '/products/loans',
    icon: type ? type.icon : TbReportMoney,
    title: type ? `Apply for ${type.label}` : 'Apply for a loan',
    subtitle: type ? type.desc : 'Personal, home, car, business and more',
    button: 'Apply Now',
    facts: type ? p.stats.map((s) => [s.l, s.v]) : undefined,
    aboutTitle: 'Why borrow through Guardian',
    points: points(p.features),
    note: 'Final rate and amount depend on your credit score, income and the lender.',
  };
}

function bond(id) {
  const b = getBonds().find((x) => x.logo === id);
  return {
    sourceLabel: 'Corporate Bonds',
    page: '/products/corporate-bonds',
    icon: TbCertificate,
    ...(b && {
      itemId: id,
      itemName: `${b.issuer} bond`,
      logo: { id, name: b.issuer, color: b.color },
      facts: [['Yield (YTM)', `${b.ytm.toFixed(2)}%`], ['Rating', b.rating], ['Maturity', b.maturity], ['Min. invest', inr(b.min)]],
    }),
    title: b ? `${b.issuer} bond` : 'Invest in corporate bonds',
    subtitle: b ? `${b.type} · ${b.payout} interest` : 'Fixed income from rated issuers',
    button: 'Invest Now',
    aboutTitle: 'Investing in bonds',
    points: [
      { title: 'Regular income', desc: 'Interest is paid straight to your bank.' },
      { title: 'Credit rated', desc: 'Check the rating before you invest.' },
      { title: 'Held in your demat', desc: 'Bonds are credited to your own account.' },
      { title: 'Guided selection', desc: 'We help you compare yield, rating and tenure.' },
    ],
    note: 'Yields are indicative. Bonds carry credit and interest-rate risk.',
  };
}

function fd(id) {
  const b = getFdBanks().find((x) => x.id === id);
  return {
    sourceLabel: 'Fixed Deposit',
    page: '/trade/fixed-deposits',
    icon: TbBuildingBank,
    ...(b && {
      itemId: id,
      itemName: `${b.name} FD`,
      logo: { id: b.logo, name: b.name },
      facts: [['General rate', `${Number(b.general).toFixed(2)}%`], ['Senior rate', `${Number(b.senior).toFixed(2)}%`], ['Best tenure', b.tenure], ['Insured', b.insured ? 'DICGC up to ₹5 L' : 'NBFC (not DICGC)']],
    }),
    title: b ? `Book a ${b.name} FD` : 'Book a Fixed Deposit',
    subtitle: b ? `${b.type}${b.insured ? ' · DICGC insured' : ''}` : 'Higher FD rates from top banks & NBFCs',
    button: 'Book FD',
    aboutTitle: 'Why book an FD with us',
    points: [
      { title: 'Compare top rates', desc: 'Rates from banks and NBFCs in one place.' },
      { title: 'No new bank account', desc: 'Book without opening an account at each bank.' },
      { title: 'Flexible payouts', desc: 'Monthly, quarterly or cumulative interest.' },
      { title: 'Paperless booking', desc: 'Complete the whole process online.' },
    ],
    note: 'Rates are indicative; the bank confirms the final rate at booking.',
  };
}

const fixed = {
  mtf: () => ({
    sourceLabel: 'MTF', page: '/products/mtf', icon: TbGauge, title: 'Activate Margin Trading (MTF)', subtitle: 'Buy now, pay later', button: 'Activate MTF',
    aboutTitle: 'How MTF works',
    points: [
      { title: 'Pay only a part', desc: 'We fund the rest of the purchase value.' },
      { title: 'No holding time limit', desc: 'Hold as long as your margin is maintained.' },
      { title: 'Daily interest', desc: 'Pay only for the days you hold the position.' },
      { title: 'Use your holdings', desc: 'Pledge existing shares as margin.' },
    ],
    note: 'Leverage increases both gains and losses.',
  }),
  'pro-insights': () => ({
    sourceLabel: 'Pro Insights', page: '/products/pro-insights', icon: TbBulb, title: 'Get Pro Insights', subtitle: 'Research calls and stock ideas', button: 'Get Started',
    aboutTitle: 'What you get', points: points(productPages['pro-insights'].features),
  }),
  'app-download': () => ({
    sourceLabel: 'Guardian App', page: '/', icon: TbDeviceMobile, title: 'Get started with the Guardian App', subtitle: '₹0 account opening', button: 'Get Started',
    aboutTitle: 'What your account includes', points: points(productPages['demat-account'].features),
  }),
  'demat-account': () => ({
    sourceLabel: 'Demat Account', page: '/products/demat-account', icon: TbId, title: 'Open your free Demat account', subtitle: '₹0 opening charges · 10 minutes to get started', button: 'Open Demat Account',
    aboutTitle: 'What your account includes', points: points(productPages['demat-account'].features),
  }),
};

function calculator(id) {
  const c = calculators.find((x) => x.slug === id);
  return {
    ...fixed['demat-account'](),
    sourceLabel: 'Calculators',
    page: c ? `/calculators/${id}` : '/calculators',
    icon: c ? c.icon : TbCalculator,
    itemId: c?.slug,
    itemName: c?.name,
    title: 'Turn your plan into action',
    subtitle: c ? `You used the ${c.name}` : 'Plan, then invest',
    button: 'Get Started',
  };
}

const own = (obj, key) => Object.prototype.hasOwnProperty.call(obj, key);

export function resolveLead(from, item) {
  const make = (data, source = from) => ({ source, ...data });
  if (from === 'stocks') return make(stocks(item));
  if (from === 'mutual-funds') return make(mutualFunds(item));
  if (from === 'insurance') return make(insurance(null, item));
  if (from === 'ipo') return make(ipo(item));
  if (from === 'loans') return make(loan(null));
  if (from === 'corporate-bonds') return make(bond(item));
  if (from === 'fixed-deposits') return make(fd(item));
  if (from === 'calculators') return make(calculator(item));
  if (from?.startsWith('insurance-') && own(insurancePages, from.slice(10))) return make(insurance(from.slice(10), item));
  if (from?.startsWith('loan-') && own(loanPages, from.slice(5))) return make(loan(from.slice(5)));
  if (from && own(tradePages, from)) {
    const p = tradePages[from];
    const label = p.trail[1].label;
    return make({
      sourceLabel: label, page: `/trade/${from}`, icon: tradeIcons[`/trade/${from}`], title: `${p.title} ${p.highlight}`, subtitle: label,
      button: p.ctaLabel, aboutTitle: p.featuresTitle, points: points(p.features),
    });
  }
  if (from && own(fixed, from)) return make(fixed[from]());
  return make(fixed['demat-account'](), 'demat-account');
}
