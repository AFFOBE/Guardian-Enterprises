import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiClock, FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import { Container, Breadcrumbs, CTABanner } from '../components/ui/Blocks';
import { leadUrl } from '../services/leads';
import { fade, stagger } from '../components/ui/motion';
import { blogs, blogCategories, getBlog, blogSlug } from '../data/content';
import { Cover, ArticleBody } from '../components/ArticleParts';
import infinityDark from '../assets/brand/infinity-dark.png';

function BlogCard({ b, big }) {
  return (
    <motion.div variants={fade} whileHover={{ y: -6 }} className={big ? 'md:col-span-2' : ''}>
      <Link to={`/blog/${b.slug}`} className={`group flex h-full overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-xl hover:shadow-navy/10 ${big ? 'flex-col md:flex-row' : 'flex-col'}`}>
        <Cover cat={b.cat} label={b.cat} className={big ? 'h-52 md:h-auto md:w-1/2' : 'h-44'} big={big} />
        <div className={`flex flex-1 flex-col p-6 ${big ? 'md:justify-center' : ''}`}>
          <p className="text-xs text-slate-400">{b.date} · {b.read} read</p>
          <h3 className={`mt-2 font-heading font-bold leading-snug text-navy transition-colors group-hover:text-brand-600 ${big ? 'text-2xl' : 'text-lg'}`}>{b.title}</h3>
          <p className="mt-2 flex-1 text-sm text-slate-500">{b.excerpt}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-500">Read article <FiArrowRight className="transition-transform group-hover:translate-x-1" /></span>
        </div>
      </Link>
    </motion.div>
  );
}

export function BlogHub() {
  const { category } = useParams();
  const cat = blogCategories.find((c) => blogSlug(c) === category);
  if (category && !cat) return <Navigate to="/blog" replace />;
  const list = cat ? blogs.filter((b) => b.cat === cat) : blogs;
  const featured = !cat ? blogs.filter((b) => b.featured).slice(0, 3) : [];
  const rest = cat ? list : list.filter((b) => !featured.includes(b));

  return (
    <>
      <section className="relative overflow-hidden navy-gradient-bg pb-14 pt-5 text-white">
        <Container>
          <div className="[&_a]:text-white/60 [&_span]:text-white/80"><Breadcrumbs trail={[{ label: 'Blog', to: '/blog' }, ...(cat ? [{ label: cat }] : [])]} /></div>
          <motion.div initial="hidden" animate="visible" variants={stagger} className="mt-10 max-w-2xl">
            <motion.p variants={fade} className="text-xs font-bold uppercase tracking-[0.2em] text-silver">Guardian Learn</motion.p>
            <motion.h1 variants={fade} className="mt-3 font-heading text-4xl font-extrabold sm:text-5xl">{cat ? cat : <>Learn to grow <span className="silver-text">your money</span></>}</motion.h1>
            <motion.p variants={fade} className="mt-4 text-white/70">Simple, practical guides on mutual funds, stocks, insurance, tax and personal finance.</motion.p>
          </motion.div>
          <div className="mt-8 flex gap-2 overflow-x-auto scrollbar-hide">
            <Link to="/blog" className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${!cat ? 'bg-white text-navy' : 'bg-white/10 text-white hover:bg-white/20'}`}>All</Link>
            {blogCategories.map((c) => (
              <Link key={c} to={`/blog/category/${blogSlug(c)}`} className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${cat === c ? 'bg-white text-navy' : 'bg-white/10 text-white hover:bg-white/20'}`}>{c}</Link>
            ))}
          </div>
        </Container>
      </section>

      <Container className="py-12">
        {featured.length > 0 && (
          <>
            <h2 className="mb-5 font-heading text-xl font-bold text-navy">Featured</h2>
            <motion.div initial="hidden" animate="visible" variants={stagger} className="mb-12 grid gap-5 md:grid-cols-2">
              {featured.map((b, i) => <BlogCard key={b.slug} b={b} big={i === 0} />)}
            </motion.div>
            <h2 className="mb-5 font-heading text-xl font-bold text-navy">Latest articles</h2>
          </>
        )}
        <motion.div initial="hidden" animate="visible" variants={stagger} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((b) => <BlogCard key={b.slug} b={b} />)}
        </motion.div>
        <p className="mt-10 text-center text-[11px] text-slate-400">Articles are for education only and not investment advice.</p>
      </Container>
      <CTABanner title="Ready to put this into practice?" sub="Open a free account and start investing with expert support." />
    </>
  );
}

export function BlogPost() {
  const { slug } = useParams();
  const b = getBlog(slug);
  if (!b) return <Navigate to="/blog" replace />;
  const toc = b.body.map((x, i) => (x.h ? { id: `s${i}`, h: x.h } : null)).filter(Boolean);
  const related = blogs.filter((x) => x.slug !== slug && x.cat === b.cat).concat(blogs.filter((x) => x.cat !== b.cat)).slice(0, 3);

  return (
    <>
      <section className="bg-gradient-to-b from-[#F3F6FE] to-white pb-6 pt-5">
        <Container className="max-w-5xl">
          <Breadcrumbs trail={[{ label: 'Blog', to: '/blog' }, { label: b.cat, to: `/blog/category/${blogSlug(b.cat)}` }, { label: 'Article' }]} />
          <motion.div initial="hidden" animate="visible" variants={stagger} className="mt-6 max-w-3xl">
            <motion.span variants={fade} className="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600">{b.cat}</motion.span>
            <motion.h1 variants={fade} className="mt-3 font-heading text-3xl font-extrabold leading-tight text-navy sm:text-[42px]">{b.title}</motion.h1>
            <motion.p variants={fade} className="mt-3 text-lg text-slate-500">{b.excerpt}</motion.p>
            <motion.div variants={fade} className="mt-5 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-sm"><img src={infinityDark} alt="" className="w-6" /></span>
              <div className="text-sm"><p className="font-semibold text-navy">Guardian Research Team</p><p className="flex items-center gap-1.5 text-slate-400"><FiClock /> {b.date} · {b.read} read</p></div>
            </motion.div>
          </motion.div>
        </Container>
      </section>
      <Container className="max-w-5xl pb-14">
        <Cover cat={b.cat} className="group h-56 rounded-3xl sm:h-80" big />
        <div className="mt-10 grid gap-10 lg:grid-cols-4">
          <aside className="hidden lg:block">
            {toc.length > 0 && (
              <div className="sticky top-24">
                <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">In this article</p>
                <nav className="space-y-1 border-l border-slate-200">
                  {toc.map((t) => <a key={t.id} href={`#${t.id}`} className="-ml-px block border-l-2 border-transparent py-1 pl-3 text-sm text-slate-500 transition hover:border-brand-500 hover:text-brand-600">{t.h}</a>)}
                </nav>
              </div>
            )}
          </aside>
          <div className="lg:col-span-3">
            <ArticleBody body={b.body} />
            <div className="mt-10 rounded-3xl navy-gradient-bg p-6 text-white sm:p-8">
              <p className="font-heading text-xl font-bold">Talk to a Guardian advisor — free</p>
              <p className="mt-1 text-sm text-white/70">Get a personalised plan for your goals.</p>
              <Link to={leadUrl('demat-account')} className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-navy">Get started <FiArrowRight /></Link>
            </div>
            <Link to="/blog" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand-500"><FiArrowLeft /> All articles</Link>
          </div>
        </div>
      </Container>
      <section className="bg-[#F6F8FC] py-14">
        <Container>
          <h2 className="mb-6 font-heading text-2xl font-extrabold text-navy">Keep reading</h2>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid gap-5 sm:grid-cols-3">
            {related.map((r) => <BlogCard key={r.slug} b={r} />)}
          </motion.div>
        </Container>
      </section>
    </>
  );
}
