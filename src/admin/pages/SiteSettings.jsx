import { TbExternalLink } from 'react-icons/tb';
import { siteDefaults, socialFields } from '../../data/site';
import { siteUrl } from '../registry';
import { PageTitle, Card, TextInput, SaveBar } from '../ui';
import { useEditor } from '../useEditor';

export default function SiteSettings() {
  const ed = useEditor('site.settings', siteDefaults, (d) => {
    if (!d.phone.trim() || !d.email.trim()) return 'Phone and email are required.';
    if (!/^\S+@\S+\.\S+$/.test(d.email.trim())) return 'Please enter a valid email address.';
    return null;
  });
  const { draft, edit } = ed;
  const set = (patch) => edit({ ...draft, ...patch });
  const setSocial = (key, v) => edit({ ...draft, social: { ...draft.social, [key]: v } });

  return (
    <>
      <PageTitle title="Footer" sub="Contact details, ARN and social links shown in the footer (and the Contact section on the About page).">
        <a href={siteUrl('/about#contact')} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-brand-600 hover:bg-brand-50">
          <TbExternalLink /> View contact
        </a>
      </PageTitle>

      <div className="space-y-6">
        <Card title="Contact details" sub="Shown in the footer and on the Contact section of the About page.">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextInput label="Phone (display)" value={draft.phone} maxLength={24} placeholder="+91 98765 43210" onChange={(v) => set({ phone: v })} />
            <TextInput label="Working hours" value={draft.hours} maxLength={40} placeholder="Mon–Sat, 9 AM – 7 PM" onChange={(v) => set({ hours: v })} />
            <TextInput label="Email" type="email" value={draft.email} maxLength={60} placeholder="support@company.in" onChange={(v) => set({ email: v })} />
            <TextInput label="ARN (AMFI number)" value={draft.arn} maxLength={24} placeholder="ARN-123456" onChange={(v) => set({ arn: v })} />
            <TextInput className="sm:col-span-2" label="Head office address" value={draft.address} maxLength={120} placeholder="Building, street, city, PIN" onChange={(v) => set({ address: v })} />
          </div>
        </Card>

        <Card title="Footer tagline" sub="The short line next to the logo in the footer.">
          <TextInput value={draft.tagline} maxLength={140} placeholder="Your trusted partner for investments…" onChange={(v) => set({ tagline: v })} />
        </Card>

        <Card title="Social links" sub="Paste the full profile URL. Leave a field blank to hide that icon in the footer.">
          <div className="grid gap-3 sm:grid-cols-2">
            {socialFields.map((s) => (
              <TextInput key={s.key} label={s.label} type="url" value={draft.social?.[s.key] || ''} placeholder="https://…" onChange={(v) => setSocial(s.key, v)} />
            ))}
          </div>
        </Card>

        <div className="rounded-2xl border border-slate-200 bg-white px-5">
          <SaveBar editor={ed} />
        </div>
      </div>
    </>
  );
}
