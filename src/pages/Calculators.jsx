import { useMemo, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { Container, Breadcrumbs, Section, SectionHeading, CTABanner } from '../components/ui/Blocks';
import { leadUrl } from '../services/leads';
import { fade, stagger } from '../components/ui/motion';
import { calculators, calcGroups, getCalc } from '../data/calculators';

const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
const show = (v, fmt) => (fmt === 'text' || typeof v === 'string' ? v : inr(v));
const inputFmt = (v, fmt) => (fmt === 'inr' ? inr(v) : fmt === 'pct' ? `${v}%` : fmt === 'yr' ? `${v} yr` : v.toLocaleString('en-IN'));

function Field({ f, value, onChange }) {
  if (f.type === 'select') {
    return (
      <div>
        <p className="mb-2 text-sm text-slate-600">{f.label}</p>
        <div className="flex flex-wrap gap-2">
          {f.options.map(([v, l]) => (
            <button key={v} onClick={() => onChange(v)} className={`rounded-lg border px-3.5 py-1.5 text-sm font-semibold transition ${value === v ? 'border-brand-500 bg-brand-500 text-white shadow-md shadow-brand-500/30' : 'border-slate-200 text-slate-600 hover:border-brand-300'}`}>{l}</button>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-3">
        <span className="text-sm text-slate-600">{f.label}</span>
        <div className="flex items-center rounded-md bg-brand-50 px-2.5 py-1 text-sm font-bold text-brand-600">
          {f.fmt === 'inr' && <span>₹</span>}
          <input
            type="number"
            value={value}
            min={f.min}
            max={f.max}
            step={f.step}
            onChange={(e) => onChange(Math.min(f.max, Math.max(0, Number(e.target.value))))}
            onBlur={() => onChange(Math.min(f.max, Math.max(f.min, value)))}
            className="w-24 bg-transparent text-right outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
          />
          {f.fmt === 'pct' && <span>%</span>}
          {f.fmt === 'yr' && <span className="ml-1 font-medium">yr</span>}
        </div>
      </div>
      <input type="range" min={f.min} max={f.max} step={f.step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
      <div className="mt-1 flex justify-between text-[10px] text-slate-400"><span>{inputFmt(f.min, f.fmt)}</span><span>{inputFmt(f.max, f.fmt)}</span></div>
    </div>
  );
}

function Donut({ split }) {
  const total = split.reduce((a, b) => a + b.value, 0) || 1;
  const p = (split[0].value / total) * 100;
  return (
    <div className="flex items-center gap-5">
      <motion.div key={Math.round(p)} initial={{ rotate: -90, opacity: 0.6 }} animate={{ rotate: 0, opacity: 1 }} className="relative h-28 w-28 shrink-0 rounded-full" style={{ background: `conic-gradient(#0E1E5B 0 ${p}%, #5F7CD9 ${p}% 100%)` }}>
        <div className="absolute inset-[14px] rounded-full bg-white" />
      </motion.div>
      <div className="space-y-2 text-sm">
        {split.map((s, i) => (
          <p key={s.label} className="flex items-center gap-2"><span className={`h-2.5 w-2.5 rounded-full ${i ? 'bg-brand-400' : 'bg-navy'}`} /><span className="text-slate-500">{s.label}</span></p>
        ))}
      </div>
    </div>
  );
}

function GrowthChart({ series, labels = ['Invested', 'Total value'] }) {
  const max = Math.max(...series.map((s) => Math.max(s.a, s.b)));
  const step = Math.ceil(series.length / 20);
  const pts = series.filter((_, i) => i % step === 0 || i === series.length - 1);
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <p className="font-heading font-bold text-navy">Year-by-year growth</p>
        <div className="flex gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-navy" />{labels[0]}</span>
          <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-sm bg-brand-300" />{labels[1]}</span>
        </div>
      </div>
      <div className="flex h-52 items-end gap-1.5">
        {pts.map((s) => (
          <div key={s.x} className="group relative flex h-full flex-1 items-end gap-0.5">
            <motion.div className="flex-1 rounded-t bg-navy" initial={{ height: 0 }} animate={{ height: `${(s.a / max) * 100}%` }} transition={{ duration: 0.5 }} />
            <motion.div className="flex-1 rounded-t bg-brand-300" initial={{ height: 0 }} animate={{ height: `${(s.b / max) * 100}%` }} transition={{ duration: 0.5 }} />
            <div className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 hidden -translate-x-1/2 whitespace-nowrap rounded-lg bg-navy px-2.5 py-1.5 text-[11px] text-white shadow-lg group-hover:block">
              Year {s.x}<br />{labels[0]}: {inr(s.a)}<br />{labels[1]}: {inr(s.b)}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-1.5">
        {pts.map((s) => <span key={s.x} className="flex-1 text-center text-[10px] text-slate-400">{s.x}</span>)}
      </div>
    </div>
  );
}

export function CalculatorPage() {
  const { slug } = useParams();
  return <CalculatorView key={slug} slug={slug} />;
}

function CalculatorView({ slug }) {
  const calc = getCalc(slug);
  const [vals, setVals] = useState(() => (calc ? Object.fromEntries(calc.inputs.map((f) => [f.key, f.def])) : {}));
  const res = useMemo(() => (calc ? calc.compute(vals) : null), [calc, vals]);
  if (!calc) return <Navigate to="/calculators" replace />;
  const Icon = calc.icon;
  const others = calculators.filter((c) => c.slug !== slug);

  return (
    <>
      <section className="bg-gradient-to-b from-[#F3F6FE] to-white pb-12 pt-5">
        <Container>
          <Breadcrumbs trail={[{ label: 'Calculators', to: '/calculators' }, { label: calc.name }]} />
          <motion.div initial="hidden" animate="visible" variants={stagger} className="mt-6 flex items-center gap-4">
            <motion.span variants={fade} className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-navy text-3xl text-white shadow-lg shadow-brand-500/30"><Icon /></motion.span>
            <motion.div variants={fade}>
              <h1 className="font-heading text-3xl font-extrabold text-navy sm:text-4xl">{calc.name}</h1>
              <p className="text-slate-500">{calc.short}</p>
            </motion.div>
          </motion.div>

          <div className="mt-8 grid gap-6 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm md:grid-cols-2">
                <div className="space-y-7 p-6 sm:p-8">
                  {calc.inputs.map((f) => (
                    <Field key={f.key} f={f} value={vals[f.key]} onChange={(v) => setVals((s) => ({ ...s, [f.key]: v }))} />
                  ))}
                </div>
                <div className="flex flex-col justify-between gap-6 bg-slate-50/70 p-6 sm:p-8">
                  <div>
                    <p className="text-sm text-slate-500">{res.primary.label}</p>
                    <motion.p key={String(res.primary.value)} initial={{ opacity: 0.4, y: 6 }} animate={{ opacity: 1, y: 0 }} className={`font-heading text-4xl font-extrabold ${res.primary.tone === 'down' ? 'text-rose-500' : 'text-navy'}`}>
                      {show(res.primary.value, res.primary.fmt)}
                    </motion.p>
                  </div>
                  {res.split && <Donut split={res.split} />}
                  <div className="space-y-2.5 border-t border-slate-200 pt-4 text-sm">
                    {res.rows.map((r) => (
                      <p key={r.label} className="flex justify-between gap-3">
                        <span className="text-slate-500">{r.label}</span>
                        <b className={r.tone === 'up' ? 'text-emerald-600' : r.tone === 'down' ? 'text-rose-500' : 'text-slate-800'}>{show(r.value, r.fmt)}</b>
                      </p>
                    ))}
                  </div>
                  <Link to={leadUrl('calculators', calc.slug)} className="btn-shine flex items-center justify-center gap-2 rounded-lg bg-brand-500 py-3 font-semibold text-white transition hover:bg-brand-600">Start investing <FiArrowRight /></Link>
                </div>
              </motion.div>

              {res.series && res.series.length > 1 && <GrowthChart series={res.series} labels={res.seriesLabels} />}

              <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="font-heading text-xl font-bold text-navy">About the {calc.name}</h2>
                <p className="mt-2 text-slate-600">{calc.about}</p>
                <h3 className="mt-6 font-heading font-bold text-navy">Formula</h3>
                <p className="mt-2 rounded-xl bg-slate-50 p-4 font-mono text-sm text-slate-700">{calc.formula}</p>
                <h3 className="mt-6 font-heading font-bold text-navy">How to use it</h3>
                <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate-600">
                  <li>Move the sliders or type values in the boxes.</li>
                  <li>Results and the chart update instantly.</li>
                  <li>Try different scenarios, then start investing with Guardian.</li>
                </ol>
                <p className="mt-6 text-[11px] text-slate-400">Results are estimates for planning only and do not guarantee returns.</p>
              </div>
            </div>

            <aside className="lg:col-span-4">
              <div className="sticky top-24 rounded-3xl border border-slate-100 bg-white p-5 shadow-sm">
                <p className="mb-3 font-heading font-bold text-navy">Other calculators</p>
                <div className="max-h-[70vh] space-y-1 overflow-y-auto pr-1">
                  {others.map((c) => {
                    const I = c.icon;
                    return (
                      <Link key={c.slug} to={`/calculators/${c.slug}`} className="group flex items-center gap-3 rounded-xl px-2.5 py-2 transition hover:bg-brand-50">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-lg text-navy transition group-hover:bg-brand-500 group-hover:text-white"><I /></span>
                        <span className="flex-1 text-sm font-medium text-slate-700 group-hover:text-brand-600">{c.name}</span>
                        <FiArrowRight className="-translate-x-2 text-brand-500 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}

export function CalculatorsHub() {
  return (
    <>
      <section className="relative overflow-hidden navy-gradient-bg pb-16 pt-5 text-white">
        <Container>
          <div className="[&_a]:text-white/60 [&_span]:text-white/80"><Breadcrumbs trail={[{ label: 'Calculators' }]} /></div>
          <motion.div initial="hidden" animate="visible" variants={stagger} className="mx-auto mt-10 max-w-2xl text-center">
            <motion.p variants={fade} className="text-xs font-bold uppercase tracking-[0.2em] text-silver">Financial calculators</motion.p>
            <motion.h1 variants={fade} className="mt-3 font-heading text-4xl font-extrabold sm:text-5xl">Plan smarter with <span className="silver-text">{calculators.length} free calculators</span></motion.h1>
            <motion.p variants={fade} className="mt-4 text-white/70">SIP, lumpsum, FD, PPF, EMI, retirement, brokerage and more — instant results with charts.</motion.p>
          </motion.div>
        </Container>
      </section>
      {calcGroups.map((g, gi) => (
        <Section key={g} className={gi % 2 ? 'bg-[#F6F8FC]' : 'bg-white'}>
          <SectionHeading title={g} center={false} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {calculators.filter((c) => c.group === g).map((c) => {
              const I = c.icon;
              return (
                <motion.div key={c.slug} variants={fade} whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }}>
                  <Link to={`/calculators/${c.slug}`} className="group flex h-full flex-col rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-[0_24px_50px_-20px_rgba(14,30,91,0.3)]">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-2xl text-brand-600 transition-all duration-300 group-hover:bg-brand-500 group-hover:text-white"><I /></span>
                    <p className="mt-4 font-heading font-bold text-navy group-hover:text-brand-600">{c.name}</p>
                    <p className="mt-1 flex-1 text-sm text-slate-500">{c.short}</p>
                    <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-500">Calculate <FiArrowRight className="transition-transform group-hover:translate-x-1" /></span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </Section>
      ))}
      <CTABanner title="Turn your plan into action" sub="Open a free account and start a SIP in minutes." label="Start SIP" to={leadUrl('sip')} />
    </>
  );
}
