import { TbExternalLink, TbPlus, TbTrash } from 'react-icons/tb';
import { bondDefaults } from '../../data/markets';
import { siteUrl } from '../registry';
import { PageTitle, Card, TextInput, Select, Button, SaveBar } from '../ui';
import { useEditor } from '../useEditor';
import { withUniqueKeys, toNum, numStr } from '../dataset';

const bondTypes = ['PSU', 'NBFC', 'Corporate', 'Bank'];
const ratings = ['AAA', 'AA+', 'AA', 'AA-', 'A+', 'A'];
const payouts = ['Annual', 'Semi-annual', 'Quarterly', 'Monthly', 'Cumulative'];

const blank = () => ({ logo: '', issuer: '', type: bondTypes[0], rating: ratings[0], coupon: null, ytm: null, maturity: '', payout: payouts[0], min: 10000, tag: '' });

export default function BondsAdmin() {
  const ed = useEditor(
    'data.bonds',
    bondDefaults,
    (rows) => {
      if (!rows.length) return 'Add at least one bond.';
      if (rows.some((r) => !r.issuer.trim())) return 'Every bond needs an issuer name.';
      if (rows.some((r) => r.ytm === null || r.coupon === null)) return 'Enter the coupon and YTM for every bond.';
      if (rows.some((r) => r.min === null)) return 'Enter the minimum investment for every bond.';
      return null;
    },
    (rows) => withUniqueKeys(rows, 'logo', 'issuer'),
  );
  const { draft, edit } = ed;
  const set = (i, patch) => edit(draft.map((r, j) => (j === i ? { ...r, ...patch } : r)));

  return (
    <>
      <PageTitle title="Corporate Bonds" sub="Bonds shown on the Corporate Bonds page. There is no free API for this — manage the list here.">
        <a href={siteUrl('/products/corporate-bonds')} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-brand-600 hover:bg-brand-50">
          <TbExternalLink /> View page
        </a>
      </PageTitle>

      <Card>
        <div className="-mx-5 overflow-x-auto sm:-mx-6">
          <div className="min-w-[860px] px-5 sm:px-6">
            <div className="grid grid-cols-[1.6fr_0.9fr_0.8fr_0.7fr_0.7fr_1fr_1fr_0.9fr_1fr_auto] gap-2 border-b border-slate-100 pb-2 text-[11px] font-bold uppercase tracking-wide text-slate-400">
              <span>Issuer</span><span>Type</span><span>Rating</span><span>Coupon%</span><span>YTM%</span><span>Maturity</span><span>Payout</span><span>Min ₹</span><span>Tag</span><span />
            </div>
            {draft.map((r, i) => (
              <div key={i} className="grid grid-cols-[1.6fr_0.9fr_0.8fr_0.7fr_0.7fr_1fr_1fr_0.9fr_1fr_auto] items-start gap-2 border-b border-slate-50 py-3">
                <TextInput value={r.issuer} maxLength={40} placeholder="REC Limited" onChange={(v) => set(i, { issuer: v })} />
                <Select value={r.type} options={bondTypes} onChange={(v) => set(i, { type: v })} />
                <Select value={r.rating} options={ratings} onChange={(v) => set(i, { rating: v })} />
                <TextInput value={numStr(r.coupon)} placeholder="7.45" onChange={(v) => set(i, { coupon: toNum(v) })} />
                <TextInput value={numStr(r.ytm)} placeholder="7.52" onChange={(v) => set(i, { ytm: toNum(v) })} />
                <TextInput value={r.maturity} maxLength={14} placeholder="Dec 2033" onChange={(v) => set(i, { maturity: v })} />
                <Select value={r.payout} options={payouts} onChange={(v) => set(i, { payout: v })} />
                <TextInput value={numStr(r.min)} placeholder="10000" onChange={(v) => set(i, { min: toNum(v) })} />
                <TextInput value={r.tag} maxLength={18} placeholder="Govt. backed" onChange={(v) => set(i, { tag: v })} />
                <button type="button" aria-label="Remove bond" onClick={() => edit(draft.filter((_, j) => j !== i))} className="mt-1 rounded-md p-1.5 text-rose-600 hover:bg-rose-50"><TbTrash /></button>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3">
          <Button variant="ghost" onClick={() => edit([...draft, blank()])}><TbPlus /> Add bond</Button>
        </div>
        <SaveBar editor={ed} />
      </Card>
      <p className="mt-3 text-xs text-slate-400">YTM is shown as the headline yield. Logos are matched by issuer name where available.</p>
    </>
  );
}
