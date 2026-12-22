import { FiUser } from 'react-icons/fi';
import { cleanMobile } from '../services/leads';

const box = 'flex overflow-hidden rounded-md border border-slate-300 bg-white focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-500/10';

/** Name first, then mobile number. Used by every hero and by the common form page. */
export default function LeadFields({ name, setName, mobile, setMobile, className = '' }) {
  return (
    <div className={className}>
      <div className={box}>
        <span className="flex items-center border-r border-slate-200 bg-slate-50 px-3 text-slate-500"><FiUser /></span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value.slice(0, 60))}
          type="text"
          autoComplete="name"
          aria-label="Your name"
          placeholder="Enter your name"
          className="w-full min-w-0 px-3 py-3 text-sm outline-none sm:text-base"
        />
      </div>
      <div className={box}>
        <span className="flex items-center border-r border-slate-200 bg-slate-50 px-3 text-sm font-medium text-slate-500">+91</span>
        <input
          value={mobile}
          onChange={(e) => setMobile(cleanMobile(e.target.value))}
          type="tel"
          inputMode="numeric"
          autoComplete="tel-national"
          aria-label="Mobile number"
          placeholder="Enter mobile number"
          className="w-full min-w-0 px-3 py-3 text-sm outline-none sm:text-base"
        />
      </div>
    </div>
  );
}
