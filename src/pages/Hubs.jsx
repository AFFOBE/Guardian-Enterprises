import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { PageHero, Section, SectionHeading, Steps, CTABanner } from '../components/ui/Blocks';
import { fade } from '../components/ui/motion';
import { insuranceTypes, loanTypes } from '../data/nav';
import { allInsurerIds, getInsurer } from '../data/insurance';
import { hubHeroStats } from '../data/heroStats';
import CompanyLogo from '../components/CompanyLogo';
import { leadUrl } from '../services/leads';

function TypeCards({ items, base }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((t) => {
        const Icon = t.icon;
        return (
          <motion.div key={t.slug} variants={fade} whileHover={{ y: -6 }} transition={{ type: 'spring', stiffness: 300, damping: 22 }}>
            <Link
              to={`${base}/${t.slug}`}
              className="group relative flex h-full items-start gap-4 overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all hover:border-brand-200 hover:shadow-[0_24px_50px_-20px_rgba(14,30,91,0.3)]"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-3xl text-brand-600 transition-all duration-300 group-hover:bg-brand-500 group-hover:text-white group-hover:rotate-[-6deg]">
                <Icon />
              </span>
              <div className="flex-1">
                <h3 className="font-heading text-lg font-bold text-navy">{t.label}</h3>
                <p className="mt-1 text-sm text-slate-500">{t.desc}</p>
                {t.providers && (
                  <div className="mt-3 flex -space-x-2">
                    {t.providers.slice(0, 5).map((id) => {
                      const ins = getInsurer(id);
                      return <CompanyLogo key={id} id={id} name={ins.name} color={ins.color} size="sm" className="ring-2 ring-white" />;
                    })}
                    {t.providers.length > 5 && <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-[10px] font-bold text-slate-500 ring-2 ring-white">+{t.providers.length - 5}</span>}
                  </div>
                )}
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-brand-500">
                  Explore <FiArrowRight className="transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </motion.div>
        );
      })}
    </div>
  );
}

export function InsuranceHub() {
  return (
    <>
      <PageHero
        trail={[{ label: 'Products' }, { label: 'Insurance' }]}
        eyebrow="Insurance"
        title="Insurance that"
        highlight="truly protects"
        sub="Life, term, health, fire, motor and home/factory insurance from HDFC Life, ICICI, Tata AIA, Niva Bupa, Go Digit and more. Unbiased advice, best premiums and claim support for life."
        bullets={[`${allInsurerIds.length} insurance partners`, 'Same premium as insurer', 'Claim assistance 24×7', 'Tax benefits u/s 80C & 80D']}
        visual="shield"
        visualProps={{ logos: allInsurerIds, ratio: '₹0 extra', ratioLabel: 'Same premium as insurer' }}
        ctaLabel="Get Free Quote"
        lead={{ from: 'insurance' }}
        stats={hubHeroStats['/products/insurance']}
      />
      <Section className="bg-white">
        <SectionHeading eyebrow="Choose cover" title="Insurance for every need" sub="Pick a category to compare plans and get instant quotes." />
        <TypeCards items={insuranceTypes} base="/products/insurance" />
      </Section>
      <Section className="bg-[#F6F8FC]">
        <SectionHeading eyebrow="Our insurance partners" title="Trusted insurers, one place" sub="Compare plans from India's leading life, health and general insurers." />
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {allInsurerIds.map((id) => {
            const ins = getInsurer(id);
            return (
              <motion.div key={id} variants={fade} whileHover={{ y: -5 }}>
                <Link to={leadUrl('insurance', id)} className="group flex h-full flex-col items-center rounded-2xl border border-slate-100 bg-white p-5 text-center shadow-sm transition-shadow hover:shadow-xl hover:shadow-navy/10">
                  <CompanyLogo id={id} name={ins.name} color={ins.color} size="xl" className="transition-transform duration-300 group-hover:scale-105" />
                  <p className="mt-3 text-sm font-bold text-navy">{ins.name}</p>
                  <p className="mt-0.5 text-[11px] text-slate-400">{insuranceTypes.filter((t) => t.providers.includes(id)).map((t) => t.short).join(' · ')}</p>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </Section>
      <Section className="bg-white">
        <SectionHeading eyebrow="How it works" title="Buy insurance in minutes" />
        <Steps steps={[
          { title: 'Tell us your needs', desc: 'Age, family & cover amount' },
          { title: 'Compare plans', desc: 'Side-by-side from top insurers' },
          { title: 'Buy online', desc: 'Secure payment in minutes' },
          { title: 'Claim support', desc: 'We stay with you for life' },
        ]} />
      </Section>
      <CTABanner title="Talk to an insurance expert — free" sub="Get personalised advice on the right cover for your family." label="Get Free Quote" to={leadUrl('insurance')} />
    </>
  );
}

export function LoansHub() {
  return (
    <>
      <PageHero
        trail={[{ label: 'Products' }, { label: 'Loans' }]}
        eyebrow="Loans"
        title="Loans at the"
        highlight="lowest interest rates"
        sub="Compare personal, home, car, business, gold and education loans from 30+ banks & NBFCs. Quick approval, minimal paperwork."
        bullets={['30+ lending partners', 'Approval in 10 minutes', 'No impact on credit score', 'Doorstep documentation']}
        visual="loan"
        ctaLabel="Check Eligibility"
        lead={{ from: 'loans' }}
        stats={hubHeroStats['/products/loans']}
      />
      <Section className="bg-white">
        <SectionHeading eyebrow="Loan products" title="A loan for every goal" sub="Select a loan type to check rates, eligibility and EMI." />
        <TypeCards items={loanTypes} base="/products/loans" />
      </Section>
      <CTABanner title="Need funds quickly?" sub="Share your details and our loan team will call you with the best offers." label="Apply for a Loan" to={leadUrl('loans')} />
    </>
  );
}
