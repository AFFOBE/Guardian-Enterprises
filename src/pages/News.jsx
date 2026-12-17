import { Link, useParams, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiClock, FiArrowRight, FiArrowLeft } from 'react-icons/fi';
import { Container, Breadcrumbs, CTABanner } from '../components/ui/Blocks';
import { fade, stagger } from '../components/ui/motion';
import { newsCategories } from '../data/nav';
import { newsArticles, getNews } from '../data/content';
import { AreaChart } from '../components/ui/Visuals';
import { Cover, ArticleBody } from '../components/ArticleParts';

const catLabel = Object.fromEntries(newsCategories.map((c) => [c.slug, c.label]));

function NewsCard({ a }) {
  return (
    <motion.div variants={fade} whileHover={{ y: -5 }}>
      <Link to={`/news/article/${a.slug}`} className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-shadow hover:shadow-xl hover:shadow-navy/10">
        <Cover cat={a.cat} label={catLabel[a.cat]} className="h-32" />
        <div className="flex flex-1 flex-col p-5">
          <h3 className="flex-1 font-heading font-bold leading-snug text-navy transition-colors group-hover:text-brand-600">{a.title}</h3>
          <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1.5"><FiClock /> {a.time} · {a.read}</span>
            <FiArrowRight className="text-brand-500 opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function News() {
  const { category } = useParams();
  if (category && !catLabel[category]) return <Navigate to="/news" replace />;
  const list = category ? newsArticles.filter((a) => a.cat === category) : newsArticles;
  const [lead, ...rest] = list;
  const title = category ? catLabel[category] : 'Latest News';

  return (
    <>
      <section className="border-b border-slate-100 bg-gradient-to-b from-[#F3F6FE] to-white pb-6 pt-5">
        <Container>
          <Breadcrumbs trail={[{ label: 'News', to: '/news' }, ...(category ? [{ label: title }] : [])]} />
          <h1 className="mt-6 font-heading text-3xl font-extrabold text-navy sm:text-4xl">{title}</h1>
          <div className="mt-5 flex gap-2 overflow-x-auto scrollbar-hide">
            <Link to="/news" className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${!category ? 'bg-brand-500 text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-brand-300'}`}>All</Link>
            {newsCategories.map((c) => (
              <Link key={c.slug} to={`/news/${c.slug}`} className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${category === c.slug ? 'bg-brand-500 text-white' : 'bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-brand-300'}`}>{c.label}</Link>
            ))}
          </div>
        </Container>
      </section>

      <Container className="py-10">
        {lead && (
          <motion.div initial="hidden" animate="visible" variants={stagger} className="grid gap-6 lg:grid-cols-3">
            <motion.div variants={fade} className="lg:col-span-2">
              <Link to={`/news/article/${lead.slug}`} className="group block h-full overflow-hidden rounded-3xl navy-gradient-bg p-7 text-white">
                <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">{catLabel[lead.cat]}</span>
                <h2 className="mt-4 max-w-xl font-heading text-2xl font-extrabold leading-snug transition-colors group-hover:text-brand-200 sm:text-3xl">{lead.title}</h2>
                <p className="mt-3 max-w-xl text-sm text-white/70">{lead.summary}</p>
                <AreaChart id="newslead" className="mt-6 h-24 w-full" color="#8FA4E6" />
                <p className="mt-4 flex items-center gap-3 text-xs text-white/60"><FiClock /> {lead.time} · {lead.read} read <span className="ml-auto flex items-center gap-1 font-semibold text-white">Read story <FiArrowRight className="transition-transform group-hover:translate-x-1" /></span></p>
              </Link>
            </motion.div>
            <motion.div variants={fade} className="rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
              <p className="mb-4 font-heading font-bold text-navy">Market snapshot</p>
              {[['NIFTY 50', '24,768.30', '+0.84%', true], ['SENSEX', '81,765.86', '+0.79%', true], ['BANK NIFTY', '53,412.70', '+0.92%', true], ['NIFTY IT', '43,120.15', '-0.36%', false], ['GOLD', '76,842', '+0.48%', true]].map(([n, v, c, up]) => (
                <div key={n} className="flex items-center justify-between border-b border-slate-50 py-2.5 last:border-0">
                  <span className="text-sm font-semibold text-slate-700">{n}</span>
                  <span className="text-right text-sm"><b className="text-slate-800">{v}</b> <span className={up ? 'text-emerald-600' : 'text-rose-500'}>{c}</span></span>
                </div>
              ))}
              <p className="mt-3 text-[10px] text-slate-400">Indicative values for display.</p>
              <Link to="/blog" className="mt-4 flex items-center justify-center gap-1 rounded-lg bg-brand-50 py-2 text-sm font-semibold text-brand-600">Read our blog <FiArrowRight /></Link>
            </motion.div>
          </motion.div>
        )}

        <motion.div initial="hidden" animate="visible" variants={stagger} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((a) => <NewsCard key={a.slug} a={a} />)}
        </motion.div>
        {!list.length && <p className="py-20 text-center text-slate-400">No stories in this category yet.</p>}
        <p className="mt-8 text-center text-[11px] text-slate-400">Sample stories for the pre-launch site. News will be published from the admin panel.</p>
      </Container>
      <CTABanner />
    </>
  );
}

export function NewsArticle() {
  const { slug } = useParams();
  const a = getNews(slug);
  if (!a) return <Navigate to="/news" replace />;
  const related = newsArticles.filter((x) => x.slug !== slug && x.cat === a.cat).concat(newsArticles.filter((x) => x.cat !== a.cat)).slice(0, 3);
  return (
    <>
      <article className="bg-white pb-14 pt-5">
        <Container className="max-w-3xl">
          <Breadcrumbs trail={[{ label: 'News', to: '/news' }, { label: catLabel[a.cat], to: `/news/${a.cat}` }, { label: 'Article' }]} />
          <motion.div initial="hidden" animate="visible" variants={stagger}>
            <motion.span variants={fade} className="mt-6 inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600">{catLabel[a.cat]}</motion.span>
            <motion.h1 variants={fade} className="mt-3 font-heading text-3xl font-extrabold leading-tight text-navy sm:text-4xl">{a.title}</motion.h1>
            <motion.p variants={fade} className="mt-3 text-lg text-slate-500">{a.summary}</motion.p>
            <motion.p variants={fade} className="mt-4 flex items-center gap-2 text-sm text-slate-400"><FiClock /> {a.date} · {a.read} read · Guardian Research Desk</motion.p>
            <motion.div variants={fade}><Cover cat={a.cat} className="group mt-6 h-56 rounded-3xl sm:h-72" big /></motion.div>
            <motion.div variants={fade} className="mt-8"><ArticleBody body={a.body} /></motion.div>
          </motion.div>
          <p className="mt-10 rounded-xl bg-slate-50 p-4 text-[12px] text-slate-500">This is a sample article for the pre-launch website. Investments are subject to market risks.</p>
          <Link to="/news" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-brand-500"><FiArrowLeft /> All news</Link>
        </Container>
      </article>
      <section className="bg-[#F6F8FC] py-14">
        <Container>
          <h2 className="mb-6 font-heading text-2xl font-extrabold text-navy">Related news</h2>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid gap-4 sm:grid-cols-3">
            {related.map((r) => <NewsCard key={r.slug} a={r} />)}
          </motion.div>
        </Container>
      </section>
    </>
  );
}
