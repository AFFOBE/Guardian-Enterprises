import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { TbChartCandle, TbChartPie, TbRocket, TbShieldCheck, TbReportMoney, TbCertificate, TbGauge } from 'react-icons/tb';
import HeroVisual from './ui/Visuals';
import { Section, SectionHeading } from './ui/Blocks';
import { fade } from './ui/motion';

const tabs = [
  { k: 'Stocks', icon: TbChartCandle, visual: 'trade', to: '/trade/stocks', title: 'Invest in stocks with ₹0 delivery brokerage', pts: ['5,000+ stocks on NSE & BSE', 'Advanced charts & research', 'Stock SIPs and GTT orders'] },
  { k: 'Mutual Funds', icon: TbChartPie, visual: 'mf', to: '/products/mutual-funds', title: 'Direct mutual funds with ₹0 commission', pts: ['5,000+ funds from 40+ AMCs', 'SIP from just ₹100', 'Free portfolio review'] },
  { k: 'IPO', icon: TbRocket, visual: 'ipo', to: '/products/ipo', title: 'Apply for IPOs in 2 clicks with UPI', pts: ['Mainboard & SME IPOs', 'Pre-apply before opening', 'Current & upcoming IPO dates'] },
  { k: 'Insurance', icon: TbShieldCheck, visual: 'shield', to: '/products/insurance', title: 'Protect what matters with the right cover', pts: ['Life, term, health, motor & more', '25+ trusted insurers', 'Lifetime claim support'] },
  { k: 'Loans', icon: TbReportMoney, visual: 'loan', to: '/products/loans', title: 'Loans at the lowest rates, approved fast', pts: ['Personal, home, car & business', '30+ banks & NBFCs', 'Disbursal in 24 hours'] },
  { k: 'Bonds', icon: TbCertificate, visual: 'bonds', to: '/products/corporate-bonds', title: 'Fixed income up to 12% with bonds', pts: ['Rated corporate & PSU bonds', 'Monthly interest options', 'Start from ₹10,000'] },
  { k: 'MTF', icon: TbGauge, visual: 'mtf', to: '/products/mtf', title: 'Buy now, pay later with up to 4x MTF', pts: ['1,400+ eligible stocks', 'Interest from 0.039%/day', 'No holding time limit'] },
];

export default function ProductsShowcase() {
  const [i, setI] = useState(0);
  const t = tabs[i];
  return (
    <Section className="bg-white">
      <SectionHeading eyebrow="One platform" title="Everything you need to grow your wealth" sub="Invest, trade, protect and borrow — all with Guardian Enterprises." />
      <motion.div variants={fade} className="grid overflow-hidden rounded-3xl border border-slate-100 bg-[#F6F8FC] lg:grid-cols-12">
        <div className="flex gap-1 overflow-x-auto border-b border-slate-100 bg-white p-3 scrollbar-hide lg:col-span-3 lg:flex-col lg:border-b-0 lg:border-r">
          {tabs.map((x, j) => {
            const Icon = x.icon;
            return (
              <button
                key={x.k}
                onClick={() => setI(j)}
                onMouseEnter={() => setI(j)}
                className={`relative flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-colors ${i === j ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600'}`}
              >
                {i === j && <motion.span layoutId="ps-active" className="absolute inset-0 rounded-xl bg-brand-50" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                {i === j && <motion.span layoutId="ps-bar" className="absolute bottom-2 left-0 top-2 hidden w-1 rounded-r-full bg-brand-500 lg:block" />}
                <Icon className="relative text-xl" />
                <span className="relative">{x.k}</span>
              </button>
            );
          })}
        </div>
        <div className="lg:col-span-9">
          <AnimatePresence mode="wait">
            <motion.div key={t.k} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.3 }} className="grid items-center gap-4 p-6 sm:p-10 md:grid-cols-2">
              <div>
                <h3 className="font-heading text-2xl font-extrabold leading-snug text-navy sm:text-3xl">{t.title}</h3>
                <ul className="mt-5 space-y-3">
                  {t.pts.map((p) => <li key={p} className="flex items-center gap-2.5 text-slate-600"><FiCheckCircle className="text-emerald-500" /> {p}</li>)}
                </ul>
                <Link to={t.to} className="group mt-7 inline-flex items-center gap-2 rounded-md bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/30">
                  Explore {t.k} <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
              <div className="pointer-events-none -my-10 hidden origin-center scale-[0.78] md:block">
                <HeroVisual type={t.visual} />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </Section>
  );
}
