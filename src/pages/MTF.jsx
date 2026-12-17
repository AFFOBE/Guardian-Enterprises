import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiSearch, FiArrowRight } from 'react-icons/fi';
import { TbGauge, TbCalendarStats, TbCoins, TbShieldCheck, TbChartLine, TbArrowsShuffle } from 'react-icons/tb';
import { PageHero, Section, SectionHeading, FeatureGrid, Steps, FAQ, CTABanner, InfoTable } from '../components/ui/Blocks';
import { fade } from '../components/ui/motion';
import CompanyLogo from '../components/CompanyLogo';
import { mtfStocks, mtfRates } from '../data/markets';

const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
const DAILY = 0.00039; // 0.039% per day

function MTFCalculator() {
  const [sym, setSym] = useState('HDFCBANK');
  const [qty, setQty] = useState(50);
  const [days, setDays] = useState(30);
  const stock = mtfStocks.find((s) => s.symbol === sym);
  const value = stock.price * qty;
  const own = value / stock.leverage;
  const funded = value - own;
  const interest = funded * DAILY * days;
  const breakeven = stock.price + interest / qty;

  return (
    <motion.div variants={fade} className="grid overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm lg:grid-cols-5">
      <div className="space-y-7 p-6 sm:p-8 lg:col-span-3">
        <div>
          <p className="mb-3 text-sm text-slate-600">Pick a stock</p>
          <div className="flex flex-wrap gap-2">
            {mtfStocks.slice(0, 8).map((s) => (
              <button
                key={s.symbol}
                onClick={() => setSym(s.symbol)}
                className={`flex items-center gap-2 rounded-xl border py-1.5 pl-1.5 pr-3 text-xs font-semibold transition ${sym === s.symbol ? 'border-brand-500 bg-brand-50 text-brand-700 ring-4 ring-brand-500/10' : 'border-slate-200 text-slate-600 hover:border-brand-300'}`}
              >
                <CompanyLogo id={s.logo} name={s.name} color={s.color} size="sm" className="!h-7 !w-7" />
                {s.symbol}
              </button>
            ))}
          </div>
        </div>
        <div>
          <div className="mb-2 flex justify-between text-sm"><span className="text-slate-600">Quantity (shares)</span><span className="rounded-md bg-brand-50 px-2.5 py-1 font-bold text-brand-600">{qty}</span></div>
          <input type="range" min={1} max={500} value={qty} onChange={(e) => setQty(+e.target.value)} />
        </div>
        <div>
          <div className="mb-2 flex justify-between text-sm"><span className="text-slate-600">Holding period</span><span className="rounded-md bg-brand-50 px-2.5 py-1 font-bold text-brand-600">{days} days</span></div>
          <input type="range" min={1} max={365} value={days} onChange={(e) => setDays(+e.target.value)} />
        </div>
        <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 text-sm">
          <CompanyLogo id={stock.logo} name={stock.name} color={stock.color} size="md" />
          <div className="flex-1">
            <p className="font-semibold text-navy">{stock.name}</p>
            <p className="text-xs text-slate-500">LTP {inr(stock.price)} · {stock.sector}</p>
          </div>
          <span className="rounded-md bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-700">{stock.leverage}x</span>
        </div>
      </div>
      <div className="navy-gradient-bg p-6 text-white sm:p-8 lg:col-span-2">
        <p className="text-sm text-white/60">Buy {qty} shares worth {inr(value)} by paying only</p>
        <p className="font-heading text-4xl font-extrabold silver-text">{inr(own)}</p>
        <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/10">
          <motion.div className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-emerald-300" animate={{ width: `${(own / value) * 100}%` }} />
        </div>
        <div className="mt-2 flex justify-between text-[11px] text-white/60"><span>Your margin</span><span>Funded by Guardian</span></div>
        <div className="mt-6 space-y-3 text-sm">
          <p className="flex justify-between"><span className="text-white/70">Funded amount</span><b>{inr(funded)}</b></p>
          <p className="flex justify-between"><span className="text-white/70">Interest for {days} days</span><b>{inr(interest)}</b></p>
          <p className="flex justify-between"><span className="text-white/70">Break-even price</span><b>{inr(breakeven)}</b></p>
          <p className="flex justify-between border-t border-white/10 pt-3"><span className="text-white/70">Buying power</span><b className="text-emerald-300">{stock.leverage}x</b></p>
        </div>
        <p className="mt-4 text-[10px] text-white/40">Prices & leverage are indicative. Interest @ 0.039%/day.</p>
      </div>
    </motion.div>
  );
}

function StockList() {
  const [q, setQ] = useState('');
  const list = useMemo(() => mtfStocks.filter((s) => (s.name + s.symbol + s.sector).toLowerCase().includes(q.toLowerCase())), [q]);
  return (
    <motion.div variants={fade} className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
      <div className="flex flex-col gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-heading font-bold text-navy">1,400+ stocks eligible for MTF</p>
        <div className="relative sm:w-72">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search stock or sector" className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-500" />
        </div>
      </div>
      <div className="max-h-[440px] overflow-y-auto">
        <table className="w-full min-w-[560px] text-sm">
          <thead className="sticky top-0 z-10 bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
            <tr><th className="px-5 py-3">Stock</th><th className="px-5 py-3">Sector</th><th className="px-5 py-3 text-right">LTP*</th><th className="px-5 py-3 text-right">You pay / share</th><th className="px-5 py-3 text-right">Leverage</th></tr>
          </thead>
          <tbody>
            {list.map((s) => (
              <tr key={s.symbol} className="border-t border-slate-100 transition-colors hover:bg-brand-50/50">
                <td className="px-5 py-2.5">
                  <div className="flex items-center gap-3">
                    <CompanyLogo id={s.logo} name={s.name} color={s.color} size="sm" />
                    <div><p className="font-semibold text-slate-800">{s.name}</p><p className="text-[11px] text-slate-400">{s.symbol}</p></div>
                  </div>
                </td>
                <td className="px-5 py-2.5 text-slate-500">{s.sector}</td>
                <td className="px-5 py-2.5 text-right font-medium text-slate-700">{inr(s.price)}</td>
                <td className="px-5 py-2.5 text-right font-semibold text-navy">{inr(s.price / s.leverage)}</td>
                <td className="px-5 py-2.5 text-right"><span className="rounded-md bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-700">{s.leverage}x</span></td>
              </tr>
            ))}
            {!list.length && <tr><td colSpan={5} className="px-5 py-8 text-center text-slate-400">No matching stock</td></tr>}
          </tbody>
        </table>
      </div>
      <p className="border-t border-slate-100 px-5 py-3 text-[11px] text-slate-400">*Indicative prices for illustration. Live prices and leverage are shown in the trading app.</p>
    </motion.div>
  );
}

function Example() {
  const s = mtfStocks.find((x) => x.symbol === 'ICICIBANK');
  const qty = 100;
  const value = s.price * qty;
  const own = value / s.leverage;
  const up = value * 0.1;
  const interest = (value - own) * DAILY * 30;
  return (
    <motion.div variants={fade} className="grid gap-6 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8 md:grid-cols-3">
      <div className="md:col-span-1">
        <div className="flex items-center gap-3">
          <CompanyLogo id={s.logo} name={s.name} size="lg" />
          <div><p className="font-heading font-bold text-navy">{s.name}</p><p className="text-xs text-slate-500">{qty} shares @ {inr(s.price)}</p></div>
        </div>
        <p className="mt-4 text-sm text-slate-600">Priya believes {s.name} will rise over the next month. Instead of paying the full {inr(value)}, she uses MTF.</p>
      </div>
      <div className="grid grid-cols-2 gap-3 md:col-span-2">
        {[
          ['Without MTF', inr(value), 'paid upfront', 'bg-slate-50 text-slate-800'],
          ['With MTF', inr(own), `paid upfront (${s.leverage}x)`, 'bg-brand-50 text-brand-700'],
          ['If stock rises 10%', '+' + inr(up), `profit ≈ ${((up - interest) / own * 100).toFixed(0)}% on her money`, 'bg-emerald-50 text-emerald-700'],
          ['Interest for 30 days', inr(interest), '@ 0.039% per day', 'bg-amber-50 text-amber-700'],
        ].map(([k, v, d, c]) => (
          <div key={k} className={`rounded-2xl p-4 ${c}`}>
            <p className="text-xs opacity-80">{k}</p>
            <p className="font-heading text-xl font-extrabold">{v}</p>
            <p className="text-[11px] opacity-70">{d}</p>
          </div>
        ))}
        <p className="col-span-2 text-[11px] text-slate-400">Leverage magnifies losses too — a 10% fall would cost her a similar amount plus interest. Illustrative example only.</p>
      </div>
    </motion.div>
  );
}

export default function MTF() {
  return (
    <>
      <PageHero
        trail={[{ label: 'Products' }, { label: 'MTF' }]}
        eyebrow="Margin Trading Facility"
        title="Buy now, pay later with"
        highlight="up to 4x MTF"
        sub="Buy shares of HDFC Bank, Reliance, TCS and 1,400+ other stocks by paying just a fraction of the value. We fund the rest — hold as long as you want at a low daily interest."
        bullets={['Up to 4x buying power', 'Interest from 0.039% per day', 'Hold positions without time limit', 'Pledge shares as collateral']}
        visual="mtf"
        ctaLabel="Activate MTF"
        stats={[{ v: '4x', l: 'Max leverage' }, { v: '0.039%', l: 'Interest per day' }, { v: '1,400+', l: 'Eligible stocks' }]}
      />

      <Section className="!py-10 bg-white">
        <motion.div variants={fade} className="flex flex-col items-center gap-5">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">Popular stocks traded with MTF</p>
          <div className="flex flex-wrap justify-center gap-3">
            {mtfStocks.slice(0, 12).map((s) => (
              <motion.div key={s.symbol} whileHover={{ y: -4, scale: 1.05 }} title={s.name}>
                <CompanyLogo id={s.logo} name={s.name} color={s.color} size="lg" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </Section>

      <Section className="bg-[#F6F8FC]">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div variants={fade}>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-500">What is MTF?</p>
            <h2 className="font-heading text-2xl font-extrabold text-navy sm:text-3xl">Amplify your buying power, responsibly</h2>
            <p className="mt-4 text-slate-600">
              Margin Trading Facility (MTF) lets you buy shares in the delivery segment by paying only part of the total value — the balance is funded by us.
              The shares are pledged as collateral and you pay a small daily interest on the funded amount until you sell.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[['25%', 'You pay'], ['75%', 'We fund'], ['100%', 'You own']].map(([v, l], i) => (
                <div key={l} className={`rounded-2xl p-4 text-center ${i === 1 ? 'bg-brand-500 text-white' : 'bg-white'}`}>
                  <p className={`font-heading text-2xl font-extrabold ${i === 1 ? '' : 'text-navy'}`}>{v}</p>
                  <p className={`text-xs ${i === 1 ? 'text-white/80' : 'text-slate-500'}`}>{l}</p>
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div variants={fade}>
            <InfoTable head={['Funded amount slab', 'Interest rate']} rows={mtfRates} />
            <p className="mt-3 text-[11px] text-slate-400">Rates are indicative. Pledge charges of ₹20 + GST per ISIN apply.</p>
          </motion.div>
        </div>
      </Section>

      <Section className="bg-white">
        <SectionHeading eyebrow="Real example" title="How MTF works with a real stock" />
        <Example />
      </Section>

      <Section className="bg-[#F6F8FC]">
        <SectionHeading eyebrow="MTF calculator" title="See how far your money can go" sub="Pick a stock, choose quantity and holding period to estimate what you pay." />
        <MTFCalculator />
      </Section>

      <Section className="bg-white">
        <SectionHeading eyebrow="Why Guardian MTF" title="Benefits of Margin Trading Facility" />
        <FeatureGrid items={[
          { icon: TbGauge, title: 'Up to 4x leverage', desc: 'Take bigger positions in quality stocks with less capital.' },
          { icon: TbCalendarStats, title: 'No time limit', desc: 'Unlike intraday, hold MTF positions as long as margin is maintained.' },
          { icon: TbCoins, title: 'Low interest', desc: 'Pay interest only for the days you hold the funded position.' },
          { icon: TbShieldCheck, title: 'Use holdings as margin', desc: 'Pledge existing shares & mutual funds to get collateral margin.' },
          { icon: TbChartLine, title: 'Capture opportunities', desc: 'Don\'t miss a rally while waiting for funds to arrive.' },
          { icon: TbArrowsShuffle, title: 'Easy conversion', desc: 'Convert MTF positions to regular delivery anytime by paying up.' },
        ]} />
      </Section>

      <Section className="bg-[#F6F8FC]">
        <SectionHeading eyebrow="Eligible stocks" title="Stocks available under MTF" sub="Leverage varies by stock based on exchange VaR margin." />
        <StockList />
        <motion.div variants={fade} className="mt-6 text-center">
          <Link to="/open-account" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-500">See all 1,400+ stocks in the app <FiArrowRight /></Link>
        </motion.div>
      </Section>

      <Section className="bg-white">
        <SectionHeading eyebrow="How it works" title="Start MTF trading in 4 steps" />
        <Steps steps={[
          { title: 'Activate MTF', desc: 'One-time e-sign of MTF agreement' },
          { title: 'Select MTF product', desc: 'Choose "MTF" while placing a buy order' },
          { title: 'Pledge shares', desc: 'Authorise pledge via CDSL OTP by T+1' },
          { title: 'Hold or sell', desc: 'Pay interest only for days held' },
        ]} />
      </Section>

      <Section className="bg-[#F6F8FC]">
        <SectionHeading eyebrow="FAQs" title="Frequently asked questions" />
        <FAQ items={[
          { q: 'What happens if I do not pledge the shares?', a: 'If the pledge is not authorised by T+1, the funded position may be squared off as per exchange rules.' },
          { q: 'Is there a margin call in MTF?', a: 'Yes. If the stock price falls and your margin drops below the required level, you must add funds or collateral; otherwise positions may be squared off.' },
          { q: 'How is interest charged?', a: 'Interest is charged daily on the funded amount, including weekends and holidays, and debited monthly from your ledger.' },
          { q: 'Is MTF risky?', a: 'Leverage magnifies both gains and losses. Use MTF only on quality stocks and keep a buffer margin.' },
        ]} />
      </Section>

      <CTABanner title="Unlock 4x buying power today" sub="Activate MTF in under 2 minutes with Aadhaar e-sign." label="Activate MTF" />
    </>
  );
}
