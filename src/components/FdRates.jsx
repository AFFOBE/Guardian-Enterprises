import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import CompanyLogo from './CompanyLogo';
import { SectionHeading, Section } from './ui/Blocks';
import { fade } from './ui/motion';
import { useContent } from '../services/content';
import { fdDefaults } from '../data/fd';
import { leadUrl } from '../services/leads';

const rate = (n) => `${Number(n).toFixed(2)}%`;

/** FD rate comparison table on the Fixed Deposits page. Managed from the admin panel. */
export default function FdRates() {
  const banks = useContent('data.fdRates', fdDefaults);

  return (
    <Section className="bg-white">
      <SectionHeading eyebrow="Compare FDs" title="Latest FD interest rates" sub="Highest rates across banks and NBFCs. Senior citizens earn extra." />
      <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
        <div className="hidden grid-cols-[2fr_1fr_1fr_1.2fr_auto] gap-4 border-b border-slate-100 bg-slate-50 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:grid">
          <span>Bank / NBFC</span><span>General</span><span>Senior</span><span>Best tenure</span><span className="text-right">Apply</span>
        </div>
        {banks.map((b) => (
          <motion.div
            key={b.id}
            variants={fade}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 items-center gap-x-4 gap-y-2 border-b border-slate-50 px-4 py-4 last:border-0 hover:bg-slate-50/60 sm:grid-cols-[2fr_1fr_1fr_1.2fr_auto] sm:px-6"
          >
            <div className="col-span-2 flex items-center gap-3 sm:col-span-1">
              <CompanyLogo id={b.logo} name={b.name} size="md" />
              <div className="min-w-0">
                <p className="truncate font-heading text-sm font-bold text-navy">{b.name}</p>
                <p className="flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                  {b.type}
                  {b.insured && <span className="rounded bg-emerald-50 px-1.5 py-0.5 font-semibold text-emerald-600">DICGC insured</span>}
                  {b.tag && <span className="rounded bg-brand-50 px-1.5 py-0.5 font-semibold text-brand-600">{b.tag}</span>}
                </p>
              </div>
            </div>
            <div><p className="text-[10px] uppercase text-slate-400 sm:hidden">General</p><p className="font-heading text-lg font-extrabold text-navy">{rate(b.general)}</p></div>
            <div><p className="text-[10px] uppercase text-slate-400 sm:hidden">Senior</p><p className="font-heading text-lg font-extrabold text-emerald-600">{rate(b.senior)}</p></div>
            <div><p className="text-[10px] uppercase text-slate-400 sm:hidden">Tenure</p><p className="text-sm text-slate-600">{b.tenure}</p></div>
            <div className="col-span-2 sm:col-span-1 sm:text-right">
              <Link to={leadUrl('fixed-deposits', b.id)} className="inline-block rounded-lg bg-brand-500 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-brand-600 max-sm:w-full">Book FD</Link>
            </div>
          </motion.div>
        ))}
      </div>
      <p className="mt-4 text-center text-[11px] text-slate-400">*Indicative rates; confirm the latest rate with the bank before booking.</p>
    </Section>
  );
}
