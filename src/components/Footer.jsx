import { Link } from 'react-router-dom';
import { FaXTwitter, FaLinkedinIn, FaInstagram, FaYoutube, FaFacebookF } from 'react-icons/fa6';
import { FiAlertTriangle, FiPhone, FiMail } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer } from '../utils/animations';
import logoWhite from '../assets/brand/logo-white.png';

const footerLinks = {
  'Trade & Invest': [
    ['Stocks', '/trade/stocks'],
    ['Intraday Trading', '/trade/intraday'],
    ['Futures & Options', '/trade/futures-options'],
    ['Commodities', '/trade/commodities'],
    ['ETFs', '/trade/etfs'],
    ['US Stocks', '/trade/us-stocks'],
    ['Fixed Deposits', '/trade/fixed-deposits'],
  ],
  Products: [
    ['Demat Account', '/products/demat-account'],
    ['Mutual Funds', '/products/mutual-funds'],
    ['IPO', '/products/ipo'],
    ['Pro Insights', '/products/pro-insights'],
    ['MTF', '/products/mtf'],
    ['Corporate Bonds', '/products/corporate-bonds'],
  ],
  'Insurance & Loans': [
    ['Life Insurance', '/products/insurance/life'],
    ['Term Insurance', '/products/insurance/term'],
    ['Health Insurance', '/products/insurance/health'],
    ['Motor Insurance', '/products/insurance/motor'],
    ['Personal Loan', '/products/loans/personal'],
    ['Home Loan', '/products/loans/home'],
    ['Car Loan', '/products/loans/car'],
  ],
  Learn: [
    ['Blog & Guides', '/blog'],
    ['All Calculators', '/calculators'],
    ['SIP Calculator', '/calculators/sip'],
    ['EMI Calculator', '/calculators/emi'],
    ['Explore Mutual Funds', '/mutual-funds'],
    ['Market News', '/news'],
  ],
  Company: [
    ['About Us', '/about'],
    ['Pricing', '/pricing'],
    ['News', '/news'],
    ['Gallery', '/gallery'],
    ['Contact Us', '/about#contact'],
    ['Open Account', '/open-account'],
  ],
};

const socials = [
  { icon: FaFacebookF, label: 'Facebook' },
  { icon: FaInstagram, label: 'Instagram' },
  { icon: FaLinkedinIn, label: 'LinkedIn' },
  { icon: FaYoutube, label: 'YouTube' },
  { icon: FaXTwitter, label: 'X' },
];

export default function Footer() {
  return (
    <motion.footer
      className="relative overflow-hidden bg-navy-deep pb-6 pt-14 text-slate-400"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
      variants={staggerContainer}
    >
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-brand-700/25 blur-3xl" />
      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <motion.div variants={fadeInUp} className="lg:col-span-4">
            <img src={logoWhite} alt="Guardian Enterprises" className="w-44" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
              Your trusted partner for investments, insurance, loans and wealth management — guarding your wealth, infinitely.
            </p>
            <div className="mt-5 space-y-2 text-sm">
              <p className="flex items-center gap-2"><FiPhone className="text-brand-300" /> +91 XXXXX XXXXX</p>
              <p className="flex items-center gap-2"><FiMail className="text-brand-300" /> support@guardianenterprises.in</p>
            </div>
            <div className="mt-5 flex gap-2">
              {socials.map(({ icon: Icon, label }) => (
                <a key={label} href="#" aria-label={label} className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 text-white ring-1 ring-white/10 transition-all duration-300 hover:-translate-y-1 hover:bg-brand-500 hover:ring-brand-500">
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-5 lg:col-span-8">
            {Object.entries(footerLinks).map(([title, links]) => (
              <motion.div variants={fadeInUp} key={title}>
                <h4 className="mb-4 font-heading text-sm font-bold text-white">{title}</h4>
                <ul className="space-y-2">
                  {links.map(([label, to]) => (
                    <li key={label}>
                      <Link to={to} className="text-sm text-slate-400 transition-colors hover:text-white">{label}</Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div variants={fadeInUp} className="mt-12 border-t border-white/10 pt-6">
          <p className="mx-auto mb-4 flex max-w-4xl items-start justify-center gap-2 text-center text-[11px] leading-relaxed text-slate-500">
            <FiAlertTriangle className="mt-0.5 shrink-0 text-amber-400/70" />
            Investments in securities market are subject to market risks; read all the related documents carefully before investing.
            Mutual fund investments are subject to market risks. Past performance is not indicative of future returns.
            Insurance is the subject matter of solicitation. Loans are subject to lender approval.
          </p>
          <div className="flex flex-col items-center justify-between gap-2 text-[11px] text-slate-500 sm:flex-row">
            <p>© {new Date().getFullYear()} Guardian Enterprises. All rights reserved.</p>
            <p>AMFI Registered Mutual Fund Distributor · ARN-XXXXXX</p>
          </div>
          <p className="mt-2 text-center text-[11px] text-slate-600">
            This website is developed by <span className="font-semibold text-slate-400">AFFOBE</span>
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
}
