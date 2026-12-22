import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiChevronLeft, FiChevronRight, FiMaximize2 } from 'react-icons/fi';
import { Container, Breadcrumbs, CTABanner } from '../components/ui/Blocks';
import { fade, stagger } from '../components/ui/motion';
import { useContent } from '../services/content';
import { galleryDefaults } from '../data/gallery';

export default function Gallery() {
  const photos = useContent('gallery.photos', galleryDefaults);
  const [cat, setCat] = useState('All');
  const [open, setOpen] = useState(null);
  const cats = ['All', ...new Set(photos.map((p) => p.cat).filter(Boolean))];
  const list = photos.filter((p) => cat === 'All' || p.cat === cat);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((i) => (i + 1) % list.length);
      if (e.key === 'ArrowLeft') setOpen((i) => (i - 1 + list.length) % list.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, list.length]);

  return (
    <>
      <section className="relative overflow-hidden navy-gradient-bg pb-14 pt-6 text-white">
        <Container>
          <div className="[&_a]:text-white/60 [&_span]:text-white/80"><Breadcrumbs trail={[{ label: 'Gallery' }]} /></div>
          <motion.div initial="hidden" animate="visible" variants={stagger} className="mx-auto mt-10 max-w-2xl text-center">
            <motion.p variants={fade} className="text-xs font-bold uppercase tracking-[0.2em] text-silver">Gallery</motion.p>
            <motion.h1 variants={fade} className="mt-3 font-heading text-4xl font-extrabold sm:text-5xl">Moments at <span className="silver-text">Guardian</span></motion.h1>
            <motion.p variants={fade} className="mt-4 text-white/70">Investor meets, workshops, client celebrations and life at our offices.</motion.p>
          </motion.div>
        </Container>
      </section>

      <Container className="py-12">
        <div className="mb-8 flex justify-center gap-2 overflow-x-auto scrollbar-hide">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`relative whitespace-nowrap rounded-full px-5 py-2 text-sm font-semibold ${cat === c ? 'text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-brand-300'}`}>
              {cat === c && <motion.span layoutId="gal-tab" className="absolute inset-0 rounded-full bg-brand-500" />}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="columns-1 gap-4 sm:columns-2 lg:columns-3">
          <AnimatePresence>
            {list.map((p, i) => (
              <motion.button
                layout
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onClick={() => setOpen(i)}
                className="group relative mb-4 block w-full overflow-hidden rounded-2xl bg-slate-200 text-left break-inside-avoid"
              >
                <img src={p.src} alt={p.title} loading="lazy" className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${p.tall ? 'h-[420px]' : 'h-[260px]'}`} />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy/20 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100" />
                <div className="absolute bottom-0 left-0 right-0 translate-y-2 p-5 transition-transform duration-300 group-hover:translate-y-0">
                  <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur">{p.cat}</span>
                  <p className="mt-2 font-heading text-lg font-bold text-white">{p.title}</p>
                </div>
                <span className="absolute right-4 top-4 flex h-9 w-9 scale-75 items-center justify-center rounded-full bg-white/90 text-navy opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100"><FiMaximize2 /></span>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
        <p className="mt-6 text-center text-[11px] text-slate-400">Manage these photos from the admin panel.</p>
      </Container>

      <AnimatePresence>
        {open !== null && list[open] && (
          <motion.div className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-deep/95 p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <button className="absolute right-5 top-5 rounded-full bg-white/10 p-2.5 text-white hover:bg-white/20" aria-label="Close"><FiX size={22} /></button>
            <button onClick={(e) => { e.stopPropagation(); setOpen((open - 1 + list.length) % list.length); }} className="absolute left-3 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:left-8" aria-label="Previous"><FiChevronLeft size={24} /></button>
            <motion.figure key={open} initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <img src={list[open].src} alt={list[open].title} className="max-h-[78vh] w-auto rounded-xl object-contain" />
              <figcaption className="mt-3 text-center text-white">{list[open].title} <span className="text-white/50">· {list[open].cat}</span></figcaption>
            </motion.figure>
            <button onClick={(e) => { e.stopPropagation(); setOpen((open + 1) % list.length); }} className="absolute right-3 rounded-full bg-white/10 p-3 text-white hover:bg-white/20 sm:right-8" aria-label="Next"><FiChevronRight size={24} /></button>
          </motion.div>
        )}
      </AnimatePresence>
      <CTABanner />
    </>
  );
}
