/*
  Everything about leads goes through this file.

  leadUrl(from, item)  -> link to the common form page, e.g. /apply?from=stocks&item=HDFCBANK
  submitLead(lead)     -> saves one lead

  Leads are POSTed to API_URL/leads (see services/content.js):
  - `npm run dev`: the local dev API, so they show in the admin panel (admin.localhost:5173)
  - production: VITE_API_URL. Without it, leads are kept in the visitor's own browser only
    (localStorage key `ge_leads`) and do NOT reach the team.
*/
import { API_URL } from './content';

const STORE = 'ge_leads';
const LAST_PAGE = 'ge_last_page';

export const LEAD_PATH = '/apply';

export const leadUrl = (from, item) => `${LEAD_PATH}?${new URLSearchParams(item ? { from, item } : { from })}`;

export const cleanMobile = (v) => v.replace(/\D/g, '').slice(0, 10);
export const isValidMobile = (v) => /^[6-9]\d{9}$/.test(v);
export const isValidName = (v) => v.trim().length >= 2;

/** Remember the page the visitor was on before opening the form. */
export function rememberPage(path) {
  try { sessionStorage.setItem(LAST_PAGE, path); } catch { /* storage blocked */ }
}
export function lastPage() {
  try { return sessionStorage.getItem(LAST_PAGE); } catch { return null; }
}

/**
 * Builds the record that is stored for every lead.
 * `context` comes from resolveLead() in src/data/leadSources.js.
 */
export function buildLead({ name, mobile, context, page }) {
  return {
    name: name.trim(),
    mobile,
    source: context.source, // e.g. 'stocks', 'mutual-funds', 'insurance-life'
    sourceLabel: context.sourceLabel, // e.g. 'Life Insurance'
    itemId: context.itemId || null, // e.g. 'hdfc-life'
    itemName: context.itemName || null, // e.g. 'HDFC Life'
    page: page || context.page, // page the visitor came from
    createdAt: new Date().toISOString(),
  };
}

export async function submitLead(lead) {
  if (API_URL) {
    const res = await fetch(`${API_URL}/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(lead),
    });
    if (!res.ok) throw new Error(`Lead API returned ${res.status}`);
    return;
  }
  const all = JSON.parse(localStorage.getItem(STORE) || '[]');
  localStorage.setItem(STORE, JSON.stringify([...all, lead]));
}

/** All leads, newest first (admin panel). */
export async function fetchLeads() {
  if (!API_URL) return [];
  const res = await fetch(`${API_URL}/leads`);
  if (!res.ok) throw new Error(`Leads API returned ${res.status}`);
  const all = await res.json();
  return all.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
}
