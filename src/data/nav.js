import { insuranceCategories, insurers } from './insurance';
import {
  TbSearch, TbReceiptTax, TbCalculator, TbBook,
  TbFlame, TbCalendarTime, TbLock, TbChartLine, TbBuildingStore, TbListCheck,
  TbChartCandle, TbBolt, TbArrowsExchange, TbBuildingBank, TbCoin, TbWorld,
  TbChartPie, TbRocket, TbScale, TbCertificate, TbPigMoney, TbCalendarDollar,
  TbShieldCheck, TbBulb, TbCash, TbFileCertificate, TbId,
  TbCar, TbHome, TbBriefcase,
  TbSchool, TbDiamond, TbNews, TbTrendingUp, TbBuildingSkyscraper,
  TbReportMoney, TbUsersGroup, TbInfoCircle, TbPhone, TbAward, TbPhoto,
  TbGauge,
} from 'react-icons/tb';

/* ───────── Trade & Invest (mega menu) ───────── */
export const tradeInvest = {
  columns: [
    {
      heading: 'Invest',
      items: [
        { label: 'Stocks', desc: 'Buy & hold shares of top Indian companies', to: '/trade/stocks', icon: TbChartCandle },
        { label: 'Mutual Funds', desc: '5,000+ direct funds, ₹0 commission', to: '/products/mutual-funds', icon: TbChartPie },
        { label: 'IPO', desc: 'Apply to upcoming IPOs via UPI', to: '/products/ipo', icon: TbRocket },
        { label: 'ETFs', desc: 'Low-cost index & sector ETFs', to: '/trade/etfs', icon: TbScale },
        { label: 'US Stocks', desc: 'Own Apple, Google, Tesla & more', to: '/trade/us-stocks', icon: TbWorld },
        { label: 'Corporate Bonds', desc: 'Fixed returns up to 12% p.a.', to: '/products/corporate-bonds', icon: TbCertificate },
        { label: 'Fixed Deposits', desc: 'Higher FD rates from top banks', to: '/trade/fixed-deposits', icon: TbPigMoney },
        { label: 'SIP', desc: 'Automate investing from ₹100/month', to: '/trade/sip', icon: TbCalendarDollar },
      ],
    },
    {
      heading: 'Trade',
      items: [
        { label: 'Intraday Trading', desc: 'Trade with up to 5x intraday margin', to: '/trade/intraday', icon: TbBolt },
        { label: 'Futures & Options', desc: 'Advanced option chain & strategies', to: '/trade/futures-options', icon: TbArrowsExchange },
        { label: 'Commodities', desc: 'Gold, silver, crude oil on MCX', to: '/trade/commodities', icon: TbCoin },
        { label: 'Currency', desc: 'USD-INR, EUR-INR & more pairs', to: '/trade/currency', icon: TbBuildingBank },
        { label: 'Margin Trading (MTF)', desc: 'Buy now, pay later up to 4x', to: '/products/mtf', icon: TbGauge },
      ],
    },
  ],
  promo: {
    title: 'Open a free Demat account',
    desc: '₹0 account opening · Start trading in 10 minutes',
    cta: 'Open Demat Account',
    to: '/open-account',
  },
};

/* ───────── Insurance (categories → partner companies) ───────── */
export const insuranceTypes = insuranceCategories.map((c) => ({
  ...c,
  children: c.providers.map((id) => ({ label: insurers[id].name, logo: id, to: `/products/insurance/${c.slug}/${id}` })),
}));

/* ───────── Loans ───────── */
export const loanTypes = [
  { slug: 'personal', label: 'Personal Loan', desc: 'Up to ₹40 lakh, from 10.5% p.a.', icon: TbCash },
  { slug: 'home', label: 'Home Loan', desc: 'From 8.35% p.a., up to 30 yrs', icon: TbHome },
  { slug: 'car', label: 'Car Loan', desc: 'Up to 100% on-road funding', icon: TbCar },
  { slug: 'business', label: 'Business Loan', desc: 'Collateral-free up to ₹50 lakh', icon: TbBriefcase },
  { slug: 'gold', label: 'Gold Loan', desc: 'Instant cash against gold', icon: TbDiamond },
  { slug: 'education', label: 'Education Loan', desc: 'Study in India or abroad', icon: TbSchool },
  { slug: 'against-securities', label: 'Loan Against Securities', desc: 'Pledge shares & mutual funds', icon: TbFileCertificate },
];

/* ───────── Products (cascading menu) ───────── */
export const products = [
  { label: 'Demat Account Services', desc: 'Free account, paperless KYC', to: '/products/demat-account', icon: TbId },
  {
    label: 'Mutual Fund', desc: 'Direct plans, SIP & lumpsum', to: '/products/mutual-funds', icon: TbChartPie,
    children: [
      { label: 'Explore all funds', to: '/mutual-funds', icon: TbSearch },
      { label: 'Equity funds', to: '/mutual-funds/category/equity', icon: TbTrendingUp },
      { label: 'Debt funds', to: '/mutual-funds/category/debt', icon: TbBuildingBank },
      { label: 'Hybrid funds', to: '/mutual-funds/category/hybrid', icon: TbScale },
      { label: 'ELSS tax saver', to: '/mutual-funds/category/elss', icon: TbReceiptTax },
      { label: 'Index funds & ETFs', to: '/mutual-funds/category/index', icon: TbChartLine },
      { label: 'Gold & silver funds', to: '/mutual-funds/category/commodity', icon: TbCoin },
      { label: 'SIP calculator', to: '/calculators/sip', icon: TbCalculator },
    ],
  },
  {
    label: 'Insurance', desc: 'Life, health, motor & more', to: '/products/insurance', icon: TbShieldCheck,
    children: insuranceTypes.map((t) => ({ label: t.label, to: `/products/insurance/${t.slug}`, icon: t.icon, children: t.children })),
  },
  {
    label: 'IPO', desc: 'Current, upcoming & listed IPOs', to: '/products/ipo', icon: TbRocket,
    children: [
      { label: 'Current IPOs', to: '/products/ipo/current', icon: TbFlame },
      { label: 'Upcoming IPOs', to: '/products/ipo/upcoming', icon: TbCalendarTime },
      { label: 'Recently Closed', to: '/products/ipo/closed', icon: TbLock },
      { label: 'Listed IPOs', to: '/products/ipo/listed', icon: TbChartLine },
      { label: 'Mainboard IPOs', to: '/products/ipo/mainboard', icon: TbBuildingSkyscraper },
      { label: 'SME IPOs', to: '/products/ipo/sme', icon: TbBuildingStore },
      { label: 'Allotment Status', to: '/products/ipo/allotment-status', icon: TbListCheck },
      { label: 'IPO News', to: '/news/ipo', icon: TbNews },
    ],
  },
  { label: 'Pro Insights', desc: 'Research calls & stock ideas', to: '/products/pro-insights', icon: TbBulb },
  {
    label: 'Loans', desc: 'Personal, home, car & more', to: '/products/loans', icon: TbReportMoney,
    children: loanTypes.map((l) => ({ label: l.label, to: `/products/loans/${l.slug}`, icon: l.icon })),
  },
  { label: 'MTF', desc: 'Margin Trading Facility up to 4x', to: '/products/mtf', icon: TbGauge },
  { label: 'Corporate Bonds', desc: 'Fixed income up to 12% p.a.', to: '/products/corporate-bonds', icon: TbCertificate },
];

/* ───────── News ───────── */
export const newsCategories = [
  { slug: 'markets', label: 'Market News', icon: TbTrendingUp },
  { slug: 'ipo', label: 'IPO News', icon: TbRocket },
  { slug: 'mutual-funds', label: 'Mutual Fund News', icon: TbChartPie },
  { slug: 'economy', label: 'Economy', icon: TbBuildingSkyscraper },
  { slug: 'corporate', label: 'Corporate Actions', icon: TbNews },
];

/* ───────── Learn ───────── */
export const learnLinks = [
  { label: 'Blog & Guides', desc: 'Simple articles on money & markets', to: '/blog', icon: TbBook },
  { label: 'Calculators', desc: 'SIP, EMI, FD, retirement & more', to: '/calculators', icon: TbCalculator },
  { label: 'Mutual Fund Guides', desc: 'Pick the right fund', to: '/blog/category/mutual-funds', icon: TbChartPie },
  { label: 'Tax Planning', desc: 'Save more tax legally', to: '/blog/category/tax-planning', icon: TbReceiptTax },
  { label: 'Stock Market Basics', desc: 'Start investing in stocks', to: '/blog/category/stocks', icon: TbChartCandle },
];

/* ───────── About ───────── */
export const aboutLinks = [
  { label: 'About Us', desc: 'Our story, mission & values', to: '/about', icon: TbInfoCircle },
  { label: 'Leadership', desc: 'The team behind Guardian', to: '/about#leadership', icon: TbUsersGroup },
  { label: 'Awards & Recognition', desc: 'Milestones over the years', to: '/about#awards', icon: TbAward },
  { label: 'Contact Us', desc: 'Branches, phone & email', to: '/about#contact', icon: TbPhone },
];

/* ───────── Top-level menu ───────── */
export const mainMenu = [
  { key: 'trade', label: 'Trade & Invest', type: 'mega' },
  { key: 'products', label: 'Products', type: 'cascade' },
  { key: 'news', label: 'News', type: 'list', items: newsCategories.map((n) => ({ label: n.label, to: `/news/${n.slug}`, icon: n.icon })) },
  { key: 'learn', label: 'Learn', type: 'list', items: learnLinks },
  { key: 'pricing', label: 'Pricing', type: 'link', to: '/pricing' },
  { key: 'about', label: 'About', type: 'list', items: aboutLinks },
  { key: 'gallery', label: 'Gallery', type: 'link', to: '/gallery', icon: TbPhoto },
];
