import { motion } from 'framer-motion';
import { TbTargetArrow, TbEye, TbHeartHandshake, TbAward, TbPhone, TbMail, TbMapPin, TbShieldCheck, TbBulb, TbUsers } from 'react-icons/tb';
import { Section, SectionHeading, Container, Breadcrumbs, FeatureGrid, StatsStrip, CTABanner } from '../components/ui/Blocks';
import { fade, stagger } from '../components/ui/motion';
import { useContent } from '../services/content';
import { siteDefaults } from '../data/site';
import {
  aboutHeroDefault, aboutStatsDefault, aboutValuesDefault, aboutTimelineDefault, aboutTeamDefault, initialsOf,
} from '../data/about';
import logoWhite from '../assets/brand/logo-white.png';

/** Icons for the mission/vision/values cards, by position (text is editable in admin). */
const valueIcons = [TbTargetArrow, TbEye, TbHeartHandshake, TbShieldCheck, TbBulb, TbUsers];

export default function About() {
  const site = useContent('site.settings', siteDefaults);
  const hero = useContent('about.hero', aboutHeroDefault);
  const stats = useContent('about.stats', aboutStatsDefault);
  const values = useContent('about.values', aboutValuesDefault);
  const timeline = useContent('about.timeline', aboutTimelineDefault);
  const team = useContent('about.team', aboutTeamDefault);
  return (
    <>
      <section className="relative overflow-hidden navy-gradient-bg pb-16 pt-6 text-white">
        <Container className="relative">
          <div className="[&_a]:text-white/60 [&_span]:text-white/80"><Breadcrumbs trail={[{ label: 'About Us' }]} /></div>
          <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
            <motion.div initial="hidden" animate="visible" variants={stagger}>
              <motion.p variants={fade} className="text-xs font-bold uppercase tracking-[0.2em] text-silver">{hero.eyebrow}</motion.p>
              <motion.h1 variants={fade} className="mt-3 font-heading text-4xl font-extrabold leading-tight sm:text-5xl">
                {hero.titleLead} <span className="silver-text">{hero.titleHighlight}</span>
              </motion.h1>
              <motion.p variants={fade} className="mt-5 max-w-xl text-white/70">
                {hero.intro}
              </motion.p>
            </motion.div>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} className="flex justify-center">
              <img src={logoWhite} alt="Guardian Enterprises" className="w-full max-w-md drop-shadow-[0_30px_40px_rgba(0,0,0,0.4)]" />
            </motion.div>
          </div>
        </Container>
      </section>

      <Section className="bg-white">
        <StatsStrip stats={stats} />
      </Section>

      <Section className="bg-[#F6F8FC]">
        <SectionHeading eyebrow="What drives us" title="Mission, vision & values" />
        <FeatureGrid items={values.map((v, i) => ({ ...v, icon: valueIcons[i % valueIcons.length] }))} />
      </Section>

      <Section className="bg-white" id="awards">
        <SectionHeading eyebrow="Our journey" title="Milestones over the years" />
        <div className="relative mx-auto max-w-3xl">
          <div className="absolute bottom-0 left-4 top-0 w-0.5 bg-gradient-to-b from-brand-200 via-brand-400 to-brand-200 sm:left-1/2" />
          {timeline.map((m, i) => (
            <motion.div key={i} variants={fade} className={`relative mb-8 flex items-center pl-12 sm:pl-0 ${i % 2 ? 'sm:flex-row-reverse' : ''}`}>
              <span className="absolute left-4 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-4 border-white bg-brand-500 shadow sm:left-1/2" />
              <div className={`w-full sm:w-1/2 ${i % 2 ? 'sm:pl-10' : 'sm:pr-10 sm:text-right'}`}>
                <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:shadow-lg">
                  <p className="font-heading text-xl font-extrabold text-brand-600">{m.year}</p>
                  <p className="mt-1 text-sm text-slate-600">{m.text}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section className="bg-[#F6F8FC]" id="leadership">
        <SectionHeading eyebrow="Leadership" title="The team behind Guardian" sub="Replace these placeholders with your team's photos and names." />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => (
            <motion.div key={i} variants={fade} whileHover={{ y: -6 }} className="group overflow-hidden rounded-2xl border border-slate-100 bg-white text-center shadow-sm">
              <div className="flex h-44 items-center justify-center overflow-hidden navy-gradient-bg">
                {m.photo ? (
                  <img src={m.photo} alt={m.name} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                ) : (
                  <span className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white/20 bg-white/10 font-heading text-2xl font-extrabold text-white transition-transform duration-500 group-hover:scale-110">{m.init || initialsOf(m.name)}</span>
                )}
              </div>
              <div className="p-5">
                <p className="font-heading font-bold text-navy">{m.name}</p>
                <p className="text-sm text-slate-500">{m.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section className="bg-white" id="contact">
        <SectionHeading eyebrow="Contact" title="We'd love to hear from you" />
        <div className="grid gap-5 md:grid-cols-3">
          {[
            { icon: TbPhone, t: 'Call us', d: site.phone, s: site.hours },
            { icon: TbMail, t: 'Email', d: site.email, s: 'Reply within 24 hours' },
            { icon: TbMapPin, t: 'Head office', d: site.address, s: 'Visit by appointment' },
          ].map(({ icon: Icon, t, d, s }) => (
            <motion.div key={t} variants={fade} className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-2xl text-brand-600"><Icon /></span>
              <div><p className="font-semibold text-navy">{t}</p><p className="text-sm text-slate-700">{d}</p><p className="text-xs text-slate-400">{s}</p></div>
            </motion.div>
          ))}
        </div>
        <motion.div variants={fade} className="mt-6 flex items-center justify-center gap-2 text-sm text-slate-500"><TbAward className="text-brand-500" /> AMFI-registered Mutual Fund Distributor · {site.arn}</motion.div>
      </Section>
      <CTABanner />
    </>
  );
}
