import { tradeInvest, products, insuranceTypes, loanTypes, newsCategories } from './nav';
import { calculators } from './calculators';
import { funds } from './funds';
import { blogs } from './content';
import { getInsurer } from './insurance';
import { leadUrl } from '../services/leads';

export const searchIndex = [
  ...products.map((p) => ({ label: p.label, to: p.to, group: 'Products' })),
  ...tradeInvest.columns.flatMap((c) => c.items.map((i) => ({ label: i.label, to: i.to, group: 'Trade & Invest' }))),
  ...insuranceTypes.map((t) => ({ label: t.label, to: `/products/insurance/${t.slug}`, group: 'Insurance' })),
  ...insuranceTypes.flatMap((t) => t.providers.map((id) => ({ label: getInsurer(id).name, to: leadUrl(`insurance-${t.slug}`, id), group: t.short + ' Insurance' }))),
  ...loanTypes.map((l) => ({ label: l.label, to: `/products/loans/${l.slug}`, group: 'Loans' })),
  ...newsCategories.map((n) => ({ label: n.label, to: `/news/${n.slug}`, group: 'News' })),
  ...calculators.map((c) => ({ label: c.name, to: `/calculators/${c.slug}`, group: 'Calculators' })),
  ...funds.map((f) => ({ label: f.name, to: leadUrl('mutual-funds', f.slug), group: 'Mutual Fund' })),
  ...blogs.map((b) => ({ label: b.title, to: `/blog/${b.slug}`, group: 'Blog' })),
  { label: 'Pricing & Charges', to: '/pricing', group: 'Company' },
  { label: 'About Us', to: '/about', group: 'Company' },
  { label: 'Gallery', to: '/gallery', group: 'Company' },
  { label: 'Open Demat Account', to: leadUrl('demat-account'), group: 'Account' },
].filter((v, i, a) => a.findIndex((x) => x.to === v.to && x.label === v.label) === i);
