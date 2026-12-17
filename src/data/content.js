/*
  News & blog content — SAMPLE articles for the pre-launch site.
  Later these will be written/published from admin.guardian-enterprises (same shape).
  body: array of blocks → { h: 'heading' } | { p: 'paragraph' } | { ul: ['item', ...] } | { quote: 'text' }
*/

export const newsArticles = [
  {
    slug: 'nifty-ends-week-higher-banks-lead', cat: 'markets', title: 'Nifty ends week higher as banking stocks lead the rally', time: '2h ago', date: '17 Dec 2026', read: '3 min', up: true,
    summary: 'Benchmark indices closed the week in the green, with private banks and capital goods stocks contributing most of the gains.',
    body: [
      { p: 'Indian equity benchmarks ended the week on a firm note, with the Nifty 50 gaining a little under one percent and the Sensex adding over 600 points. Buying was led by large private banks, while capital goods and auto stocks also saw steady interest.' },
      { h: 'What drove the market' },
      { ul: ['Strong credit growth data boosted banking stocks', 'Foreign investors turned net buyers for a third straight session', 'Easing crude prices supported oil-marketing companies'] },
      { p: 'Mid-cap and small-cap indices outperformed the benchmarks, reflecting continued retail participation. Market breadth remained positive, with advancing stocks outnumbering decliners.' },
      { h: 'What to watch next week' },
      { p: 'Investors will track global cues, inflation data and the progress of the ongoing IPO pipeline. Analysts suggest staying with quality large caps and using dips to add through SIPs.' },
    ],
  },
  {
    slug: 'midcaps-outperform-fii-buying', cat: 'markets', title: 'Midcaps outperform as FIIs turn net buyers for third straight session', time: '4h ago', date: '17 Dec 2026', read: '4 min', up: true,
    summary: 'Broader markets beat the benchmarks as foreign portfolio investors added to Indian equities.',
    body: [
      { p: 'The Nifty Midcap 100 index rose nearly one percent, outperforming the benchmarks, as foreign institutional investors bought Indian equities for the third session in a row.' },
      { h: 'Sector highlights' },
      { ul: ['Capital goods and defence stocks were the top gainers', 'IT stocks saw mild profit booking', 'PSU banks extended their winning streak'] },
      { p: 'Domestic institutions continued to provide support, backed by steady SIP inflows into mutual funds.' },
    ],
  },
  {
    slug: 'three-mainboard-ipos-next-week', cat: 'ipo', title: 'Three mainboard IPOs open next week: price bands, lot sizes and key dates', time: '5h ago', date: '17 Dec 2026', read: '5 min', up: true,
    summary: 'A busy primary market week ahead with infrastructure, healthcare and SME issues lined up.',
    body: [
      { p: 'The primary market stays active with several issues opening for subscription next week across mainboard and SME platforms.' },
      { h: 'Key things to check before applying' },
      { ul: ['Price band and minimum lot size', 'Objects of the issue — fresh issue vs offer for sale', 'Valuation compared with listed peers', 'Allotment and listing dates'] },
      { p: 'Investors can pre-apply through the Guardian app so their bid is placed on the opening day.' },
    ],
  },
  {
    slug: 'sip-inflows-fresh-high', cat: 'mutual-funds', title: 'SIP inflows hit a fresh monthly high; small-cap funds see record interest', time: '6h ago', date: '17 Dec 2026', read: '3 min', up: true,
    summary: 'Monthly SIP contributions touched a new record as new SIP registrations continued to rise.',
    body: [
      { p: 'Systematic Investment Plan (SIP) inflows reached a new monthly high, reflecting the growing habit of disciplined investing among Indian households.' },
      { h: 'Category trends' },
      { ul: ['Small-cap and mid-cap funds saw the highest net inflows', 'Index funds and ETFs continued to gain popularity', 'Debt funds saw mixed flows'] },
      { quote: 'Steady SIP flows give the market a strong domestic cushion against foreign outflows.' },
    ],
  },
  {
    slug: 'rbi-keeps-repo-rate-unchanged', cat: 'economy', title: 'RBI keeps repo rate unchanged, retains neutral stance on inflation', time: '1d ago', date: '16 Dec 2026', read: '4 min', up: false,
    summary: 'The central bank held rates steady and kept its growth forecast unchanged.',
    body: [
      { p: 'The Reserve Bank of India left the repo rate unchanged and maintained a neutral policy stance, citing a balanced outlook for inflation and growth.' },
      { h: 'What it means for you' },
      { ul: ['Home and car loan EMIs are likely to stay stable', 'FD rates may remain near current levels', 'Debt fund returns stay steady in the near term'] },
    ],
  },
  {
    slug: 'bonus-issue-record-date', cat: 'corporate', title: 'Board approves 1:2 bonus issue and interim dividend; record date fixed', time: '1d ago', date: '16 Dec 2026', read: '2 min', up: true,
    summary: 'Shareholders will receive one bonus share for every two shares held.',
    body: [
      { p: 'The company board approved a 1:2 bonus issue along with an interim dividend. The record date has been fixed for eligibility.' },
      { h: 'How bonus shares work' },
      { p: 'A bonus issue increases the number of shares you hold without changing the total value of your investment. The share price adjusts proportionately on the ex-date.' },
    ],
  },
  {
    slug: 'gdp-estimate-revised-upward', cat: 'economy', title: 'GDP growth estimate revised upward on strong manufacturing data', time: '2d ago', date: '15 Dec 2026', read: '5 min', up: true,
    summary: 'Economists raised full-year growth estimates after robust factory output numbers.',
    body: [
      { p: 'Several economists revised their full-year GDP growth estimates upward after manufacturing and services data came in better than expected.' },
      { ul: ['Manufacturing PMI stayed firmly in expansion territory', 'GST collections remained strong', 'Rural demand showed signs of recovery'] },
    ],
  },
  {
    slug: 'sme-ipo-subscribed-180x', cat: 'ipo', title: 'SME IPO subscribed 180x on final day; strong listing expected', time: '2d ago', date: '15 Dec 2026', read: '3 min', up: true,
    summary: 'Heavy demand from non-institutional investors drove the issue to over 180 times subscription.',
    body: [
      { p: 'An SME IPO saw overwhelming demand on its final day of bidding, with the non-institutional category subscribed several hundred times.' },
      { h: 'A word of caution' },
      { p: 'SME IPOs carry higher risk, larger lot sizes and lower liquidity. Invest only after reading the offer document carefully.' },
    ],
  },
  {
    slug: 'nfo-checklist-this-month', cat: 'mutual-funds', title: 'New fund offers this month: what to check before investing', time: '3d ago', date: '14 Dec 2026', read: '6 min', up: false,
    summary: 'NFOs are not cheaper just because the NAV is ₹10 — here is what actually matters.',
    body: [
      { p: 'Several asset management companies have launched new fund offers (NFOs) this month across thematic, index and hybrid categories.' },
      { h: 'Checklist' },
      { ul: ['Is the strategy different from funds you already own?', 'What is the expense ratio?', 'Who is the fund manager and what is their track record?', 'Does it fit your goal and time horizon?'] },
    ],
  },
  {
    slug: 'q3-earnings-preview', cat: 'corporate', title: 'Q3 earnings preview: IT and banks expected to lead profit growth', time: '3d ago', date: '14 Dec 2026', read: '7 min', up: true,
    summary: 'Analysts expect healthy earnings growth led by financials and technology companies.',
    body: [
      { p: 'The upcoming quarterly earnings season is expected to show steady profit growth, with banks and IT services companies leading.' },
      { ul: ['Banks: healthy loan growth, stable margins', 'IT: deal wins and improving demand', 'Autos: festive-season boost to volumes'] },
    ],
  },
  {
    slug: 'rupee-steady-crude-eases', cat: 'markets', title: 'Rupee steady against dollar; crude prices ease on supply outlook', time: '3d ago', date: '14 Dec 2026', read: '2 min', up: false,
    summary: 'The rupee traded in a narrow range while Brent crude slipped.',
    body: [
      { p: 'The Indian rupee held steady against the US dollar, supported by foreign inflows, while crude oil prices eased on expectations of higher supply.' },
    ],
  },
  {
    slug: 'gold-hits-new-high', cat: 'markets', title: 'Gold climbs to a fresh high as investors seek safety', time: '4d ago', date: '13 Dec 2026', read: '3 min', up: true,
    summary: 'Precious metals rallied on global uncertainty and central bank buying.',
    body: [
      { p: 'Gold prices touched a new high on MCX as investors moved towards safe-haven assets. Silver also gained.' },
      { p: 'Investors can take exposure through gold ETFs, gold funds or sovereign gold bonds instead of physical gold.' },
    ],
  },
];

export const blogCategories = ['Mutual Funds', 'Stocks', 'Insurance', 'Tax Planning', 'Personal Finance', 'IPO'];

export const blogs = [
  {
    slug: 'sip-vs-lumpsum', cat: 'Mutual Funds', title: 'SIP vs Lumpsum: which is better for you?', date: '12 Dec 2026', read: '6 min', featured: true,
    excerpt: 'Both work — but for different situations. Here is a simple way to decide how to invest your money.',
    body: [
      { p: 'One of the most common questions new investors ask is whether to invest through a SIP or put in a lump sum. The honest answer: it depends on your cash flow and how you react to market swings.' },
      { h: 'When SIP makes sense' },
      { ul: ['You earn a monthly salary and want to invest regularly', 'You don’t want to worry about market timing', 'You want rupee-cost averaging during volatile markets'] },
      { h: 'When lumpsum makes sense' },
      { ul: ['You have a bonus, inheritance or maturity amount', 'Markets have corrected meaningfully', 'Your time horizon is long (7+ years)'] },
      { h: 'The middle path: STP' },
      { p: 'Park the lump sum in a liquid fund and transfer a fixed amount every month into an equity fund using a Systematic Transfer Plan. You get the discipline of SIP with the money already set aside.' },
      { quote: 'Time in the market matters more than timing the market.' },
    ],
  },
  {
    slug: 'how-to-choose-mutual-fund', cat: 'Mutual Funds', title: 'How to choose the right mutual fund in 5 steps', date: '9 Dec 2026', read: '7 min',
    excerpt: 'Returns are only one part of the story. Look at these five things before picking a fund.',
    body: [
      { p: 'With thousands of schemes available, choosing a mutual fund can feel overwhelming. Follow these five steps to narrow it down.' },
      { h: '1. Start with your goal' }, { p: 'Short-term goals (under 3 years) suit debt funds; long-term goals suit equity funds.' },
      { h: '2. Pick the category' }, { p: 'Large cap for stability, flexi cap for flexibility, mid and small cap for higher growth with higher risk.' },
      { h: '3. Check consistency' }, { p: 'Look at 3-, 5- and 7-year returns against the benchmark and category average — not just last year.' },
      { h: '4. Mind the cost' }, { p: 'Choose direct plans and compare expense ratios within the category.' },
      { h: '5. Don’t over-diversify' }, { p: 'Three to five well-chosen funds are enough for most investors.' },
    ],
  },
  {
    slug: 'term-insurance-guide', cat: 'Insurance', title: 'Term insurance: how much cover do you really need?', date: '6 Dec 2026', read: '5 min', featured: true,
    excerpt: 'A simple rule of thumb and the mistakes to avoid when buying your first term plan.',
    body: [
      { p: 'Term insurance is the simplest and cheapest way to protect your family financially. But many people buy too little cover.' },
      { h: 'The rule of thumb' }, { p: 'Aim for a cover of at least 10–15 times your annual income, plus any outstanding loans.' },
      { h: 'Mistakes to avoid' },
      { ul: ['Buying cover only till 50 — choose till at least 60–65', 'Hiding health or smoking habits', 'Mixing insurance with investment', 'Ignoring the claim settlement ratio'] },
      { p: 'Compare plans from HDFC Life, ICICI Prudential, Axis Max Life, Tata AIA and others on our term insurance page.' },
    ],
  },
  {
    slug: 'health-insurance-family-floater', cat: 'Insurance', title: 'Family floater vs individual health insurance', date: '2 Dec 2026', read: '5 min',
    excerpt: 'Which health plan structure gives your family better protection for the premium you pay?',
    body: [
      { p: 'A family floater covers all members under one sum insured, while individual plans give each person their own cover.' },
      { h: 'Choose a floater if' }, { ul: ['Your family is young and healthy', 'You want a lower overall premium'] },
      { h: 'Choose individual plans if' }, { ul: ['Parents are older or have health conditions', 'You want dedicated cover for each person'] },
      { p: 'Many families combine a floater for spouse and kids with a separate senior-citizen plan for parents.' },
    ],
  },
  {
    slug: 'save-tax-80c', cat: 'Tax Planning', title: 'Save up to ₹46,800 tax with Section 80C', date: '28 Nov 2026', read: '6 min', featured: true,
    excerpt: 'ELSS, PPF, life insurance and more — the best ways to use your ₹1.5 lakh 80C limit.',
    body: [
      { p: 'Section 80C lets you reduce taxable income by up to ₹1.5 lakh a year under the old tax regime.' },
      { h: 'Popular 80C options' },
      { ul: ['ELSS mutual funds — shortest lock-in of 3 years', 'PPF — safe, tax-free returns, 15-year tenure', 'Life insurance premiums', 'EPF and VPF contributions', 'Principal repayment on home loan', 'Children’s tuition fees'] },
      { h: 'Our pick' }, { p: 'For most young investors, ELSS offers the best mix of growth potential and a short lock-in.' },
    ],
  },
  {
    slug: 'old-vs-new-tax-regime', cat: 'Tax Planning', title: 'Old vs new tax regime: which one should you choose?', date: '24 Nov 2026', read: '7 min',
    excerpt: 'If your deductions are low, the new regime may save you more. Here is how to compare.',
    body: [
      { p: 'The new tax regime has lower slab rates but removes most deductions. The old regime has higher rates but lets you claim 80C, 80D, HRA and home loan interest.' },
      { h: 'Quick test' }, { p: 'Add up all your deductions. If they are small compared to your income, the new regime is usually better.' },
    ],
  },
  {
    slug: 'beginners-guide-stock-market', cat: 'Stocks', title: 'Beginner’s guide to investing in the stock market', date: '20 Nov 2026', read: '8 min',
    excerpt: 'From opening a demat account to placing your first order — everything you need to start.',
    body: [
      { p: 'Investing in stocks means owning a small part of a business. Over the long term, good businesses grow — and so does your wealth.' },
      { h: 'Step 1: Open a demat & trading account' }, { p: 'It takes about 10 minutes with PAN, Aadhaar and bank details.' },
      { h: 'Step 2: Learn the basics' }, { ul: ['Market cap, P/E ratio and earnings', 'Difference between delivery and intraday', 'How orders work: market vs limit'] },
      { h: 'Step 3: Start small' }, { p: 'Begin with quality large-cap companies and add gradually. Avoid tips and leverage when starting out.' },
    ],
  },
  {
    slug: 'what-is-mtf', cat: 'Stocks', title: 'What is MTF and when should you use it?', date: '16 Nov 2026', read: '5 min',
    excerpt: 'Margin Trading Facility can multiply your buying power — and your risk. Use it wisely.',
    body: [
      { p: 'Margin Trading Facility lets you buy stocks by paying only part of the value; the broker funds the rest and charges daily interest.' },
      { h: 'Use MTF when' }, { ul: ['You have high conviction in a quality stock', 'You expect a move within weeks, not years', 'You can add margin if the price falls'] },
      { h: 'Avoid MTF when' }, { ul: ['Trading volatile or illiquid stocks', 'You cannot afford a margin call'] },
    ],
  },
  {
    slug: 'emergency-fund', cat: 'Personal Finance', title: 'Why you need an emergency fund before investing', date: '12 Nov 2026', read: '4 min',
    excerpt: 'Six months of expenses, kept safe and liquid — your first and most important investment.',
    body: [
      { p: 'An emergency fund protects your long-term investments from being sold at the wrong time.' },
      { h: 'How much' }, { p: 'Keep 6 months of essential expenses — more if your income is irregular.' },
      { h: 'Where to keep it' }, { ul: ['Savings account (part of it)', 'Liquid mutual funds', 'Short-term FDs'] },
    ],
  },
  {
    slug: '50-30-20-budget', cat: 'Personal Finance', title: 'The 50-30-20 rule: a simple budget that works', date: '8 Nov 2026', read: '4 min',
    excerpt: 'Split your income into needs, wants and savings — and automate the savings part.',
    body: [
      { p: 'The 50-30-20 rule is an easy way to manage money without tracking every rupee.' },
      { ul: ['50% for needs — rent, groceries, EMIs', '30% for wants — dining, travel, shopping', '20% for savings and investments — SIPs, insurance, emergency fund'] },
      { p: 'Set up your SIPs to go out on salary day so saving happens first.' },
    ],
  },
  {
    slug: 'how-to-apply-ipo', cat: 'IPO', title: 'How to apply for an IPO using UPI', date: '4 Nov 2026', read: '4 min', featured: true,
    excerpt: 'A step-by-step walkthrough of bidding, UPI mandate, allotment and listing.',
    body: [
      { p: 'Applying for an IPO is simple once your demat account is ready.' },
      { h: 'Steps' }, { ul: ['Open the IPO section and choose an issue', 'Enter number of lots and bid at cut-off price', 'Approve the UPI mandate in your UPI app', 'Check allotment on the allotment date', 'Shares are credited a day before listing'] },
      { p: 'If you don’t get an allotment, the blocked money is released automatically.' },
    ],
  },
  {
    slug: 'mainboard-vs-sme-ipo', cat: 'IPO', title: 'Mainboard vs SME IPO: key differences', date: '1 Nov 2026', read: '5 min',
    excerpt: 'Lot size, risk, liquidity and regulation — what changes between the two.',
    body: [
      { p: 'Both let you invest in a company before it lists, but they are very different in size and risk.' },
      { ul: ['Mainboard: larger companies, smaller lot sizes, higher liquidity', 'SME: smaller companies, lot sizes often ₹1 lakh+, lower liquidity, higher risk'] },
      { p: 'Read the offer document carefully — especially for SME issues.' },
    ],
  },
];

export const getNews = (slug) => newsArticles.find((a) => a.slug === slug);
export const getBlog = (slug) => blogs.find((b) => b.slug === slug);
export const blogSlug = (cat) => cat.toLowerCase().replace(/\s+/g, '-');
