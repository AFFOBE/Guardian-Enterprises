import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown, FiChevronRight, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import HeroVisual from './Visuals';
import { fade, stagger } from './motion';
import infinity from '../../assets/brand/infinity.png';
import infinityDark from '../../assets/brand/infinity-dark.png';


export function Container({ children, className = '' }) {
  return <div className={`mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

export function Breadcrumbs({ trail }) {
  return (
    <nav className="flex flex-wrap items-center gap-1 text-xs text-slate-500">
      <Link to="/" className="hover:text-brand-500">Home</Link>
      {trail.map((t, i) => (
        <span key={i} className="flex items-center gap-1">
          <FiChevronRight className="text-slate-300" />
          {t.to && i < trail.length - 1 ? <Link to={t.to} className="hover:text-brand-500">{t.label}</Link> : <span className="text-slate-700">{t.label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function SectionHeading({ eyebrow, title, sub, center = true, light }) {
  return (
    <motion.div variants={fade} className={`mb-10 sm:mb-12 ${center ? 'mx-auto max-w-2xl text-center' : ''}`}>
      {eyebrow && <p className={`mb-2 text-xs font-bold uppercase tracking-[0.18em] ${light ? 'text-silver' : 'text-brand-500'}`}>{eyebrow}</p>}
      <h2 className={`font-heading text-2xl font-extrabold leading-tight sm:text-3xl md:text-[34px] ${light ? 'text-white' : 'text-navy'}`}>{title}</h2>
      {sub && <p className={`mt-3 text-sm sm:text-base ${light ? 'text-white/70' : 'text-slate-500'}`}>{sub}</p>}
    </motion.div>
  );
}

export function Section({ children, className = '', id }) {
  return (
    <motion.section id={id} className={`py-14 sm:py-20 ${className}`} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.12 }} variants={stagger}>
      <Container>{children}</Container>
    </motion.section>
  );
}

export function MobileCTA({ label = 'Open Demat Account', className = '' }) {
  const [num, setNum] = useState('');
  const navigate = useNavigate();
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); navigate(`/open-account?mobile=${num}`); }}
      className={`flex max-w-lg flex-col gap-2 sm:flex-row sm:gap-0 ${className}`}
    >
      <div className="flex flex-1 overflow-hidden rounded-md border border-slate-300 bg-white focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-500/10 sm:rounded-r-none">
        <span className="flex items-center border-r border-slate-200 bg-slate-50 px-3 text-sm font-medium text-slate-500">+91</span>
        <input
          value={num}
          onChange={(e) => setNum(e.target.value.replace(/\D/g, '').slice(0, 10))}
          type="tel"
          inputMode="numeric"
          placeholder="Enter mobile number"
          className="w-full px-4 py-3 text-sm outline-none sm:text-base"
        />
      </div>
      <button className="btn-shine whitespace-nowrap rounded-md bg-brand-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/30 sm:rounded-l-none sm:text-base">
        {label}
      </button>
    </form>
  );
}

export function PageHero({ trail, eyebrow, title, highlight, sub, bullets, visual, visualProps, stats, cta = true, ctaLabel }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#F3F6FE] via-white to-white">
      <div className="pointer-events-none absolute inset-0 opacity-[0.5] [background-image:radial-gradient(#DCE4FA_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <Container className="relative">
        <div className="pt-5">{trail && <Breadcrumbs trail={trail} />}</div>
        <div className="grid items-center gap-8 pb-12 pt-6 lg:grid-cols-2 lg:gap-6 lg:pb-16 lg:pt-8">
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            {eyebrow && (
              <motion.span variants={fade} className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white px-3 py-1 text-xs font-semibold text-brand-600 shadow-sm">
                <img src={infinityDark} alt="" className="h-2.5" />
                {eyebrow}
              </motion.span>
            )}
            <motion.h1 variants={fade} className="font-heading text-[32px] font-extrabold leading-[1.12] text-navy sm:text-[42px] lg:text-[50px]">
              {title} {highlight && <span className="brand-gradient-text">{highlight}</span>}
            </motion.h1>
            {sub && <motion.p variants={fade} className="mt-4 max-w-xl text-base text-slate-600 sm:text-lg">{sub}</motion.p>}
            {bullets && (
              <motion.ul variants={fade} className="mt-5 grid max-w-xl gap-2 sm:grid-cols-2">
                {bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-sm text-slate-700"><FiCheckCircle className="mt-0.5 shrink-0 text-emerald-500" /> {b}</li>
                ))}
              </motion.ul>
            )}
            {cta && <motion.div variants={fade} className="mt-7"><MobileCTA label={ctaLabel} /></motion.div>}
            {cta && <motion.p variants={fade} className="mt-2 text-[11px] text-slate-400">By proceeding, you agree to our T&C and to receive updates on WhatsApp.</motion.p>}
            {stats && (
              <motion.div variants={fade} className="mt-8 flex flex-wrap gap-x-8 gap-y-4 border-t border-slate-100 pt-6">
                {stats.map((s) => (
                  <div key={s.l}>
                    <p className="font-heading text-2xl font-extrabold text-navy">{s.v}</p>
                    <p className="text-xs text-slate-500">{s.l}</p>
                  </div>
                ))}
              </motion.div>
            )}
          </motion.div>
          <div className="relative">{visual && <HeroVisual type={visual} {...visualProps} />}</div>
        </div>
      </Container>
    </section>
  );
}

export function FeatureGrid({ items, cols = 3 }) {
  const c = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-2 lg:grid-cols-3', 4: 'sm:grid-cols-2 lg:grid-cols-4' }[cols];
  return (
    <div className={`grid gap-4 sm:gap-5 ${c}`}>
      {items.map((f) => {
        const Icon = f.icon;
        return (
          <motion.div
            key={f.title}
            variants={fade}
            whileHover={{ y: -6 }}
            transition={{ type: 'spring', stiffness: 300, damping: 22 }}
            className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-[0_24px_50px_-20px_rgba(14,30,91,0.25)]"
          >
            <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-brand-50 transition-transform duration-500 group-hover:scale-150" />
            {Icon && (
              <span className="relative mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-navy text-2xl text-white shadow-lg shadow-brand-500/25">
                <Icon />
              </span>
            )}
            <h3 className="relative font-heading text-lg font-bold text-navy">{f.title}</h3>
            <p className="relative mt-1.5 text-sm leading-relaxed text-slate-500">{f.desc}</p>
            {f.to && (
              <Link to={f.to} className="relative mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-500">
                Explore <FiArrowRight className="transition-transform group-hover:translate-x-1" />
              </Link>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

export function Steps({ steps }) {
  return (
    <div className="relative grid gap-6 md:grid-cols-4">
      <div className="absolute left-[12%] right-[12%] top-7 hidden h-0.5 bg-gradient-to-r from-brand-100 via-brand-300 to-brand-100 md:block" />
      {steps.map((s, i) => (
        <motion.div key={s.title} variants={fade} className="relative text-center">
          <span className="relative z-10 mx-auto flex h-14 w-14 items-center justify-center rounded-full border-4 border-white bg-brand-500 font-heading text-lg font-extrabold text-white shadow-lg shadow-brand-500/30">
            {i + 1}
          </span>
          <h3 className="mt-4 font-heading text-base font-bold text-navy">{s.title}</h3>
          <p className="mx-auto mt-1 max-w-[220px] text-sm text-slate-500">{s.desc}</p>
        </motion.div>
      ))}
    </div>
  );
}

export function FAQ({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto max-w-3xl divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-100 bg-white">
      {items.map((f, i) => (
        <motion.div key={f.q} variants={fade}>
          <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6">
            <span className={`text-sm font-semibold sm:text-[15px] ${open === i ? 'text-brand-600' : 'text-slate-800'}`}>{f.q}</span>
            <FiChevronDown className={`shrink-0 transition-transform duration-300 ${open === i ? 'rotate-180 text-brand-500' : 'text-slate-400'}`} />
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                <p className="px-5 pb-5 text-sm leading-relaxed text-slate-500 sm:px-6">{f.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
}

export function CTABanner({ title = 'Start your investment journey today', sub = 'Open a free Demat account in 10 minutes. ₹0 account opening charges.', label = 'Open Demat Account', to = '/open-account' }) {
  return (
    <Section className="!pt-4">
      <motion.div variants={fade} className="relative overflow-hidden rounded-3xl navy-gradient-bg px-6 py-10 sm:px-12 sm:py-12">
        <img src={infinity} alt="" className="absolute -right-6 top-1/2 w-72 -translate-y-1/2 opacity-15 sm:w-96" />
        <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-brand-500/30 blur-3xl" />
        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h2 className="font-heading text-2xl font-extrabold text-white sm:text-3xl">{title}</h2>
            <p className="mt-2 max-w-xl text-sm text-white/70 sm:text-base">{sub}</p>
          </div>
          <Link to={to} className="btn-shine inline-flex shrink-0 items-center gap-2 rounded-md bg-white px-6 py-3 font-semibold text-navy transition hover:bg-silver-light">
            {label} <FiArrowRight />
          </Link>
        </div>
      </motion.div>
    </Section>
  );
}

export function StatsStrip({ stats }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {stats.map((s) => (
        <motion.div key={s.l} variants={fade} className="rounded-2xl border border-slate-100 bg-white p-5 text-center shadow-sm">
          <p className="font-heading text-2xl font-extrabold text-brand-600 sm:text-3xl">{s.v}</p>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">{s.l}</p>
        </motion.div>
      ))}
    </div>
  );
}

export function InfoTable({ head, rows }) {
  return (
    <motion.div variants={fade} className="overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
      <table className="w-full min-w-[520px] text-left text-sm">
        <thead className="bg-navy text-white">
          <tr>{head.map((h) => <th key={h} className="px-5 py-3.5 font-semibold">{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-t border-slate-100 transition-colors hover:bg-brand-50/50">
              {r.map((c, j) => <td key={j} className={`px-5 py-3.5 ${j === 0 ? 'font-medium text-slate-800' : 'text-slate-600'}`}>{c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  );
}
