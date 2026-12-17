/*
  Market data shown on MTF & Corporate Bonds pages.
  All numbers are INDICATIVE placeholders. Later these will come from admin.guardian-enterprises
  (or a market-data API); keep the shape the same so pages don't need to change.
  `logo` = file name in src/assets/logos (falls back to initials if missing).
*/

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

export const mtfRates = [
  ['Up to ₹5 lakh', '0.039% per day (14.24% p.a.)'],
  ['₹5 lakh – ₹25 lakh', '0.036% per day (13.14% p.a.)'],
  ['₹25 lakh – ₹1 crore', '0.033% per day (12.05% p.a.)'],
  ['Above ₹1 crore', '0.030% per day (10.95% p.a.)'],
];

export const bonds = [
  { issuer: 'REC Limited', logo: 'rec', type: 'PSU', rating: 'AAA', coupon: 7.45, ytm: 7.52, maturity: 'Dec 2033', payout: 'Annual', min: 10000, tag: 'Govt. backed' },
  { issuer: 'Power Finance Corporation', logo: 'pfc', type: 'PSU', rating: 'AAA', coupon: 7.4, ytm: 7.48, maturity: 'Jan 2034', payout: 'Annual', min: 10000, tag: 'Govt. backed' },
  { issuer: 'NHAI', logo: 'nhai', type: 'PSU', rating: 'AAA', coupon: 7.35, ytm: 7.4, maturity: 'Mar 2031', payout: 'Semi-annual', min: 10000, tag: 'Infrastructure' },
  { issuer: 'Bajaj Finance', logo: 'bajaj-finance', type: 'NBFC', rating: 'AAA', coupon: 8.1, ytm: 8.15, maturity: 'Jun 2029', payout: 'Annual', min: 100000, tag: 'Top rated' },
  { issuer: 'Aditya Birla Capital', logo: 'aditya-birla', type: 'NBFC', rating: 'AAA', coupon: 8.25, ytm: 8.3, maturity: 'Sep 2028', payout: 'Annual', min: 100000, tag: 'Top rated' },
  { issuer: 'Shriram Finance', logo: 'shriram', type: 'NBFC', rating: 'AA+', coupon: 9.6, ytm: 9.85, maturity: 'Mar 2029', payout: 'Monthly', min: 10000, tag: 'Monthly income' },
  { issuer: 'IIFL Finance', logo: 'iifl', type: 'NBFC', rating: 'AA', coupon: 10.0, ytm: 10.35, maturity: 'Aug 2027', payout: 'Monthly', min: 10000, tag: 'High yield' },
  { issuer: 'Muthoot Finance', logo: 'muthoot', type: 'NBFC', rating: 'AA+', coupon: 9.25, ytm: 9.5, maturity: 'Jun 2028', payout: 'Monthly', min: 10000, tag: 'Gold loan leader', color: '#C8102E' },
];
