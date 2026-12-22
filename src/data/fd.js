/*
  Fixed Deposit rates shown on the Fixed Deposits page.
  There is no free API for FD rates, so these are managed from the admin panel.
  Rates are % per annum; `senior` is the senior-citizen rate.
  All numbers are INDICATIVE placeholders until the client confirms current rates.
*/
import { contentValue } from '../services/content';

export const fdTypes = ['Small Finance Bank', 'Private Bank', 'Public Bank', 'NBFC'];

export const fdDefaults = [
  { id: 'unity-sfb', name: 'Unity Small Finance Bank', logo: '', type: 'Small Finance Bank', general: 9.10, senior: 9.60, tenure: '1001 days', insured: true, tag: 'Highest rate' },
  { id: 'northeast-sfb', name: 'NorthEast Small Finance Bank', logo: '', type: 'Small Finance Bank', general: 9.00, senior: 9.50, tenure: '18–36 months', insured: true, tag: 'High yield' },
  { id: 'suryoday-sfb', name: 'Suryoday Small Finance Bank', logo: '', type: 'Small Finance Bank', general: 8.60, senior: 9.10, tenure: '2–3 years', insured: true, tag: '' },
  { id: 'bandhan-bank', name: 'Bandhan Bank', logo: '', type: 'Private Bank', general: 8.05, senior: 8.55, tenure: '1 year', insured: true, tag: '' },
  { id: 'idfc-first', name: 'IDFC FIRST Bank', logo: '', type: 'Private Bank', general: 7.90, senior: 8.40, tenure: '400–500 days', insured: true, tag: '' },
  { id: 'hdfc-bank', name: 'HDFC Bank', logo: 'hdfc-bank', type: 'Private Bank', general: 7.40, senior: 7.90, tenure: '4 years 7 months', insured: true, tag: 'Most trusted' },
  { id: 'sbi', name: 'State Bank of India', logo: 'sbi', type: 'Public Bank', general: 7.25, senior: 7.75, tenure: '2–3 years', insured: true, tag: '' },
  { id: 'bajaj-finance', name: 'Bajaj Finance', logo: 'bajaj-finance', type: 'NBFC', general: 8.25, senior: 8.65, tenure: '42 months', insured: false, tag: 'AAA rated' },
];

/** Live FD list: admin changes from the panel, otherwise the defaults above. */
export const getFdBanks = () => contentValue('data.fdRates', fdDefaults);
