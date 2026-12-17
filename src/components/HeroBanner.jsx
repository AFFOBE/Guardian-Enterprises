import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';
import { TbStarFilled } from 'react-icons/tb';
import { fadeInUp, staggerContainer } from '../utils/animations';
import { MobileCTA } from './ui/Blocks';
import { PhoneFrame, TradeScreen, MFScreen, Float, AreaChart } from './ui/Visuals';
import AnimatedGrid from './AnimatedGrid';
import infinity from '../assets/brand/infinity.png';

const words = ['Stocks', 'Mutual Funds', 'IPOs', 'Insurance', 'Bonds'];

export default function HeroBanner() {
  const [w, setW] = useState(0);
  const [screen, setScreen] = useState(0);

  useEffect(() => {
    const t1 = setInterval(() => setW((p) => (p + 1) % words.length), 2200);
    const t2 = setInterval(() => setScreen((p) => (p + 1) % 2), 4500);
    return () => { clearInterval(t1); clearInterval(t2); };
  }, []);

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F3F6FE] via-white to-white pb-14 pt-10 sm:pt-14 lg:pb-20">
      <div className="absolute inset-0 z-0 opacity-70"><AnimatedGrid /></div>
      <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-brand-100/60 blur-3xl" />

      <div className="relative z-10 mx-auto grid max-w-[1240px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <motion.div className="lg:col-span-7" variants={staggerContainer} initial="hidden" animate="visible">
          <motion.span variants={fadeInUp} className="mb-5 inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-3 py-1.5 text-xs font-semibold text-brand-600 shadow-sm sm:text-sm">
            <span className="flex text-amber-400"><TbStarFilled /><TbStarFilled /><TbStarFilled /><TbStarFilled /><TbStarFilled /></span>
            Trusted by 10,000+ Indian families
          </motion.span>

          <motion.h1 variants={fadeInUp} className="font-heading text-[34px] font-extrabold leading-[1.1] text-navy sm:text-5xl lg:text-[58px]">
            Invest in{' '}
            <span className="relative inline-block min-w-[6ch] align-bottom">
              <AnimatePresence mode="wait">
                <motion.span
                  key={words[w]}
                  initial={{ y: '70%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: '-70%', opacity: 0 }}
                  transition={{ duration: 0.35 }}
                  className="brand-gradient-text inline-block"
                >
                  {words[w]}
                </motion.span>
              </AnimatePresence>
            </span>
            <br />
            the smarter way.
          </motion.h1>

          <motion.p variants={fadeInUp} className="mt-5 max-w-xl text-base text-slate-600 sm:text-lg">
            Guardian Enterprises brings stocks, mutual funds, IPOs, insurance, loans and bonds together in one simple platform —
            backed by 15+ years of trusted advice.
          </motion.p>

          <motion.div variants={fadeInUp} className="mt-7">
            <MobileCTA />
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
            {['₹0 account opening', '₹0 delivery brokerage', '₹20 flat per trade'].map((t) => (
              <span key={t} className="flex items-center gap-1.5"><FiCheckCircle className="text-emerald-500" /> {t}</span>
            ))}
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-8 flex flex-wrap gap-2">
            {['AMFI Registered MFD', 'SEBI-regulated partners', 'CDSL secured holdings'].map((b) => (
              <span key={b} className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600">{b}</span>
            ))}
          </motion.div>
        </motion.div>

        <div className="relative lg:col-span-5">
          <div className="relative mx-auto h-[540px] w-full max-w-[500px]">
            <div className="absolute left-1/2 top-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full navy-gradient-bg" />
            <img src={infinity} alt="" className="absolute left-1/2 top-[54%] w-[360px] -translate-x-1/2 -translate-y-1/2 opacity-25" />
            <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-brand-200" />
            <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative z-10 pt-5">
              <PhoneFrame>
                <AnimatePresence mode="wait">
                  <motion.div key={screen} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.35 }} className="h-full">
                    {screen === 0 ? <TradeScreen /> : <MFScreen />}
                  </motion.div>
                </AnimatePresence>
              </PhoneFrame>
            </motion.div>
            <Float className="left-0 top-20 sm:-left-8" delay={0.2}>
              <p className="text-[10px] text-slate-400">Portfolio today</p>
              <p className="font-heading text-sm font-bold text-emerald-600">+ ₹12,480 (1.8%)</p>
              <AreaChart id="hero-mini" className="mt-1 h-8 w-28" color="#16A34A" points={[2, 3, 2.6, 3.4, 3.2, 4.2, 4, 5]} />
            </Float>
            <Float className="right-0 top-[44%] sm:-right-8" delay={0.5} slow>
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 font-heading text-xs font-extrabold text-white">SIP</span>
                <div><p className="text-xs font-bold text-navy">₹5,000 invested</p><p className="text-[10px] text-slate-400">Flexi Cap · Direct</p></div>
              </div>
            </Float>
            <Float className="bottom-28 left-0 sm:-left-8" delay={0.8}>
              <div className="flex items-center gap-2"><FiCheckCircle className="text-emerald-500" /><p className="text-xs font-semibold text-slate-700">IPO allotted · 1 lot</p></div>
            </Float>
          </div>
        </div>
      </div>
    </section>
  );
}
