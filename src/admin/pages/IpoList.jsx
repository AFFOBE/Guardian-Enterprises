import { useState } from 'react';
import { TbExternalLink, TbPlus, TbTrash } from 'react-icons/tb';
import { ipoDefaults, ipoCategories, ipoBoards, ipoStatuses } from '../../data/ipo';
import { siteUrl } from '../registry';
import { PageTitle, Card, TextInput, Select, Button, SaveBar } from '../ui';
import { useEditor } from '../useEditor';
import { withUniqueKeys, toNum, numStr } from '../dataset';

const statusLabel = { current: 'Current', upcoming: 'Upcoming', closed: 'Closed', listed: 'Listed' };

const blank = (status) => ({
  slug: '', name: '', logo: '', category: ipoCategories[0], board: ipoBoards[0], status, sector: '',
  open: null, close: null, allotment: null, listing: null,
  priceLow: null, priceHigh: null, lot: null, issueSize: null, listingPrice: null, currentPrice: null,
});

function IpoCard({ ipo, onChange, onRemove }) {
  const set = (patch) => onChange({ ...ipo, ...patch });
  const num = (field, placeholder) => <TextInput value={numStr(ipo[field])} placeholder={placeholder} onChange={(v) => set({ [field]: toNum(v) })} />;
  const txt = (field, placeholder, max) => <TextInput value={ipo[field] ?? ''} maxLength={max} placeholder={placeholder} onChange={(v) => set({ [field]: v || null })} />;
  return (
    <Card>
      <div className="mb-3 flex items-start gap-2">
        <input
          value={ipo.name}
          maxLength={44}
          placeholder="Company name"
          onChange={(e) => set({ name: e.target.value })}
          className="min-w-0 flex-1 rounded-lg border border-slate-200 px-3 py-2 font-heading text-base font-bold text-navy outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100"
        />
        <button type="button" aria-label="Remove IPO" onClick={onRemove} className="mt-1 rounded-md p-1.5 text-rose-600 hover:bg-rose-50"><TbTrash /></button>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <Select label="Status" value={ipo.status} options={ipoStatuses.map((s) => [s, statusLabel[s]])} onChange={(v) => set({ status: v })} />
        <Select label="Category" value={ipo.category} options={ipoCategories} onChange={(v) => set({ category: v })} />
        <Select label="Board" value={ipo.board} options={ipoBoards} onChange={(v) => set({ board: v })} />
        <TextInput label="Sector" value={ipo.sector} maxLength={28} placeholder="Fintech" onChange={(v) => set({ sector: v })} />
      </div>
      <p className="mb-1 mt-4 text-[11px] font-bold uppercase tracking-wide text-slate-400">Dates (leave blank for “to be announced”)</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <label className="block"><span className="mb-1 block text-xs text-slate-500">Open</span>{txt('open', '15 Dec 2026', 14)}</label>
        <label className="block"><span className="mb-1 block text-xs text-slate-500">Close</span>{txt('close', '19 Dec 2026', 14)}</label>
        <label className="block"><span className="mb-1 block text-xs text-slate-500">Allotment</span>{txt('allotment', '22 Dec 2026', 14)}</label>
        <label className="block"><span className="mb-1 block text-xs text-slate-500">Listing</span>{txt('listing', '24 Dec 2026', 14)}</label>
      </div>
      <p className="mb-1 mt-4 text-[11px] font-bold uppercase tracking-wide text-slate-400">Price & size</p>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        <label className="block"><span className="mb-1 block text-xs text-slate-500">Price low ₹</span>{num('priceLow', '412')}</label>
        <label className="block"><span className="mb-1 block text-xs text-slate-500">Price high ₹</span>{num('priceHigh', '434')}</label>
        <label className="block"><span className="mb-1 block text-xs text-slate-500">Lot size</span>{num('lot', '34')}</label>
        <label className="block"><span className="mb-1 block text-xs text-slate-500">Issue size (₹ Cr)</span>{num('issueSize', '1480')}</label>
      </div>
      {ipo.status === 'listed' && (
        <>
          <p className="mb-1 mt-4 text-[11px] font-bold uppercase tracking-wide text-slate-400">Listed prices</p>
          <div className="grid grid-cols-2 gap-2 sm:max-w-xs">
            <label className="block"><span className="mb-1 block text-xs text-slate-500">Listing price ₹</span>{num('listingPrice', '362')}</label>
            <label className="block"><span className="mb-1 block text-xs text-slate-500">Current price ₹</span>{num('currentPrice', '388')}</label>
          </div>
        </>
      )}
    </Card>
  );
}

export default function IpoList() {
  const [filter, setFilter] = useState('current');
  const ed = useEditor(
    'data.ipos',
    ipoDefaults,
    (rows) => (rows.some((r) => !r.name.trim()) ? 'Every IPO needs a company name.' : null),
    (rows) => withUniqueKeys(rows, 'slug', 'name'),
  );
  const { draft, edit } = ed;

  const setAt = (index, value) => edit(draft.map((r, j) => (j === index ? value : r)));
  const removeAt = (index) => edit(draft.filter((_, j) => j !== index));
  const add = () => edit([blank(filter === 'all' ? 'upcoming' : filter), ...draft]);

  const rows = draft.map((ipo, index) => ({ ipo, index })).filter(({ ipo }) => filter === 'all' || ipo.status === filter);
  const tabs = [['all', 'All'], ...ipoStatuses.map((s) => [s, statusLabel[s]])];

  return (
    <>
      <PageTitle title="IPO List" sub="IPOs shown on the IPO page. There is no free IPO API, so add and update each IPO here.">
        <a href={siteUrl('/products/ipo')} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-brand-600 hover:bg-brand-50">
          <TbExternalLink /> View page
        </a>
        <Button onClick={add}><TbPlus /> Add IPO</Button>
      </PageTitle>

      <div className="mb-5 flex flex-wrap gap-2">
        {tabs.map(([key, label]) => {
          const n = key === 'all' ? draft.length : draft.filter((r) => r.status === key).length;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setFilter(key)}
              className={`rounded-full px-4 py-2 text-sm font-medium ring-1 transition ${key === filter ? 'bg-navy text-white ring-navy' : 'bg-white text-slate-600 ring-slate-200 hover:ring-brand-300'}`}
            >
              {label} <span className={key === filter ? 'text-white/70' : 'text-slate-400'}>{n}</span>
            </button>
          );
        })}
      </div>

      <div className="space-y-5">
        {rows.length === 0 && <Card><p className="py-4 text-center text-sm text-slate-400">No IPOs here. Click “Add IPO”.</p></Card>}
        {rows.map(({ ipo, index }) => (
          <IpoCard key={index} ipo={ipo} onChange={(v) => setAt(index, v)} onRemove={() => removeAt(index)} />
        ))}
      </div>

      <div className="sticky bottom-0 z-10 mt-4 rounded-2xl border border-slate-200 bg-white px-5 shadow-lg">
        <SaveBar editor={ed} />
      </div>
    </>
  );
}
