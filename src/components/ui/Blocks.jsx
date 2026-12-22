import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiChevronRight, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import HeroVisual from './Visuals';
import { fade, stagger } from './motion';
import LeadFields from '../LeadFields';
import useLeadForm from '../useLeadForm';
import { leadUrl } from '../../services/leads';
import { useContent } from '../../services/content';
import { heroKey, heroStatsLayout } from '../../data/heroStats';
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

/** Name + mobile form used in every hero. Saves the lead, then opens the form page with a thank-you. */
export function LeadCTA({ from = 'demat-account', item, label = 'Open Demat Account', dark }) {
  const form = useLeadForm();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const onSubmit = async (e) => {
    e.preventDefault();
    if (await form.submit({ from, item, page: pathname })) {
      navigate(leadUrl(from, item), { state: { sentTo: { name: form.name.trim(), mobile: form.mobile } } });
    }
  };
  return (
    <form onSubmit={onSubmit} noValidate className="max-w-xl">
      <LeadFields name={form.name} setName={form.setName} mobile={form.mobile} setMobile={form.setMobile} className="grid gap-2 sm:grid-cols-2" />
      <button disabled={form.busy} className={`btn-shine mt-2 w-full whitespace-nowrap rounded-md px-6 py-3 text-sm font-semibold transition disabled:opacity-60 sm:text-base ${dark ? 'bg-white text-navy hover:bg-silver-light' : 'bg-brand-500 text-white hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/30'}`}>
        {label}
      </button>
      {form.error && <p className={`mt-2 text-sm ${dark ? 'text-rose-300' : 'text-rose-600'}`} role="alert">{form.error}</p>}
    </form>
  );
}

export function PageHero({ trail, eyebrow, title, highlight, sub, bullets, visual, visualProps, stats: defaultStats, statsKey, cta = true, ctaLabel, lead }) {
  const { pathname } = useLocation();
  const saved = useContent(heroKey(statsKey || pathname), null);
  const stats = defaultStats && (saved || defaultStats);
  const layout = heroStatsLayout(stats?.length);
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
            {cta && <motion.div variants={fade} className="mt-7"><LeadCTA {...lead} label={ctaLabel} /></motion.div>}
            {cta && <motion.p variants={fade} className="mt-2 text-[11px] text-slate-400">By proceeding, you agree to our T&C and to receive updates on WhatsApp.</motion.p>}
            {stats && (
              <motion.div variants={fade} className={`mt-8 grid gap-x-6 gap-y-4 border-t border-slate-100 pt-6 ${layout.grid}`}>
                {stats.map((s, i) => (
                  <div key={i} className="min-w-0">
                    <p className={`font-heading font-extrabold text-navy ${layout.value}`}>{s.v}</p>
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

export function CTABanner({ title = 'Start your investment journey today', sub = 'Open a free Demat account in 10 minutes. ₹0 account opening charges.', label = 'Open Demat Account', to = leadUrl('demat-account') }) {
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
    <div className={`grid grid-cols-2 gap-4 ${stats.length === 5 ? 'md:grid-cols-5' : 'md:grid-cols-4'}`}>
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
