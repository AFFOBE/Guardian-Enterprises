/*
  Website content that the admin panel can change.

  Every editable block reads its value with useContent(key, defaultValue):
  until the admin saves something for that key, the default from the code is shown.

  Data comes from API_URL/content:
  - `npm run dev`: the local dev API (dev-api.js), shared by localhost and admin.localhost
  - production: VITE_API_URL (the backend, once it exists). Without it, defaults are shown.
*/
import { useSyncExternalStore } from 'react';

export const API_URL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? '/api' : '');

/** True when there is somewhere to save admin changes (dev server or a real backend). */
export const hasBackend = !!API_URL;

let cache = {};
const listeners = new Set();
const emit = () => listeners.forEach((fn) => fn());
const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

/** Loads all saved content. Called once before the app renders, and again when the tab regains focus. */
export async function loadContent() {
  if (!API_URL) return;
  try {
    const res = await fetch(`${API_URL}/content`);
    if (!res.ok) return;
    cache = await res.json();
    emit();
  } catch { /* offline or no backend: defaults stay */ }
}

/** Saved value for `key`, or `fallback` when the admin has not changed it. */
export function useContent(key, fallback) {
  const value = useSyncExternalStore(subscribe, () => cache[key]);
  return value ?? fallback;
}

export const isCustomised = (key) => cache[key] !== undefined;

/**
 * Non-hook read, for data files and helper functions that run outside React.
 * Content is loaded before the app renders, so this already has the saved value.
 */
export const contentValue = (key, fallback) => cache[key] ?? fallback;

/** Saves a value. Pass null to go back to the default. */
export async function saveContent(key, value) {
  if (!API_URL) throw new Error('No API configured');
  const res = await fetch(`${API_URL}/content`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ key, value }),
  });
  if (!res.ok) throw new Error(`Save failed (${res.status})`);
  const next = { ...cache };
  if (value === null) delete next[key];
  else next[key] = value;
  cache = next;
  emit();
}

if (typeof window !== 'undefined') window.addEventListener('focus', loadContent);
