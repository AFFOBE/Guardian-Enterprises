/* Helpers shared by the IPO / FD / Bonds dataset editors. */

export const slugify = (s) =>
  String(s).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'item';

/** Fills blank slugs/ids from a label and makes them unique within the list. */
export function withUniqueKeys(list, keyField, labelField) {
  const seen = {};
  return list.map((item) => {
    let key = item[keyField]?.trim() || slugify(item[labelField]);
    while (seen[key]) key = key.replace(/-\d+$/, '') + '-' + ((seen[key.replace(/-\d+$/, '')] || 1) + 1);
    seen[key] = (seen[key] || 0) + 1;
    return { ...item, [keyField]: key };
  });
}

/** Number from a text field; '' / invalid -> null so the website can show "TBA". */
export const toNum = (v) => {
  if (v === '' || v === null || v === undefined) return null;
  const n = Number(String(v).replace(/,/g, ''));
  return Number.isFinite(n) ? n : null;
};

export const numStr = (v) => (v === null || v === undefined ? '' : String(v));
