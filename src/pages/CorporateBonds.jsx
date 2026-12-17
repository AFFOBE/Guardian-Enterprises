import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  TbCertificate, TbCalendarDollar, TbShieldCheck, TbScale, TbBuildingBank, TbArrowsExchange,
} from 'react-icons/tb';
import { PageHero, Section, SectionHeading, FeatureGrid, Steps, FAQ, CTABanner, InfoTable } from '../components/ui/Blocks';
import { fade } from '../components/ui/motion';
import CompanyLogo from '../components/CompanyLogo';
import { bonds } from '../data/markets';

const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');

const filters = [
  { k: 'all', label: 'All bonds', fn: () => true },
  { k: 'high', label: 'High yield (10%+)', fn: (b) => b.ytm >= 10 },
  { k: 'aaa', label: 'AAA rated', fn: (b) => b.rating === 'AAA' },
  { k: 'psu', label: 'PSU / Govt. backed', fn: (b) => b.type === 'PSU' },
  { k: 'monthly', label: 'Monthly payout', fn: (b) => b.payout === 'Monthly' },
  { k: 'short', label: 'Under 3 years', fn: (b) => /2026|2027|2028/.test(b.maturity) },
];

const ratingColor = (r) => (r === 'AAA' ? 'bg-emerald-50 text-emerald-700' : r.startsWith('AA') ? 'bg-brand-50 text-brand-700' : 'bg-amber-50 text-amber-700');

function BondsMarket() {
  const [f, setF] = useState('all');
  const list = useMemo(() => bonds.filter(filters.find((x) => x.k === f).fn), [f]);
  return (
    <>
      <motion.div variants={fade} className="mb-6 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {filters.map((x) => (
          <button key={x.k} onClick={() => setF(x.k)} className={`relative whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${f === x.k ? 'text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-brand-300'}`}>
            {f === x.k && <motion.span layoutId="bond-pill" className="absolute inset-0 rounded-full bg-brand-500 shadow-md shadow-brand-500/30" />}
            <span className="relative">{x.label}</span>
          </button>
        ))}
      </motion.div>
      <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {list.map((b) => (
            <motion.div
              key={b.issuer}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              whileHover={{ y: -6 }}
              className="group flex flex-col rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-shadow hover:shadow-[0_24px_50px_-20px_rgba(14,30,91,0.3)]"
            >
              <div className="flex items-start justify-between gap-2">
                <CompanyLogo id={b.logo} name={b.issuer} color={b.color} size="lg" />
                <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${ratingColor(b.rating)}`}>{b.rating}</span>
              </div>
              <p className="mt-3 font-heading text-[15px] font-bold leading-snug text-navy">{b.issuer}</p>
              <p className="text-[11px] text-slate-400">{b.type} · {b.payout} interest</p>
              <span className="mt-2 w-fit rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">{b.tag}</span>
              <div className="mt-4 grid grid-cols-2 gap-y-3 text-xs">
                <div><p className="text-slate-400">Yield (YTM)</p><p className="font-heading text-lg font-extrabold text-emerald-600">{b.ytm.toFixed(2)}%</p></div>
                <div><p className="text-slate-400">Coupon</p><p className="font-bold text-slate-700">{b.coupon.toFixed(2)}%</p></div>
                <div><p className="text-slate-400">Maturity</p><p className="font-bold text-slate-700">{b.maturity}</p></div>
                <div><p className="text-slate-400">Min. invest</p><p className="font-bold text-slate-700">{inr(b.min)}</p></div>
              </div>
              <Link to="/open-account" className="mt-5 rounded-lg bg-brand-500 py-2 text-center text-sm font-semibold text-white transition group-hover:bg-brand-600 group-hover:shadow-lg group-hover:shadow-brand-500/30">
                Invest now
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      <p className="mt-6 text-center text-[11px] text-slate-400">Yields, coupons and maturities are indicative for illustration. Live bond inventory and prices are shown after login.</p>
    </>
  );
}

function ReturnsCalc() {
  const [amt, setAmt] = useState(100000);
  const [yieldP, setYield] = useState(10);
  const [yrs, setYrs] = useState(3);
  const yearly = (amt * yieldP) / 100;
  const fdYearly = (amt * 7) / 100;
  return (
    <motion.div variants={fade} className="grid gap-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8 lg:grid-cols-2">
      <div className="space-y-6">
        {[
          ['Investment amount', amt, setAmt, 10000, 2500000, 10000, inr(amt)],
          ['Bond yield (p.a.)', yieldP, setYield, 7, 13, 0.25, `${yieldP}%`],
          ['Tenure (years)', yrs, setYrs, 1, 10, 1, `${yrs} yrs`],
        ].map(([l, v, set, min, max, step, fmt]) => (
          <div key={l}>
            <div className="mb-2 flex justify-between text-sm"><span className="text-slate-600">{l}</span><span className="rounded-md bg-brand-50 px-2.5 py-1 font-bold text-brand-600">{fmt}</span></div>
            <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(+e.target.value)} />
          </div>
        ))}
      </div>
      <div className="rounded-2xl bg-slate-50 p-6">
        <p className="text-sm text-slate-500">Total interest earned</p>
        <p className="font-heading text-3xl font-extrabold text-emerald-600">{inr(yearly * yrs)}</p>
        <p className="mt-1 text-xs text-slate-400">≈ {inr(yearly / 12)} per month</p>
        <div className="mt-6 space-y-3">
          {[['Corporate bond', yearly * yrs, 'bg-brand-500'], ['Bank FD @ 7%', fdYearly * yrs, 'bg-silver']].map(([l, v, c]) => (
            <div key={l}>
              <div className="mb-1 flex justify-between text-xs"><span className="text-slate-600">{l}</span><b className="text-slate-800">{inr(v)}</b></div>
              <div className="h-2.5 rounded-full bg-white">
                <motion.div className={`h-full rounded-full ${c}`} animate={{ width: `${Math.min(100, (v / (yearly * yrs)) * 100)}%` }} />
              </div>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-slate-600">You earn <b className="text-brand-600">{inr((yearly - fdYearly) * yrs)}</b> more than a typical FD.</p>
      </div>
    </motion.div>
  );
}

export default function CorporateBonds() {
  return (
    <>
      <PageHero
        trail={[{ label: 'Products' }, { label: 'Corporate Bonds' }]}
        eyebrow="Corporate Bonds"
        title="Earn fixed returns up to"
        highlight="12% p.a. with bonds"
        sub="Invest in listed bonds from REC, PFC, NHAI, Bajaj Finance, Shriram Finance and more. Predictable income, monthly payouts and low volatility."
        bullets={['Yields from 7.5% to 12%', 'Monthly interest options', 'Start with just ₹10,000', 'Listed on NSE & BSE']}
        visual="bonds"
        ctaLabel="Explore Bonds"
        stats={[{ v: '12%', l: 'Yields up to' }, { v: '₹10,000', l: 'Min. investment' }, { v: '100+', l: 'Bonds listed' }]}
      />

      <Section className="!py-10 bg-white">
        <motion.div variants={fade} className="flex flex-col items-center gap-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Bonds from trusted issuers</p>
          <div className="flex flex-wrap justify-center gap-3">
            {bonds.map((b) => (
              <motion.div key={b.issuer} whileHover={{ y: -4, scale: 1.05 }} title={b.issuer}>
                <CompanyLogo id={b.logo} name={b.issuer} color={b.color} size="xl" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Section>

      <Section className="bg-[#F6F8FC]">
        <SectionHeading eyebrow="Bond market" title="Handpicked bonds for steady income" sub="Filter by yield, rating, payout frequency and tenure." />
        <BondsMarket />
      </Section>

      <Section className="bg-white">
        <SectionHeading eyebrow="Why bonds" title="A smarter alternative to fixed deposits" />
        <FeatureGrid items={[
          { icon: TbCertificate, title: 'Higher fixed returns', desc: 'Earn 2–5% more than bank FDs with rated corporate bonds.' },
          { icon: TbCalendarDollar, title: 'Regular income', desc: 'Monthly, quarterly or annual interest straight to your bank.' },
          { icon: TbShieldCheck, title: 'Credit rated', desc: 'Every bond rated by CRISIL, ICRA, CARE or India Ratings.' },
          { icon: TbScale, title: 'Low volatility', desc: 'Bond prices move far less than equities — ideal for stability.' },
          { icon: TbBuildingBank, title: 'Held in your demat', desc: 'Bonds are credited to your own demat account.' },
          { icon: TbArrowsExchange, title: 'Liquidity', desc: 'Listed bonds can be sold on the exchange before maturity.' },
        ]} />
      </Section>

      <Section className="bg-[#F6F8FC]">
        <SectionHeading eyebrow="Returns calculator" title="See what your money can earn" />
        <ReturnsCalc />
      </Section>

      <Section className="bg-white">
        <SectionHeading title="Bonds vs Fixed Deposits" />
        <InfoTable
          head={['Feature', 'Corporate Bonds', 'Bank FDs']}
          rows={[
            ['Returns', '7.5% – 12% p.a.', '6% – 7.5% p.a.'],
            ['Payout options', 'Monthly / Quarterly / Annual', 'Monthly / Quarterly / Cumulative'],
            ['Liquidity', 'Sell on exchange anytime', 'Premature withdrawal penalty'],
            ['Safety', 'Depends on credit rating', 'DICGC insured up to ₹5 lakh'],
            ['Taxation', 'Interest taxed at slab rate', 'Interest taxed at slab rate'],
          ]}
        />
      </Section>

      <Section className="bg-[#F6F8FC]">
        <SectionHeading eyebrow="How it works" title="Invest in bonds in 4 steps" />
        <Steps steps={[
          { title: 'Explore bonds', desc: 'Compare yield, rating & tenure' },
          { title: 'Choose quantity', desc: 'Start from ₹10,000' },
          { title: 'Pay via UPI', desc: 'Or net banking' },
          { title: 'Earn interest', desc: 'Credited to your bank' },
        ]} />
      </Section>

      <Section className="bg-white">
        <SectionHeading eyebrow="FAQs" title="Frequently asked questions" />
        <FAQ items={[
          { q: 'Are corporate bonds safe?', a: 'Safety depends on the issuer\'s credit rating. AAA bonds carry the lowest risk; lower-rated bonds offer higher yields with higher risk.' },
          { q: 'What is YTM?', a: 'Yield to Maturity is the total annualised return you earn if you hold the bond until maturity, including coupon and any price difference.' },
          { q: 'Is TDS deducted on bond interest?', a: 'For listed bonds held in demat form, TDS may apply as per current tax rules. Interest is taxable at your slab rate.' },
          { q: 'Can I sell before maturity?', a: 'Yes, listed bonds can be sold on NSE/BSE, subject to market liquidity and prevailing prices.' },
        ]} />
      </Section>

      <CTABanner title="Start earning fixed income today" sub="Open a free account and invest in bonds from ₹10,000." label="Explore Bonds" />
    </>
  );
}
