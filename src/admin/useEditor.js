import { useState } from 'react';
import { useContent, saveContent, isCustomised } from '../services/content';

/**
 * Draft + save + reset for one content key.
 * Mount with key={contentKey} so switching items starts a fresh draft.
 */
export function useEditor(contentKey, fallback, validate, prepare) {
  const saved = useContent(contentKey, fallback);
  const [draft, setDraft] = useState(saved);
  const [status, setStatus] = useState(null);
  const [busy, setBusy] = useState(false);

  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);

  const run = async (value, okText) => {
    setBusy(true);
    try {
      await saveContent(contentKey, value);
      setStatus({ ok: true, text: okText });
      return true;
    } catch {
      setStatus({ ok: false, text: 'Could not save. Is the dev server running?' });
      return false;
    } finally {
      setBusy(false);
    }
  };

  const save = () => {
    const prepared = prepare ? prepare(draft) : draft;
    const error = validate?.(prepared);
    if (error) return setStatus({ ok: false, text: error });
    const clean = JSON.parse(JSON.stringify(prepared, (_, v) => (typeof v === 'string' ? v.trim() : v)));
    setDraft(clean);
    return run(clean, 'Saved. The website shows the new values now.');
  };
  const reset = async () => {
    if (await run(null, 'Back to the original values.')) setDraft(fallback);
  };
  const edit = (v) => {
    setDraft(v);
    setStatus(null);
  };

  return { draft, edit, dirty, busy, status, save, reset, customised: isCustomised(contentKey) };
}

/** Message for the first empty field, or null. */
export const requireFilled = (rows, fields) => {
  const empty = rows.some((r) => fields.some((f) => !String(f ? r[f] : r).trim()));
  return empty ? 'Please fill every field, or remove the empty line.' : null;
};
