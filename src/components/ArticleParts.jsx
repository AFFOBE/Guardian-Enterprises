import { TbChartPie, TbChartCandle, TbShieldCheck, TbReceiptTax, TbWallet, TbRocket, TbTrendingUp, TbBuildingSkyscraper, TbNews } from 'react-icons/tb';
import infinity from '../assets/brand/infinity.png';

const themes = {
  'Mutual Funds': ['from-[#2643B4] to-[#0E1E5B]', TbChartPie],
  Stocks: ['from-[#0F766E] to-[#0E1E5B]', TbChartCandle],
  Insurance: ['from-[#7C3AED] to-[#0E1E5B]', TbShieldCheck],
  'Tax Planning': ['from-[#B45309] to-[#0E1E5B]', TbReceiptTax],
  'Personal Finance': ['from-[#0369A1] to-[#08123A]', TbWallet],
  IPO: ['from-[#BE123C] to-[#0E1E5B]', TbRocket],
  markets: ['from-[#047857] to-[#0E1E5B]', TbTrendingUp],
  ipo: ['from-[#BE123C] to-[#0E1E5B]', TbRocket],
  'mutual-funds': ['from-[#2643B4] to-[#0E1E5B]', TbChartPie],
  economy: ['from-[#B45309] to-[#0E1E5B]', TbBuildingSkyscraper],
  corporate: ['from-[#475569] to-[#0E1E5B]', TbNews],
};

/** Branded cover art generated in code (no stock photos needed). */
export function Cover({ cat, label, className = '', big }) {
  const [grad, Icon] = themes[cat] || themes['Mutual Funds'];
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${grad} ${className}`}>
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:18px_18px]" />
      <img src={infinity} alt="" className={`absolute -bottom-6 -right-6 opacity-20 transition-transform duration-700 group-hover:scale-110 ${big ? 'w-72' : 'w-40'}`} />
      <Icon className={`absolute left-5 top-5 text-white/90 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${big ? 'text-6xl' : 'text-4xl'}`} />
      {label && <span className="absolute bottom-4 left-5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur">{label}</span>}
    </div>
  );
}

export function ArticleBody({ body }) {
  return (
    <div className="space-y-4 text-[16px] leading-relaxed text-slate-700">
      {body.map((b, i) => {
        if (b.h) return <h2 key={i} id={`s${i}`} className="scroll-mt-28 pt-4 font-heading text-xl font-bold text-navy sm:text-2xl">{b.h}</h2>;
        if (b.ul) return <ul key={i} className="space-y-2 pl-1">{b.ul.map((t) => <li key={t} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />{t}</li>)}</ul>;
        if (b.quote) return <blockquote key={i} className="rounded-r-2xl border-l-4 border-brand-500 bg-brand-50 px-5 py-4 font-heading text-lg font-semibold text-navy">“{b.quote}”</blockquote>;
        return <p key={i}>{b.p}</p>;
      })}
    </div>
  );
}
