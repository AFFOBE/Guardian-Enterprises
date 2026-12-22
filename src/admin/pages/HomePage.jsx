import { TbExternalLink } from 'react-icons/tb';
import { pricingDefault, legacyDefault } from '../../data/home';
import { siteUrl } from '../registry';
import { PageTitle, Card, TextInput, SaveBar } from '../ui';
import { useEditor, requireFilled } from '../useEditor';

const ViewLink = ({ hash = '' }) => (
  <a href={siteUrl(`/${hash}`)} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-brand-600 hover:bg-brand-50">
    <TbExternalLink /> View on website
  </a>
);

function PricingEditor() {
  const ed = useEditor('home.pricing', pricingDefault, (d) => (!d.title.trim() ? 'Please enter the heading.' : requireFilled(d.cards, ['amount', 'label'])));
  const { draft, edit } = ed;
  const setCard = (i, field, v) => edit({ ...draft, cards: draft.cards.map((c, j) => (j === i ? { ...c, [field]: v } : c)) });
  return (
    <Card title="Transparent pricing" sub="Heading and the 4 boxes below it.">
      <TextInput label="Heading" value={draft.title} maxLength={48} onChange={(v) => edit({ ...draft, title: v })} />
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {draft.cards.map((c, i) => (
          <div key={i} className="grid grid-cols-[96px_1fr] gap-2 rounded-xl bg-slate-50 p-3">
            <TextInput label={`Box ${i + 1} value`} value={c.amount} maxLength={8} placeholder="₹0" onChange={(v) => setCard(i, 'amount', v)} />
            <TextInput label="Text" value={c.label} maxLength={34} onChange={(v) => setCard(i, 'label', v)} />
          </div>
        ))}
      </div>
      <SaveBar editor={ed}><ViewLink /></SaveBar>
    </Card>
  );
}

function LegacyEditor() {
  const ed = useEditor('home.legacy', legacyDefault, (rows) =>
    requireFilled(rows, ['number', 'label']) || (rows.some((r) => !/^\d+$/.test(String(r.number).trim())) ? 'Counter numbers must be whole numbers (no commas).' : null),
  );
  const { draft, edit } = ed;
  const setRow = (i, field, v) => edit(draft.map((r, j) => (j === i ? { ...r, [field]: v } : r)));
  return (
    <Card title="Legacy counters" sub="The 4 animated numbers on the navy section. The number counts up, then the text after it is added (e.g. 10000 + “+” shows 10,000+).">
      <div className="grid gap-3 sm:grid-cols-2">
        {draft.map((r, i) => (
          <div key={i} className="grid grid-cols-[1fr_80px] gap-2 rounded-xl bg-slate-50 p-3">
            <TextInput label={`Counter ${i + 1} number`} value={String(r.number)} maxLength={6} onChange={(v) => setRow(i, 'number', v.replace(/\D/g, ''))} />
            <TextInput label="After" value={r.suffix} maxLength={7} placeholder="+" onChange={(v) => setRow(i, 'suffix', v)} />
            <TextInput label="Label" className="col-span-2" value={r.label} maxLength={24} onChange={(v) => setRow(i, 'label', v)} />
          </div>
        ))}
      </div>
      <SaveBar editor={ed}><ViewLink /></SaveBar>
    </Card>
  );
}

export default function HomePage() {
  return (
    <>
      <PageTitle title="Home Page" sub="Change the text and numbers on the home page. Layout and design stay the same." />
      <div className="space-y-6">
        <PricingEditor />
        <LegacyEditor />
      </div>
    </>
  );
}
