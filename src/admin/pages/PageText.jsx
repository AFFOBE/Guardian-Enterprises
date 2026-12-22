import { TbExternalLink } from 'react-icons/tb';
import { pageTextKey, pageTextDefaults } from '../../data/pageText';
import { siteUrl } from '../registry';
import { PageTitle, Card, TextInput, ListEditor, SaveBar } from '../ui';
import { useEditor, requireFilled } from '../useEditor';
import HighlightLines from '../HighlightLines';

function Textarea({ label, value, onChange, maxLength = 240, rows = 2 }) {
  return (
    <label className="block">
      {label && <span className="mb-1 block text-xs font-medium text-slate-500">{label}</span>}
      <textarea value={value} maxLength={maxLength} rows={rows} onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100" />
    </label>
  );
}

/** Hero + features + banner text editor for one Trade / Products / Loan page. */
export default function PageText({ cfg }) {
  const { page, from, path, label } = cfg;
  const ed = useEditor(pageTextKey(from), pageTextDefaults(page), (d) => (!d.title.trim() ? 'The heading is required.' : (d.bullets.length ? requireFilled(d.bullets, [null]) : null)));
  const { draft, edit } = ed;
  const setBanner = (patch) => edit({ ...draft, banner: { ...draft.banner, ...patch } });
  const setFeature = (i, patch) => edit({ ...draft, features: draft.features.map((f, j) => (j === i ? { ...f, ...patch } : f)) });

  return (
    <>
      <PageTitle title={label} sub={`Edit the text on ${path}. Layout and design stay the same.`}>
        <a href={siteUrl(path)} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-brand-600 hover:bg-brand-50">
          <TbExternalLink /> View page
        </a>
      </PageTitle>

      <div className="space-y-6">
        <Card title="Hero">
          <div className="grid gap-3 sm:grid-cols-2">
            <TextInput label="Heading" value={draft.title} maxLength={48} onChange={(v) => edit({ ...draft, title: v })} />
            <TextInput label="Highlighted part" value={draft.highlight} maxLength={32} onChange={(v) => edit({ ...draft, highlight: v })} />
          </div>
          <div className="mt-3"><Textarea label="Sub-line" value={draft.sub} maxLength={240} onChange={(v) => edit({ ...draft, sub: v })} /></div>
          {draft.bullets.length > 0 && (
            <div className="mt-4">
              <p className="mb-1.5 text-xs font-medium text-slate-500">Hero bullet points</p>
              <ListEditor items={draft.bullets} onChange={(bullets) => edit({ ...draft, bullets })} min={0} max={6} newItem={() => ''} addLabel="Add bullet"
                renderItem={(t, set) => <TextInput value={t} maxLength={44} placeholder="₹0 brokerage on delivery" onChange={set} />} />
            </div>
          )}
        </Card>

        {draft.features.length > 0 && (
          <Card title="Features section" sub="Icons stay fixed; edit the title and text.">
            <TextInput label="Section heading" value={draft.featuresTitle} maxLength={48} onChange={(v) => edit({ ...draft, featuresTitle: v })} />
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {draft.features.map((f, i) => (
                <div key={i} className="space-y-2 rounded-xl bg-slate-50 p-3">
                  <TextInput label={`Feature ${i + 1} title`} value={f.title} maxLength={30} onChange={(title) => setFeature(i, { title })} />
                  <TextInput label="Description" value={f.desc} maxLength={110} onChange={(desc) => setFeature(i, { desc })} />
                </div>
              ))}
            </div>
          </Card>
        )}

        <Card title="Bottom banner" sub="The call-to-action strip at the end of the page.">
          <div className="grid gap-3 sm:grid-cols-2">
            <TextInput label="Title" value={draft.banner.title} maxLength={48} onChange={(v) => setBanner({ title: v })} />
            <TextInput label="Button label" value={draft.banner.label} maxLength={28} onChange={(v) => setBanner({ label: v })} />
          </div>
          <div className="mt-3"><Textarea label="Sub-line" value={draft.banner.sub} maxLength={160} onChange={(v) => setBanner({ sub: v })} /></div>
        </Card>

        <div className="sticky bottom-0 z-10 rounded-2xl border border-slate-200 bg-white px-5 shadow-lg">
          <SaveBar editor={ed} />
        </div>

        {cfg.stats && <HighlightLines path={path} defaults={cfg.stats} />}
      </div>
    </>
  );
}
