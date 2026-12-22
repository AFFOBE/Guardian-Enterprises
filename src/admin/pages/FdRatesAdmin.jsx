import { TbExternalLink, TbPlus, TbTrash } from 'react-icons/tb';
import { fdDefaults, fdTypes } from '../../data/fd';
import { siteUrl } from '../registry';
import { PageTitle, Card, TextInput, Select, Toggle, Button, SaveBar } from '../ui';
import { useEditor } from '../useEditor';
import { withUniqueKeys, toNum, numStr } from '../dataset';

const blank = () => ({ id: '', name: '', logo: '', type: fdTypes[0], general: null, senior: null, tenure: '', insured: true, tag: '' });

export default function FdRatesAdmin() {
  const ed = useEditor(
    'data.fdRates',
    fdDefaults,
    (rows) => {
      if (!rows.length) return 'Add at least one bank.';
      if (rows.some((r) => !r.name.trim())) return 'Every row needs a bank name.';
      if (rows.some((r) => r.general === null || r.senior === null)) return 'Enter both the general and senior rate for every bank.';
      return null;
    },
    (rows) => withUniqueKeys(rows, 'id', 'name'),
  );
  const { draft, edit } = ed;
  const set = (i, patch) => edit(draft.map((r, j) => (j === i ? { ...r, ...patch } : r)));

  return (
    <>
      <PageTitle title="FD Rates" sub="Fixed deposit rates shown on the Fixed Deposits page. There is no API for this — add and update rates here.">
        <a href={siteUrl('/trade/fixed-deposits')} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-brand-600 hover:bg-brand-50">
          <TbExternalLink /> View page
        </a>
      </PageTitle>

      <Card>
        <div className="-mx-5 overflow-x-auto sm:-mx-6">
          <div className="min-w-[760px] px-5 sm:px-6">
            <div className="grid grid-cols-[1.6fr_1.1fr_0.7fr_0.7fr_1fr_1fr_auto] gap-2 border-b border-slate-100 pb-2 text-[11px] font-bold uppercase tracking-wide text-slate-400">
              <span>Bank / NBFC</span><span>Type</span><span>General %</span><span>Senior %</span><span>Best tenure</span><span>Tag + DICGC</span><span />
            </div>
            {draft.map((r, i) => (
              <div key={i} className="grid grid-cols-[1.6fr_1.1fr_0.7fr_0.7fr_1fr_1fr_auto] items-start gap-2 border-b border-slate-50 py-3">
                <TextInput value={r.name} maxLength={44} placeholder="HDFC Bank" onChange={(v) => set(i, { name: v })} />
                <Select value={r.type} options={fdTypes} onChange={(v) => set(i, { type: v })} />
                <TextInput value={numStr(r.general)} placeholder="7.40" onChange={(v) => set(i, { general: toNum(v) })} />
                <TextInput value={numStr(r.senior)} placeholder="7.90" onChange={(v) => set(i, { senior: toNum(v) })} />
                <TextInput value={r.tenure} maxLength={24} placeholder="1–2 years" onChange={(v) => set(i, { tenure: v })} />
                <div className="space-y-1.5">
                  <TextInput value={r.tag} maxLength={18} placeholder="Highest rate" onChange={(v) => set(i, { tag: v })} />
                  <Toggle label="DICGC insured" checked={r.insured} onChange={(v) => set(i, { insured: v })} />
                </div>
                <button type="button" aria-label="Remove bank" onClick={() => edit(draft.filter((_, j) => j !== i))} className="mt-1 rounded-md p-1.5 text-rose-600 hover:bg-rose-50"><TbTrash /></button>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3">
          <Button variant="ghost" onClick={() => edit([...draft, blank()])}><TbPlus /> Add bank</Button>
        </div>
        <SaveBar editor={ed} />
      </Card>
      <p className="mt-3 text-xs text-slate-400">Logos are matched by bank name automatically where available; others show the bank's initials.</p>
    </>
  );
}
