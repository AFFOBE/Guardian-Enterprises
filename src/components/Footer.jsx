import { Link } from 'react-router-dom';
import { FaXTwitter, FaLinkedinIn, FaInstagram, FaYoutube, FaFacebookF } from 'react-icons/fa6';
import { FiPhone, FiMail } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../utils/animations';
import { leadUrl } from '../services/leads';
import { useContent } from '../services/content';
import { siteDefaults, telHref } from '../data/site';
import logoWhite from '../assets/brand/logo-white.png';

const company = [
  ['About Us', '/about'],
  ['Pricing', '/pricing'],
  ['News', '/news'],
  ['Gallery', '/gallery'],
  ['Contact Us', '/about#contact'],
  ['Open Account', leadUrl('demat-account')],
];

const socials = [
  { icon: FaFacebookF, label: 'Facebook', key: 'facebook' },
  { icon: FaInstagram, label: 'Instagram', key: 'instagram' },
  { icon: FaLinkedinIn, label: 'LinkedIn', key: 'linkedin' },
  { icon: FaYoutube, label: 'YouTube', key: 'youtube' },
  { icon: FaXTwitter, label: 'X', key: 'x' },
];

export default function Footer() {
  const site = useContent('site.settings', siteDefaults);
  return (
    <motion.footer
      className="relative overflow-hidden bg-navy-deep pb-4 pt-8 text-slate-400"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
      variants={staggerContainer}
    >
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-700/25 blur-3xl" />
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <motion.div variants={fadeInUp} className="grid gap-6 md:grid-cols-[1.3fr_1fr_auto] md:items-start md:gap-10">
          <div className="flex items-center gap-5">
            <img src={logoWhite} alt="Guardian Enterprises" className="w-28 shrink-0 sm:w-32" />
            <p className="max-w-xs text-sm leading-relaxed">
              {site.tagline || siteDefaults.tagline}
            </p>
          </div>

          <nav aria-label="Company">
            <h4 className="mb-2.5 font-heading text-sm font-bold text-white">Company</h4>
            <ul className="grid grid-cols-3 gap-x-6 gap-y-2 md:grid-cols-2">
              {company.map(([label, to]) => (
                <li key={label}>
                  <Link to={to} className="text-sm transition-colors hover:text-white">{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm md:block md:space-y-2">
              <a href={telHref(site.phone)} className="flex items-center gap-2 transition-colors hover:text-white"><FiPhone className="text-brand-300" /> {site.phone}</a>
              <a href={`mailto:${site.email}`} className="flex items-center gap-2 transition-colors hover:text-white"><FiMail className="text-brand-300" /> {site.email}</a>
            </div>
            <div className="mt-3 flex gap-2">
              {socials.map(({ icon: Icon, label, key }) => {
                const url = site.social?.[key];
                const cls = 'flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-white ring-1 ring-white/10 transition-all duration-300';
                return url ? (
                  <a key={label} href={url} target="_blank" rel="noopener" aria-label={label} className={`${cls} hover:bg-brand-500 hover:ring-brand-500`}>
                    <Icon size={13} />
                  </a>
                ) : (
                  <span key={label} aria-label={`${label} (not set)`} className={`${cls} opacity-40`}>
                    <Icon size={13} />
                  </span>
                );
              })}
            </div>
          </div>
        </motion.div>

        <motion.div variants={fadeInUp} className="mt-6 border-t border-white/10 pt-4 text-[11px] text-slate-400">
          <p className="text-center leading-relaxed">
            Investments in securities market and mutual funds are subject to market risks; read all the related documents carefully before investing.
            Past performance is not indicative of future returns. Insurance is the subject matter of solicitation. Loans are subject to lender approval.
          </p>
          <div className="mt-3 flex flex-col items-center justify-between gap-1 text-center lg:flex-row">
            <p>© {new Date().getFullYear()} Guardian Enterprises. All rights reserved.</p>
            <p>
              This website is developed by{' '}
              <a href="https://www.affobe.com/" target="_blank" rel="noopener" className="font-semibold text-white underline-offset-2 hover:underline">AFFOBE</a>
            </p>
            <p>AMFI Registered Mutual Fund Distributor · {site.arn}</p>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
}
