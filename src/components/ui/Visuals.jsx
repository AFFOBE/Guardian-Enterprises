import { motion } from 'framer-motion';
import {
  TbCircleCheckFilled, TbShieldCheckFilled, TbHeartbeat, TbTrendingUp, TbBolt,
  TbBell, TbStarFilled, TbRosetteDiscountCheckFilled, TbLock, TbClockHour4,
} from 'react-icons/tb';
import infinity from '../../assets/brand/infinity.png';
import CompanyLogo from '../CompanyLogo';

/* ---------- helpers ---------- */
function sparkPath(points, w, h, pad = 4) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const step = (w - pad * 2) / (points.length - 1);
  const y = (v) => pad + (h - pad * 2) * (1 - (v - min) / (max - min || 1));
  const line = points.map((v, i) => `${i ? 'L' : 'M'}${(pad + i * step).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return { line, area: `${line} L${w - pad},${h} L${pad},${h} Z` };
}

const series = [22, 25, 23, 28, 27, 31, 30, 34, 33, 38, 36, 41, 44, 42, 47, 51, 49, 55, 58, 56, 62, 66];

export function AreaChart({ points = series, w = 220, h = 90, color = '#3355D1', id = 'ac', className = '' }) {
  const { line, area } = sparkPath(points, w, h);
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} preserveAspectRatio="none">
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${id})`} />
      <motion.path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, ease: 'easeOut' }}
      />
    </svg>
  );
}

export function Float({ children, className = '', delay = 0, slow }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.4 + delay }}
      className={`absolute z-20 ${className}`}
    >
      <div className={`${slow ? 'animate-float-slow' : 'animate-float'} rounded-2xl border border-white/70 bg-white/95 p-3 shadow-[0_18px_40px_-12px_rgba(14,30,91,0.30)] backdrop-blur`}>
        {children}
      </div>
    </motion.div>
  );
}

export function PhoneFrame({ children, className = '' }) {
  return (
    <div className={`relative mx-auto h-[500px] w-[248px] rounded-[42px] bg-gradient-to-b from-[#1b2a6b] to-navy-deep p-[9px] shadow-[0_40px_80px_-20px_rgba(14,30,91,0.55)] ${className}`}>
      <div className="absolute left-1/2 top-[14px] z-30 h-[22px] w-[86px] -translate-x-1/2 rounded-full bg-navy-deep" />
      <div className="relative h-full w-full overflow-hidden rounded-[34px] bg-[#F6F8FC]">
        <div className="flex items-center justify-between px-6 pb-1 pt-3 text-[10px] font-semibold text-slate-700">
          <span>9:41</span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-3 rounded-[2px] bg-slate-700" />
            <span className="h-2 w-4 rounded-[3px] border border-slate-700" />
          </span>
        </div>
        {children}
      </div>
    </div>
  );
}

function Backdrop() {
  return (
    <>
      <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-brand-100 via-brand-50 to-white" />
      <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-brand-200/80" />
      <img src={infinity} alt="" className="absolute right-2 top-6 w-24 opacity-30" />
    </>
  );
}

function AppTopBar({ title = 'Guardian', sub }) {
  return (
    <div className="flex items-center justify-between px-4 pb-2 pt-2">
      <div>
        <p className="text-[9px] text-slate-400">{sub || 'Good morning, Rahul'}</p>
        <p className="font-heading text-[13px] font-bold text-navy">{title}</p>
      </div>
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm">
        <TbBell size={14} />
      </span>
    </div>
  );
}

/* ---------- screen contents ---------- */
function TradeScreen({ name = 'RELIANCE', price = '₹2,945.60', chg = '+1.84%' }) {
  return (
    <>
      <AppTopBar title="Stocks" />
      <div className="mx-3 rounded-2xl bg-white p-3 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold text-navy">{name}</p>
            <p className="text-[9px] text-slate-400">NSE · Equity</p>
          </div>
          <div className="text-right">
            <p className="text-[12px] font-bold text-slate-800">{price}</p>
            <p className="text-[9px] font-semibold text-emerald-600">{chg}</p>
          </div>
        </div>
        <AreaChart id="ts" className="mt-2 h-24 w-full" color="#16A34A" />
        <div className="mt-2 flex justify-between text-[8.5px] font-semibold text-slate-400">
          {['1D', '1W', '1M', '1Y', '5Y'].map((t, i) => (
            <span key={t} className={`rounded-md px-2 py-0.5 ${i === 2 ? 'bg-brand-50 text-brand-600' : ''}`}>{t}</span>
          ))}
        </div>
      </div>
      <div className="mx-3 mt-2.5 space-y-1.5">
        {[['TCS', '3,912.40', '+0.62%', true, 'tcs'], ['HDFCBANK', '1,712.15', '-0.31%', false, 'hdfc-bank'], ['INFY', '1,872.90', '+1.12%', true, 'infosys']].map(([n, p, c, up, logo]) => (
          <div key={n} className="flex items-center justify-between rounded-xl bg-white px-2.5 py-1.5 shadow-sm">
            <p className="flex items-center gap-2 text-[10px] font-bold text-slate-700"><CompanyLogo id={logo} name={n} size="sm" className="!h-6 !w-6 !rounded-md !p-0.5" />{n}</p>
            <div className="text-right">
              <p className="text-[10px] font-semibold text-slate-700">₹{p}</p>
              <p className={`text-[8.5px] font-semibold ${up ? 'text-emerald-600' : 'text-rose-500'}`}>{c}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="absolute bottom-4 left-3 right-3 grid grid-cols-2 gap-2">
        <span className="rounded-xl bg-emerald-600 py-2 text-center text-[11px] font-bold text-white">BUY</span>
        <span className="rounded-xl bg-rose-500 py-2 text-center text-[11px] font-bold text-white">SELL</span>
      </div>
    </>
  );
}

function MFScreen() {
  const seg = [['#3355D1', 52], ['#16A34A', 28], ['#C7CCD8', 20]];
  let acc = 0;
  const grad = seg.map(([c, p]) => `${c} ${acc}% ${(acc += p)}%`).join(',');
  return (
    <>
      <AppTopBar title="My Portfolio" />
      <div className="mx-3 rounded-2xl navy-gradient-bg p-3.5 text-white">
        <p className="text-[9px] text-white/60">Current value</p>
        <p className="font-heading text-[19px] font-extrabold">₹12,48,320</p>
        <p className="text-[9px] font-semibold text-emerald-300">▲ ₹2,14,880 (20.8%) overall</p>
        <AreaChart id="mfs" className="mt-1 h-12 w-full" color="#8FA4E6" points={[3, 4, 3.6, 5, 4.8, 6, 6.4, 7, 6.8, 8, 8.6, 9.4]} />
      </div>
      <div className="mx-3 mt-2.5 flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
        <div className="relative h-14 w-14 shrink-0 rounded-full" style={{ background: `conic-gradient(${grad})` }}>
          <div className="absolute inset-[7px] rounded-full bg-white" />
        </div>
        <div className="space-y-1 text-[9px] text-slate-500">
          <p><span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-brand-500" />Equity 52%</p>
          <p><span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-emerald-600" />Debt 28%</p>
          <p><span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-silver" />Hybrid 20%</p>
        </div>
      </div>
      <div className="mx-3 mt-2.5 space-y-1.5">
        {[['Flexi Cap Fund', '24.6%'], ['Nifty 50 Index Fund', '15.2%'], ['Small Cap Fund', '31.8%']].map(([n, r]) => (
          <div key={n} className="flex items-center justify-between rounded-xl bg-white px-3 py-2 shadow-sm">
            <p className="text-[10px] font-semibold text-slate-700">{n}</p>
            <p className="text-[9px] font-bold text-emerald-600">{r} <span className="font-normal text-slate-400">3Y</span></p>
          </div>
        ))}
      </div>
    </>
  );
}

function IPOScreen() {
  return (
    <>
      <AppTopBar title="IPO" sub="3 open now" />
      <div className="mx-3 rounded-2xl bg-white p-3 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-[11px] font-black text-brand-600">NX</span>
          <div className="flex-1">
            <p className="text-[11px] font-bold text-navy">Nexora Tech Ltd</p>
            <p className="text-[9px] text-slate-400">Mainboard · Closes in 2 days</p>
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[8px] font-bold text-emerald-600">OPEN</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-[9px]">
          <div className="rounded-lg bg-slate-50 p-2"><p className="text-slate-400">Price band</p><p className="font-bold text-slate-700">₹412 – ₹434</p></div>
          <div className="rounded-lg bg-slate-50 p-2"><p className="text-slate-400">Min. invest</p><p className="font-bold text-slate-700">₹14,756</p></div>
        </div>
        <p className="mb-1.5 mt-3 text-[9px] font-semibold text-slate-500">Subscription status</p>
        {[['Retail', 12.4, 70], ['QIB', 38.2, 100], ['NII', 21.7, 85]].map(([k, x, w]) => (
          <div key={k} className="mb-1.5">
            <div className="flex justify-between text-[8.5px] text-slate-500"><span>{k}</span><span className="font-bold text-slate-700">{x}x</span></div>
            <div className="h-1.5 rounded-full bg-slate-100">
              <motion.div className="h-full rounded-full bg-brand-500" initial={{ width: 0 }} animate={{ width: `${w}%` }} transition={{ duration: 1.2, delay: 0.5 }} />
            </div>
          </div>
        ))}
      </div>
      <div className="mx-3 mt-2.5 space-y-1.5">
        {[['Aarav Foods', 'Upcoming', '18 Dec'], ['Velocity EV', 'Upcoming', '22 Dec']].map(([n, s, d]) => (
          <div key={n} className="flex items-center justify-between rounded-xl bg-white px-3 py-2 shadow-sm">
            <p className="text-[10px] font-semibold text-slate-700">{n}</p>
            <p className="text-[9px] text-slate-400">{s} · {d}</p>
          </div>
        ))}
      </div>
      <div className="absolute bottom-4 left-3 right-3 rounded-xl bg-brand-500 py-2 text-center text-[11px] font-bold text-white">Apply via UPI</div>
    </>
  );
}

function DematScreen() {
  const steps = [['Mobile verified', true], ['PAN & Aadhaar KYC', true], ['Bank account linked', true], ['e-Sign with Aadhaar', false]];
  return (
    <>
      <AppTopBar title="Open account" sub="Step 4 of 4" />
      <div className="mx-3 rounded-2xl bg-white p-3.5 shadow-sm">
        <div className="h-1.5 rounded-full bg-slate-100">
          <motion.div className="h-full rounded-full bg-brand-500" initial={{ width: 0 }} animate={{ width: '80%' }} transition={{ duration: 1.2 }} />
        </div>
        <div className="mt-3 space-y-2.5">
          {steps.map(([s, done]) => (
            <div key={s} className="flex items-center gap-2.5">
              {done ? (
                <TbCircleCheckFilled className="text-emerald-500" size={18} />
              ) : (
                <span className="flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 border-brand-500"><span className="h-1.5 w-1.5 animate-ping rounded-full bg-brand-500" /></span>
              )}
              <span className={`text-[10.5px] font-semibold ${done ? 'text-slate-700' : 'text-brand-600'}`}>{s}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-3 mt-3 rounded-2xl bg-white p-3 shadow-sm">
        <p className="text-[9px] text-slate-400">Your Demat ID (BO ID)</p>
        <p className="font-mono text-[12px] font-bold tracking-wider text-navy">1208 •••• •••• 4521</p>
        <div className="mt-2 flex gap-1.5">
          {['NSE', 'BSE', 'MCX', 'NFO'].map((e) => <span key={e} className="rounded bg-brand-50 px-1.5 py-0.5 text-[8px] font-bold text-brand-600">{e}</span>)}
        </div>
      </div>
      <div className="mx-3 mt-3 flex items-center gap-2 rounded-xl bg-emerald-50 p-2.5">
        <TbLock className="text-emerald-600" />
        <p className="text-[9px] font-medium text-emerald-700">100% paperless · bank-grade security</p>
      </div>
      <div className="absolute bottom-4 left-3 right-3 rounded-xl bg-brand-500 py-2 text-center text-[11px] font-bold text-white">e-Sign & Finish</div>
    </>
  );
}

/* ---------- composed hero visuals ---------- */
function PhoneScene({ screen, floats }) {
  return (
    <div className="relative mx-auto h-[540px] w-full max-w-[520px]">
      <Backdrop />
      <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="relative z-10 pt-5">
        <PhoneFrame>{screen}</PhoneFrame>
      </motion.div>
      {floats}
    </div>
  );
}

function ShieldScene({ accent = 'Life cover', amount = '₹1 Crore', ratio = '99.5%', ratioLabel = 'Claim settlement', premium = '₹490/month', logo, logos }) {
  return (
    <div className="relative mx-auto h-[500px] w-full max-w-[520px]">
      <Backdrop />
      <motion.svg initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }} viewBox="0 0 200 230" className="absolute left-1/2 top-1/2 z-10 w-[250px] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_30px_40px_rgba(14,30,91,0.35)]">
        <defs>
          <linearGradient id="sh1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2643B4" /><stop offset="1" stopColor="#08123A" /></linearGradient>
          <linearGradient id="sh2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="1" stopColor="#A9B1C2" /></linearGradient>
        </defs>
        <path d="M100 6 L186 38 V108 C186 164 148 204 100 224 C52 204 14 164 14 108 V38 Z" fill="url(#sh2)" />
        <path d="M100 18 L174 46 V108 C174 156 141 191 100 210 C59 191 26 156 26 108 V46 Z" fill="url(#sh1)" />
        <motion.path d="M66 112 L91 137 L138 88" fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.9, delay: 0.6 }} />
      </motion.svg>
      <Float className="left-0 top-16" delay={0.1}>
        <div className="flex items-center gap-2.5">
          {logo ? <CompanyLogo id={logo} name={accent} size="md" /> : <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><TbShieldCheckFilled size={20} /></span>}
          <div><p className="text-[10px] text-slate-400">{accent}</p><p className="font-heading text-sm font-bold text-navy">{amount}</p></div>
        </div>
      </Float>
      <Float className="right-0 top-36" delay={0.3} slow>
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600"><TbRosetteDiscountCheckFilled size={20} /></span>
          <div><p className="text-[10px] text-slate-400">{ratioLabel}</p><p className="font-heading text-sm font-bold text-emerald-600">{ratio}</p></div>
        </div>
      </Float>
      <Float className="bottom-14 left-6" delay={0.5} slow>
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-rose-50 text-rose-500"><TbHeartbeat size={20} /></span>
          <div><p className="text-[10px] text-slate-400">Premium</p><p className="font-heading text-sm font-bold text-navy">{premium}</p></div>
        </div>
      </Float>
      <Float className="bottom-24 right-4" delay={0.7}>
        {logos?.length ? (
          <>
            <p className="mb-1.5 text-[10px] text-slate-400">{logos.length} partners</p>
            <div className="flex -space-x-2">
              {logos.slice(0, 4).map((id) => <CompanyLogo key={id} id={id} name={id} size="sm" className="ring-2 ring-white" />)}
            </div>
          </>
        ) : (
          <>
            <p className="text-[10px] text-slate-400">Claim support</p>
            <p className="font-heading text-sm font-bold text-navy">24×7 helpline</p>
          </>
        )}
      </Float>
    </div>
  );
}

function LoanScene({ amount = '₹5,00,000', rate = '10.49%', label = 'Personal Loan' }) {
  const P = parseInt(amount.replace(/\D/g, ''), 10) || 500000;
  const r = (parseFloat(rate) || 10.5) / 1200;
  const n = 60;
  const emi = Math.round((P * r * (1 + r) ** n) / ((1 + r) ** n - 1));
  return (
    <div className="relative mx-auto h-[480px] w-full max-w-[520px]">
      <Backdrop />
      <motion.div initial={{ opacity: 0, y: 30, rotate: -4 }} animate={{ opacity: 1, y: 0, rotate: -4 }} transition={{ duration: 0.7 }} className="absolute left-1/2 top-1/2 z-10 w-[300px] -translate-x-1/2 -translate-y-1/2">
        <div className="overflow-hidden rounded-3xl navy-gradient-bg p-6 text-white shadow-[0_40px_70px_-20px_rgba(14,30,91,0.6)]">
          <div className="flex items-center justify-between">
            <p className="text-xs text-white/60">{label}</p>
            <img src={infinity} alt="" className="w-10" />
          </div>
          <p className="mt-4 text-[11px] text-white/60">Approved amount</p>
          <p className="font-heading text-3xl font-extrabold silver-text">{amount}</p>
          <div className="mt-5 grid grid-cols-3 gap-2 text-[11px]">
            <div><p className="text-white/50">Rate</p><p className="font-bold">{rate}</p></div>
            <div><p className="text-white/50">Tenure</p><p className="font-bold">60 mo</p></div>
            <div><p className="text-white/50">EMI</p><p className="font-bold">₹{emi.toLocaleString('en-IN')}</p></div>
          </div>
          <div className="mt-5 h-1.5 rounded-full bg-white/10">
            <motion.div className="h-full rounded-full bg-gradient-to-r from-brand-400 to-emerald-400" initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1.4, delay: 0.5 }} />
          </div>
          <p className="mt-2 text-[10px] text-white/60">Disbursal in progress…</p>
        </div>
      </motion.div>
      <Float className="right-2 top-10" delay={0.2}>
        <div className="flex items-center gap-2">
          <TbCircleCheckFilled className="text-emerald-500" size={22} />
          <div><p className="font-heading text-sm font-bold text-navy">Approved!</p><p className="text-[10px] text-slate-400">in just 10 minutes</p></div>
        </div>
      </Float>
      <Float className="bottom-10 left-2" delay={0.5} slow>
        <p className="text-[10px] text-slate-400">Paperwork</p>
        <p className="font-heading text-sm font-bold text-navy">100% digital</p>
      </Float>
      <Float className="bottom-20 right-0" delay={0.7}>
        <div className="flex items-center gap-2"><TbClockHour4 className="text-brand-500" size={20} /><p className="text-xs font-semibold text-slate-700">Funds in 24 hrs</p></div>
      </Float>
    </div>
  );
}

export function BondsScene() {
  const bonds = [
    ['REC Limited', 'AAA', '7.52%', 'Dec 2033', 'rec'],
    ['Shriram Finance', 'AA+', '9.85%', 'Mar 2029', 'shriram'],
    ['Bajaj Finance', 'AAA', '8.15%', 'Jun 2029', 'bajaj-finance'],
  ];
  return (
    <div className="relative mx-auto h-[480px] w-full max-w-[520px]">
      <Backdrop />
      <div className="absolute left-1/2 top-1/2 z-10 w-[320px] -translate-x-1/2 -translate-y-1/2 space-y-3">
        {bonds.map(([n, r, y, m, logo], i) => (
          <motion.div
            key={n}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: i === 1 ? -18 : 0 }}
            transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
            className={`rounded-2xl border bg-white p-4 shadow-[0_20px_40px_-15px_rgba(14,30,91,0.3)] ${i === 1 ? 'border-brand-200 ring-4 ring-brand-500/10' : 'border-slate-100'}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <CompanyLogo id={logo} name={n} size="md" />
                <div>
                  <p className="text-sm font-bold text-navy">{n}</p>
                  <p className="text-[10px] text-slate-400">Matures {m}</p>
                </div>
              </div>
              <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">{r}</span>
            </div>
            <div className="mt-3 flex items-end justify-between">
              <div><p className="text-[10px] text-slate-400">Yield (YTM)</p><p className="font-heading text-xl font-extrabold text-brand-600">{y}</p></div>
              <span className="rounded-lg bg-brand-500 px-3 py-1.5 text-[11px] font-bold text-white">Invest</span>
            </div>
          </motion.div>
        ))}
      </div>
      <Float className="right-0 top-4" delay={0.8} slow>
        <p className="text-[10px] text-slate-400">Monthly interest</p>
        <p className="font-heading text-sm font-bold text-emerald-600">+ ₹8,210</p>
      </Float>
    </div>
  );
}

function InsightsScene() {
  return (
    <div className="relative mx-auto h-[480px] w-full max-w-[520px]">
      <Backdrop />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="absolute left-1/2 top-1/2 z-10 w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-slate-100 bg-white p-5 shadow-[0_40px_70px_-25px_rgba(14,30,91,0.45)]">
        <div className="flex items-center justify-between">
          <span className="rounded-md bg-emerald-600 px-2.5 py-1 text-[11px] font-black tracking-wide text-white">BUY</span>
          <span className="flex items-center gap-1 text-[10px] font-semibold text-slate-400"><TbStarFilled className="text-amber-400" /> High conviction</span>
        </div>
        <p className="mt-3 font-heading text-lg font-bold text-navy">Larsen & Toubro</p>
        <p className="text-[11px] text-slate-400">Capital goods · Long term (12 months)</p>
        <AreaChart id="ins" className="mt-3 h-20 w-full" />
        <div className="mt-3 grid grid-cols-3 gap-2 text-center">
          {[['CMP', '₹3,612'], ['Target', '₹4,250'], ['Upside', '17.7%']].map(([k, v], i) => (
            <div key={k} className={`rounded-xl p-2 ${i === 2 ? 'bg-emerald-50' : 'bg-slate-50'}`}>
              <p className="text-[10px] text-slate-400">{k}</p>
              <p className={`text-sm font-bold ${i === 2 ? 'text-emerald-600' : 'text-slate-800'}`}>{v}</p>
            </div>
          ))}
        </div>
      </motion.div>
      <Float className="left-0 top-10" delay={0.3}>
        <div className="flex items-center gap-2"><TbTrendingUp className="text-emerald-500" size={20} /><div><p className="text-[10px] text-slate-400">Calls hit rate</p><p className="font-heading text-sm font-bold text-navy">78% in 2025</p></div></div>
      </Float>
      <Float className="bottom-8 right-0" delay={0.6} slow>
        <div className="flex items-center gap-2"><TbBolt className="text-brand-500" size={20} /><p className="text-xs font-semibold text-slate-700">Live alerts on WhatsApp</p></div>
      </Float>
    </div>
  );
}

function MTFScene() {
  return (
    <div className="relative mx-auto h-[480px] w-full max-w-[520px]">
      <Backdrop />
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }} className="absolute left-1/2 top-1/2 z-10 w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-white p-6 shadow-[0_40px_70px_-25px_rgba(14,30,91,0.45)]">
        <p className="text-center text-xs font-semibold text-slate-500">Your buying power</p>
        <svg viewBox="0 0 200 110" className="mx-auto mt-2 w-56">
          <path d="M15 100 A85 85 0 0 1 185 100" fill="none" stroke="#EEF2FD" strokeWidth="16" strokeLinecap="round" />
          <motion.path d="M15 100 A85 85 0 0 1 185 100" fill="none" stroke="url(#mtfg)" strokeWidth="16" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 0.92 }} transition={{ duration: 1.4, delay: 0.3 }} />
          <defs><linearGradient id="mtfg"><stop offset="0" stopColor="#5F7CD9" /><stop offset="1" stopColor="#16A34A" /></linearGradient></defs>
          <text x="100" y="88" textAnchor="middle" className="fill-navy font-heading" fontSize="30" fontWeight="800">4x</text>
        </svg>
        <div className="mt-3 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-xl bg-slate-50 p-2.5"><p className="text-[10px] text-slate-400">You pay</p><p className="font-bold text-navy">₹25,000</p></div>
          <div className="rounded-xl bg-brand-50 p-2.5"><p className="text-[10px] text-brand-500">We fund</p><p className="font-bold text-brand-600">₹75,000</p></div>
        </div>
        <div className="mt-3 rounded-xl bg-navy p-3 text-center text-white">
          <p className="text-[10px] text-white/60">Total position</p>
          <p className="font-heading text-xl font-extrabold">₹1,00,000</p>
        </div>
      </motion.div>
      <Float className="left-0 top-12" delay={0.3}>
        <p className="text-[10px] text-slate-400">Interest from</p>
        <p className="font-heading text-sm font-bold text-navy">0.039% / day</p>
      </Float>
      <Float className="bottom-10 right-0" delay={0.6} slow>
        <p className="text-[10px] text-slate-400">Eligible stocks</p>
        <p className="font-heading text-sm font-bold text-navy">1,400+</p>
      </Float>
    </div>
  );
}

/* ---------- public API ---------- */
export default function HeroVisual({ type = 'trade', ...props }) {
  switch (type) {
    case 'mf':
      return (
        <PhoneScene
          screen={<MFScreen />}
          floats={
            <>
              <Float className="left-0 top-24" delay={0.2}>
                <div className="flex items-center gap-2"><TbCircleCheckFilled className="text-emerald-500" size={20} /><div><p className="text-xs font-bold text-navy">SIP of ₹5,000</p><p className="text-[10px] text-slate-400">auto-debited on 5th</p></div></div>
              </Float>
              <Float className="bottom-20 right-0" delay={0.5} slow>
                <p className="text-[10px] text-slate-400">Commission</p><p className="font-heading text-sm font-bold text-emerald-600">₹0 · Direct plans</p>
              </Float>
            </>
          }
        />
      );
    case 'ipo':
      return (
        <PhoneScene
          screen={<IPOScreen />}
          floats={
            <>
              <Float className="left-0 top-28" delay={0.2}><p className="text-[10px] text-slate-400">Bid placed</p><p className="font-heading text-sm font-bold text-navy">1 lot · ₹14,756</p></Float>
              <Float className="bottom-24 right-0" delay={0.5} slow><div className="flex items-center gap-2"><TbBolt className="text-brand-500" /><p className="text-xs font-semibold text-slate-700">UPI mandate in 30 sec</p></div></Float>
            </>
          }
        />
      );
    case 'demat':
      return (
        <PhoneScene
          screen={<DematScreen />}
          floats={
            <>
              <Float className="left-0 top-24" delay={0.2}><p className="text-[10px] text-slate-400">Account opening</p><p className="font-heading text-sm font-bold text-emerald-600">₹0 · Free</p></Float>
              <Float className="bottom-24 right-0" delay={0.5} slow><div className="flex items-center gap-2"><TbClockHour4 className="text-brand-500" /><p className="text-xs font-semibold text-slate-700">Ready in 10 minutes</p></div></Float>
            </>
          }
        />
      );
    case 'shield':
      return <ShieldScene {...props} />;
    case 'loan':
      return <LoanScene {...props} />;
    case 'bonds':
      return <BondsScene />;
    case 'insights':
      return <InsightsScene />;
    case 'mtf':
      return <MTFScene />;
    case 'trade':
    default:
      return (
        <PhoneScene
          screen={<TradeScreen {...props} />}
          floats={
            <>
              <Float className="left-0 top-28" delay={0.2}>
                <div className="flex items-center gap-2"><TbCircleCheckFilled className="text-emerald-500" size={20} /><div><p className="text-xs font-bold text-navy">Order executed</p><p className="text-[10px] text-slate-400">50 qty @ ₹2,945.60</p></div></div>
              </Float>
              <Float className="bottom-24 right-0" delay={0.5} slow>
                <p className="text-[10px] text-slate-400">Brokerage</p><p className="font-heading text-sm font-bold text-navy">₹20 <span className="text-xs font-medium text-slate-400">/order</span></p>
              </Float>
            </>
          }
        />
      );
  }
}

export { TradeScreen, MFScreen };
