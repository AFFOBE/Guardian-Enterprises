import { TbExternalLink } from 'react-icons/tb';
import { galleryDefaults } from '../../data/gallery';
import { siteUrl } from '../registry';
import { PageTitle, Card, TextInput, ImageInput, Toggle, ListEditor, SaveBar } from '../ui';
import { useEditor } from '../useEditor';

export default function GalleryAdmin() {
  const ed = useEditor('gallery.photos', galleryDefaults, (rows) => {
    if (!rows.length) return 'Add at least one photo.';
    if (rows.some((r) => !r.src)) return 'Every photo needs an image (upload one or paste an image URL).';
    return null;
  });

  return (
    <>
      <PageTitle title="Gallery" sub="Photos shown on the Gallery page. Upload your own, or paste an image URL.">
        <a href={siteUrl('/gallery')} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-brand-600 hover:bg-brand-50">
          <TbExternalLink /> View page
        </a>
      </PageTitle>

      <Card>
        <ListEditor
          items={ed.draft}
          onChange={ed.edit}
          min={1}
          max={40}
          newItem={() => ({ src: '', title: '', cat: 'Events', tall: false })}
          addLabel="Add photo"
          renderItem={(row, set) => (
            <div className="space-y-3">
              <ImageInput value={row.src?.startsWith('data:') ? row.src : ''} onChange={(src) => set({ ...row, src })} />
              <div className="grid gap-2 sm:grid-cols-[1.4fr_1fr]">
                <TextInput label="Title / caption" value={row.title} maxLength={50} placeholder="Annual Investor Meet" onChange={(title) => set({ ...row, title })} />
                <TextInput label="Category" value={row.cat} maxLength={20} placeholder="Events" onChange={(cat) => set({ ...row, cat })} />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <TextInput className="flex-1" label="…or image URL" value={row.src?.startsWith('data:') ? '' : (row.src || '')} placeholder="https://…" onChange={(src) => set({ ...row, src })} />
                <div className="pt-5"><Toggle label="Tall (big tile)" checked={!!row.tall} onChange={(tall) => set({ ...row, tall })} /></div>
              </div>
            </div>
          )}
        />
        <SaveBar editor={ed} />
      </Card>
      <p className="mt-3 text-xs text-slate-400">Uploaded photos are kept small automatically. For a very large gallery, a media backend is better — we can add that later.</p>
    </>
  );
}
