import { useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiArrowLeft } from 'react-icons/fi';
import { Container } from '../components/ui/Blocks';
import CompanyLogo from '../components/CompanyLogo';
import LeadFields from '../components/LeadFields';
import useLeadForm from '../components/useLeadForm';
import { resolveLead } from '../data/leadSources';
import { lastPage } from '../services/leads';
import infinity from '../assets/brand/infinity.png';

const tone = { up: 'text-emerald-300', down: 'text-rose-300' };

function Badge({ lead }) {
  if (lead.logo) return <CompanyLogo id={lead.logo.id} name={lead.logo.name} color={lead.logo.color} size="xl" />;
  const Icon = lead.icon;
  return <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-4xl text-brand-600"><Icon /></span>;
}

function LeadView({ from, item, sentTo }) {
  const lead = resolveLead(from, item);
  const form = useLeadForm();
  const [done, setDone] = useState(sentTo);
  const back = lastPage() || lead.page;

  const onSubmit = async (e) => {
    e.preventDefault();
    if (await form.submit({ from, item, page: lastPage() })) setDone({ name: form.name.trim(), mobile: form.mobile });
  };

  return (
    <section className="bg-gradient-to-b from-[#F3F6FE] to-white py-8 sm:py-12">
      <Container>
        <Link to={back} className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-brand-500"><FiArrowLeft /> Back</Link>
        <div className="mt-5 grid overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-xl shadow-navy/5 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="p-6 sm:p-10">
            <div className="flex items-center gap-4">
              <Badge lead={lead} />
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-500">{lead.sourceLabel}</p>
                <h1 className="mt-1 font-heading text-2xl font-extrabold leading-tight text-navy sm:text-3xl">{lead.title}</h1>
                <p className="mt-1 text-sm text-slate-500">{lead.subtitle}</p>
              </div>
            </div>

            {done ? (
              <div className="mt-8 rounded-2xl bg-emerald-50 p-6 text-center" role="status">
                <FiCheckCircle className="mx-auto text-4xl text-emerald-600" />
                <p className="mt-3 font-heading text-lg font-bold text-emerald-800">Thank you, {done.name}!</p>
                <p className="mt-1 text-sm text-emerald-700">Our team will call you on +91 {done.mobile} about {lead.itemName || lead.sourceLabel}.</p>
                <Link to={back} className="mt-5 inline-block rounded-lg bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600">Continue browsing</Link>
              </div>
            ) : (
              <form className="mt-8" onSubmit={onSubmit} noValidate>
                <p className="mb-3 font-semibold text-navy">Enter your details</p>
                <LeadFields name={form.name} setName={form.setName} mobile={form.mobile} setMobile={form.setMobile} className="grid gap-3" />
                {form.error && <p className="mt-2 text-sm text-rose-600" role="alert">{form.error}</p>}
                <button disabled={form.busy} className="btn-shine mt-4 w-full rounded-md bg-brand-500 py-3 font-semibold text-white transition hover:bg-brand-600 disabled:opacity-60">
                  {form.busy ? 'Please wait…' : lead.button}
                </button>
                <p className="mt-3 text-[11px] text-slate-400">By proceeding, you agree to our T&C and to be contacted by our team by phone or WhatsApp.</p>
              </form>
            )}
          </motion.div>

          <div className="relative overflow-hidden navy-gradient-bg p-6 text-white sm:p-10">
            <img src={infinity} alt="" className="absolute -bottom-10 -right-10 w-72 opacity-10" />
            <div className="relative">
              {lead.facts && (
                <div className="mb-8 grid grid-cols-2 gap-3">
                  {lead.facts.map(([k, v, t]) => (
                    <div key={k} className="rounded-2xl bg-white/10 p-4">
                      <p className="text-xs text-white/60">{k}</p>
                      <p className={`mt-1 font-heading font-bold ${tone[t] || ''}`}>{v}</p>
                    </div>
                  ))}
                </div>
              )}
              <h2 className="font-heading text-xl font-extrabold">{lead.aboutTitle}</h2>
              <ul className="mt-5 space-y-4">
                {lead.points.map((p) => (
                  <li key={p.title} className="flex gap-3">
                    <FiCheckCircle className="mt-0.5 shrink-0 text-lg text-emerald-300" />
                    <span><b className="block text-sm">{p.title}</b><span className="text-sm text-white/70">{p.desc}</span></span>
                  </li>
                ))}
              </ul>
              {lead.note && <p className="mt-8 text-[11px] text-white/50">{lead.note}</p>}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** One form page for the whole site. What it shows depends on ?from= and ?item=. */
export default function LeadPage() {
  const [params] = useSearchParams();
  const { state, key } = useLocation();
  return <LeadView key={key} from={params.get('from')} item={params.get('item')} sentTo={state?.sentTo || null} />;
}
