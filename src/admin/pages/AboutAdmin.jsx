import { Link } from 'react-router-dom';
import { TbExternalLink, TbSettings } from 'react-icons/tb';
import {
  aboutHeroDefault, aboutStatsDefault, aboutValuesDefault, aboutTimelineDefault, aboutTeamDefault,
} from '../../data/about';
import { siteUrl } from '../registry';
import { PageTitle, Card, TextInput, ListEditor, ImageInput, SaveBar } from '../ui';
import { useEditor, requireFilled } from '../useEditor';
import { initialsOf } from '../../data/about';

const ViewLink = ({ hash = '' }) => (
  <a href={siteUrl('/about' + hash)} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-brand-600 hover:bg-brand-50">
    <TbExternalLink /> View on website
  </a>
);

function HeroEditor() {
  const ed = useEditor('about.hero', aboutHeroDefault, (d) => (!d.titleLead.trim() && !d.titleHighlight.trim() ? 'Enter the heading.' : null));
  const { draft, edit } = ed;
  return (
    <Card title="Hero" sub="The top banner of the About page.">
      <TextInput label="Eyebrow (small line above heading)" value={draft.eyebrow} maxLength={40} onChange={(v) => edit({ ...draft, eyebrow: v })} />
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <TextInput label="Heading" value={draft.titleLead} maxLength={40} placeholder="Guarding your wealth," onChange={(v) => edit({ ...draft, titleLead: v })} />
        <TextInput label="Highlighted part" value={draft.titleHighlight} maxLength={24} placeholder="infinitely." onChange={(v) => edit({ ...draft, titleHighlight: v })} />
      </div>
      <label className="mt-3 block">
        <span className="mb-1 block text-xs font-medium text-slate-500">Intro paragraph</span>
        <textarea value={draft.intro} maxLength={320} rows={3} onChange={(e) => edit({ ...draft, intro: e.target.value })}
          className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none transition focus:border-brand-400 focus:ring-2 focus:ring-brand-100" />
      </label>
      <SaveBar editor={ed}><ViewLink /></SaveBar>
    </Card>
  );
}

function StatsEditor() {
  const ed = useEditor('about.stats', aboutStatsDefault, (rows) => requireFilled(rows, ['v', 'l']));
  return (
    <Card title="Stats strip" sub="The row of numbers under the hero (3 to 5).">
      <ListEditor
        items={ed.draft} onChange={ed.edit} min={3} max={5} newItem={() => ({ v: '', l: '' })} addLabel="Add stat"
        renderItem={(row, set) => (
          <div className="grid grid-cols-[120px_1fr] gap-2">
            <TextInput label="Value" value={row.v} maxLength={12} placeholder="12,500+" onChange={(v) => set({ ...row, v })} />
            <TextInput label="Label" value={row.l} maxLength={30} placeholder="Families served" onChange={(l) => set({ ...row, l })} />
          </div>
        )}
      />
      <SaveBar editor={ed}><ViewLink /></SaveBar>
    </Card>
  );
}

function ValuesEditor() {
  const ed = useEditor('about.values', aboutValuesDefault, (rows) => requireFilled(rows, ['title', 'desc']));
  return (
    <Card title="Mission, vision & values" sub="The cards under the stats (3 to 6). Icons stay fixed; edit the text.">
      <ListEditor
        items={ed.draft} onChange={ed.edit} min={3} max={6} newItem={() => ({ title: '', desc: '' })} addLabel="Add card"
        renderItem={(row, set) => (
          <div className="space-y-2">
            <TextInput label="Title" value={row.title} maxLength={34} placeholder="Our mission" onChange={(title) => set({ ...row, title })} />
            <TextInput label="Description" value={row.desc} maxLength={140} placeholder="Short description…" onChange={(desc) => set({ ...row, desc })} />
          </div>
        )}
      />
      <SaveBar editor={ed}><ViewLink /></SaveBar>
    </Card>
  );
}

function TimelineEditor() {
  const ed = useEditor('about.timeline', aboutTimelineDefault, (rows) => requireFilled(rows, ['year', 'text']));
  return (
    <Card title="Milestones" sub="The “Our journey” timeline (2 to 12 entries).">
      <ListEditor
        items={ed.draft} onChange={ed.edit} min={2} max={12} newItem={() => ({ year: '', text: '' })} addLabel="Add milestone"
        renderItem={(row, set) => (
          <div className="grid grid-cols-[90px_1fr] gap-2">
            <TextInput label="Year" value={row.year} maxLength={8} placeholder="2026" onChange={(year) => set({ ...row, year })} />
            <TextInput label="What happened" value={row.text} maxLength={90} placeholder="Launched mobile app" onChange={(text) => set({ ...row, text })} />
          </div>
        )}
      />
      <SaveBar editor={ed}><ViewLink hash="#awards" /></SaveBar>
    </Card>
  );
}

function TeamEditor() {
  const ed = useEditor('about.team', aboutTeamDefault, (rows) => (rows.some((r) => !r.name.trim() || !r.role.trim()) ? 'Every member needs a name and role.' : null));
  return (
    <Card title="Leadership" sub="Team cards (1 to 8). Upload a photo, or leave it blank to show initials (from the name, or type your own).">
      <ListEditor
        items={ed.draft} onChange={ed.edit} min={1} max={8} newItem={() => ({ name: '', role: '', init: '', photo: '' })} addLabel="Add member"
        renderItem={(row, set) => (
          <div className="space-y-3">
            <ImageInput value={row.photo} onChange={(photo) => set({ ...row, photo })} fallback={row.name ? initialsOf(row.name) : null} />
            <div className="grid gap-2 sm:grid-cols-[1.3fr_1.5fr_80px]">
              <TextInput label="Name / title" value={row.name} maxLength={30} placeholder="Founder & CEO" onChange={(name) => set({ ...row, name })} />
              <TextInput label="Role" value={row.role} maxLength={40} placeholder="Wealth strategy" onChange={(role) => set({ ...row, role })} />
              <TextInput label="Initials" value={row.init} maxLength={3} placeholder="GE" onChange={(init) => set({ ...row, init: init.toUpperCase() })} />
            </div>
          </div>
        )}
      />
      <SaveBar editor={ed}><ViewLink hash="#leadership" /></SaveBar>
    </Card>
  );
}

export default function AboutAdmin() {
  return (
    <>
      <PageTitle title="About Page" sub="Edit the hero, stats, values, milestones and team on the About page.">
        <a href={siteUrl('/about')} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-brand-600 hover:bg-brand-50">
          <TbExternalLink /> View page
        </a>
      </PageTitle>

      <div className="mb-5 flex items-center gap-2 rounded-xl border border-brand-100 bg-brand-50/60 px-4 py-3 text-sm text-slate-600">
        <TbSettings className="shrink-0 text-brand-500" />
        Contact details (phone, email, address, ARN) are in the <Link to="/footer" className="font-semibold text-brand-600 hover:underline">Footer</Link> section.
      </div>

      <div className="space-y-6">
        <HeroEditor />
        <StatsEditor />
        <ValuesEditor />
        <TimelineEditor />
        <TeamEditor />
      </div>
    </>
  );
}
