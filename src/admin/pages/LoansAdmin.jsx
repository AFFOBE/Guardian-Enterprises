import { useState } from 'react';
import { loanPages } from '../../data/pages';
import { loanTypes } from '../../data/nav';
import PageText from './PageText';

/** Loans: pick a loan type, then edit its page text. */
export default function LoansAdmin() {
  const [slug, setSlug] = useState(loanTypes[0].slug);
  const type = loanTypes.find((l) => l.slug === slug);
  const cfg = {
    label: `Loans · ${type.label}`,
    from: `loan-${slug}`,
    path: `/products/loans/${slug}`,
    page: loanPages[slug],
    stats: loanPages[slug].stats,
  };

  return (
    <div>
      <div className="mb-5 flex gap-2 overflow-x-auto pb-1">
        {loanTypes.map((l) => (
          <button key={l.slug} type="button" onClick={() => setSlug(l.slug)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium ring-1 transition ${l.slug === slug ? 'bg-navy text-white ring-navy' : 'bg-white text-slate-600 ring-slate-200 hover:ring-brand-300'}`}>
            {l.label}
          </button>
        ))}
      </div>
      <PageText key={slug} cfg={cfg} />
    </div>
  );
}
