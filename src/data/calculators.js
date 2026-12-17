/*
  Calculator definitions. Each calculator = inputs + a pure compute() function.
  compute(values) returns:
    primary: { label, value }          — big result
    rows:    [{ label, value, tone }]  — breakdown (value is a number in ₹ unless `fmt` given)
    split:   [{ label, value }]        — optional donut (2 parts)
    series:  [{ x, a, b }]             — optional yearly chart (a = invested, b = total value)
*/
import {
  TbCalendarDollar, TbStairsUp, TbCoins, TbCashBanknote, TbChartArrowsVertical, TbBuildingBank, TbPigMoney,
  TbShieldCheck, TbUserCheck, TbHome, TbBeach, TbPercentage, TbMathFunction, TbReceiptTax, TbArrowsExchange,
} from 'react-icons/tb';

const sipFV = (p, annual, months) => {
  const i = annual / 1200;
  return i ? p * (((1 + i) ** months - 1) / i) * (1 + i) : p * months;
};

export const calcGroups = ['Investment', 'Savings & Deposits', 'Loans', 'Retirement', 'Tax & Trading'];

export const calculators = [
  {
    slug: 'sip', name: 'SIP Calculator', group: 'Investment', icon: TbCalendarDollar,
    short: 'Estimate returns on monthly SIP investments',
    inputs: [
      { key: 'p', label: 'Monthly investment', min: 100, max: 200000, step: 100, def: 5000, fmt: 'inr' },
      { key: 'r', label: 'Expected return (p.a.)', min: 1, max: 30, step: 0.5, def: 12, fmt: 'pct' },
      { key: 'n', label: 'Time period', min: 1, max: 40, step: 1, def: 10, fmt: 'yr' },
    ],
    compute: ({ p, r, n }) => {
      const v = sipFV(p, r, n * 12), inv = p * n * 12;
      return {
        primary: { label: 'Total value', value: v },
        rows: [{ label: 'Invested amount', value: inv }, { label: 'Est. returns', value: v - inv, tone: 'up' }],
        split: [{ label: 'Invested', value: inv }, { label: 'Returns', value: v - inv }],
        series: Array.from({ length: n }, (_, y) => ({ x: y + 1, a: p * 12 * (y + 1), b: sipFV(p, r, (y + 1) * 12) })),
      };
    },
    about: 'A Systematic Investment Plan (SIP) lets you invest a fixed amount in a mutual fund every month. This calculator shows how your monthly investment can grow with compounding over time.',
    formula: 'FV = P × [((1 + i)ⁿ − 1) / i] × (1 + i), where P = monthly amount, i = monthly return, n = number of months.',
  },
  {
    slug: 'step-up-sip', name: 'Step-up SIP Calculator', group: 'Investment', icon: TbStairsUp,
    short: 'SIP that increases every year with your income',
    inputs: [
      { key: 'p', label: 'Starting monthly SIP', min: 500, max: 100000, step: 500, def: 5000, fmt: 'inr' },
      { key: 's', label: 'Annual step-up', min: 0, max: 50, step: 1, def: 10, fmt: 'pct' },
      { key: 'r', label: 'Expected return (p.a.)', min: 1, max: 30, step: 0.5, def: 12, fmt: 'pct' },
      { key: 'n', label: 'Time period', min: 1, max: 40, step: 1, def: 15, fmt: 'yr' },
    ],
    compute: ({ p, s, r, n }) => {
      const i = r / 1200;
      let bal = 0, inv = 0, amt = p;
      const series = [];
      for (let y = 1; y <= n; y++) {
        for (let m = 0; m < 12; m++) { bal = (bal + amt) * (1 + i); inv += amt; }
        series.push({ x: y, a: inv, b: bal });
        amt *= 1 + s / 100;
      }
      const flat = sipFV(p, r, n * 12);
      return {
        primary: { label: 'Total value', value: bal },
        rows: [{ label: 'Total invested', value: inv }, { label: 'Est. returns', value: bal - inv, tone: 'up' }, { label: 'Extra vs regular SIP', value: bal - flat, tone: 'up' }],
        split: [{ label: 'Invested', value: inv }, { label: 'Returns', value: bal - inv }],
        series,
      };
    },
    about: 'A step-up SIP increases your monthly investment by a fixed percentage every year — matching salary hikes and dramatically boosting your final corpus.',
    formula: 'Each year the monthly SIP grows by the step-up %, and every instalment compounds monthly at the expected return.',
  },
  {
    slug: 'lumpsum', name: 'Lumpsum Calculator', group: 'Investment', icon: TbCoins,
    short: 'Returns on a one-time investment',
    inputs: [
      { key: 'p', label: 'Total investment', min: 1000, max: 10000000, step: 1000, def: 100000, fmt: 'inr' },
      { key: 'r', label: 'Expected return (p.a.)', min: 1, max: 30, step: 0.5, def: 12, fmt: 'pct' },
      { key: 'n', label: 'Time period', min: 1, max: 40, step: 1, def: 10, fmt: 'yr' },
    ],
    compute: ({ p, r, n }) => {
      const v = p * (1 + r / 100) ** n;
      return {
        primary: { label: 'Total value', value: v },
        rows: [{ label: 'Invested amount', value: p }, { label: 'Est. returns', value: v - p, tone: 'up' }],
        split: [{ label: 'Invested', value: p }, { label: 'Returns', value: v - p }],
        series: Array.from({ length: n }, (_, y) => ({ x: y + 1, a: p, b: p * (1 + r / 100) ** (y + 1) })),
      };
    },
    about: 'Invest a lump sum once and let it compound. Useful for bonuses, maturity proceeds or any idle cash.',
    formula: 'FV = P × (1 + r)ⁿ',
  },
  {
    slug: 'swp', name: 'SWP Calculator', group: 'Investment', icon: TbCashBanknote,
    short: 'Regular monthly income from your corpus',
    inputs: [
      { key: 'c', label: 'Total investment', min: 100000, max: 50000000, step: 50000, def: 2500000, fmt: 'inr' },
      { key: 'w', label: 'Monthly withdrawal', min: 1000, max: 500000, step: 1000, def: 15000, fmt: 'inr' },
      { key: 'r', label: 'Expected return (p.a.)', min: 1, max: 20, step: 0.5, def: 8, fmt: 'pct' },
      { key: 'n', label: 'Time period', min: 1, max: 30, step: 1, def: 10, fmt: 'yr' },
    ],
    compute: ({ c, w, r, n }) => {
      const i = r / 1200;
      let bal = c, out = 0;
      const series = [];
      for (let y = 1; y <= n; y++) {
        for (let m = 0; m < 12 && bal > 0; m++) { bal = bal * (1 + i) - w; out += w; }
        series.push({ x: y, a: out, b: Math.max(0, bal) });
      }
      return {
        primary: { label: 'Final value', value: Math.max(0, bal) },
        rows: [{ label: 'Total investment', value: c }, { label: 'Total withdrawal', value: out }, { label: 'Corpus lasts', value: bal > 0 ? `${n}+ years` : 'Runs out early', fmt: 'text' }],
        split: [{ label: 'Withdrawn', value: out }, { label: 'Remaining', value: Math.max(0, bal) }],
        series, seriesLabels: ['Withdrawn so far', 'Balance'],
      };
    },
    about: 'A Systematic Withdrawal Plan (SWP) pays you a fixed amount every month from your mutual fund investment while the rest stays invested.',
    formula: 'Each month: balance = balance × (1 + i) − withdrawal.',
  },
  {
    slug: 'cagr', name: 'CAGR Calculator', group: 'Investment', icon: TbChartArrowsVertical,
    short: 'Annual growth rate of an investment',
    inputs: [
      { key: 'a', label: 'Initial value', min: 1000, max: 10000000, step: 1000, def: 100000, fmt: 'inr' },
      { key: 'b', label: 'Final value', min: 1000, max: 50000000, step: 1000, def: 250000, fmt: 'inr' },
      { key: 'n', label: 'Duration', min: 1, max: 40, step: 1, def: 5, fmt: 'yr' },
    ],
    compute: ({ a, b, n }) => {
      const g = ((b / a) ** (1 / n) - 1) * 100;
      return {
        primary: { label: 'CAGR', value: `${g.toFixed(2)}%`, fmt: 'text' },
        rows: [{ label: 'Absolute return', value: `${(((b - a) / a) * 100).toFixed(1)}%`, fmt: 'text' }, { label: 'Total gain', value: b - a, tone: b >= a ? 'up' : 'down' }],
        split: [{ label: 'Initial', value: a }, { label: 'Gain', value: Math.max(0, b - a) }],
      };
    },
    about: 'Compound Annual Growth Rate (CAGR) is the steady yearly rate at which an investment would have grown from its initial to its final value.',
    formula: 'CAGR = (Final / Initial)^(1 / years) − 1',
  },
  {
    slug: 'fd', name: 'FD Calculator', group: 'Savings & Deposits', icon: TbBuildingBank,
    short: 'Maturity value of a fixed deposit',
    inputs: [
      { key: 'p', label: 'Deposit amount', min: 1000, max: 10000000, step: 1000, def: 100000, fmt: 'inr' },
      { key: 'r', label: 'Interest rate (p.a.)', min: 1, max: 12, step: 0.05, def: 7, fmt: 'pct' },
      { key: 'n', label: 'Time period', min: 1, max: 10, step: 1, def: 5, fmt: 'yr' },
    ],
    compute: ({ p, r, n }) => {
      const v = p * (1 + r / 400) ** (4 * n);
      return {
        primary: { label: 'Maturity value', value: v },
        rows: [{ label: 'Invested amount', value: p }, { label: 'Total interest', value: v - p, tone: 'up' }],
        split: [{ label: 'Principal', value: p }, { label: 'Interest', value: v - p }],
        series: Array.from({ length: n }, (_, y) => ({ x: y + 1, a: p, b: p * (1 + r / 400) ** (4 * (y + 1)) })),
      };
    },
    about: 'Calculate the maturity amount of a bank or corporate fixed deposit with quarterly compounding.',
    formula: 'A = P × (1 + r/4)^(4n)',
  },
  {
    slug: 'rd', name: 'RD Calculator', group: 'Savings & Deposits', icon: TbPigMoney,
    short: 'Maturity of a recurring deposit',
    inputs: [
      { key: 'p', label: 'Monthly deposit', min: 500, max: 200000, step: 500, def: 5000, fmt: 'inr' },
      { key: 'r', label: 'Interest rate (p.a.)', min: 1, max: 12, step: 0.05, def: 6.8, fmt: 'pct' },
      { key: 'n', label: 'Time period', min: 1, max: 10, step: 1, def: 5, fmt: 'yr' },
    ],
    compute: ({ p, r, n }) => {
      const m = n * 12;
      let v = 0;
      for (let k = 0; k < m; k++) v += p * (1 + r / 400) ** ((4 * (m - k)) / 12);
      const inv = p * m;
      return {
        primary: { label: 'Maturity value', value: v },
        rows: [{ label: 'Invested amount', value: inv }, { label: 'Total interest', value: v - inv, tone: 'up' }],
        split: [{ label: 'Deposits', value: inv }, { label: 'Interest', value: v - inv }],
      };
    },
    about: 'A Recurring Deposit lets you save a fixed amount every month and earn FD-like interest.',
    formula: 'Each monthly deposit compounds quarterly until maturity.',
  },
  {
    slug: 'ppf', name: 'PPF Calculator', group: 'Savings & Deposits', icon: TbShieldCheck,
    short: 'Public Provident Fund maturity',
    inputs: [
      { key: 'p', label: 'Yearly investment', min: 500, max: 150000, step: 500, def: 150000, fmt: 'inr' },
      { key: 'r', label: 'Interest rate (p.a.)', min: 6, max: 9, step: 0.1, def: 7.1, fmt: 'pct' },
      { key: 'n', label: 'Time period', min: 15, max: 50, step: 5, def: 15, fmt: 'yr' },
    ],
    compute: ({ p, r, n }) => {
      const i = r / 100;
      const fv = (y) => p * (((1 + i) ** y - 1) / i) * (1 + i);
      const v = fv(n), inv = p * n;
      return {
        primary: { label: 'Maturity value', value: v },
        rows: [{ label: 'Invested amount', value: inv }, { label: 'Total interest (tax-free)', value: v - inv, tone: 'up' }],
        split: [{ label: 'Invested', value: inv }, { label: 'Interest', value: v - inv }],
        series: Array.from({ length: n }, (_, y) => ({ x: y + 1, a: p * (y + 1), b: fv(y + 1) })),
      };
    },
    about: 'PPF is a government-backed 15-year savings scheme with tax-free interest and deduction under section 80C.',
    formula: 'F = P × [((1 + i)ⁿ − 1) / i] × (1 + i), compounded yearly.',
  },
  {
    slug: 'emi', name: 'EMI Calculator', group: 'Loans', icon: TbHome,
    short: 'Monthly EMI for home, car or personal loans',
    inputs: [
      { key: 'p', label: 'Loan amount', min: 50000, max: 20000000, step: 50000, def: 2500000, fmt: 'inr' },
      { key: 'r', label: 'Interest rate (p.a.)', min: 5, max: 24, step: 0.05, def: 8.5, fmt: 'pct' },
      { key: 'n', label: 'Loan tenure', min: 1, max: 30, step: 1, def: 20, fmt: 'yr' },
    ],
    compute: ({ p, r, n }) => {
      const i = r / 1200, m = n * 12;
      const emi = (p * i * (1 + i) ** m) / ((1 + i) ** m - 1);
      const total = emi * m;
      let bal = p;
      const series = [];
      for (let y = 1; y <= n; y++) {
        for (let k = 0; k < 12; k++) bal -= emi - bal * i;
        series.push({ x: y, a: p - Math.max(0, bal), b: Math.max(0, bal) });
      }
      return {
        primary: { label: 'Monthly EMI', value: emi },
        rows: [{ label: 'Principal amount', value: p }, { label: 'Total interest', value: total - p, tone: 'down' }, { label: 'Total payable', value: total }],
        split: [{ label: 'Principal', value: p }, { label: 'Interest', value: total - p }],
        series, seriesLabels: ['Principal repaid', 'Outstanding'],
      };
    },
    about: 'Plan any loan by knowing your monthly EMI, total interest and repayment schedule in advance.',
    formula: 'EMI = P × i × (1 + i)ⁿ / ((1 + i)ⁿ − 1)',
  },
  {
    slug: 'retirement', name: 'Retirement Calculator', group: 'Retirement', icon: TbBeach,
    short: 'Corpus and SIP needed to retire comfortably',
    inputs: [
      { key: 'age', label: 'Current age', min: 18, max: 55, step: 1, def: 30, fmt: 'yr' },
      { key: 'ret', label: 'Retirement age', min: 40, max: 70, step: 1, def: 60, fmt: 'yr' },
      { key: 'e', label: 'Monthly expenses today', min: 10000, max: 500000, step: 5000, def: 50000, fmt: 'inr' },
      { key: 'inf', label: 'Inflation (p.a.)', min: 3, max: 10, step: 0.5, def: 6, fmt: 'pct' },
      { key: 'r', label: 'Expected return (p.a.)', min: 6, max: 15, step: 0.5, def: 12, fmt: 'pct' },
    ],
    compute: ({ age, ret, e, inf, r }) => {
      const yrs = Math.max(1, ret - age);
      const expRet = e * (1 + inf / 100) ** yrs;
      const corpus = expRet * 12 * 25;
      const sip = corpus / sipFV(1, r, yrs * 12);
      return {
        primary: { label: 'Corpus needed', value: corpus },
        rows: [{ label: 'Monthly expenses at retirement', value: expRet }, { label: 'Monthly SIP needed', value: sip, tone: 'up' }, { label: 'Years to retirement', value: `${yrs} years`, fmt: 'text' }],
      };
    },
    about: 'Find out how much you need at retirement (using the 25× annual expenses rule) and the SIP required to get there.',
    formula: 'Corpus = monthly expenses at retirement × 12 × 25. SIP is solved from the SIP future value formula.',
  },
  {
    slug: 'nps', name: 'NPS Calculator', group: 'Retirement', icon: TbUserCheck,
    short: 'Pension and lump sum from NPS',
    inputs: [
      { key: 'p', label: 'Monthly contribution', min: 500, max: 100000, step: 500, def: 5000, fmt: 'inr' },
      { key: 'age', label: 'Current age', min: 18, max: 59, step: 1, def: 30, fmt: 'yr' },
      { key: 'r', label: 'Expected return (p.a.)', min: 6, max: 14, step: 0.5, def: 10, fmt: 'pct' },
      { key: 'ann', label: 'Annuity purchase', min: 40, max: 100, step: 5, def: 40, fmt: 'pct' },
    ],
    compute: ({ p, age, r, ann }) => {
      const yrs = 60 - age;
      const corpus = sipFV(p, r, yrs * 12);
      const annuity = corpus * (ann / 100);
      return {
        primary: { label: 'Monthly pension (est.)', value: (annuity * 0.06) / 12 },
        rows: [{ label: 'Total corpus at 60', value: corpus }, { label: 'Lump sum withdrawal', value: corpus - annuity, tone: 'up' }, { label: 'Total invested', value: p * yrs * 12 }],
        split: [{ label: 'Lump sum', value: corpus - annuity }, { label: 'Annuity', value: annuity }],
      };
    },
    about: 'Estimate your NPS corpus at 60, the lump sum you can withdraw and the pension from the annuity (assumed at 6% p.a.).',
    formula: 'Corpus from SIP future value; pension = annuity amount × 6% ÷ 12.',
  },
  {
    slug: 'compound-interest', name: 'Compound Interest Calculator', group: 'Savings & Deposits', icon: TbMathFunction,
    short: 'Interest earned on interest over time',
    inputs: [
      { key: 'p', label: 'Principal', min: 1000, max: 10000000, step: 1000, def: 100000, fmt: 'inr' },
      { key: 'r', label: 'Interest rate (p.a.)', min: 1, max: 30, step: 0.5, def: 10, fmt: 'pct' },
      { key: 'n', label: 'Time period', min: 1, max: 40, step: 1, def: 10, fmt: 'yr' },
      { key: 'f', label: 'Compounding', type: 'select', def: 4, options: [[1, 'Yearly'], [2, 'Half-yearly'], [4, 'Quarterly'], [12, 'Monthly']] },
    ],
    compute: ({ p, r, n, f }) => {
      const v = p * (1 + r / (100 * f)) ** (f * n);
      return {
        primary: { label: 'Total amount', value: v },
        rows: [{ label: 'Principal', value: p }, { label: 'Compound interest', value: v - p, tone: 'up' }, { label: 'Simple interest would be', value: (p * r * n) / 100 }],
        split: [{ label: 'Principal', value: p }, { label: 'Interest', value: v - p }],
        series: Array.from({ length: n }, (_, y) => ({ x: y + 1, a: p, b: p * (1 + r / (100 * f)) ** (f * (y + 1)) })),
      };
    },
    about: 'See how compounding frequency changes the final amount.',
    formula: 'A = P × (1 + r/f)^(f × n)',
  },
  {
    slug: 'simple-interest', name: 'Simple Interest Calculator', group: 'Savings & Deposits', icon: TbPercentage,
    short: 'Interest on principal only',
    inputs: [
      { key: 'p', label: 'Principal', min: 1000, max: 10000000, step: 1000, def: 100000, fmt: 'inr' },
      { key: 'r', label: 'Interest rate (p.a.)', min: 1, max: 30, step: 0.5, def: 8, fmt: 'pct' },
      { key: 'n', label: 'Time period', min: 1, max: 30, step: 1, def: 5, fmt: 'yr' },
    ],
    compute: ({ p, r, n }) => {
      const si = (p * r * n) / 100;
      return {
        primary: { label: 'Total amount', value: p + si },
        rows: [{ label: 'Principal', value: p }, { label: 'Simple interest', value: si, tone: 'up' }],
        split: [{ label: 'Principal', value: p }, { label: 'Interest', value: si }],
      };
    },
    about: 'Simple interest is calculated only on the original principal, not on accumulated interest.',
    formula: 'SI = P × R × T / 100',
  },
  {
    slug: 'gst', name: 'GST Calculator', group: 'Tax & Trading', icon: TbReceiptTax,
    short: 'Add or remove GST from a price',
    inputs: [
      { key: 'a', label: 'Amount', min: 100, max: 10000000, step: 100, def: 10000, fmt: 'inr' },
      { key: 'g', label: 'GST rate', type: 'select', def: 18, options: [[5, '5%'], [12, '12%'], [18, '18%'], [28, '28%']] },
      { key: 'mode', label: 'Amount is', type: 'select', def: 0, options: [[0, 'Excluding GST'], [1, 'Including GST']] },
    ],
    compute: ({ a, g, mode }) => {
      const base = mode ? a / (1 + g / 100) : a;
      const tax = base * (g / 100);
      return {
        primary: { label: 'Total (incl. GST)', value: base + tax },
        rows: [{ label: 'Net amount', value: base }, { label: `GST @ ${g}%`, value: tax }, { label: 'CGST / SGST each', value: tax / 2 }],
        split: [{ label: 'Net', value: base }, { label: 'GST', value: tax }],
      };
    },
    about: 'Quickly add GST to a base price or extract GST from an inclusive price.',
    formula: 'GST = base × rate. Inclusive: base = amount ÷ (1 + rate).',
  },
  {
    slug: 'brokerage', name: 'Brokerage Calculator', group: 'Tax & Trading', icon: TbArrowsExchange,
    short: 'Charges & net profit on a trade',
    inputs: [
      { key: 'buy', label: 'Buy price', min: 1, max: 20000, step: 1, def: 1000, fmt: 'inr' },
      { key: 'sell', label: 'Sell price', min: 1, max: 20000, step: 1, def: 1050, fmt: 'inr' },
      { key: 'q', label: 'Quantity', min: 1, max: 10000, step: 1, def: 100, fmt: 'num' },
      { key: 'seg', label: 'Segment', type: 'select', def: 0, options: [[0, 'Equity delivery'], [1, 'Equity intraday']] },
    ],
    compute: ({ buy, sell, q, seg }) => {
      const bt = buy * q, st = sell * q, turnover = bt + st;
      const brokerage = seg ? Math.min(20, bt * 0.001) + Math.min(20, st * 0.001) : 0;
      const stt = seg ? st * 0.00025 : turnover * 0.001;
      const exch = turnover * 0.0000297;
      const sebi = turnover * 0.000001;
      const stamp = seg ? bt * 0.00003 : bt * 0.00015;
      const gst = (brokerage + exch + sebi) * 0.18;
      const dp = seg ? 0 : 20 * 1.18;
      const total = brokerage + stt + exch + sebi + stamp + gst + dp;
      const gross = st - bt;
      return {
        primary: { label: 'Net P&L', value: gross - total, tone: gross - total >= 0 ? 'up' : 'down' },
        rows: [
          { label: 'Turnover', value: turnover },
          { label: 'Brokerage', value: brokerage },
          { label: seg ? 'STT (sell side)' : 'STT', value: stt },
          { label: 'Exchange + SEBI fees', value: exch + sebi },
          { label: 'Stamp duty', value: stamp },
          { label: 'GST', value: gst },
          ...(seg ? [] : [{ label: 'DP charges', value: dp }]),
          { label: 'Total charges', value: total, tone: 'down' },
          { label: 'Points to breakeven', value: (total / q).toFixed(2), fmt: 'text' },
        ],
      };
    },
    about: 'See every charge on a trade — brokerage, STT, exchange fees, stamp duty, GST and DP — and your net profit.',
    formula: 'Net P&L = (sell − buy) × qty − all charges. Charges are indicative and follow current statutory rates.',
  },
];

export const getCalc = (slug) => calculators.find((c) => c.slug === slug);
