import { heroKey, heroStatsLayout, HERO_STATS_MIN, HERO_STATS_MAX } from '../data/heroStats';
import { Card, TextInput, ListEditor, SaveBar } from './ui';
import { useEditor, requireFilled } from './useEditor';

/** Preview of the value + label lines, the same grid the website uses. */
function Preview({ stats }) {
  const layout = heroStatsLayout(stats.length);
  return (
    <div className="mt-4 rounded-xl border border-dashed border-slate-200 bg-gradient-to-b from-[#F3F6FE] to-white p-4">
      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">Preview</p>
      <div className={`grid gap-x-6 gap-y-4 ${layout.grid}`}>
        {stats.map((s, i) => (
          <div key={i} className="min-w-0">
            <p className={`font-heading font-extrabold text-navy ${layout.value}`}>{s.v || '—'}</p>
            <p className="text-xs text-slate-500">{s.l || 'Label'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Edits the value + heading lines under a page's hero form (2–5). */
export default function HighlightLines({ path, defaults }) {
  const ed = useEditor(heroKey(path), defaults, (rows) => requireFilled(rows, ['v', 'l']));
  return (
    <Card title="Hero highlight lines" sub={`The value + heading lines under the hero form (${HERO_STATS_MIN}–${HERO_STATS_MAX}).`}>
      <ListEditor
        items={ed.draft}
        onChange={ed.edit}
        min={HERO_STATS_MIN}
        max={HERO_STATS_MAX}
        newItem={() => ({ v: '', l: '' })}
        addLabel="Add line"
        renderItem={(row, set) => (
          <div className="grid grid-cols-[110px_1fr] gap-2 sm:grid-cols-[140px_1fr]">
            <TextInput label="Value" value={row.v} maxLength={12} placeholder="₹0" onChange={(v) => set({ ...row, v })} />
            <TextInput label="Heading" value={row.l} maxLength={24} placeholder="Advisory fee" onChange={(l) => set({ ...row, l })} />
          </div>
        )}
      />
      <Preview stats={ed.draft} />
      <SaveBar editor={ed} />
    </Card>
  );
}
