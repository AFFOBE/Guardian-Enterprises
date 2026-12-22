import { TbExternalLink } from 'react-icons/tb';
import { mtfRatesDefault } from '../../data/markets';
import { hubHeroStats } from '../../data/heroStats';
import { siteUrl } from '../registry';
import { PageTitle, Card, TextInput, ListEditor, SaveBar } from '../ui';
import { useEditor, requireFilled } from '../useEditor';
import HighlightLines from '../HighlightLines';

export default function MtfAdmin() {
  const ed = useEditor('data.mtfRates', mtfRatesDefault, (rows) => (rows.length < 1 ? 'Add at least one slab.' : requireFilled(rows, [0, 1])));
  const { draft, edit } = ed;

  return (
    <>
      <PageTitle title="MTF" sub="Margin Trading interest-rate slabs on the MTF page. Stock prices are live; only these slabs are manual.">
        <a href={siteUrl('/products/mtf')} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-brand-600 hover:bg-brand-50">
          <TbExternalLink /> View page
        </a>
      </PageTitle>

      <div className="space-y-6">
        <Card title="Interest-rate slabs" sub="Funded-amount slab and the interest charged.">
          <ListEditor
            items={draft} onChange={edit} min={1} max={8} newItem={() => ['', '']} addLabel="Add slab"
            renderItem={(row, set) => (
              <div className="grid grid-cols-2 gap-2">
                <TextInput label="Funded amount slab" value={row[0]} maxLength={40} placeholder="Up to ₹5 lakh" onChange={(v) => set([v, row[1]])} />
                <TextInput label="Interest rate" value={row[1]} maxLength={40} placeholder="0.039% per day (14.24% p.a.)" onChange={(v) => set([row[0], v])} />
              </div>
            )}
          />
          <SaveBar editor={ed} />
        </Card>

        <HighlightLines path="/products/mtf" defaults={hubHeroStats['/products/mtf']} />
      </div>
    </>
  );
}
