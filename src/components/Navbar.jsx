import { useState, useEffect, useRef, useMemo, useLayoutEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { FiSearch, FiMenu, FiX, FiChevronDown, FiChevronRight, FiArrowRight } from 'react-icons/fi';
import BrandLogo from './BrandLogo';
import CompanyLogo from './CompanyLogo';
import { mainMenu, tradeInvest, products } from '../data/nav';
import { searchIndex } from '../data/search';

const panelAnim = {
  initial: { opacity: 0, y: 10, scale: 0.98 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: 6, scale: 0.98, transition: { duration: 0.15 } },
};

/* ───── Keeps a dropdown inside the viewport as it grows ───── */
function EdgeAware({ children }) {
  const ref = useRef();
  const dxRef = useRef(0);
  const [dx, setDx] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    const measure = () => {
      const r = el.getBoundingClientRect();
      const naturalRight = r.right - dxRef.current;
      const naturalLeft = r.left - dxRef.current;
      let next = Math.min(0, window.innerWidth - 16 - naturalRight);
      if (naturalLeft + next < 16) next = 16 - naturalLeft;
      dxRef.current = next;
      setDx(next);
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} style={{ transform: `translateX(${dx}px)`, transition: 'transform 0.2s ease' }}>
      {children}
    </div>
  );
}

/* ───── One row inside a dropdown: icon tile + title + desc + sliding arrow ───── */
function MenuRow({ item, onClick, active, hasChildren, onHover, compact }) {
  const Icon = item.icon;
  return (
    <Link
      to={item.to}
      onClick={onClick}
      onMouseEnter={onHover}
      className={`group/row relative flex items-center gap-3 rounded-xl px-3 ${compact ? 'py-2' : 'py-2.5'} transition-colors duration-200 ${
        active ? 'bg-brand-50' : 'hover:bg-brand-50'
      }`}
    >
      {Icon && (
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[19px] transition-all duration-300 ${
            active
              ? 'bg-brand-500 text-white shadow-md shadow-brand-500/30'
              : 'bg-slate-100 text-navy group-hover/row:bg-brand-500 group-hover/row:text-white group-hover/row:shadow-md group-hover/row:shadow-brand-500/30'
          }`}
        >
          <Icon />
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span
          className={`block text-[14px] font-semibold leading-tight transition-colors ${
            active ? 'text-brand-600' : 'text-slate-800 group-hover/row:text-brand-600'
          }`}
        >
          {item.label}
        </span>
        {item.desc && !compact && <span className="mt-0.5 block text-[12px] leading-snug text-slate-500">{item.desc}</span>}
      </span>
      {hasChildren ? (
        <FiChevronRight className={`shrink-0 transition-all ${active ? 'translate-x-0.5 text-brand-500' : 'text-slate-400'}`} />
      ) : (
        <FiArrowRight className="shrink-0 -translate-x-2 text-brand-500 opacity-0 transition-all duration-300 group-hover/row:translate-x-0 group-hover/row:opacity-100" />
      )}
    </Link>
  );
}

/* ───── Trade & Invest mega menu ───── */
function MegaPanel({ close }) {
  return (
    <div className="flex w-[920px] gap-2 p-3">
      {tradeInvest.columns.map((col) => (
        <div key={col.heading} className="flex-1">
          <p className="px-3 pb-2 pt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">{col.heading}</p>
          <div className={col.items.length > 5 ? 'grid grid-cols-1 gap-0.5' : 'space-y-0.5'}>
            {col.items.map((it) => (
              <MenuRow key={it.label} item={it} onClick={close} />
            ))}
          </div>
        </div>
      ))}
      <div className="w-56 shrink-0 overflow-hidden rounded-xl navy-gradient-bg p-5 text-white relative">
        <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-500/30 blur-2xl" />
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-silver">Get started</p>
        <p className="mt-2 font-heading text-lg font-bold leading-snug">{tradeInvest.promo.title}</p>
        <p className="mt-2 text-xs text-white/70">{tradeInvest.promo.desc}</p>
        <div className="mt-5 space-y-2 text-xs text-white/80">
          {['₹0 AMC for first year', '₹20 flat per order', 'Free research calls'].map((t) => (
            <p key={t} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> {t}
            </p>
          ))}
        </div>
        <Link
          to={tradeInvest.promo.to}
          onClick={close}
          className="btn-shine mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-white px-3 py-2.5 text-sm font-semibold text-navy transition hover:bg-silver-light"
        >
          {tradeInvest.promo.cta} <FiArrowRight />
        </Link>
      </div>
    </div>
  );
}

/* ───── Products cascading menu (up to 3 levels) ───── */
function CascadePanel({ close }) {
  const [l1, setL1] = useState(null);
  const [l2, setL2] = useState(null);
  const level1 = products;
  const level2 = l1 !== null ? level1[l1].children : null;
  const level3 = level2 && l2 !== null ? level2[l2]?.children : null;

  return (
    <div className="flex p-3" onMouseLeave={() => { setL1(null); setL2(null); }}>
      <div className="w-[300px] space-y-0.5">
        {level1.map((it, i) => (
          <MenuRow
            key={it.label}
            item={it}
            onClick={close}
            active={l1 === i && !!it.children}
            hasChildren={!!it.children}
            onHover={() => { setL1(it.children ? i : null); setL2(null); }}
          />
        ))}
      </div>
      <AnimatePresence>
        {level2 && (
          <motion.div
            key={`l2-${l1}`}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.18 }}
            className="ml-2 w-[250px] space-y-0.5 border-l border-slate-100 pl-2"
          >
            <p className="px-3 pb-1 pt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">{level1[l1].label}</p>
            {level2.map((it, j) => (
              <MenuRow
                key={it.label}
                item={it}
                compact
                onClick={close}
                active={l2 === j && !!it.children}
                hasChildren={!!it.children}
                onHover={() => setL2(it.children ? j : null)}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {level3 && (
          <motion.div
            key={`l3-${l1}-${l2}`}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.18 }}
            className="ml-2 w-[260px] border-l border-slate-100 pl-2"
          >
            <p className="px-3 pb-1 pt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400">Our partners</p>
            {level3.map((it) => (
              <Link
                key={it.label}
                to={it.to}
                onClick={close}
                className="group/p flex items-center gap-2.5 rounded-lg px-2.5 py-[6px] text-[13.5px] font-medium text-slate-700 transition-colors hover:bg-brand-50 hover:text-brand-600"
              >
                {it.logo && <CompanyLogo id={it.logo} name={it.label} size="sm" className="!h-7 !w-7 !rounded-md !p-0.5" />}
                <span className="flex-1">{it.label}</span>
                <FiArrowRight className="-translate-x-2 text-brand-500 opacity-0 transition-all duration-300 group-hover/p:translate-x-0 group-hover/p:opacity-100" />
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ListPanel({ items, close }) {
  return (
    <div className="w-[300px] space-y-0.5 p-3">
      {items.map((it) => (
        <MenuRow key={it.label} item={it} onClick={close} />
      ))}
    </div>
  );
}

/* ───── Search with live results ───── */
function SearchBox({ className = '', onDone }) {
  const [q, setQ] = useState('');
  const [focus, setFocus] = useState(false);
  const navigate = useNavigate();
  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return searchIndex.slice(0, 6);
    return searchIndex.filter((r) => (r.label + ' ' + r.group).toLowerCase().includes(s)).slice(0, 8);
  }, [q]);

  const go = (to) => {
    setQ('');
    setFocus(false);
    navigate(to);
    onDone?.();
  };

  return (
    <div className={`relative ${className}`}>
      <FiSearch className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-lg text-slate-500" />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        onFocus={() => setFocus(true)}
        onBlur={() => setTimeout(() => setFocus(false), 150)}
        onKeyDown={(e) => e.key === 'Enter' && results[0] && go(results[0].to)}
        type="text"
        placeholder="Search"
        className="w-full rounded-md border border-slate-300 bg-white py-2.5 pl-11 pr-4 text-sm text-slate-800 placeholder-slate-400 transition-all focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/10"
      />
      <AnimatePresence>
        {focus && results.length > 0 && (
          <motion.div
            {...panelAnim}
            className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-slate-100 bg-white p-1.5 shadow-2xl shadow-navy/10"
          >
            {!q && <p className="px-3 pb-1 pt-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">Popular</p>}
            {results.map((r) => (
              <button
                key={r.to + r.label}
                onMouseDown={() => go(r.to)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-brand-50 hover:text-brand-600"
              >
                <span className="font-medium">{r.label}</span>
                <span className="text-[11px] text-slate-400">{r.group}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SearchToggle() {
  const [open, setOpen] = useState(false);
  const ref = useRef();
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => ref.current?.querySelector('input')?.focus(), 50);
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDown);
    return () => { clearTimeout(t); document.removeEventListener('mousedown', onDown); };
  }, [open]);
  return (
    <div ref={ref} className="relative 2xl:hidden">
      <button
        onClick={() => setOpen(!open)}
        aria-label="Search"
        className={`flex h-11 w-11 items-center justify-center rounded-md border transition-colors ${open ? 'border-brand-500 text-brand-500' : 'border-slate-300 text-slate-600 hover:border-brand-500 hover:text-brand-500'}`}
      >
        <FiSearch size={19} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div {...panelAnim} className="absolute right-0 top-full z-50 mt-3 w-80 rounded-xl border border-slate-100 bg-white p-2 shadow-2xl shadow-navy/15">
            <SearchBox onDone={() => setOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ───── Mobile accordion (recursive) ───── */
function MobileTree({ items, depth = 0, close }) {
  const [open, setOpen] = useState(null);
  return (
    <div className={depth ? 'border-l border-slate-200 ml-4 pl-2' : ''}>
      {items.map((it, i) => {
        const Icon = it.icon;
        const hasKids = it.children?.length;
        return (
          <div key={it.label}>
            <div className="flex items-center">
              {it.to ? (
                <Link to={it.to} onClick={close} className="flex flex-1 items-center gap-3 py-2.5 text-[14px] font-medium text-slate-700">
                  {Icon && <Icon className="text-lg text-brand-500" />}
                  {it.label}
                </Link>
              ) : (
                <button onClick={() => setOpen(open === i ? null : i)} className="flex-1 py-2.5 text-left text-[14px] font-semibold text-navy">
                  {it.label}
                </button>
              )}
              {hasKids && (
                <button onClick={() => setOpen(open === i ? null : i)} className="p-2 text-slate-500" aria-label={`Expand ${it.label}`}>
                  <FiChevronDown className={`transition-transform duration-300 ${open === i ? 'rotate-180 text-brand-500' : ''}`} />
                </button>
              )}
            </div>
            <AnimatePresence initial={false}>
              {hasKids && open === i && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  <MobileTree items={it.children} depth={depth + 1} close={close} />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

const mobileSections = [
  { label: 'Trade & Invest', children: tradeInvest.columns.flatMap((c) => c.items) },
  { label: 'Products', children: products },
  ...mainMenu.filter((m) => m.type === 'list').map((m) => ({ label: m.label, children: m.items })),
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openKey, setOpenKey] = useState(null);
  const [hoverKey, setHoverKey] = useState(null);
  const closeTimer = useRef();
  const location = useLocation();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // close everything on route change
  const [lastPath, setLastPath] = useState(location.pathname);
  if (lastPath !== location.pathname) {
    setLastPath(location.pathname);
    setOpenKey(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
  }, [mobileOpen]);

  const enter = (key, hasPanel) => {
    clearTimeout(closeTimer.current);
    setHoverKey(key);
    setOpenKey(hasPanel ? key : null);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => {
      setOpenKey(null);
      setHoverKey(null);
    }, 140);
  };
  const close = () => setOpenKey(null);

  const isActive = (m) => {
    const p = location.pathname;
    if (m.key === 'trade') return p.startsWith('/trade');
    if (m.key === 'products') return p.startsWith('/products');
    if (m.key === 'news') return p.startsWith('/news');
    if (m.key === 'about') return p.startsWith('/about');
    if (m.key === 'learn') return p.startsWith('/blog') || p.startsWith('/calculators');
    if (m.key === 'products' && p.startsWith('/mutual-funds')) return true;
    return m.to && p.startsWith(m.to);
  };

  return (
    <header className="sticky top-0 z-50">
      <div
        className={`relative border-b transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? 'border-transparent bg-white/85 shadow-[0_8px_30px_-12px_rgba(14,30,91,0.25)] backdrop-blur-xl'
            : 'border-slate-200 bg-white'
        }`}
      >
        <div
          className={`mx-auto flex max-w-[1320px] items-center gap-4 px-4 transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:px-6 lg:px-8 ${
            scrolled ? 'h-[60px] lg:h-[64px]' : 'h-[68px] lg:h-[76px]'
          }`}
        >
          <div className={`shrink-0 origin-left transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${scrolled ? 'scale-[0.9]' : ''}`}>
            <BrandLogo />
          </div>

          {/* Desktop menu */}
          <nav className="ml-4 hidden h-full items-stretch xl:flex 2xl:ml-6" onMouseLeave={leave}>
            {mainMenu.map((m) => {
              const hasPanel = m.type !== 'link';
              const active = isActive(m);
              const lit = hoverKey === m.key || openKey === m.key;
              const Tag = hasPanel ? 'button' : NavLink;
              const tagProps = hasPanel ? { type: 'button', onClick: () => setOpenKey(openKey === m.key ? null : m.key) } : { to: m.to };
              return (
                <div key={m.key} className="relative flex items-center" onMouseEnter={() => enter(m.key, hasPanel)}>
                  <Tag
                    {...tagProps}
                    className={`relative flex h-full items-center gap-1 whitespace-nowrap px-2 text-[14.5px] font-medium transition-colors duration-200 2xl:px-3.5 2xl:text-[15px] ${
                      lit || active ? 'text-brand-500' : 'text-slate-800'
                    }`}
                  >
                    {m.label}
                    {hasPanel && (
                      <FiChevronDown className={`text-[17px] transition-transform duration-300 ${openKey === m.key ? 'rotate-180' : ''}`} />
                    )}
                    {(hoverKey === m.key || (active && !hoverKey)) && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-2 right-2 h-[3px] rounded-t-full bg-brand-500 2xl:left-3.5 2xl:right-3.5"
                        transition={{ type: 'spring', stiffness: 500, damping: 38 }}
                      />
                    )}
                  </Tag>

                  <AnimatePresence>
                    {openKey === m.key && hasPanel && (
                      <motion.div
                        {...panelAnim}
                        className={`absolute top-full z-50 pt-1 ${m.type === 'mega' ? '-left-24' : 'left-0'}`}
                        onMouseEnter={() => clearTimeout(closeTimer.current)}
                      >
                        <span className={`absolute top-[-2px] h-3 w-3 rotate-45 border-l border-t border-slate-100 bg-white ${m.type === 'mega' ? 'left-36' : 'left-8'}`} />
                        <EdgeAware>
                          <div className="relative rounded-2xl border border-slate-100 bg-white shadow-[0_24px_60px_-12px_rgba(14,30,91,0.25)]">
                            {m.type === 'mega' && <MegaPanel close={close} />}
                            {m.type === 'cascade' && <CascadePanel close={close} />}
                            {m.type === 'list' && <ListPanel items={m.items} close={close} />}
                          </div>
                        </EdgeAware>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          <div className="ml-auto hidden items-center gap-2.5 xl:flex 2xl:gap-3">
            <SearchBox className="hidden w-64 2xl:block" />
            <SearchToggle />
            <Link
              to="/open-account"
              className="btn-shine whitespace-nowrap rounded-md bg-brand-500 px-4 py-2.5 text-[15px] font-semibold text-white shadow-sm xl:px-5 transition-all duration-200 hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/30"
            >
              Open Demat Account
            </Link>
          </div>

          <button
            className="ml-auto p-2 text-navy xl:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <FiMenu size={24} />
          </button>
        </div>
        {/* scroll progress */}
        <motion.span
          style={{ scaleX: progress }}
          className={`absolute bottom-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-brand-400 via-brand-500 to-navy transition-opacity duration-300 ${scrolled ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-navy-deep/50 backdrop-blur-sm xl:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              className="fixed bottom-0 right-0 top-0 z-50 flex w-[88%] max-w-sm flex-col bg-white shadow-2xl xl:hidden"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            >
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                <BrandLogo />
                <button onClick={() => setMobileOpen(false)} className="p-2 text-slate-600" aria-label="Close menu">
                  <FiX size={22} />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto px-4 py-3">
                <SearchBox className="mb-3" onDone={() => setMobileOpen(false)} />
                <MobileTree items={mobileSections} close={() => setMobileOpen(false)} />
                <Link to="/pricing" className="block py-2.5 text-[14px] font-medium text-slate-700">Pricing</Link>
                <Link to="/gallery" className="block py-2.5 text-[14px] font-medium text-slate-700">Gallery</Link>
              </div>
              <div className="border-t border-slate-100 p-4">
                <Link to="/open-account" className="block rounded-md bg-brand-500 py-3 text-center text-sm font-semibold text-white">
                  Open Demat Account
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
