import { useMemo, useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiCalendar, FiCheckCircle, FiSearch } from 'react-icons/fi';
import {
  TbUser, TbBuildingBank, TbUsersGroup, TbBriefcase, TbAnchor, TbUserStar, TbPercentage, TbShieldCheck, TbBolt, TbBulb,
} from 'react-icons/tb';
import { PageHero, Section, SectionHeading, FeatureGrid, Steps, FAQ, CTABanner, Container, Breadcrumbs, InfoTable } from '../components/ui/Blocks';
import { fade, stagger } from '../components/ui/motion';
import CompanyLogo from '../components/CompanyLogo';
import { ipos, ipoTabs, ipoViews, getIpo, priceBand, minInvest, issueSizeText, listingGain } from '../data/ipo';

const inr = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
const palette = ['#2643B4', '#0E7490', '#7C3AED', '#B45309', '#BE123C', '#047857'];
const colorFor = (s) => palette[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % palette.length];

function StatusAction({ ipo }) {
  const map = {
    current: ['Apply now', 'bg-brand-500 text-white hover:bg-brand-600'],
    upcoming: [ipo.open ? 'Pre-apply' : 'Notify me', 'border border-brand-500 text-brand-600 hover:bg-brand-500 hover:text-white'],
    closed: ['Check allotment', 'border border-slate-300 text-slate-700 hover:border-brand-500 hover:text-brand-600'],
    listed: ['Buy shares', 'bg-emerald-600 text-white hover:bg-emerald-700'],
  };
  const [label, cls] = map[ipo.status];
  const to = ipo.status === 'closed' ? '/products/ipo/allotment-status' : '/open-account';
  return <Link to={to} className={`whitespace-nowrap rounded-lg px-4 py-2 text-center text-sm font-semibold transition ${cls}`}>{label}</Link>;
}

function IpoRow({ ipo }) {
  const gain = listingGain(ipo);
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      className="group grid grid-cols-2 items-center gap-x-4 gap-y-3 border-b border-slate-100 px-5 py-4 transition-colors last:border-0 hover:bg-brand-50/40 md:grid-cols-12"
    >
      <Link to={`/products/ipo/company/${ipo.slug}`} className="col-span-2 flex items-center gap-3 md:col-span-4">
        <CompanyLogo id={ipo.logo} name={ipo.name} color={colorFor(ipo.slug)} size="md" />
        <div className="min-w-0">
          <p className="truncate font-heading font-bold text-navy transition-colors group-hover:text-brand-600">{ipo.name}</p>
          <div className="mt-0.5 flex items-center gap-1.5">
            <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${ipo.board === 'SME' ? 'bg-amber-50 text-amber-700' : 'bg-brand-50 text-brand-700'}`}>{ipo.board}</span>
            <span className="truncate text-[11px] text-slate-400">{ipo.sector}</span>
          </div>
        </div>
      </Link>
      <div className="md:col-span-2">
        <p className="text-[11px] text-slate-400">{ipo.status === 'listed' ? 'Listed on' : 'Issue date'}</p>
        <p className="text-sm font-semibold text-slate-700">{ipo.status === 'listed' ? ipo.listing : ipo.open ? `${ipo.open.slice(0, -5)} – ${ipo.close.slice(0, -5)}` : 'To be announced'}</p>
      </div>
      <div className="md:col-span-2">
        <p className="text-[11px] text-slate-400">Price band</p>
        <p className="text-sm font-semibold text-slate-700">{priceBand(ipo)}</p>
      </div>
      <div className="md:col-span-2">
        {ipo.status === 'listed' ? (
          <>
            <p className="text-[11px] text-slate-400">Listing gain</p>
            <p className={`text-sm font-bold ${gain >= 0 ? 'text-emerald-600' : 'text-rose-500'}`}>{gain >= 0 ? '+' : ''}{gain.toFixed(1)}%</p>
          </>
        ) : ipo.subscription ? (
          <>
            <p className="text-[11px] text-slate-400">Subscribed</p>
            <p className="text-sm font-bold text-emerald-600">{ipo.subscription.total}x</p>
          </>
        ) : (
          <>
            <p className="text-[11px] text-slate-400">Issue size</p>
            <p className="text-sm font-semibold text-slate-700">{issueSizeText(ipo)}</p>
          </>
        )}
      </div>
      <div className="col-span-2 flex justify-end md:col-span-2"><StatusAction ipo={ipo} /></div>
    </motion.div>
  );
}

function IpoMarket({ initialTab = 'current', initialBoard = 'All' }) {
  const [tab, setTab] = useState(initialTab);
  const [board, setBoard] = useState(initialBoard);
  const [q, setQ] = useState('');
  const list = useMemo(
    () => ipos.filter((i) => (tab === 'all' || i.status === tab) && (board === 'All' || i.board === board) && i.name.toLowerCase().includes(q.toLowerCase())),
    [tab, board, q],
  );
  const counts = Object.fromEntries(ipoTabs.map((t) => [t.key, ipos.filter((i) => i.status === t.key && (board === 'All' || i.board === board)).length]));

  return (
    <motion.div variants={fade} className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
      <div className="flex gap-1 overflow-x-auto border-b border-slate-100 px-3 pt-3 scrollbar-hide">
        {[...ipoTabs, ...(tab === 'all' ? [{ key: 'all', label: 'All IPOs' }] : [])].map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)} className={`relative whitespace-nowrap px-4 pb-3 pt-1 text-sm font-semibold transition-colors ${tab === t.key ? 'text-brand-600' : 'text-slate-500 hover:text-slate-800'}`}>
            {t.label}
            {counts[t.key] !== undefined && <span className={`ml-1.5 rounded-full px-1.5 py-0.5 text-[10px] ${tab === t.key ? 'bg-brand-500 text-white' : 'bg-slate-100 text-slate-500'}`}>{counts[t.key]}</span>}
            {tab === t.key && <motion.span layoutId="ipo-tab" className="absolute bottom-0 left-2 right-2 h-[3px] rounded-t-full bg-brand-500" />}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-3 border-b border-slate-100 bg-slate-50/60 px-5 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2">
          {['All', 'Mainboard', 'SME'].map((b) => (
            <button key={b} onClick={() => setBoard(b)} className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${board === b ? 'bg-navy text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-brand-300'}`}>{b}</button>
          ))}
        </div>
        <div className="relative sm:w-64">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search IPO" className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm outline-none focus:border-brand-500" />
        </div>
      </div>
      <div className="hidden grid-cols-12 gap-4 bg-white px-5 py-2.5 text-[11px] font-bold uppercase tracking-wide text-slate-400 md:grid">
        <span className="col-span-4">Company</span><span className="col-span-2">Dates</span><span className="col-span-2">Price band</span><span className="col-span-2">{tab === 'listed' ? 'Listing gain' : 'Subscription / Size'}</span><span className="col-span-2 text-right">Action</span>
      </div>
      <AnimatePresence mode="popLayout">
        {list.map((i) => <IpoRow key={i.slug} ipo={i} />)}
      </AnimatePresence>
      {!list.length && <p className="px-5 py-12 text-center text-sm text-slate-400">No IPOs in this category right now.</p>}
      <p className="border-t border-slate-100 px-5 py-3 text-[11px] text-slate-400">
        Upcoming IPO dates as announced; verify on NSE/BSE before applying. Current, closed and listed entries are sample listings until live data is connected.
      </p>
    </motion.div>
  );
}

const quickLinks = [
  { label: 'Current IPOs', to: '/products/ipo/current' },
  { label: 'Upcoming IPOs', to: '/products/ipo/upcoming' },
  { label: 'Recently Closed', to: '/products/ipo/closed' },
  { label: 'Listed IPOs', to: '/products/ipo/listed' },
  { label: 'Mainboard IPOs', to: '/products/ipo/mainboard' },
  { label: 'SME IPOs', to: '/products/ipo/sme' },
  { label: 'Allotment Status', to: '/products/ipo/allotment-status' },
  { label: 'IPO News', to: '/news/ipo' },
];

const faqs = [
  { q: 'What is an IPO?', a: 'An Initial Public Offering is when a private company offers its shares to the public for the first time and gets listed on a stock exchange.' },
  { q: 'What is pre-apply?', a: 'You can place your bid for an upcoming IPO before it opens. We submit it to the exchange on the opening day, so you never miss it.' },
  { q: 'How much can a retail investor apply for?', a: 'Retail investors (RII) can apply for up to ₹2 lakh in a mainboard IPO. Above that, you apply in the HNI / NII category.' },
  { q: 'What is the difference between Mainboard and SME IPOs?', a: 'Mainboard IPOs list on the main NSE/BSE platform. SME IPOs list on NSE Emerge or BSE SME, have larger lot sizes and are generally riskier.' },
  { q: 'When is money debited?', a: 'With UPI/ASBA, funds are only blocked. They are debited only if you get an allotment; otherwise the block is released.' },
  { q: 'What are DRHP and RHP?', a: 'The Draft Red Herring Prospectus is filed with SEBI before the IPO. The Red Herring Prospectus is the final offer document with price band and dates.' },
  { q: 'How do I check allotment status?', a: 'Use our allotment status page or the registrar\'s website with your PAN or application number after the allotment date.' },
];

export function IPOHub() {
  const { view } = useParams();
  const v = view ? ipoViews[view] : null;
  if (view && !v) return <Navigate to="/products/ipo" replace />;
  const openCount = ipos.filter((i) => i.status === 'current').length;
  const upCount = ipos.filter((i) => i.status === 'upcoming').length;

  return (
    <>
      <PageHero
        trail={[{ label: 'Products' }, { label: 'IPO', to: '/products/ipo' }, ...(v ? [{ label: v.title }] : [])]}
        eyebrow={v ? v.title : 'IPO 2026'}
        title={v ? v.title.replace(/IPOs?$/, '') : 'Apply for IPOs in'}
        highlight={v ? 'IPOs' : '2 clicks via UPI'}
        sub={v ? v.sub : "Be an early investor in India's next big companies. Track current, upcoming and listed IPOs, pre-apply, and check allotment — all in one place."}
        bullets={['Apply via UPI mandate', 'Pre-apply before IPO opens', 'Live subscription status', 'Instant allotment alerts']}
        visual="ipo"
        ctaLabel="Apply for IPO"
        stats={[{ v: String(openCount), l: 'Open now' }, { v: String(upCount), l: 'Upcoming' }, { v: '₹0', l: 'Charges to apply' }]}
      />

      <Section className="!pt-0 bg-white">
        <motion.div variants={fade} className="mb-6 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {quickLinks.map((l) => (
            <Link key={l.to} to={l.to} className="whitespace-nowrap rounded-full bg-slate-50 px-4 py-2 text-sm font-medium text-slate-600 ring-1 ring-slate-200 transition hover:bg-brand-50 hover:text-brand-600 hover:ring-brand-300">
              {l.label}
            </Link>
          ))}
        </motion.div>
        <IpoMarket key={view || 'all'} initialTab={v ? v.tab : 'current'} initialBoard={v?.board || 'All'} />
      </Section>

      <Section className="bg-[#F6F8FC]">
        <SectionHeading eyebrow="Big names coming" title="Most awaited IPOs" sub="Companies expected to go public. Get notified the moment dates are announced." />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {ipos.filter((i) => i.logo).map((i) => (
            <motion.div key={i.slug} variants={fade} whileHover={{ y: -6 }}>
              <Link to={`/products/ipo/company/${i.slug}`} className="flex h-full flex-col items-center rounded-2xl border border-slate-100 bg-white p-5 text-center shadow-sm transition-shadow hover:shadow-xl hover:shadow-navy/10">
                <CompanyLogo id={i.logo} name={i.name} size="xl" />
                <p className="mt-3 text-sm font-bold text-navy">{i.name}</p>
                <p className="text-[11px] text-slate-400">{i.sector}</p>
                <span className="mt-2 rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700">Dates TBA</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section className="bg-white">
        <div className="grid gap-10 lg:grid-cols-2">
          <motion.div variants={fade}>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-500">About IPO</p>
            <h2 className="font-heading text-2xl font-extrabold text-navy sm:text-3xl">What is an IPO and why invest early?</h2>
            <p className="mt-4 text-slate-600">
              An Initial Public Offering (IPO) is when a company sells its shares to the public for the first time. Investing in an IPO lets you buy shares at the issue price before they start trading on the exchange — often a chance to be part of a company's growth from day one.
            </p>
            <p className="mt-3 text-slate-600">
              Upcoming IPOs are those whose DRHP has been filed or dates announced. With pre-apply, you can place your bid in advance and we submit it on the opening day.
            </p>
          </motion.div>
          <motion.div variants={fade}>
            <p className="mb-4 font-heading text-lg font-bold text-navy">Who can invest in an IPO?</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                [TbUser, 'Retail (RII)', 'Up to ₹2 lakh'],
                [TbUserStar, 'NII / HNI', 'Above ₹2 lakh'],
                [TbBuildingBank, 'QIB', 'Banks, MFs, FIIs'],
                [TbBriefcase, 'Employees', 'Reserved quota'],
                [TbUsersGroup, 'Shareholders', 'Parent company holders'],
                [TbAnchor, 'Anchor investors', 'Large institutions'],
              ].map(([Icon, t, d]) => (
                <div key={t} className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-3.5 shadow-sm">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-xl text-brand-600"><Icon /></span>
                  <div><p className="text-sm font-bold text-navy">{t}</p><p className="text-[11px] text-slate-500">{d}</p></div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </Section>

      <Section className="bg-[#F6F8FC]">
        <SectionHeading eyebrow="How to apply" title="Apply for an IPO in 4 steps" />
        <Steps steps={[
          { title: 'Choose an IPO', desc: 'Check price band, lot size & dates' },
          { title: 'Enter your bid', desc: 'Lots and price (cut-off allowed)' },
          { title: 'Approve UPI mandate', desc: 'Funds blocked, not debited' },
          { title: 'Get allotment', desc: 'Shares credited before listing' },
        ]} />
      </Section>

      <Section className="bg-white">
        <SectionHeading eyebrow="Before you apply" title="Things to know before applying" />
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            'Read the RHP — business, financials and risks',
            'Check the price band and minimum lot size',
            'Understand the objects of the issue',
            'Compare valuation with listed peers',
            'Check promoter holding after the IPO',
            'Look at QIB subscription as a demand signal',
            'Retail limit is ₹2 lakh per application',
            'Keep funds in the UPI-linked bank account',
            'Note allotment and listing dates',
            'Invest only what you can stay invested with',
          ].map((t, i) => (
            <motion.div key={t} variants={fade} className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-4">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-500 text-[11px] font-bold text-white">{i + 1}</span>
              <p className="text-sm text-slate-700">{t}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section className="bg-[#F6F8FC]">
        <SectionHeading eyebrow="Why Guardian" title="Invest in IPOs with us" />
        <FeatureGrid cols={4} items={[
          { icon: TbPercentage, title: '₹0 to apply', desc: 'No charges for IPO applications.' },
          { icon: TbBolt, title: 'Pre-apply', desc: 'Bid before the IPO opens.' },
          { icon: TbBulb, title: 'IPO research', desc: 'Our view on every major IPO.' },
          { icon: TbShieldCheck, title: 'Secure UPI', desc: 'Funds only blocked, never at risk.' },
        ]} />
      </Section>

      <Section className="bg-white">
        <SectionHeading eyebrow="FAQs" title="IPO frequently asked questions" />
        <FAQ items={faqs} />
      </Section>
      <CTABanner title="Don't miss the next big listing" sub="Open a free Demat account and apply for IPOs via UPI." label="Open Demat Account" />
    </>
  );
}

export function IPODetail() {
  const { slug } = useParams();
  const ipo = getIpo(slug);
  if (!ipo) return <Navigate to="/products/ipo" replace />;
  const min = minInvest(ipo);
  const gain = listingGain(ipo);
  const timeline = [
    ['IPO opens', ipo.open], ['IPO closes', ipo.close], ['Allotment', ipo.allotment], ['Listing', ipo.listing],
  ];
  const doneIdx = { upcoming: -1, current: 0, closed: 1, listed: 3 }[ipo.status];
  const statusLabel = { upcoming: 'Upcoming', current: 'Open now', closed: 'Closed', listed: 'Listed' }[ipo.status];

  return (
    <>
      <section className="bg-gradient-to-b from-[#F3F6FE] to-white pb-10 pt-5">
        <Container>
          <Breadcrumbs trail={[{ label: 'Products' }, { label: 'IPO', to: '/products/ipo' }, { label: ipo.name }]} />
          <motion.div initial="hidden" animate="visible" variants={stagger} className="mt-6 grid gap-6 lg:grid-cols-3">
            <motion.div variants={fade} className="lg:col-span-2">
              <div className="flex items-center gap-4">
                <CompanyLogo id={ipo.logo} name={ipo.name} color={colorFor(ipo.slug)} size="xl" />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${ipo.board === 'SME' ? 'bg-amber-50 text-amber-700' : 'bg-brand-50 text-brand-700'}`}>{ipo.board}</span>
                    <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700">{statusLabel}</span>
                    {ipo.sample && <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-500">Sample listing</span>}
                  </div>
                  <h1 className="mt-1.5 font-heading text-3xl font-extrabold text-navy sm:text-4xl">{ipo.name} IPO</h1>
                  <p className="text-sm text-slate-500">{ipo.sector}</p>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ['Price band', priceBand(ipo)],
                  ['Lot size', ipo.lot ? `${ipo.lot} shares` : 'TBA'],
                  ['Min. investment', min ? inr(min) : 'TBA'],
                  ['Issue size', issueSizeText(ipo)],
                ].map(([k, val]) => (
                  <div key={k} className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
                    <p className="text-[11px] text-slate-400">{k}</p>
                    <p className="mt-0.5 font-heading font-bold text-navy">{val}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <p className="mb-5 flex items-center gap-2 font-heading font-bold text-navy"><FiCalendar className="text-brand-500" /> IPO timeline</p>
                <div className="relative grid grid-cols-4">
                  <div className="absolute left-[12.5%] right-[12.5%] top-3 h-0.5 bg-slate-200" />
                  <motion.div className="absolute left-[12.5%] top-3 h-0.5 bg-brand-500" initial={{ width: 0 }} animate={{ width: `${Math.max(0, doneIdx) * 25}%` }} transition={{ duration: 1 }} />
                  {timeline.map(([k, d], i) => (
                    <div key={k} className="relative text-center">
                      <span className={`relative z-10 mx-auto flex h-6 w-6 items-center justify-center rounded-full border-4 border-white shadow ${i <= doneIdx ? 'bg-brand-500' : 'bg-slate-300'}`} />
                      <p className="mt-2 text-xs font-semibold text-slate-700">{k}</p>
                      <p className="text-[11px] text-slate-400">{d || 'TBA'}</p>
                    </div>
                  ))}
                </div>
              </div>

              {ipo.subscription && ipo.status !== 'listed' && (
                <div className="mt-6 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <p className="mb-4 font-heading font-bold text-navy">Subscription status</p>
                  {[['Retail (RII)', ipo.subscription.retail], ['NII / HNI', ipo.subscription.nii], ['QIB', ipo.subscription.qib], ['Total', ipo.subscription.total]].map(([k, x]) => (
                    <div key={k} className="mb-3">
                      <div className="mb-1 flex justify-between text-sm"><span className="text-slate-600">{k}</span><b className="text-slate-800">{x}x</b></div>
                      <div className="h-2 rounded-full bg-slate-100">
                        <motion.div className="h-full rounded-full bg-brand-500" initial={{ width: 0 }} animate={{ width: `${Math.min(100, (x / Math.max(ipo.subscription.qib, ipo.subscription.nii, ipo.subscription.retail)) * 100)}%` }} transition={{ duration: 1 }} />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {ipo.status === 'listed' && (
                <div className="mt-6">
                  <InfoTable head={['Listing details', '']} rows={[
                    ['Issue price', `₹${ipo.priceHigh}`],
                    ['Listing price', `₹${ipo.listingPrice}`],
                    ['Listing gain', `${gain >= 0 ? '+' : ''}${gain.toFixed(1)}%`],
                    ['Current price', `₹${ipo.currentPrice}`],
                    ['Total subscription', `${ipo.subscription.total}x`],
                  ]} />
                </div>
              )}

              {min && (
                <div className="mt-6">
                  <InfoTable head={['Application', 'Lots', 'Shares', 'Amount']} rows={[
                    ['Retail (min)', '1', String(ipo.lot), inr(min)],
                    ['Retail (max)', String(Math.floor(200000 / min)), String(Math.floor(200000 / min) * ipo.lot), inr(Math.floor(200000 / min) * min)],
                    ['HNI (min)', String(Math.floor(200000 / min) + 1), String((Math.floor(200000 / min) + 1) * ipo.lot), inr((Math.floor(200000 / min) + 1) * min)],
                  ]} />
                </div>
              )}
            </motion.div>

            <motion.aside variants={fade} className="lg:sticky lg:top-24 lg:self-start">
              <div className="overflow-hidden rounded-3xl navy-gradient-bg p-6 text-white shadow-xl shadow-navy/20">
                <p className="text-sm text-white/60">{ipo.status === 'listed' ? 'Now trading at' : 'Minimum investment'}</p>
                <p className="font-heading text-3xl font-extrabold silver-text">{ipo.status === 'listed' ? `₹${ipo.currentPrice}` : min ? inr(min) : 'TBA'}</p>
                <div className="mt-5 space-y-2 text-sm text-white/80">
                  {['Apply via UPI in 2 clicks', 'Funds only blocked, not debited', 'Allotment alerts on WhatsApp'].map((t) => (
                    <p key={t} className="flex items-center gap-2"><FiCheckCircle className="text-emerald-300" /> {t}</p>
                  ))}
                </div>
                <Link to={ipo.status === 'closed' ? '/products/ipo/allotment-status' : '/open-account'} className="btn-shine mt-6 flex items-center justify-center gap-2 rounded-lg bg-white py-3 font-semibold text-navy transition hover:bg-silver-light">
                  {{ current: 'Apply now', upcoming: ipo.open ? 'Pre-apply now' : 'Notify me', closed: 'Check allotment', listed: 'Buy shares' }[ipo.status]} <FiArrowRight />
                </Link>
              </div>
              <Link to="/products/ipo" className="mt-4 flex items-center justify-center gap-1 text-sm font-semibold text-brand-500">View all IPOs <FiArrowRight /></Link>
            </motion.aside>
          </motion.div>
        </Container>
      </section>

      <Section className="bg-[#F6F8FC]">
        <SectionHeading eyebrow="More IPOs" title="Other IPOs you may like" />
        <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm">
          {ipos.filter((i) => i.slug !== ipo.slug && i.status === ipo.status).slice(0, 4).map((i) => <IpoRow key={i.slug} ipo={i} />)}
        </div>
      </Section>
      <CTABanner title="Ready to apply?" sub="Open a free Demat account in 10 minutes and apply via UPI." />
    </>
  );
}

export function AllotmentStatus() {
  const eligible = ipos.filter((i) => i.status === 'closed' || i.status === 'listed');
  const [sel, setSel] = useState(eligible[0].slug);
  const [pan, setPan] = useState('');
  const [done, setDone] = useState(false);
  const ipo = getIpo(sel);
  const validPan = /^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan);

  return (
    <>
      <PageHero
        trail={[{ label: 'Products' }, { label: 'IPO', to: '/products/ipo' }, { label: 'Allotment Status' }]}
        eyebrow="IPO allotment status"
        title="Check your IPO"
        highlight="allotment status"
        sub="Select the IPO and enter your PAN to check whether shares were allotted to you."
        visual="ipo"
        cta={false}
      />
      <Section className="!pt-0 bg-white">
        <motion.div variants={fade} className="mx-auto max-w-xl rounded-3xl border border-slate-100 bg-white p-6 shadow-xl shadow-navy/5 sm:p-8">
          <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); if (validPan) setDone(true); }}>
            <label className="block text-sm font-medium text-slate-700">
              Select IPO
              <select value={sel} onChange={(e) => { setSel(e.target.value); setDone(false); }} className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-3 outline-none focus:border-brand-500">
                {eligible.map((i) => <option key={i.slug} value={i.slug}>{i.name} ({i.board}) — allotment {i.allotment}</option>)}
              </select>
            </label>
            <label className="block text-sm font-medium text-slate-700">
              PAN number
              <input value={pan} onChange={(e) => { setPan(e.target.value.toUpperCase().slice(0, 10)); setDone(false); }} placeholder="ABCDE1234F" className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-3 uppercase tracking-widest outline-none focus:border-brand-500" />
            </label>
            <button disabled={!validPan} className="btn-shine w-full rounded-lg bg-brand-500 py-3 font-semibold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-50">Check status</button>
          </form>
          {done && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 flex items-start gap-3 rounded-2xl bg-brand-50 p-4">
              <CompanyLogo id={ipo.logo} name={ipo.name} color={colorFor(ipo.slug)} size="md" />
              <p className="text-sm text-slate-700">
                Live allotment lookup for <b>{ipo.name}</b> will be connected to the registrar soon. Meanwhile, allotment for this IPO was finalised on <b>{ipo.allotment}</b> — you'll also get an SMS/email from the registrar.
              </p>
            </motion.div>
          )}
        </motion.div>
      </Section>
      <Section className="bg-[#F6F8FC]">
        <SectionHeading eyebrow="FAQs" title="About IPO allotment" />
        <FAQ items={[
          { q: 'When is the allotment status available?', a: 'Usually one working day after the IPO closes (T+1), as per SEBI\'s T+3 listing timeline.' },
          { q: 'What if I don\'t get an allotment?', a: 'The amount blocked in your bank account is released automatically, usually within a day.' },
          { q: 'When will shares be credited?', a: 'Allotted shares are credited to your demat account one day before the listing date.' },
        ]} />
      </Section>
    </>
  );
}
