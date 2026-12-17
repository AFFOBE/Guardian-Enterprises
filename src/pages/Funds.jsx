import { useMemo, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiArrowRight, FiCheckCircle, FiSliders, FiX } from 'react-icons/fi';
import { TbStarFilled } from 'react-icons/tb';
import { Container, Breadcrumbs, Section, SectionHeading, CTABanner, FAQ } from '../components/ui/Blocks';
import { fade, stagger } from '../components/ui/motion';
import { AreaChart } from '../components/ui/Visuals';
import CompanyLogo from '../components/CompanyLogo';
import { funds, amcs, fundCategories, collections, getFund, getAmc } from '../data/funds';

const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
const pct = (n) => `${n >= 0 ? '+' : ''}${n.toFixed(1)}%`;
const riskColor = {
  Low: 'bg-emerald-50 text-emerald-700',
  'Low to Moderate': 'bg-emerald-50 text-emerald-700',
  Moderate: 'bg-amber-50 text-amber-700',
  High: 'bg-orange-50 text-orange-700',
  'Very High': 'bg-rose-50 text-rose-700',
};

function Stars({ n }) {
  return (
    <span className="flex text-[11px]">
      {[1, 2, 3, 4, 5].map((i) => <TbStarFilled key={i} className={i <= n ? 'text-amber-400' : 'text-slate-200'} />)}
    </span>
  );
}

function AmcLogo({ id, size = 'md' }) {
  const a = getAmc(id);
  return <CompanyLogo id={id} name={a.short} color={a.color} size={size} />;
}

function FundRow({ f }) {
  return (
    <motion.div layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <Link to={`/mutual-funds/fund/${f.slug}`} className="group grid grid-cols-12 items-center gap-3 border-b border-slate-100 px-4 py-4 transition-colors last:border-0 hover:bg-brand-50/40 sm:px-5">
        <div className="col-span-12 flex items-center gap-3 sm:col-span-6">
          <AmcLogo id={f.amc} />
          <div className="min-w-0">
            <p className="truncate font-semibold text-navy transition-colors group-hover:text-brand-600">{f.name}</p>
            <div className="mt-1 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] text-slate-500">{f.sub}</span>
              <span className={`rounded px-1.5 py-0.5 text-[10px] font-semibold ${riskColor[f.risk]}`}>{f.risk}</span>
              <Stars n={f.rating} />
            </div>
          </div>
        </div>
        {[['1Y', f.returns.y1], ['3Y', f.returns.y3], ['5Y', f.returns.y5]].map(([k, v]) => (
          <div key={k} className="col-span-3 text-right sm:col-span-1">
            <p className="text-[10px] text-slate-400 sm:hidden">{k}</p>
            <p className={`text-sm font-bold ${v >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>{pct(v)}</p>
          </div>
        ))}
        <div className="col-span-3 text-right sm:col-span-1">
          <p className="text-[10px] text-slate-400 sm:hidden">Exp.</p>
          <p className="text-sm text-slate-600">{f.expense}%</p>
        </div>
        <div className="col-span-12 flex justify-end sm:col-span-2">
          <span className="rounded-lg border border-brand-500 px-4 py-1.5 text-sm font-semibold text-brand-600 transition group-hover:bg-brand-500 group-hover:text-white">Invest</span>
        </div>
      </Link>
    </motion.div>
  );
}

const sorts = {
  y3: ['3Y returns', (a, b) => b.returns.y3 - a.returns.y3],
  y5: ['5Y returns', (a, b) => b.returns.y5 - a.returns.y5],
  y1: ['1Y returns', (a, b) => b.returns.y1 - a.returns.y1],
  aum: ['Fund size', (a, b) => b.aum - a.aum],
  expense: ['Lowest expense', (a, b) => a.expense - b.expense],
  rating: ['Rating', (a, b) => b.rating - a.rating],
};

function Filters({ cats, setCats, risks, setRisks, amcSel, setAmcSel, minRating, setMinRating }) {
  const toggle = (arr, set, v) => set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const Box = ({ checked, onChange, label }) => (
    <label className="flex cursor-pointer items-center gap-2.5 py-1 text-sm text-slate-600 hover:text-navy">
      <input type="checkbox" checked={checked} onChange={onChange} className="h-4 w-4 rounded accent-[#3355D1]" />
      {label}
    </label>
  );
  return (
    <div className="space-y-6">
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Category</p>
        {fundCategories.map((c) => <Box key={c.key} checked={cats.includes(c.key)} onChange={() => toggle(cats, setCats, c.key)} label={c.label} />)}
      </div>
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Risk</p>
        {['Low to Moderate', 'Moderate', 'High', 'Very High'].map((r) => <Box key={r} checked={risks.includes(r)} onChange={() => toggle(risks, setRisks, r)} label={r} />)}
      </div>
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Rating</p>
        <div className="flex gap-2">
          {[0, 3, 4, 5].map((n) => (
            <button key={n} onClick={() => setMinRating(n)} className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${minRating === n ? 'bg-navy text-white' : 'bg-slate-100 text-slate-600'}`}>{n ? `${n}★+` : 'All'}</button>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">Fund house</p>
        <div className="max-h-56 overflow-y-auto pr-1">
          {amcs.map((a) => <Box key={a.id} checked={amcSel.includes(a.id)} onChange={() => toggle(amcSel, setAmcSel, a.id)} label={a.short} />)}
        </div>
      </div>
    </div>
  );
}

export function FundsExplore() {
  const { category, amc } = useParams();
  return <FundsExploreView key={`${category || ''}|${amc || ''}`} category={category} amc={amc} />;
}

function FundsExploreView({ category, amc }) {
  const catObj = fundCategories.find((c) => c.key === category);
  const amcObj = amc ? getAmc(amc) : null;
  const [q, setQ] = useState('');
  const [cats, setCats] = useState(catObj ? [catObj.key] : []);
  const [risks, setRisks] = useState([]);
  const [amcSel, setAmcSel] = useState(amcObj ? [amcObj.id] : []);
  const [minRating, setMinRating] = useState(0);
  const [sort, setSort] = useState('y3');
  const [col, setCol] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  const list = useMemo(() => {
    const c = collections.find((x) => x.key === col);
    return funds
      .filter((f) => (!cats.length || cats.includes(f.category)) && (!risks.length || risks.includes(f.risk)) && (!amcSel.length || amcSel.includes(f.amc)) && f.rating >= minRating && (!c || c.filter(f)) && f.name.toLowerCase().includes(q.toLowerCase()))
      .sort(sorts[sort][1]);
  }, [q, cats, risks, amcSel, minRating, sort, col]);

  if ((category && !catObj) || (amc && !amcObj)) return <Navigate to="/mutual-funds" replace />;
  const title = catObj ? `${catObj.label} Mutual Funds` : amcObj ? amcObj.name : 'Explore Mutual Funds';
  const activeCount = cats.length + risks.length + amcSel.length + (minRating ? 1 : 0) + (col ? 1 : 0);
  const filterProps = { cats, setCats, risks, setRisks, amcSel, setAmcSel, minRating, setMinRating };

  return (
    <>
      <section className="relative overflow-hidden navy-gradient-bg pb-14 pt-5 text-white">
        <Container>
          <div className="[&_a]:text-white/60 [&_span]:text-white/80">
            <Breadcrumbs trail={[{ label: 'Products' }, { label: 'Mutual Funds', to: '/mutual-funds' }, ...(catObj || amcObj ? [{ label: catObj?.label || amcObj.short }] : [])]} />
          </div>
          <motion.div initial="hidden" animate="visible" variants={stagger} className="mt-8 grid items-end gap-6 lg:grid-cols-2">
            <div>
              <motion.div variants={fade} className="flex items-center gap-3">
                {amcObj && <AmcLogo id={amcObj.id} size="lg" />}
                <h1 className="font-heading text-3xl font-extrabold sm:text-4xl">{title}</h1>
              </motion.div>
              <motion.p variants={fade} className="mt-3 max-w-xl text-white/70">
                {catObj ? catObj.desc + '. ' : ''}Compare {funds.length}+ direct mutual funds by returns, risk and cost. ₹0 commission, SIP from ₹100.
              </motion.p>
            </div>
            <motion.div variants={fade} className="relative">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-lg text-slate-400" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search funds, e.g. small cap, HDFC, index" className="w-full rounded-xl border-0 bg-white py-3.5 pl-12 pr-4 text-slate-800 shadow-xl outline-none ring-4 ring-white/10 focus:ring-brand-400/40" />
            </motion.div>
          </motion.div>
        </Container>
      </section>

      <Container className="-mt-8 relative">
        <motion.div initial="hidden" animate="visible" variants={stagger} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {collections.map((c) => (
            <motion.button
              key={c.key}
              variants={fade}
              whileHover={{ y: -4 }}
              onClick={() => setCol(col === c.key ? null : c.key)}
              className={`rounded-2xl border p-4 text-left shadow-lg shadow-navy/5 transition ${col === c.key ? 'border-brand-500 bg-brand-500 text-white' : 'border-slate-100 bg-white'}`}
            >
              <p className={`font-heading text-sm font-bold ${col === c.key ? '' : 'text-navy'}`}>{c.label}</p>
              <p className={`mt-0.5 text-[11px] ${col === c.key ? 'text-white/80' : 'text-slate-500'}`}>{c.desc}</p>
            </motion.button>
          ))}
        </motion.div>
      </Container>

      <Container className="py-10">
        <div className="grid gap-6 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-24 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
              <div className="mb-4 flex items-center justify-between">
                <p className="font-heading font-bold text-navy">Filters</p>
                {activeCount > 0 && (
                  <button onClick={() => { setCats([]); setRisks([]); setAmcSel([]); setMinRating(0); setCol(null); }} className="text-xs font-semibold text-brand-500">Clear all</button>
                )}
              </div>
              <Filters {...filterProps} />
            </div>
          </aside>

          <div className="lg:col-span-9">
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-sm text-slate-500"><b className="text-navy">{list.length}</b> funds</p>
              <div className="flex items-center gap-2">
                <button onClick={() => setShowFilters(true)} className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-600 lg:hidden">
                  <FiSliders /> Filters {activeCount > 0 && <span className="rounded-full bg-brand-500 px-1.5 text-[10px] text-white">{activeCount}</span>}
                </button>
                <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-brand-500">
                  {Object.entries(sorts).map(([k, [l]]) => <option key={k} value={k}>Sort: {l}</option>)}
                </select>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
              <div className="hidden grid-cols-12 gap-3 border-b border-slate-100 bg-slate-50 px-5 py-2.5 text-[11px] font-bold uppercase tracking-wide text-slate-400 sm:grid">
                <span className="col-span-6">Fund</span><span className="col-span-1 text-right">1Y</span><span className="col-span-1 text-right">3Y</span><span className="col-span-1 text-right">5Y</span><span className="col-span-1 text-right">Expense</span><span className="col-span-2" />
              </div>
              <AnimatePresence mode="popLayout">
                {list.map((f) => <FundRow key={f.slug} f={f} />)}
              </AnimatePresence>
              {!list.length && <p className="px-5 py-14 text-center text-sm text-slate-400">No funds match these filters.</p>}
            </div>
            <p className="mt-3 text-[11px] text-slate-400">Returns are annualised (CAGR) for 3Y/5Y and indicative for illustration. Mutual fund investments are subject to market risks; read all scheme-related documents carefully.</p>
          </div>
        </div>
      </Container>

      <Section className="bg-[#F6F8FC]">
        <SectionHeading eyebrow="By category" title="Find funds by category" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {fundCategories.map((c) => (
            <motion.div key={c.key} variants={fade} whileHover={{ y: -5 }}>
              <Link to={`/mutual-funds/category/${c.key}`} className="group flex h-full items-center justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-xl hover:shadow-navy/10">
                <div>
                  <p className="font-heading font-bold text-navy group-hover:text-brand-600">{c.label}</p>
                  <p className="text-xs text-slate-500">{c.desc} · {funds.filter((f) => f.category === c.key).length} funds</p>
                  <p className="mt-2 text-[11px] text-slate-400">{c.subs.join(' · ')}</p>
                </div>
                <FiArrowRight className="shrink-0 text-brand-500 transition-transform group-hover:translate-x-1" />
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeading eyebrow="Fund houses" title="Invest with India's top AMCs" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {amcs.map((a) => (
            <motion.div key={a.id} variants={fade} whileHover={{ y: -5 }}>
              <Link to={`/mutual-funds/amc/${a.id}`} className="flex h-full flex-col items-center rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-sm transition-shadow hover:shadow-lg">
                <AmcLogo id={a.id} size="lg" />
                <p className="mt-2 text-xs font-bold text-navy">{a.short}</p>
                <p className="text-[10px] text-slate-400">AUM {a.aum}</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section className="bg-[#F6F8FC]">
        <SectionHeading eyebrow="FAQs" title="Mutual fund FAQs" />
        <FAQ items={[
          { q: 'What is a direct plan?', a: 'Direct plans have no distributor commission, so the expense ratio is lower and your returns are higher over time.' },
          { q: 'How much do I need to start a SIP?', a: 'Most funds allow SIPs from ₹100–₹500 per month.' },
          { q: 'Which fund is right for me?', a: 'It depends on your goal, time horizon and risk appetite. Our advisors can suggest a portfolio for free.' },
          { q: 'Can I stop my SIP anytime?', a: 'Yes. You can pause, modify or stop a SIP anytime without penalty (ELSS units remain locked for 3 years).' },
        ]} />
      </Section>
      <CTABanner title="Start your SIP today" sub="Open a free account and invest in direct mutual funds with ₹0 commission." label="Start SIP" />

      <AnimatePresence>
        {showFilters && (
          <>
            <motion.div className="fixed inset-0 z-[60] bg-navy-deep/50 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowFilters(false)} />
            <motion.div className="fixed bottom-0 left-0 right-0 z-[61] max-h-[80vh] overflow-y-auto rounded-t-3xl bg-white p-5 lg:hidden" initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 300, damping: 32 }}>
              <div className="mb-4 flex items-center justify-between"><p className="font-heading font-bold text-navy">Filters</p><button onClick={() => setShowFilters(false)} aria-label="Close filters"><FiX size={20} /></button></div>
              <Filters {...filterProps} />
              <button onClick={() => setShowFilters(false)} className="mt-6 w-full rounded-lg bg-brand-500 py-3 font-semibold text-white">Show {list.length} funds</button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

function InvestCard({ f }) {
  const [mode, setMode] = useState('sip');
  const [amt, setAmt] = useState(5000);
  const [yrs, setYrs] = useState(10);
  const r = f.returns.y3 / 100;
  const value = mode === 'sip'
    ? amt * (((1 + r / 12) ** (yrs * 12) - 1) / (r / 12)) * (1 + r / 12)
    : amt * (1 + r) ** yrs;
  const invested = mode === 'sip' ? amt * 12 * yrs : amt;
  return (
    <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-navy/10">
      <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1">
        {[['sip', 'Monthly SIP'], ['lump', 'One-time']].map(([k, l]) => (
          <button key={k} onClick={() => { setMode(k); setAmt(k === 'sip' ? 5000 : 100000); }} className={`relative rounded-lg py-2 text-sm font-semibold ${mode === k ? 'text-white' : 'text-slate-600'}`}>
            {mode === k && <motion.span layoutId="inv-mode" className="absolute inset-0 rounded-lg bg-brand-500" />}
            <span className="relative">{l}</span>
          </button>
        ))}
      </div>
      <div className="mt-5">
        <div className="mb-2 flex justify-between text-sm"><span className="text-slate-500">Amount</span><b className="text-navy">{inr(amt)}</b></div>
        <input type="range" min={mode === 'sip' ? f.minSip : f.minLumpsum} max={mode === 'sip' ? 100000 : 2500000} step={mode === 'sip' ? 100 : 5000} value={amt} onChange={(e) => setAmt(+e.target.value)} />
      </div>
      <div className="mt-4">
        <div className="mb-2 flex justify-between text-sm"><span className="text-slate-500">Duration</span><b className="text-navy">{yrs} years</b></div>
        <input type="range" min={1} max={30} value={yrs} onChange={(e) => setYrs(+e.target.value)} />
      </div>
      <div className="mt-5 rounded-2xl bg-brand-50 p-4">
        <p className="text-xs text-slate-500">Estimated value (at {f.returns.y3}% p.a.)</p>
        <p className="font-heading text-2xl font-extrabold text-navy">{inr(value)}</p>
        <p className="text-xs text-slate-500">Invested {inr(invested)} · Gain <b className="text-emerald-600">{inr(value - invested)}</b></p>
      </div>
      <Link to="/open-account" className="btn-shine mt-5 flex items-center justify-center gap-2 rounded-lg bg-brand-500 py-3 font-semibold text-white transition hover:bg-brand-600">
        {mode === 'sip' ? 'Start SIP' : 'Invest now'} <FiArrowRight />
      </Link>
      <p className="mt-3 text-center text-[11px] text-slate-400">Min SIP {inr(f.minSip)} · Min one-time {inr(f.minLumpsum)}</p>
    </div>
  );
}

export function FundDetail() {
  const { slug } = useParams();
  const f = getFund(slug);
  const [range, setRange] = useState(24);
  if (!f) return <Navigate to="/mutual-funds" replace />;
  const amc = getAmc(f.amc);
  const hist = f.history.slice(-range);
  const change = ((hist[hist.length - 1] - hist[0]) / hist[0]) * 100;
  const similar = funds.filter((x) => x.sub === f.sub && x.slug !== f.slug).concat(funds.filter((x) => x.category === f.category && x.sub !== f.sub)).slice(0, 4);
  const riskLevels = ['Low', 'Low to Moderate', 'Moderate', 'High', 'Very High'];
  const riskIdx = riskLevels.indexOf(f.risk);

  return (
    <>
      <section className="bg-gradient-to-b from-[#F3F6FE] to-white pb-12 pt-5">
        <Container>
          <Breadcrumbs trail={[{ label: 'Mutual Funds', to: '/mutual-funds' }, { label: fundCategories.find((c) => c.key === f.category).label, to: `/mutual-funds/category/${f.category}` }, { label: f.name }]} />
          <div className="mt-6 grid gap-8 lg:grid-cols-3">
            <motion.div initial="hidden" animate="visible" variants={stagger} className="lg:col-span-2">
              <motion.div variants={fade} className="flex items-start gap-4">
                <AmcLogo id={f.amc} size="xl" />
                <div>
                  <h1 className="font-heading text-2xl font-extrabold text-navy sm:text-3xl">{f.name}</h1>
                  <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                    <span className="rounded-md bg-brand-50 px-2 py-0.5 font-semibold text-brand-700">{f.sub}</span>
                    <span className={`rounded-md px-2 py-0.5 font-semibold ${riskColor[f.risk]}`}>{f.risk} risk</span>
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 font-semibold text-slate-600">{f.plan}</span>
                    <Stars n={f.rating} />
                  </div>
                </div>
              </motion.div>

              <motion.div variants={fade} className="mt-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-xs text-slate-400">NAV (indicative)</p>
                    <p className="font-heading text-3xl font-extrabold text-navy">₹{f.nav.toLocaleString('en-IN')}</p>
                  </div>
                  <p className={`text-sm font-bold ${change >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>{pct(change)} <span className="font-normal text-slate-400">in {range === 24 ? '2Y' : range === 12 ? '1Y' : `${range}M`}</span></p>
                </div>
                <AreaChart key={range} id={`fund-${range}`} points={hist} className="mt-4 h-48 w-full" color={change >= 0 ? '#16A34A' : '#E11D48'} w={600} h={180} />
                <div className="mt-3 flex gap-2">
                  {[[3, '3M'], [6, '6M'], [12, '1Y'], [24, '2Y']].map(([n, l]) => (
                    <button key={n} onClick={() => setRange(n)} className={`rounded-lg px-3 py-1 text-xs font-semibold ${range === n ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-600'}`}>{l}</button>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fade} className="mt-6 grid grid-cols-3 gap-3">
                {[['1Y return', f.returns.y1], ['3Y CAGR', f.returns.y3], ['5Y CAGR', f.returns.y5]].map(([k, v]) => (
                  <div key={k} className="rounded-2xl border border-slate-100 bg-white p-4 text-center shadow-sm">
                    <p className="text-xs text-slate-400">{k}</p>
                    <p className={`font-heading text-xl font-extrabold ${v >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>{pct(v)}</p>
                  </div>
                ))}
              </motion.div>

              <motion.div variants={fade} className="mt-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
                <p className="mb-4 font-heading font-bold text-navy">Fund details</p>
                <div className="grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3">
                  {[
                    ['Fund size (AUM)', `₹${f.aum.toLocaleString('en-IN')} Cr`],
                    ['Expense ratio', `${f.expense}%`],
                    ['Exit load', f.exitLoad],
                    ['Min. SIP', inr(f.minSip)],
                    ['Min. one-time', inr(f.minLumpsum)],
                    ['Lock-in', f.lockIn],
                    ['Benchmark', f.benchmark],
                    ['Launched', f.launched],
                    ['Fund house', amc.name],
                  ].map(([k, v]) => (
                    <div key={k}><p className="text-[11px] text-slate-400">{k}</p><p className="text-sm font-semibold text-slate-800">{v}</p></div>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={fade} className="mt-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
                <p className="mb-4 font-heading font-bold text-navy">Riskometer</p>
                <div className="grid grid-cols-5 gap-1">
                  {riskLevels.map((l, i) => (
                    <div key={l}>
                      <div className={`h-2.5 rounded-full ${i <= riskIdx ? ['bg-emerald-400', 'bg-lime-400', 'bg-amber-400', 'bg-orange-500', 'bg-rose-500'][i] : 'bg-slate-100'}`} />
                      <p className={`mt-1.5 text-center text-[10px] ${i === riskIdx ? 'font-bold text-navy' : 'text-slate-400'}`}>{l}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              {f.holdings && (
                <motion.div variants={fade} className="mt-6 grid gap-6 md:grid-cols-2">
                  <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
                    <p className="mb-4 font-heading font-bold text-navy">Top holdings</p>
                    {f.holdings.map((h) => (
                      <div key={h.name} className="mb-3">
                        <div className="mb-1 flex justify-between text-sm"><span className="text-slate-600">{h.name}</span><b className="text-slate-800">{h.pct}%</b></div>
                        <div className="h-1.5 rounded-full bg-slate-100"><motion.div className="h-full rounded-full bg-brand-500" initial={{ width: 0 }} whileInView={{ width: `${h.pct * 9}%` }} viewport={{ once: true }} transition={{ duration: 0.8 }} /></div>
                      </div>
                    ))}
                  </div>
                  <div className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
                    <p className="mb-4 font-heading font-bold text-navy">Sector allocation</p>
                    {f.sectors.map((s, i) => (
                      <div key={s.name} className="mb-3">
                        <div className="mb-1 flex justify-between text-sm"><span className="text-slate-600">{s.name}</span><b className="text-slate-800">{s.pct}%</b></div>
                        <div className="h-1.5 rounded-full bg-slate-100"><motion.div className={`h-full rounded-full ${['bg-navy', 'bg-brand-500', 'bg-brand-300', 'bg-silver'][i]}`} initial={{ width: 0 }} whileInView={{ width: `${s.pct}%` }} viewport={{ once: true }} transition={{ duration: 0.8 }} /></div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>

            <aside className="lg:sticky lg:top-24 lg:self-start">
              <InvestCard f={f} />
              <div className="mt-4 space-y-2 rounded-2xl bg-white p-4 text-sm text-slate-600 shadow-sm">
                {['₹0 commission — direct plan', 'Pause or stop SIP anytime', 'Free portfolio review'].map((t) => (
                  <p key={t} className="flex items-center gap-2"><FiCheckCircle className="text-emerald-500" /> {t}</p>
                ))}
              </div>
            </aside>
          </div>
        </Container>
      </section>

      {similar.length > 0 && (
        <Section className="bg-[#F6F8FC]">
          <SectionHeading eyebrow="Similar funds" title={`Other ${f.sub} funds`} />
          <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
            {similar.map((x) => <FundRow key={x.slug} f={x} />)}
          </div>
        </Section>
      )}
      <p className="pb-8 text-center text-[11px] text-slate-400">NAV, returns, holdings and fund details are indicative for illustration only.</p>
    </>
  );
}
