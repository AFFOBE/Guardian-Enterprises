/*
  Site-wide settings shown in the footer and the Contact section.
  Managed from the admin panel (Site Settings). No API — the client fills these in.
  Social links: leave a field blank to hide that icon.
*/
import { contentValue } from '../services/content';

export const socialFields = [
  { key: 'facebook', label: 'Facebook' },
  { key: 'instagram', label: 'Instagram' },
  { key: 'linkedin', label: 'LinkedIn' },
  { key: 'youtube', label: 'YouTube' },
  { key: 'x', label: 'X (Twitter)' },
];

export const siteDefaults = {
  phone: '+91 XXXXX XXXXX',
  hours: 'Mon–Sat, 9 AM – 7 PM',
  email: 'support@guardianenterprises.in',
  address: 'Your office address here',
  arn: 'ARN-XXXXXX',
  tagline: 'Your trusted partner for investments, insurance, loans and wealth management.',
  social: { facebook: '', instagram: '', linkedin: '', youtube: '', x: '' },
};

/** Live settings: admin changes from the panel, otherwise the defaults above. */
export const getSite = () => {
  const s = contentValue('site.settings', siteDefaults);
  return { ...siteDefaults, ...s, social: { ...siteDefaults.social, ...(s.social || {}) } };
};

/** tel: href from a display phone number. */
export const telHref = (phone) => 'tel:' + String(phone).replace(/[^\d+]/g, '');
