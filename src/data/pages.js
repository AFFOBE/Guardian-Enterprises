import {
  TbChartCandle, TbBolt, TbArrowsExchange, TbCoin, TbWorld, TbChartPie,
  TbScale, TbCalendarDollar, TbShieldCheck, TbBulb, TbId,
  TbBell, TbLock, TbReceiptOff, TbChartLine, TbTargetArrow, TbSparkles, TbUsers,
  TbClockHour4, TbFileCheck, TbHeadset, TbRefresh, TbTax, TbBuildingBank, TbGauge,
  TbHeartbeat, TbUmbrella, TbFlame, TbCar, TbBuildingFactory2, TbHeartHandshake,
  TbCash, TbHome, TbBriefcase, TbDiamond, TbSchool, TbFileCertificate, TbPercentage,
  TbCalculator, TbBuildingHospital, TbFirstAidKit, TbTool, TbUserShield, TbWallet,
} from 'react-icons/tb';
import { loanTypes } from './nav';
import { insuranceCategories, getCategory, getInsurer, categoryProviders, categoryPlans } from './insurance';

const openSteps = [
  { title: 'Enter mobile number', desc: 'Verify with a one-time password' },
  { title: 'Complete KYC', desc: 'PAN, Aadhaar & bank details online' },
  { title: 'e-Sign', desc: 'Sign digitally with Aadhaar OTP' },
  { title: 'Start investing', desc: 'Account active in minutes' },
];

const commonFaq = [
  { q: 'Is Guardian Enterprises registered?', a: 'Yes. Guardian Enterprises is an AMFI-registered Mutual Fund Distributor and works with SEBI-registered partners for broking, depository and research services.' },
  { q: 'How long does account opening take?', a: 'Most accounts are opened within 10 minutes once your PAN, Aadhaar and bank details are verified. In rare cases manual verification can take up to 24 hours.' },
  { q: 'Is there any account opening charge?', a: 'No. Account opening is completely free. There are no hidden charges — see our Pricing page for the complete charge sheet.' },
];

/* =============== TRADE & INVEST =============== */
export const tradePages = {
  stocks: {
    trail: [{ label: 'Trade & Invest' }, { label: 'Stocks' }],
    eyebrow: 'Equity delivery',
    title: 'Invest in stocks with',
    highlight: '₹0 delivery brokerage',
    sub: 'Buy and hold shares of 5,000+ listed companies on NSE & BSE. Real-time charts, research-backed ideas and instant order execution.',
    bullets: ['₹0 brokerage on delivery', 'Advanced TradingView charts', 'Free stock research calls', 'Instant UPI fund transfer'],
    visual: 'trade',
    stats: [{ v: '5,000+', l: 'Listed stocks' }, { v: '0.02s', l: 'Order execution' }, { v: '₹0', l: 'Delivery brokerage' }],
    featuresTitle: 'Everything you need to invest in stocks',
    features: [
      { icon: TbChartLine, title: 'Pro-grade charts', desc: '100+ indicators, drawing tools and multi-timeframe charts built in.' },
      { icon: TbBulb, title: 'Research-backed ideas', desc: 'Daily stock picks with target price and stop-loss from our research desk.' },
      { icon: TbBell, title: 'Smart price alerts', desc: 'Get notified on price, volume and news triggers for your watchlist.' },
      { icon: TbTargetArrow, title: 'GTT orders', desc: 'Set Good-Till-Triggered orders that stay valid for up to a year.' },
      { icon: TbRefresh, title: 'SIP in stocks', desc: 'Buy your favourite stocks every week or month automatically.' },
      { icon: TbLock, title: 'Secure holdings', desc: 'Shares stay in your own demat account with CDSL — always.' },
    ],
    steps: openSteps,
    faqs: [
      { q: 'What is the minimum amount to invest in stocks?', a: 'You can buy even a single share. There is no minimum investment amount.' },
      { q: 'Are there any charges on delivery trades?', a: 'Brokerage on delivery is ₹0. Statutory charges like STT, exchange fees, GST and stamp duty apply as per regulations.' },
      ...commonFaq,
    ],
  },
  intraday: {
    trail: [{ label: 'Trade & Invest' }, { label: 'Intraday Trading' }],
    eyebrow: 'Intraday',
    title: 'Trade intraday at',
    highlight: '₹20 per order',
    sub: 'Capture short-term moves with up to 5x intraday margin, one-click square-off and lightning-fast order execution.',
    bullets: ['Up to 5x intraday leverage', 'Flat ₹20 or 0.1% per order', 'Auto square-off at 3:15 PM', 'Option to convert to delivery'],
    visual: 'trade',
    visualProps: { name: 'NIFTY BANK', price: '₹53,412.70', chg: '+0.92%' },
    stats: [{ v: '5x', l: 'Intraday margin' }, { v: '₹20', l: 'Max per order' }, { v: '99.9%', l: 'Platform uptime' }],
    featuresTitle: 'Built for active traders',
    features: [
      { icon: TbBolt, title: 'Lightning execution', desc: 'Orders routed to exchanges in milliseconds via co-located servers.' },
      { icon: TbGauge, title: 'Margin calculator', desc: 'Know your exact leverage and margin before you place the trade.' },
      { icon: TbChartCandle, title: 'Scalper mode', desc: 'Trade straight from the chart with one-tap buy/sell buttons.' },
      { icon: TbTargetArrow, title: 'Bracket & cover orders', desc: 'Lock target and stop-loss together to manage risk automatically.' },
      { icon: TbBell, title: 'Market scanners', desc: 'Top gainers, volume shockers and breakout scanners in real time.' },
      { icon: TbHeadset, title: 'Dedicated dealer desk', desc: 'Call & trade support when you need it most.' },
    ],
    steps: openSteps,
    faqs: [
      { q: 'What is intraday trading?', a: 'Buying and selling a stock within the same trading day. Positions not closed by 3:15 PM are squared off automatically.' },
      { q: 'How much margin do I get?', a: 'Up to 5x on eligible stocks as per exchange peak-margin rules. Margin varies by stock volatility.' },
      ...commonFaq,
    ],
  },
  'futures-options': {
    trail: [{ label: 'Trade & Invest' }, { label: 'Futures & Options' }],
    eyebrow: 'Derivatives',
    title: 'Trade Futures & Options with',
    highlight: 'smart strategy tools',
    sub: 'Option chain with Greeks, ready-made strategies, payoff graphs and basket orders — everything an F&O trader needs, in one place.',
    bullets: ['Live option chain with Greeks', 'Strategy builder & payoff graph', '₹20 flat per executed order', 'Margin benefit on hedged positions'],
    visual: 'trade',
    visualProps: { name: 'NIFTY 26DEC 24000 CE', price: '₹186.40', chg: '+12.6%' },
    stats: [{ v: '₹20', l: 'Per order' }, { v: '20+', l: 'Ready strategies' }, { v: '1-click', l: 'Basket orders' }],
    featuresTitle: 'Powerful F&O toolkit',
    features: [
      { icon: TbArrowsExchange, title: 'Option chain', desc: 'OI, change in OI, IV and Greeks for every strike — updated live.' },
      { icon: TbChartLine, title: 'Payoff analyser', desc: 'Visualise max profit, max loss and breakevens before trading.' },
      { icon: TbSparkles, title: 'Strategy builder', desc: 'Iron condor, straddle, spreads and more with one tap.' },
      { icon: TbGauge, title: 'Hedge margin benefit', desc: 'Save up to 70% margin on hedged positions.' },
      { icon: TbBell, title: 'OI alerts', desc: 'Get alerted when open interest builds up at key strikes.' },
      { icon: TbLock, title: 'Risk controls', desc: 'Kill-switch and loss limits to keep discipline in your trading.' },
    ],
    steps: openSteps,
    faqs: [
      { q: 'How do I activate F&O trading?', a: 'Upload a proof of income (bank statement, ITR or salary slip) from the app. Activation usually happens within 24 hours.' },
      { q: 'Are F&O trades risky?', a: 'Yes. Derivatives are leveraged instruments and most individual traders incur losses. Trade only with capital you can afford to lose.' },
      ...commonFaq,
    ],
  },
  commodities: {
    trail: [{ label: 'Trade & Invest' }, { label: 'Commodities' }],
    eyebrow: 'MCX & NCDEX',
    title: 'Trade gold, silver & crude on',
    highlight: 'MCX',
    sub: 'Diversify beyond equities. Trade bullion, energy, base metals and agri commodities with real-time data and low margins.',
    bullets: ['Gold, Silver, Crude, Natural Gas', 'Evening session till 11:30 PM', 'Flat ₹20 per order', 'Hedge against inflation'],
    visual: 'trade',
    visualProps: { name: 'GOLD FEB FUT', price: '₹76,842', chg: '+0.48%' },
    stats: [{ v: '25+', l: 'Commodities' }, { v: '11:30 PM', l: 'Market closes' }, { v: '₹20', l: 'Per order' }],
    featuresTitle: 'Why trade commodities with us',
    features: [
      { icon: TbCoin, title: 'Bullion & energy', desc: 'Gold, silver, crude oil and natural gas contracts in one app.' },
      { icon: TbClockHour4, title: 'Trade after work', desc: 'Commodity markets stay open till late evening.' },
      { icon: TbChartLine, title: 'Global cues', desc: 'Track COMEX, LME and NYMEX prices alongside MCX.' },
      { icon: TbShieldCheck, title: 'Portfolio hedge', desc: 'Commodities often move opposite to equities in a crisis.' },
      { icon: TbBulb, title: 'Expert research', desc: 'Weekly commodity outlook from our research team.' },
      { icon: TbGauge, title: 'Low margins', desc: 'Trade mini and micro contracts with smaller capital.' },
    ],
    steps: openSteps,
    faqs: [{ q: 'What are commodity market timings?', a: 'MCX is open 9:00 AM – 11:30 PM (11:55 PM for some contracts during US daylight saving).' }, ...commonFaq],
  },
  currency: {
    trail: [{ label: 'Trade & Invest' }, { label: 'Currency' }],
    eyebrow: 'Currency derivatives',
    title: 'Trade currency pairs on',
    highlight: 'NSE & BSE',
    sub: 'Trade USD-INR, EUR-INR, GBP-INR and JPY-INR futures & options. Hedge forex exposure or trade global macro themes.',
    bullets: ['USD, EUR, GBP & JPY pairs', 'Low margin requirements', 'Flat ₹20 per order', 'Ideal for importers/exporters'],
    visual: 'trade',
    visualProps: { name: 'USDINR DEC FUT', price: '₹84.9125', chg: '+0.06%' },
    stats: [{ v: '4', l: 'INR pairs' }, { v: '₹20', l: 'Per order' }, { v: '9–5', l: 'Market hours' }],
    featuresTitle: 'Currency trading made simple',
    features: [
      { icon: TbWorld, title: 'Major pairs', desc: 'All exchange-traded INR pairs plus cross-currency contracts.' },
      { icon: TbShieldCheck, title: 'Hedge forex risk', desc: 'Protect business or travel budgets from rupee volatility.' },
      { icon: TbChartLine, title: 'Macro calendar', desc: 'RBI, Fed and data releases tracked in the app.' },
      { icon: TbGauge, title: 'Low margin', desc: 'Currency contracts need a small fraction of contract value.' },
      { icon: TbBell, title: 'Rate alerts', desc: 'Get notified when your target exchange rate is hit.' },
      { icon: TbHeadset, title: 'Expert support', desc: 'Specialist desk for currency and commodity queries.' },
    ],
    steps: openSteps,
    faqs: commonFaq,
  },
  etfs: {
    trail: [{ label: 'Trade & Invest' }, { label: 'ETFs' }],
    eyebrow: 'Exchange Traded Funds',
    title: 'Diversify instantly with',
    highlight: 'ETFs',
    sub: 'Own the Nifty 50, gold, silver, banks or the US market in a single trade. Low expense ratios, real-time pricing, ₹0 delivery brokerage.',
    bullets: ['Index, sector & gold ETFs', 'Expense ratios from 0.05%', 'Buy like a stock, any time', 'SIP in ETFs available'],
    visual: 'mf',
    stats: [{ v: '200+', l: 'ETFs available' }, { v: '0.05%', l: 'Lowest expense' }, { v: '₹0', l: 'Brokerage' }],
    featuresTitle: 'Why invest in ETFs',
    features: [
      { icon: TbScale, title: 'Instant diversification', desc: 'Get 50 or 100 companies in a single unit.' },
      { icon: TbPercentage, title: 'Very low cost', desc: 'Passive management keeps expense ratios tiny.' },
      { icon: TbChartLine, title: 'Real-time pricing', desc: 'Buy and sell anytime during market hours.' },
      { icon: TbCoin, title: 'Gold & silver ETFs', desc: 'Own precious metals without storage worries.' },
      { icon: TbWorld, title: 'Global exposure', desc: 'Invest in Nasdaq 100 and S&P 500 via ETFs.' },
      { icon: TbRefresh, title: 'ETF SIP', desc: 'Automate your ETF investments every month.' },
    ],
    steps: openSteps,
    faqs: commonFaq,
  },
  'us-stocks': {
    trail: [{ label: 'Trade & Invest' }, { label: 'US Stocks' }],
    eyebrow: 'Global investing',
    title: 'Invest in US stocks from',
    highlight: 'just $1',
    sub: 'Own a piece of Apple, Microsoft, Nvidia, Tesla and 5,000+ US companies & ETFs with fractional investing.',
    bullets: ['Fractional shares from $1', 'No account opening fee', 'Fully compliant under LRS', 'Instant USD conversion'],
    visual: 'trade',
    visualProps: { name: 'AAPL · Nasdaq', price: '$248.13', chg: '+1.27%' },
    stats: [{ v: '5,000+', l: 'US stocks & ETFs' }, { v: '$1', l: 'Minimum invest' }, { v: '24×5', l: 'Support' }],
    featuresTitle: 'Go global in minutes',
    features: [
      { icon: TbWorld, title: 'World\'s top brands', desc: 'Invest in the companies whose products you use daily.' },
      { icon: TbCoin, title: 'Fractional shares', desc: 'Buy 0.01 share of expensive stocks like Nvidia.' },
      { icon: TbShieldCheck, title: 'SIPC protected', desc: 'Holdings held with a regulated US custodian.' },
      { icon: TbChartLine, title: 'Dollar diversification', desc: 'Benefit from long-term rupee depreciation.' },
      { icon: TbFileCheck, title: 'Simple tax reports', desc: 'Download foreign asset statements for ITR.' },
      { icon: TbBolt, title: 'Quick funding', desc: 'Remit funds online via your Indian bank account.' },
    ],
    steps: openSteps,
    faqs: commonFaq,
  },
  'fixed-deposits': {
    trail: [{ label: 'Trade & Invest' }, { label: 'Fixed Deposits' }],
    eyebrow: 'Fixed Deposits',
    title: 'Earn up to',
    highlight: '9.10% p.a. on FDs',
    sub: 'Book FDs with RBI-regulated banks and top-rated NBFCs in minutes — no new bank account needed. Insured up to ₹5 lakh by DICGC for bank FDs.',
    bullets: ['Rates up to 9.10% p.a.', 'DICGC insured bank FDs', 'Tenure from 7 days to 10 years', 'Senior citizens get +0.50%'],
    visual: 'bonds',
    stats: [{ v: '9.10%', l: 'Highest rate' }, { v: '₹5 L', l: 'DICGC insurance' }, { v: '₹1,000', l: 'Min. deposit' }],
    featuresTitle: 'Safe, simple, higher returns',
    features: [
      { icon: TbBuildingBank, title: 'Top banks & NBFCs', desc: 'Compare FD rates across 20+ issuers in one place.' },
      { icon: TbShieldCheck, title: 'Insured deposits', desc: 'Bank FDs covered up to ₹5 lakh per bank by DICGC.' },
      { icon: TbPercentage, title: 'Higher rates', desc: 'Small finance banks offer up to 9.10% p.a.' },
      { icon: TbClockHour4, title: 'Book in 5 minutes', desc: 'Completely digital, no branch visit required.' },
      { icon: TbWallet, title: 'Flexible payouts', desc: 'Monthly, quarterly or cumulative interest options.' },
      { icon: TbTax, title: 'Tax saver FDs', desc: '5-year FDs with deduction under section 80C.' },
    ],
    steps: openSteps,
    faqs: commonFaq,
  },
  sip: {
    trail: [{ label: 'Trade & Invest' }, { label: 'SIP' }],
    eyebrow: 'Systematic Investment Plan',
    title: 'Build wealth with SIP from',
    highlight: '₹100/month',
    sub: 'Invest a fixed amount every month in mutual funds, stocks or ETFs. Benefit from rupee-cost averaging and the power of compounding.',
    bullets: ['Start with just ₹100', 'Pause or skip anytime', 'Auto-debit via UPI/e-NACH', 'Step-up SIP every year'],
    visual: 'mf',
    stats: [{ v: '₹100', l: 'Minimum SIP' }, { v: '5,000+', l: 'Funds' }, { v: '₹0', l: 'Commission' }],
    featuresTitle: 'Why SIP works',
    features: [
      { icon: TbCalendarDollar, title: 'Disciplined investing', desc: 'Invest automatically before you get a chance to spend.' },
      { icon: TbChartLine, title: 'Rupee-cost averaging', desc: 'Buy more units when markets fall, fewer when they rise.' },
      { icon: TbSparkles, title: 'Power of compounding', desc: '₹10,000/month at 12% grows to ₹1 Cr+ in 20 years.' },
      { icon: TbRefresh, title: 'Step-up SIP', desc: 'Increase your SIP every year as your income grows.' },
      { icon: TbCalculator, title: 'Goal planner', desc: 'Plan for retirement, home or child education with SIPs.' },
      { icon: TbLock, title: 'Flexible', desc: 'Pause, modify or stop your SIP anytime with no penalty.' },
    ],
    steps: openSteps,
    faqs: commonFaq,
  },
};

/* =============== PRODUCTS =============== */
export const productPages = {
  'demat-account': {
    trail: [{ label: 'Products' }, { label: 'Demat Account Services' }],
    eyebrow: 'Demat Account',
    title: 'Open a free Demat account in',
    highlight: '10 minutes',
    sub: 'One account for stocks, mutual funds, IPOs, ETFs, bonds and F&O. 100% paperless onboarding with Aadhaar e-Sign.',
    bullets: ['₹0 account opening', '₹0 AMC for the first year', 'Linked trading + demat account', 'Free research & advisory'],
    visual: 'demat',
    stats: [{ v: '₹0', l: 'Opening charges' }, { v: '10 min', l: 'To get started' }, { v: '1 Lakh+', l: 'Happy investors' }],
    featuresTitle: 'Demat account services we offer',
    features: [
      { icon: TbId, title: 'Paperless KYC', desc: 'Complete KYC with PAN, Aadhaar and a selfie — no forms.' },
      { icon: TbRefresh, title: 'Transfer & pledge', desc: 'Transfer holdings or pledge shares for margin online.' },
      { icon: TbFileCheck, title: 'Statements & reports', desc: 'Holding, P&L and tax reports downloadable anytime.' },
      { icon: TbUsers, title: 'Nominee management', desc: 'Add up to 10 nominees and update details online.' },
      { icon: TbLock, title: 'CDSL secured', desc: 'Your securities are held safely with CDSL in your name.' },
      { icon: TbHeadset, title: 'Branch & phone support', desc: 'Relationship managers to help with every request.' },
    ],
    steps: openSteps,
    table: { title: 'Demat account charges', head: ['Service', 'Charge'], rows: [['Account opening', '₹0'], ['Annual maintenance (first year)', '₹0'], ['AMC from second year', '₹240 + GST'], ['Debit transaction (DP charge)', '₹20 per scrip'], ['Pledge creation', '₹20 per ISIN']] },
    faqs: [{ q: 'What documents are needed?', a: 'PAN card, Aadhaar linked to mobile, a cancelled cheque or bank statement, and a signature on white paper.' }, ...commonFaq],
  },
  'mutual-funds': {
    trail: [{ label: 'Products' }, { label: 'Mutual Fund' }],
    eyebrow: 'Mutual Funds',
    title: 'Invest in Mutual Funds with',
    highlight: '₹0 commission',
    sub: 'Choose from 5,000+ direct mutual funds across equity, debt, hybrid and index categories. Start a SIP from ₹100 with expert guidance.',
    bullets: ['Direct plans — higher returns', 'SIP from ₹100/month', 'Tax-saving ELSS funds', 'Personal advisor for portfolio review'],
    visual: 'mf',
    stats: [{ v: '5,000+', l: 'Mutual funds' }, { v: '40+', l: 'AMCs' }, { v: '₹250 Cr+', l: 'AUM advised' }],
    featuresTitle: 'Smarter mutual fund investing',
    features: [
      { icon: TbChartPie, title: 'Curated collections', desc: 'Top-rated funds handpicked by our research team for every goal.' },
      { icon: TbReceiptOff, title: 'Zero commission', desc: 'Direct plans save up to 1.5% per year in fees.' },
      { icon: TbTax, title: 'Tax saving', desc: 'ELSS funds offer ₹1.5 lakh deduction under 80C.' },
      { icon: TbRefresh, title: 'Import external funds', desc: 'Track all your mutual funds in one dashboard via CAS.' },
      { icon: TbCalculator, title: 'Goal planning', desc: 'Map SIPs to retirement, house or child education.' },
      { icon: TbHeadset, title: 'Advisor support', desc: 'Free portfolio review with a certified advisor.' },
    ],
    steps: [
      { title: 'Pick a fund', desc: 'Compare returns, risk & ratings' },
      { title: 'Choose SIP or lumpsum', desc: 'Start with as little as ₹100' },
      { title: 'Pay via UPI', desc: 'Set up auto-pay in one tap' },
      { title: 'Track & grow', desc: 'Live NAV and goal tracking' },
    ],
    table: { title: 'Popular fund categories', head: ['Category', 'Risk', 'Ideal horizon', 'Avg. 5Y return*'], rows: [['Large Cap', 'Moderate', '5+ years', '14.2%'], ['Flexi Cap', 'High', '5+ years', '17.1%'], ['Small Cap', 'Very high', '7+ years', '24.5%'], ['ELSS', 'High', '3+ years (lock-in)', '16.8%'], ['Liquid', 'Low', '1 day – 3 months', '6.9%']] },
    faqs: [{ q: 'What is the difference between direct and regular plans?', a: 'Direct plans have no distributor commission, so their expense ratio is lower and returns are higher over time.' }, { q: 'Can I withdraw anytime?', a: 'Yes, except ELSS funds which have a 3-year lock-in. Some funds charge an exit load if redeemed early.' }, ...commonFaq],
  },
  'pro-insights': {
    trail: [{ label: 'Products' }, { label: 'Pro Insights' }],
    eyebrow: 'Research & advisory',
    title: 'Invest smarter with',
    highlight: 'Pro Insights',
    sub: 'Actionable stock ideas, model portfolios and market outlooks from our research desk — with clear entry, target and stop-loss for every call.',
    bullets: ['Long-term & short-term calls', 'Model portfolios by goal', 'Daily market pulse', 'Alerts on app & WhatsApp'],
    visual: 'insights',
    stats: [{ v: '78%', l: 'Call accuracy (2025)' }, { v: '15+', l: 'Analysts' }, { v: 'Daily', l: 'Market reports' }],
    featuresTitle: 'Research that works for you',
    features: [
      { icon: TbBulb, title: 'Stock ideas', desc: 'Fundamental and technical calls with clear rationale.' },
      { icon: TbChartPie, title: 'Model portfolios', desc: 'Curated baskets for growth, dividends and value investing.' },
      { icon: TbFileCheck, title: 'Detailed reports', desc: 'Company deep-dives, earnings previews and sector notes.' },
      { icon: TbBell, title: 'Real-time alerts', desc: 'Entry, target and exit alerts delivered instantly.' },
      { icon: TbChartLine, title: 'Track record', desc: 'Every call\'s performance published transparently.' },
      { icon: TbHeadset, title: 'Ask an analyst', desc: 'Get your portfolio questions answered by experts.' },
    ],
    steps: openSteps,
    faqs: [{ q: 'Is Pro Insights free?', a: 'Basic research is free for all clients. Premium model portfolios are available on a monthly subscription.' }, ...commonFaq],
  },
};

/* =============== INSURANCE =============== */
const insuranceContent = {
  life: { title: 'Secure your family\'s future with', highlight: 'Life Insurance', sub: 'Savings, ULIP, endowment and guaranteed-income plans from India\'s most trusted insurers — compare and buy online.', accent: 'Life cover', amount: '₹1 Crore', icon: TbHeartHandshake },
  term: { title: '₹1 Crore term cover from', highlight: '₹490/month', sub: 'Pure protection at the lowest premiums. Compare term plans from 15+ insurers with claim settlement ratios above 98%.', accent: 'Term cover', amount: '₹1 Crore', icon: TbUmbrella },
  health: { title: 'Health insurance with', highlight: 'cashless treatment', sub: 'Family floater and individual plans with cashless treatment at 10,000+ network hospitals across India.', accent: 'Health cover', amount: '₹10 Lakh', icon: TbHeartbeat },
  fire: { title: 'Protect property with', highlight: 'Fire Insurance', sub: 'Cover buildings, stock, plant and machinery against fire, lightning, explosion, riots and natural calamities.', accent: 'Property cover', amount: '₹5 Crore', icon: TbFlame },
  motor: { title: 'Renew car & bike insurance in', highlight: '2 minutes', sub: 'Comprehensive and third-party motor insurance with zero-depreciation, roadside assistance and cashless garages.', accent: 'IDV covered', amount: '₹8.4 Lakh', icon: TbCar },
  'home-factory': { title: 'Complete protection for your', highlight: 'home & factory', sub: 'Home insurance for your house and belongings, and package policies for factories — fire, burglary, machinery breakdown, stock and workmen compensation.', accent: 'Sum insured', amount: '₹25 Crore', icon: TbBuildingFactory2 },
};

const insuranceFeatures = {
  life: [
    { icon: TbWallet, title: 'Guaranteed returns', desc: 'Savings plans with assured maturity benefits.' },
    { icon: TbTax, title: 'Tax benefits', desc: 'Premiums deductible under 80C, maturity tax-free under 10(10D).' },
    { icon: TbChartLine, title: 'ULIPs', desc: 'Market-linked growth plus life cover in one plan.' },
    { icon: TbUsers, title: 'Child plans', desc: 'Secure your child\'s education and milestones.' },
    { icon: TbCalendarDollar, title: 'Pension plans', desc: 'Regular income after retirement for life.' },
    { icon: TbHeadset, title: 'Claim assistance', desc: 'Dedicated claim support for your family.' },
  ],
  term: [
    { icon: TbUmbrella, title: 'High cover, low cost', desc: '₹1 Cr cover for less than a cup of coffee a day.' },
    { icon: TbHeartbeat, title: 'Critical illness rider', desc: 'Lump sum on diagnosis of 40+ critical illnesses.' },
    { icon: TbUserShield, title: 'Accidental death rider', desc: 'Additional payout in case of accidental death.' },
    { icon: TbRefresh, title: 'Return of premium', desc: 'Get all premiums back if you outlive the term.' },
    { icon: TbTax, title: 'Tax saving', desc: 'Save up to ₹46,800 a year under 80C.' },
    { icon: TbFileCheck, title: 'Quick issuance', desc: 'Video medicals and policy issued in days.' },
  ],
  health: [
    { icon: TbBuildingHospital, title: '10,000+ hospitals', desc: 'Cashless treatment across the network.' },
    { icon: TbFirstAidKit, title: 'Pre & post hospitalisation', desc: 'Expenses covered 60 days before and 180 days after.' },
    { icon: TbRefresh, title: 'Restore benefit', desc: 'Sum insured restored 100% if exhausted.' },
    { icon: TbUsers, title: 'Family floater', desc: 'One policy for spouse, kids and parents.' },
    { icon: TbTax, title: 'Tax benefit', desc: 'Up to ₹1 lakh deduction under section 80D.' },
    { icon: TbHeartbeat, title: 'Free health check-ups', desc: 'Annual preventive check-ups included.' },
  ],
  fire: [
    { icon: TbFlame, title: 'Fire & allied perils', desc: 'Fire, lightning, explosion and aircraft damage.' },
    { icon: TbHome, title: 'Building & contents', desc: 'Structure, furniture, fixtures and stock.' },
    { icon: TbShieldCheck, title: 'Natural calamities', desc: 'Flood, storm, earthquake (add-on) covered.' },
    { icon: TbUsers, title: 'Riot & strike', desc: 'Malicious damage and civil commotion.' },
    { icon: TbTool, title: 'Debris removal', desc: 'Cost of clearing debris after a loss.' },
    { icon: TbHeadset, title: 'Surveyor support', desc: 'We coordinate surveys and claim settlement.' },
  ],
  motor: [
    { icon: TbCar, title: 'Comprehensive cover', desc: 'Own damage plus third-party liability.' },
    { icon: TbShieldCheck, title: 'Zero depreciation', desc: 'Full claim without deduction for parts.' },
    { icon: TbTool, title: '5,000+ cashless garages', desc: 'Get repairs done without paying upfront.' },
    { icon: TbHeadset, title: '24×7 roadside assistance', desc: 'Towing, flat tyre, fuel delivery and more.' },
    { icon: TbPercentage, title: 'No-claim bonus', desc: 'Up to 50% discount for claim-free years.' },
    { icon: TbBolt, title: 'Instant renewal', desc: 'No inspection for on-time renewals.' },
  ],
  'home-factory': [
    { icon: TbBuildingFactory2, title: 'Plant & machinery', desc: 'Breakdown, fire and accidental damage.' },
    { icon: TbWallet, title: 'Stock & inventory', desc: 'Raw material, WIP and finished goods.' },
    { icon: TbUsers, title: 'Workmen compensation', desc: 'Statutory cover for employees and workers.' },
    { icon: TbLock, title: 'Burglary & theft', desc: 'Loss due to break-ins and theft.' },
    { icon: TbClockHour4, title: 'Business interruption', desc: 'Lost profits while operations are halted.' },
    { icon: TbUserShield, title: 'Public liability', desc: 'Third-party injury or property damage.' },
  ],
};

const insuranceSteps = [
  { title: 'Share basic details', desc: 'Age, city & cover needed' },
  { title: 'Compare quotes', desc: 'Premiums from top insurers' },
  { title: 'Pay online', desc: 'UPI, card or net banking' },
  { title: 'Get policy', desc: 'Policy on email instantly' },
];

const partnerStat = (ins, slug) => {
  if (ins.kind === 'life') return { v: ins.stats.csr, l: 'Claim settlement ratio*' };
  if (slug === 'motor' && ins.stats.garages) return { v: ins.stats.garages, l: 'Cashless garages*' };
  return { v: ins.stats.hospitals, l: 'Network hospitals*' };
};

export const insurancePages = Object.fromEntries(
  insuranceCategories.map((t) => {
    const c = insuranceContent[t.slug];
    const partners = categoryProviders(t.slug);
    return [
      t.slug,
      {
        trail: [{ label: 'Products' }, { label: 'Insurance', to: '/products/insurance' }, { label: t.label }],
        eyebrow: t.label,
        title: c.title,
        highlight: c.highlight,
        sub: c.sub,
        bullets: [`${partners.length} trusted insurance partners`, 'Unbiased expert advice', 'Instant policy issuance', 'Lifetime claim support'],
        visual: 'shield',
        visualProps: { accent: c.accent, amount: c.amount, logos: partners.map((p) => p.id), ratio: '₹0 extra', ratioLabel: 'Same premium as insurer', premium: categoryPlans[t.slug][0].premium },
        ctaLabel: 'Get Free Quote',
        stats: [{ v: String(partners.length), l: 'Insurance partners' }, { v: '₹0', l: 'Advisory fee' }, { v: '24×7', l: 'Claim helpline' }],
        category: t.slug,
        partners: partners.map((p) => ({ ...p, stat: partnerStat(p, t.slug) })),
        partnersTitle: `Compare ${t.short.toLowerCase()} insurance from our partners`,
        plansTitle: `Popular ${t.short.toLowerCase()} insurance plans`,
        plans: categoryPlans[t.slug],
        featuresTitle: `What ${t.label.replace(/ \(.*\)/, '').toLowerCase()} covers`,
        features: insuranceFeatures[t.slug],
        steps: insuranceSteps,
        faqs: [
          { q: `How much ${t.short.toLowerCase()} cover do I need?`, a: 'It depends on your income, liabilities, assets and dependents. Our advisors will help you calculate the right cover at no cost.' },
          { q: 'Does Guardian Enterprises charge any fee?', a: 'No. You pay the same premium as buying directly from the insurer, with free advisory and claim assistance from us.' },
          { q: 'Will you help during claims?', a: 'Yes. Our claim desk coordinates with the insurer, hospital, garage or surveyor and follows up until your claim is settled.' },
        ],
      },
    ];
  }),
);

/** Page for one insurer inside one category, e.g. /products/insurance/health/niva-bupa */
export function insurerPage(categorySlug, id) {
  const cat = getCategory(categorySlug);
  const ins = getInsurer(id);
  if (!cat || !ins || !cat.providers.includes(id)) return null;
  const stat = partnerStat(ins, categorySlug);
  const others = categoryProviders(categorySlug).filter((p) => p.id !== id);
  return {
    trail: [{ label: 'Products' }, { label: 'Insurance', to: '/products/insurance' }, { label: cat.label, to: `/products/insurance/${cat.slug}` }, { label: ins.name }],
    eyebrow: `${cat.short} Insurance partner`,
    title: ins.name,
    highlight: `${cat.short.toLowerCase()} insurance`,
    sub: `Compare ${cat.short.toLowerCase()} insurance plans from ${ins.name}. Get free expert advice, the same premium as the insurer and lifelong claim support from Guardian Enterprises.`,
    bullets: [`${stat.l.replace('*', '')}: ${stat.v}`, 'Same premium as insurer', 'Instant policy issuance', 'Free claim assistance'],
    visual: 'shield',
    visualProps: { accent: ins.name, amount: insuranceContent[categorySlug].amount, ratio: stat.v, ratioLabel: stat.l.replace('*', ''), logo: id, premium: categoryPlans[categorySlug][0].premium },
    ctaLabel: 'Get Free Quote',
    stats: [stat, { v: ins.stats.since ? `Since ${ins.stats.since}` : '—', l: 'In India' }, { v: '₹0', l: 'Advisory fee' }],
    insurer: ins,
    category: categorySlug,
    plansTitle: `${cat.short} insurance plans from ${ins.name}`,
    plans: categoryPlans[categorySlug],
    partners: others.map((p) => ({ ...p, stat: partnerStat(p, categorySlug) })),
    partnersTitle: `Compare with other ${cat.short.toLowerCase()} insurers`,
    featuresTitle: `Why buy ${ins.name} through Guardian`,
    features: insuranceFeatures[categorySlug],
    steps: insuranceSteps,
    faqs: [
      { q: `Is buying ${ins.name} through Guardian costlier?`, a: 'No. Premiums are exactly the same as buying from the insurer directly.' },
      { q: 'Are the plan names and premiums exact?', a: 'Plans and premiums shown are indicative. The final premium depends on age, cover, health/asset details and the insurer\'s underwriting.' },
      { q: 'Who settles the claim?', a: `${ins.name} settles the claim. Guardian Enterprises helps you file it, follows up and stays with you until it is settled.` },
    ],
  };
}

/* =============== LOANS =============== */
const loanContent = {
  personal: { amount: '₹5,00,000', rate: '10.49%', max: '₹40 Lakh', tenure: '1–6 years', sub: 'Instant personal loans for travel, wedding, medical or home renovation. Minimal documents, approval in minutes.' },
  home: { amount: '₹50,00,000', rate: '8.35%', max: '₹10 Crore', tenure: 'Up to 30 years', sub: 'Make your dream home a reality with low-interest home loans, balance transfer and top-up options from leading banks.' },
  car: { amount: '₹8,50,000', rate: '8.75%', max: '100% on-road', tenure: 'Up to 7 years', sub: 'Drive home your new or used car with up to 100% on-road funding and same-day approval.' },
  business: { amount: '₹20,00,000', rate: '14%', max: '₹50 Lakh', tenure: '1–5 years', sub: 'Collateral-free business loans for working capital, expansion and equipment purchase.' },
  gold: { amount: '₹2,00,000', rate: '9.25%', max: '₹1 Crore', tenure: '3–36 months', sub: 'Get instant cash against your gold jewellery with the highest per-gram value and secure vault storage.' },
  education: { amount: '₹25,00,000', rate: '9.50%', max: '₹1.5 Crore', tenure: 'Up to 15 years', sub: 'Fund studies in India or abroad — tuition, living costs and travel covered, with tax benefit on interest.' },
  'against-securities': { amount: '₹10,00,000', rate: '10.25%', max: '₹5 Crore', tenure: 'Up to 3 years', sub: 'Unlock liquidity without selling — pledge your shares, mutual funds or bonds and get an overdraft limit.' },
};

export const loanPages = Object.fromEntries(
  loanTypes.map((l) => {
    const c = loanContent[l.slug];
    return [
      l.slug,
      {
        trail: [{ label: 'Products' }, { label: 'Loans', to: '/products/loans' }, { label: l.label }],
        eyebrow: l.label,
        title: `${l.label} at`,
        highlight: `${c.rate} p.a.*`,
        sub: c.sub,
        bullets: [`Loan up to ${c.max}`, `Tenure ${c.tenure}`, 'Minimal documentation', 'No hidden charges'],
        visual: 'loan',
        visualProps: { amount: c.amount, rate: c.rate, label: l.label },
        ctaLabel: 'Check Eligibility',
        stats: [{ v: c.rate, l: 'Starting rate' }, { v: c.max, l: 'Maximum amount' }, { v: '24 hrs', l: 'Disbursal' }],
        featuresTitle: `Why take a ${l.label.toLowerCase()} with Guardian`,
        features: [
          { icon: TbPercentage, title: 'Lowest rates', desc: 'Compare offers from 30+ banks and NBFCs to get the best deal.' },
          { icon: TbBolt, title: 'Quick approval', desc: 'In-principle approval in as little as 10 minutes.' },
          { icon: TbFileCheck, title: 'Minimal paperwork', desc: 'Digital KYC and income verification.' },
          { icon: TbCalculator, title: 'Flexible EMIs', desc: 'Choose a tenure that fits your monthly budget.' },
          { icon: TbReceiptOff, title: 'Transparent fees', desc: 'All processing fees shown upfront — no surprises.' },
          { icon: TbHeadset, title: 'Loan advisor', desc: 'A dedicated advisor from application to disbursal.' },
        ],
        steps: [
          { title: 'Check eligibility', desc: 'Share income & loan need' },
          { title: 'Compare offers', desc: 'Rates from 30+ lenders' },
          { title: 'Submit documents', desc: 'Upload online securely' },
          { title: 'Get disbursal', desc: 'Money in your bank account' },
        ],
        emi: { principal: parseInt(c.amount.replace(/\D/g, ''), 10), rate: parseFloat(c.rate) },
        faqs: [
          { q: 'Does checking eligibility affect my credit score?', a: 'No. Eligibility checks use a soft enquiry, which does not impact your CIBIL score.' },
          { q: 'Are rates fixed?', a: 'Rates shown are starting rates. Your final rate depends on credit score, income and lender policy.' },
          { q: 'Can I prepay my loan?', a: 'Yes. Floating-rate loans to individuals have no prepayment charges. Fixed-rate loans may carry a small fee.' },
        ],
      },
    ];
  }),
);

export const pageIcons = { TbCash, TbHome, TbBriefcase, TbDiamond, TbSchool, TbFileCertificate };
