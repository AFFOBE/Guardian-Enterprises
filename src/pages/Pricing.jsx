import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import { Section, SectionHeading, InfoTable, FAQ, CTABanner, Container, Breadcrumbs } from '../components/ui/Blocks';
import { fade, stagger } from '../components/ui/motion';

const headline = [
  { v: '₹0', l: 'Account opening', s: 'Free, forever' },
  { v: '₹0', l: 'Delivery brokerage', s: 'On equity delivery' },
  { v: '₹20', l: 'Per executed order', s: 'Intraday, F&O, commodity' },
  { v: '₹0', l: 'Mutual fund commission', s: 'Direct plans only' },
];

const tabs = {
  Equity: {
    head: ['Charge', 'Delivery', 'Intraday'],
    rows: [
      ['Brokerage', '₹0', '₹20 or 0.1% (whichever is lower)'],
      ['STT', '0.1% on buy & sell', '0.025% on sell side'],
      ['Exchange transaction', 'NSE 0.00297%', 'NSE 0.00297%'],
      ['SEBI fees', '₹10 / crore', '₹10 / crore'],
      ['Stamp duty', '0.015% on buy', '0.003% on buy'],
      ['GST', '18% on brokerage + transaction', '18% on brokerage + transaction'],
    ],
  },
  'F&O': {
    head: ['Charge', 'Futures', 'Options'],
    rows: [
      ['Brokerage', '₹20 per order', '₹20 per order'],
      ['STT', '0.02% on sell side', '0.1% on sell side (premium)'],
      ['Exchange transaction', 'NSE 0.00173%', 'NSE 0.03503% (premium)'],
      ['Stamp duty', '0.002% on buy', '0.003% on buy'],
      ['GST', '18% on brokerage + transaction', '18% on brokerage + transaction'],
    ],
  },
  Commodity: {
    head: ['Charge', 'Futures', 'Options'],
    rows: [
      ['Brokerage', '₹20 per order', '₹20 per order'],
      ['CTT', '0.01% on sell (non-agri)', '0.05% on sell'],
      ['Exchange transaction', 'MCX 0.0021%', 'MCX 0.0418%'],
      ['GST', '18%', '18%'],
    ],
  },
  'Account & DP': {
    head: ['Service', 'Charge'],
    rows: [
      ['Account opening', '₹0'],
      ['AMC (first year)', '₹0'],
      ['AMC (from second year)', '₹240 + GST per year'],
      ['DP charges (per scrip sold)', '₹20 + GST'],
      ['Pledge / unpledge', '₹20 + GST per ISIN'],
      ['Physical contract note', '₹20 per note'],
    ],
  },
};

const plans = [
  { name: 'Investor', price: '₹0', per: 'forever', pts: ['₹0 delivery brokerage', 'Direct mutual funds', 'IPO via UPI', 'Basic research'], hl: false },
  { name: 'Trader', price: '₹20', per: 'per order', pts: ['Everything in Investor', 'Intraday & F&O at ₹20', 'Advanced charts & option chain', 'Margin Trading (MTF)'], hl: true },
  { name: 'Wealth+', price: '₹499', per: 'per month', pts: ['Dedicated relationship manager', 'Pro Insights model portfolios', 'Quarterly portfolio review', 'Insurance & loan advisory'], hl: false },
];

export default function Pricing() {
  const [tab, setTab] = useState('Equity');
  return (
    <>
      <section className="relative overflow-hidden navy-gradient-bg pb-24 pt-6 text-white">
        <Container className="relative">
          <div className="[&_a]:text-white/60 [&_span]:text-white/80"><Breadcrumbs trail={[{ label: 'Pricing' }]} /></div>
          <motion.div initial="hidden" animate="visible" variants={stagger} className="mx-auto mt-10 max-w-3xl text-center">
            <motion.p variants={fade} className="text-xs font-bold uppercase tracking-[0.2em] text-silver">Transparent pricing</motion.p>
            <motion.h1 variants={fade} className="mt-3 font-heading text-4xl font-extrabold sm:text-5xl">Simple pricing. <span className="silver-text">No hidden charges.</span></motion.h1>
            <motion.p variants={fade} className="mt-4 text-white/70">What you see is what you pay. Every charge — brokerage, statutory and DP — listed clearly below.</motion.p>
          </motion.div>
        </Container>
      </section>

      <Container className="relative -mt-16">
        <motion.div initial="hidden" animate="visible" variants={stagger} className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {headline.map((h) => (
            <motion.div key={h.l} variants={fade} whileHover={{ y: -6 }} className="rounded-2xl border border-slate-100 bg-white p-6 text-center shadow-xl shadow-navy/5">
              <p className="font-heading text-4xl font-extrabold text-brand-600">{h.v}</p>
              <p className="mt-1 font-semibold text-navy">{h.l}</p>
              <p className="text-xs text-slate-400">{h.s}</p>
            </motion.div>
          ))}
        </motion.div>
      </Container>

      <Section className="bg-white">
        <SectionHeading eyebrow="Plans" title="Choose how you want to invest" />
        <div className="grid gap-5 md:grid-cols-3">
          {plans.map((p) => (
            <motion.div key={p.name} variants={fade} whileHover={{ y: -8 }} className={`relative rounded-3xl p-7 ${p.hl ? 'navy-gradient-bg text-white shadow-2xl shadow-navy/30' : 'border border-slate-100 bg-white shadow-sm'}`}>
              {p.hl && <span className="absolute right-5 top-5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold">Most popular</span>}
              <p className={`font-semibold ${p.hl ? 'text-silver' : 'text-brand-500'}`}>{p.name}</p>
              <p className="mt-3 font-heading text-4xl font-extrabold">{p.price} <span className={`text-sm font-medium ${p.hl ? 'text-white/60' : 'text-slate-400'}`}>{p.per}</span></p>
              <ul className="mt-6 space-y-3 text-sm">
                {p.pts.map((t) => (
                  <li key={t} className="flex items-start gap-2.5"><FiCheck className={`mt-0.5 shrink-0 ${p.hl ? 'text-emerald-300' : 'text-emerald-500'}`} />{t}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section className="bg-[#F6F8FC]">
        <SectionHeading eyebrow="Charge sheet" title="Detailed charges" />
        <motion.div variants={fade} className="mb-5 flex gap-2 overflow-x-auto scrollbar-hide">
          {Object.keys(tabs).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`relative whitespace-nowrap rounded-full px-5 py-2 text-sm font-semibold ${tab === t ? 'text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200'}`}>
              {tab === t && <motion.span layoutId="price-tab" className="absolute inset-0 rounded-full bg-brand-500" />}
              <span className="relative">{t}</span>
            </button>
          ))}
        </motion.div>
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <InfoTable head={tabs[tab].head} rows={tabs[tab].rows} />
          </motion.div>
        </AnimatePresence>
        <p className="mt-4 text-[11px] text-slate-400">Statutory charges are levied by the exchanges and government and may change. Final charges are shown in your contract note.</p>
      </Section>

      <Section className="bg-white">
        <SectionHeading eyebrow="FAQs" title="Pricing questions" />
        <FAQ items={[
          { q: 'Are there any hidden charges?', a: 'No. All brokerage, statutory and depository charges are listed on this page and in your contract notes.' },
          { q: 'Why is delivery brokerage zero?', a: 'We want to encourage long-term investing. You only pay statutory charges like STT and stamp duty on delivery trades.' },
          { q: 'Is there a charge for mutual funds?', a: 'No. We offer direct plans with zero commission and no transaction fee.' },
        ]} />
      </Section>
      <CTABanner />
    </>
  );
}
