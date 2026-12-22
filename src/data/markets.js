/*
  Market data shown on MTF & Corporate Bonds pages.
  All numbers are INDICATIVE placeholders. Later these will come from admin.guardian-enterprises
  (or a market-data API); keep the shape the same so pages don't need to change.
  `logo` = file name in src/assets/logos (falls back to initials if missing).
*/
import { contentValue } from '../services/content';

export const mtfStocks = [
  { name: 'HDFC Bank', symbol: 'HDFCBANK', logo: 'hdfc-bank', price: 1712, leverage: 4.0, sector: 'Banking' },
  { name: 'ICICI Bank', symbol: 'ICICIBANK', logo: 'icici-bank', price: 1298, leverage: 4.0, sector: 'Banking' },
  { name: 'State Bank of India', symbol: 'SBIN', logo: 'sbi', price: 812, leverage: 3.33, sector: 'Banking' },
  { name: 'Axis Bank', symbol: 'AXISBANK', logo: 'axis-bank', price: 1146, leverage: 3.33, sector: 'Banking' },
  { name: 'Reliance Industries', symbol: 'RELIANCE', logo: 'reliance', price: 1265, leverage: 4.0, sector: 'Energy', color: '#B8860B' },
  { name: 'Tata Consultancy Services', symbol: 'TCS', logo: 'tcs', price: 3912, leverage: 3.5, sector: 'IT' },
  { name: 'Infosys', symbol: 'INFY', logo: 'infosys', price: 1873, leverage: 3.5, sector: 'IT' },
  { name: 'Larsen & Toubro', symbol: 'LT', logo: 'lt', price: 3612, leverage: 3.33, sector: 'Infra' },
  { name: 'Bharti Airtel', symbol: 'BHARTIARTL', logo: 'airtel', price: 1598, leverage: 3.33, sector: 'Telecom' },
  { name: 'ITC', symbol: 'ITC', logo: 'itc', price: 468, leverage: 4.0, sector: 'FMCG' },
  { name: 'Hindustan Unilever', symbol: 'HINDUNILVR', logo: 'hul', price: 2384, leverage: 4.0, sector: 'FMCG' },
  { name: 'Tata Motors', symbol: 'TATAMOTORS', logo: 'tata-motors', price: 786, leverage: 2.5, sector: 'Auto' },
  { name: 'Maruti Suzuki', symbol: 'MARUTI', logo: 'maruti', price: 11240, leverage: 3.33, sector: 'Auto' },
  { name: 'Bajaj Finance', symbol: 'BAJFINANCE', logo: 'bajaj-finance', price: 6920, leverage: 2.86, sector: 'NBFC' },
  { name: 'Sun Pharma', symbol: 'SUNPHARMA', logo: 'sun-pharma', price: 1812, leverage: 3.33, sector: 'Pharma' },
  { name: 'Asian Paints', symbol: 'ASIANPAINT', logo: 'asian-paints', price: 2398, leverage: 3.33, sector: 'Consumer' },
  { name: 'Titan Company', symbol: 'TITAN', logo: 'titan', price: 3384, leverage: 3.33, sector: 'Consumer' },
  { name: 'NTPC', symbol: 'NTPC', logo: 'ntpc', price: 356, leverage: 3.33, sector: 'Power' },
  { name: 'Power Grid', symbol: 'POWERGRID', logo: 'power-grid', price: 318, leverage: 3.33, sector: 'Power' },
  { name: 'Adani Ports', symbol: 'ADANIPORTS', logo: 'adani-ports', price: 1215, leverage: 2.5, sector: 'Infra' },
];

/*
  Top 10 NIFTY 50 companies by index weight. SAMPLE prices and weights.
  Field names follow the SmartAPI quote response (ltp, open, high, low, close = previous close);
  `token` is the Angel One NSE token used to ask for the live quote.
*/
export const niftyTop10 = [
  { symbol: 'HDFCBANK', token: '1333', name: 'HDFC Bank', logo: 'hdfc-bank', sector: 'Banking', weight: 12.9, ltp: 1712.4, open: 1701.0, high: 1718.9, low: 1696.2, close: 1698.6 },
  { symbol: 'ICICIBANK', token: '4963', name: 'ICICI Bank', logo: 'icici-bank', sector: 'Banking', weight: 8.6, ltp: 1298.15, open: 1289.0, high: 1303.5, low: 1284.4, close: 1286.9 },
  { symbol: 'RELIANCE', token: '2885', name: 'Reliance Industries', logo: 'reliance', color: '#B8860B', sector: 'Energy', weight: 8.2, ltp: 1265.3, open: 1272.0, high: 1276.8, low: 1260.1, close: 1271.5 },
  { symbol: 'INFY', token: '1594', name: 'Infosys', logo: 'infosys', sector: 'IT', weight: 5.4, ltp: 1873.6, open: 1858.0, high: 1881.2, low: 1852.3, close: 1855.2 },
  { symbol: 'BHARTIARTL', token: '10604', name: 'Bharti Airtel', logo: 'airtel', sector: 'Telecom', weight: 4.5, ltp: 1598.75, open: 1590.0, high: 1604.0, low: 1586.5, close: 1588.4 },
  { symbol: 'LT', token: '11483', name: 'Larsen & Toubro', logo: 'lt', sector: 'Infra', weight: 3.9, ltp: 3612.2, open: 3628.0, high: 3635.4, low: 3598.7, close: 3630.9 },
  { symbol: 'ITC', token: '1660', name: 'ITC', logo: 'itc', sector: 'FMCG', weight: 3.6, ltp: 468.35, open: 465.0, high: 469.9, low: 463.8, close: 464.7 },
  { symbol: 'TCS', token: '11536', name: 'Tata Consultancy Services', logo: 'tcs', sector: 'IT', weight: 3.4, ltp: 3912.8, open: 3925.0, high: 3934.6, low: 3901.1, close: 3928.5 },
  { symbol: 'AXISBANK', token: '5900', name: 'Axis Bank', logo: 'axis-bank', sector: 'Banking', weight: 2.9, ltp: 1146.9, open: 1138.0, high: 1151.3, low: 1135.2, close: 1137.1 },
  { symbol: 'SBIN', token: '3045', name: 'State Bank of India', logo: 'sbi', sector: 'Banking', weight: 2.8, ltp: 812.45, open: 806.0, high: 815.7, low: 804.1, close: 805.3 },
];

export const mtfRatesDefault = [
  ['Up to ₹5 lakh', '0.039% per day (14.24% p.a.)'],
  ['₹5 lakh – ₹25 lakh', '0.036% per day (13.14% p.a.)'],
  ['₹25 lakh – ₹1 crore', '0.033% per day (12.05% p.a.)'],
  ['Above ₹1 crore', '0.030% per day (10.95% p.a.)'],
];

export const bondDefaults = [
  { issuer: 'REC Limited', logo: 'rec', type: 'PSU', rating: 'AAA', coupon: 7.45, ytm: 7.52, maturity: 'Dec 2033', payout: 'Annual', min: 10000, tag: 'Govt. backed' },
  { issuer: 'Power Finance Corporation', logo: 'pfc', type: 'PSU', rating: 'AAA', coupon: 7.4, ytm: 7.48, maturity: 'Jan 2034', payout: 'Annual', min: 10000, tag: 'Govt. backed' },
  { issuer: 'NHAI', logo: 'nhai', type: 'PSU', rating: 'AAA', coupon: 7.35, ytm: 7.4, maturity: 'Mar 2031', payout: 'Semi-annual', min: 10000, tag: 'Infrastructure' },
  { issuer: 'Bajaj Finance', logo: 'bajaj-finance', type: 'NBFC', rating: 'AAA', coupon: 8.1, ytm: 8.15, maturity: 'Jun 2029', payout: 'Annual', min: 100000, tag: 'Top rated' },
  { issuer: 'Aditya Birla Capital', logo: 'aditya-birla', type: 'NBFC', rating: 'AAA', coupon: 8.25, ytm: 8.3, maturity: 'Sep 2028', payout: 'Annual', min: 100000, tag: 'Top rated' },
  { issuer: 'Shriram Finance', logo: 'shriram', type: 'NBFC', rating: 'AA+', coupon: 9.6, ytm: 9.85, maturity: 'Mar 2029', payout: 'Monthly', min: 10000, tag: 'Monthly income' },
  { issuer: 'IIFL Finance', logo: 'iifl', type: 'NBFC', rating: 'AA', coupon: 10.0, ytm: 10.35, maturity: 'Aug 2027', payout: 'Monthly', min: 10000, tag: 'High yield' },
  { issuer: 'Muthoot Finance', logo: 'muthoot', type: 'NBFC', rating: 'AA+', coupon: 9.25, ytm: 9.5, maturity: 'Jun 2028', payout: 'Monthly', min: 10000, tag: 'Gold loan leader', color: '#C8102E' },
];

/** Live corporate-bond list: admin changes, otherwise the defaults above. */
export const getBonds = () => contentValue('data.bonds', bondDefaults);

/** Live MTF interest-rate slabs: admin changes, otherwise the defaults above. */
export const getMtfRates = () => contentValue('data.mtfRates', mtfRatesDefault);
