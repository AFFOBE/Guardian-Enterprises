import { TbExternalLink, TbBolt } from 'react-icons/tb';
import { siteUrl } from '../registry';
import { PageTitle } from '../ui';
import HighlightLines from '../HighlightLines';

/** Page whose data comes live from an API — nothing to edit except the hero highlight lines. */
export default function LivePage({ cfg }) {
  return (
    <>
      <PageTitle title={cfg.label} sub={`The ${cfg.label} page on the website.`}>
        <a href={siteUrl(cfg.path)} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-brand-600 hover:bg-brand-50">
          <TbExternalLink /> View page
        </a>
      </PageTitle>

      <div className="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-100 text-xl text-emerald-600"><TbBolt /></span>
        <div>
          <p className="font-heading font-bold text-navy">Live data — nothing to edit here</p>
          <p className="mt-1 text-sm text-slate-600">{cfg.live}. These numbers update automatically once the live connection is switched on, so there is no list to maintain by hand.</p>
        </div>
      </div>

      {cfg.stats && <HighlightLines path={cfg.path} defaults={cfg.stats} />}
    </>
  );
}
