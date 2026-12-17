import { Link } from 'react-router-dom';
import infinityDark from '../assets/brand/infinity-dark.png';
import infinityLight from '../assets/brand/infinity.png';

/**
 * Horizontal lock-up of the Guardian Enterprises logo for headers.
 * variant="dark"  → navy mark + navy lettering (white backgrounds)
 * variant="light" → silver mark + white lettering (navy backgrounds)
 */
export default function BrandLogo({ variant = 'dark', className = '', to = '/' }) {
  const dark = variant === 'dark';
  return (
    <Link to={to} className={`flex items-center gap-2.5 shrink-0 group ${className}`} aria-label="Guardian Enterprises home">
      <img
        src={dark ? infinityDark : infinityLight}
        alt=""
        className="h-7 sm:h-8 w-auto transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-105"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`font-brand font-extrabold tracking-[0.02em] text-[19px] sm:text-[22px] ${dark ? 'text-navy' : 'text-white'}`}
        >
          GUARDIAN
        </span>
        <span className={`flex items-center gap-1 mt-[3px] ${dark ? 'text-navy' : 'text-silver'}`}>
          <span className={`h-px w-2.5 ${dark ? 'bg-navy' : 'bg-silver'}`} />
          <span className="font-brand font-semibold text-[7.5px] sm:text-[8.5px] tracking-[0.32em]">ENTERPRISES</span>
          <span className={`h-px w-2.5 ${dark ? 'bg-navy' : 'bg-silver'}`} />
        </span>
      </span>
    </Link>
  );
}
