/*
  Lets the admin override the text of a Trade/Products/Loans page (hero + features + banner).
  Only the fields the admin changed are stored; the rest come from pages.js.
  Keyed by the page's lead source (e.g. 'intraday', 'pro-insights', 'loan-home').
*/
import { contentValue } from '../services/content';

export const pageTextKey = (from) => `page.text:${from}`;

/** The editable text of a page, as defaults for the admin form. */
export const pageTextDefaults = (page) => ({
  title: page.title || '',
  highlight: page.highlight || '',
  sub: page.sub || '',
  bullets: page.bullets || [],
  featuresTitle: page.featuresTitle || '',
  features: (page.features || []).map((f) => ({ title: f.title, desc: f.desc })),
  banner: { title: page.banner?.title || '', sub: page.banner?.sub || '', label: page.banner?.label || '' },
});

/** Merge a saved override onto the static page (icons and everything else kept). */
export const mergePageText = (page, o) => {
  if (!o) return page;
  const out = { ...page };
  if (o.title != null) out.title = o.title;
  if (o.highlight != null) out.highlight = o.highlight;
  if (o.sub != null) out.sub = o.sub;
  if (o.bullets?.length) out.bullets = o.bullets;
  if (o.featuresTitle != null) out.featuresTitle = o.featuresTitle;
  if (o.features?.length) out.features = o.features.map((f, i) => ({ ...(page.features?.[i] || {}), ...f }));
  if (o.banner) out.banner = { ...page.banner, ...o.banner };
  return out;
};

export const getPageText = (from) => contentValue(pageTextKey(from), null);
