import { useMemo, useState } from 'react';
import { TbDownload, TbRefresh, TbSearch } from 'react-icons/tb';
import useLeads from '../useLeads';
import { PageTitle, Card, Button } from '../ui';

const when = (iso) => (iso ? new Date(iso).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : '—');

function toCsv(rows) {
  const cols = ['createdAt', 'name', 'mobile', 'sourceLabel', 'itemName', 'page'];
  const head = ['Date', 'Name', 'Mobile', 'Section', 'Item', 'Page'];
  const cell = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  return [head, ...rows.map((r) => cols.map((c) => (c === 'createdAt' ? when(r[c]) : r[c])))].map((r) => r.map(cell).join(',')).join('\n');
}

export default function Leads() {
  const { leads, loading, error, reload } = useLeads();
  const [q, setQ] = useState('');
  const [source, setSource] = useState('');

  const sources = useMemo(() => [...new Set(leads.map((l) => l.sourceLabel).filter(Boolean))].sort(), [leads]);
  const shown = leads.filter((l) => {
    if (source && l.sourceLabel !== source) return false;
    const s = q.trim().toLowerCase();
    return !s || [l.name, l.mobile, l.itemName, l.page].some((v) => String(v || '').toLowerCase().includes(s));
  });

  const download = () => {
    const url = URL.createObjectURL(new Blob([toCsv(shown)], { type: 'text/csv' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: `leads-${new Date().toISOString().slice(0, 10)}.csv` });
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <PageTitle title="All Leads" sub="Everyone who filled a form on the website, newest first.">
        <Button variant="ghost" onClick={reload}><TbRefresh /> Refresh</Button>
        <Button onClick={download} disabled={!shown.length}><TbDownload /> Export CSV</Button>
      </PageTitle>

      <Card>
        <div className="mb-4 grid gap-2 sm:grid-cols-[1fr_220px]">
          <label className="relative">
            <TbSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, mobile, item…" className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100" />
          </label>
          <select value={source} onChange={(e) => setSource(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-brand-400">
            <option value="">All sections</option>
            {sources.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>

        {error && <p className="rounded-lg bg-rose-50 p-3 text-sm text-rose-700">{error}</p>}
        {loading && !error && <p className="py-8 text-center text-sm text-slate-400">Loading…</p>}
        {!loading && !error && !shown.length && <p className="py-8 text-center text-sm text-slate-400">{leads.length ? 'No leads match your search.' : 'No leads yet. Submit a form on the website to see one here.'}</p>}

        {shown.length > 0 && (
          <div className="-mx-5 overflow-x-auto sm:-mx-6">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="border-y border-slate-100 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>{['Date', 'Name', 'Mobile', 'Section', 'Item', 'Page'].map((h) => <th key={h} className="px-5 py-2.5 font-semibold sm:px-6">{h}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {shown.map((l, i) => (
                  <tr key={`${l.createdAt}-${i}`} className="hover:bg-slate-50/60">
                    <td className="whitespace-nowrap px-5 py-3 text-slate-500 sm:px-6">{when(l.createdAt)}</td>
                    <td className="px-5 py-3 font-medium text-slate-800 sm:px-6">{l.name}</td>
                    <td className="whitespace-nowrap px-5 py-3 sm:px-6"><a href={`tel:+91${l.mobile}`} className="text-brand-600 hover:underline">+91 {l.mobile}</a></td>
                    <td className="px-5 py-3 sm:px-6"><span className="rounded-md bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-600">{l.sourceLabel || l.source}</span></td>
                    <td className="px-5 py-3 text-slate-600 sm:px-6">{l.itemName || '—'}</td>
                    <td className="px-5 py-3 text-xs text-slate-400 sm:px-6">{l.page || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {shown.length > 0 && <p className="mt-3 text-xs text-slate-400">Showing {shown.length} of {leads.length}</p>}
      </Card>
    </>
  );
}
