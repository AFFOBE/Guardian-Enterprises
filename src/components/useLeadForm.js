import { useState } from 'react';
import { resolveLead } from '../data/leadSources';
import { buildLead, submitLead, isValidMobile, isValidName } from '../services/leads';

/** State, checks and saving shared by the hero form and the form page. */
export default function useLeadForm() {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  /** Returns true when the lead was saved. */
  const submit = async ({ from, item, page }) => {
    if (busy) return false;
    if (!isValidName(name)) { setError('Please enter your name.'); return false; }
    if (!isValidMobile(mobile)) { setError('Please enter a valid 10-digit mobile number.'); return false; }
    setError('');
    setBusy(true);
    try {
      await submitLead(buildLead({ name, mobile, context: resolveLead(from, item), page }));
      return true;
    } catch {
      setError('Something went wrong. Please try again.');
      return false;
    } finally {
      setBusy(false);
    }
  };

  return { name, setName, mobile, setMobile, error, busy, submit };
}
