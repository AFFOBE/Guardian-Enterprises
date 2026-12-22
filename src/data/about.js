/*
  About page content that the admin panel can edit.
  Icons (values) and section layout stay fixed; only text and list items change.
  Contact details (phone, email, ARN, address) live in site.js / Site Settings.
*/
import { contentValue } from '../services/content';

export const aboutHeroDefault = {
  eyebrow: 'About Guardian Enterprises',
  titleLead: 'Guarding your wealth,',
  titleHighlight: 'infinitely.',
  intro: 'For over 15 years, Guardian Enterprises has helped Indian families invest, protect and grow their money — with honest advice, transparent pricing and technology that makes finance simple.',
};

export const aboutStatsDefault = [
  { v: '15+', l: 'Years of trust' },
  { v: '12,500+', l: 'Families served' },
  { v: '₹1,000 Cr+', l: 'Assets advised' },
  { v: '25+', l: 'Product partners' },
  { v: '₹1,000 Cr+', l: 'Total portfolio managed' },
];

/** Mission / vision / values. Icons are fixed by position; the admin edits title + desc. */
export const aboutValuesDefault = [
  { title: 'Our mission', desc: 'To make quality financial advice and investment products accessible to every Indian household.' },
  { title: 'Our vision', desc: "To be India's most trusted guardian of family wealth — across generations." },
  { title: 'Client first', desc: 'We recommend only what we would buy for our own families.' },
  { title: 'Integrity', desc: 'Transparent pricing, clear disclosures and no mis-selling — ever.' },
  { title: 'Simplicity', desc: 'Technology and plain language that make finance easy to understand.' },
  { title: 'Long-term relationships', desc: 'Most of our clients come through referrals from happy families.' },
];

export const aboutTimelineDefault = [
  { year: '2010', text: 'Founded as a mutual fund advisory practice' },
  { year: '2014', text: 'AMFI registration & first 1,000 clients' },
  { year: '2018', text: 'Launched insurance & loan advisory desk' },
  { year: '2021', text: 'Digital onboarding and mobile app launch' },
  { year: '2024', text: '10,000+ families and ₹250 Cr+ assets advised' },
  { year: '2026', text: 'Full-stack platform: trading, MTF, bonds & IPOs' },
];

export const aboutTeamDefault = [
  { name: 'Founder & CEO', role: 'Wealth strategy & partnerships', init: 'GE' },
  { name: 'Head of Research', role: 'Equity & fixed-income research', init: 'HR' },
  { name: 'Head of Insurance', role: 'Life, health & general insurance', init: 'HI' },
  { name: 'Head of Client Success', role: 'Service & relationship management', init: 'CS' },
];

export const aboutHero = () => contentValue('about.hero', aboutHeroDefault);
export const aboutStats = () => contentValue('about.stats', aboutStatsDefault);
export const aboutValues = () => contentValue('about.values', aboutValuesDefault);
export const aboutTimeline = () => contentValue('about.timeline', aboutTimelineDefault);
export const aboutTeam = () => contentValue('about.team', aboutTeamDefault);

/** First two letters for a team avatar when no initials are given. */
export const initialsOf = (name) =>
  (String(name).trim().split(/\s+/).map((w) => w[0]).join('').slice(0, 2) || '–').toUpperCase();
