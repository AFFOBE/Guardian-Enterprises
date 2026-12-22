import { Link } from 'react-router-dom';
import { TbUsers, TbCalendarEvent, TbChartBar, TbHome, TbInfoCircle, TbShieldCheck, TbArrowRight, TbRocket, TbPercentage, TbBuildingBank, TbSettings, TbPhoto } from 'react-icons/tb';
import useLeads from '../useLeads';
import { PageTitle, Card } from '../ui';

const isToday = (iso) => iso && new Date(iso).toDateString() === new Date().toDateString();

export default function Dashboard() {
  const { leads, loading } = useLeads();
  const today = leads.filter((l) => isToday(l.createdAt)).length;
  const bySection = Object.entries(leads.reduce((m, l) => ({ ...m, [l.sourceLabel || l.source]: (m[l.sourceLabel || l.source] || 0) + 1 }), {}))
    .sort((a, b) => b[1] - a[1]);
  const top = bySection[0];

  const tiles = [
    { label: 'Total leads', value: loading ? '…' : leads.length, icon: TbUsers, tone: 'bg-brand-50 text-brand-600' },
    { label: 'Leads today', value: loading ? '…' : today, icon: TbCalendarEvent, tone: 'bg-emerald-50 text-emerald-600' },
    { label: 'Top section', value: loading ? '…' : top ? top[0] : '—', icon: TbChartBar, tone: 'bg-amber-50 text-amber-600' },
  ];
  const links = [
    { to: '/home', label: 'Home page', sub: 'Pricing boxes and counters', icon: TbHome },
    { to: '/about', label: 'About page', sub: 'Hero, stats, team, milestones', icon: TbInfoCircle },
    { to: '/products/insurance', label: 'Insurance partners', sub: 'Add / remove partners', icon: TbShieldCheck },
    { to: '/products/ipo', label: 'IPO list', sub: 'Add, edit or remove IPOs', icon: TbRocket },
    { to: '/trade/fixed-deposits', label: 'FD rates', sub: 'Bank & NBFC fixed deposit rates', icon: TbPercentage },
    { to: '/products/corporate-bonds', label: 'Corporate bonds', sub: 'Bond list and yields', icon: TbBuildingBank },
    { to: '/gallery', label: 'Gallery', sub: 'Photos on the gallery page', icon: TbPhoto },
    { to: '/footer', label: 'Footer', sub: 'Contact, ARN, social links', icon: TbSettings },
  ];

  return (
    <>
      <PageTitle title="Dashboard" sub="Leads at a glance and quick links to edit the website." />

      <div className="grid gap-4 sm:grid-cols-3">
        {tiles.map((t) => (
          <div key={t.label} className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-xl ${t.tone}`}><t.icon /></span>
            <div className="min-w-0">
              <p className="text-xs text-slate-500">{t.label}</p>
              <p className="truncate font-heading text-xl font-extrabold text-navy">{t.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card title="Leads by section">
          {bySection.length ? (
            <ul className="space-y-2.5">
              {bySection.slice(0, 6).map(([name, n]) => (
                <li key={name}>
                  <div className="mb-1 flex justify-between text-sm"><span className="text-slate-600">{name}</span><b className="text-navy">{n}</b></div>
                  <div className="h-1.5 rounded-full bg-slate-100"><div className="h-full rounded-full bg-brand-500" style={{ width: `${(n / bySection[0][1]) * 100}%` }} /></div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-400">{loading ? 'Loading…' : 'No leads yet.'}</p>
          )}
          <Link to="/leads" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline">See all leads <TbArrowRight /></Link>
        </Card>

        <Card title="Edit the website">
          <ul className="space-y-2">
            {links.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 transition hover:border-brand-200 hover:bg-brand-50/40">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-slate-100 text-lg text-navy"><l.icon /></span>
                  <span className="flex-1"><span className="block text-sm font-semibold text-navy">{l.label}</span><span className="text-xs text-slate-500">{l.sub}</span></span>
                  <TbArrowRight className="text-slate-400" />
                </Link>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
