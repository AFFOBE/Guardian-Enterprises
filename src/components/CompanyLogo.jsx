import { useState } from 'react';
import { getLogo } from '../data/logos';

const sizes = {
  sm: 'h-8 w-8 rounded-lg p-1',
  md: 'h-11 w-11 rounded-xl p-1.5',
  lg: 'h-14 w-14 rounded-2xl p-2',
  xl: 'h-20 w-20 rounded-2xl p-2.5',
  wide: 'h-12 w-28 rounded-xl px-3 py-2',
};

/** Company logo in a white tile. Falls back to coloured initials when no logo file exists. */
export default function CompanyLogo({ id, name = '', color = '#0E1E5B', size = 'md', className = '' }) {
  const src = getLogo(id);
  const [wide, setWide] = useState(false);
  const box = `${sizes[size]} ${wide ? '!w-auto aspect-[2/1]' : ''} flex shrink-0 items-center justify-center overflow-hidden border border-slate-100 bg-white shadow-sm ${className}`;
  if (src) {
    return (
      <span className={box}>
        <img
          src={src}
          alt={`${name} logo`}
          loading="lazy"
          onLoad={(e) => setWide(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight > 1.8)}
          className="h-full w-full object-contain"
        />
      </span>
    );
  }
  const initials = name.replace(/([a-z])([A-Z])/g, '$1 $2').split(/\s+/).filter((w) => /^[A-Za-z]/.test(w)).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
  return (
    <span className={`${box} !border-0 font-heading text-[11px] font-black text-white`} style={{ background: color }} aria-label={name}>
      {initials}
    </span>
  );
}
