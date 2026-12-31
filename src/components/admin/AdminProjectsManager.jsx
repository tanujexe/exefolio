import { useState, useRef } from 'react';
import {
  Plus,
  Edit3,
  Trash2,
  Star,
  Eye,
  EyeOff,
  ExternalLink,
  X,
  Check,
  Loader2,
  ImagePlus,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import { upsertCollectionItem, deleteCollectionItem } from '../../services/cmsService';
import { uploadImage } from '../../services/imageUploadService';
import { ImageField } from './ImageField';

const inputCls =
  'w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/30';
const labelCls = 'block text-xs font-medium text-white/60 mb-1.5';

function slugify(text) {
  return (text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export default function AdminProjectsManager({ projects = [], onSaved }) {
  const [editing, setEditing] = useState(null);
  const [preview, setPreview] = useState(null);
  const [techInput, setTechInput] = useState('');
  const [galleryUrl, setGalleryUrl] = useState('');
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null);
  const formRef = useRef(null);

  const openEditor = (item) => {
    setEditing(item);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  };

  const startNew = () =>
    setEditing({
      title: '',
      slug: '',
      summary: '',
      detailedDescription: '',
      bannerUrl: '',
      images: [],
      techStack: [],
      githubUrl: '',
      liveUrl: '',
      category: 'Full-Stack',
      badge: '',
      status: 'Live',
      featured: false,
      published: true,
      startDate: '',
      completionDate: '',
      year: String(new Date().getFullYear()),
      order: projects.length + 1,
    });

  const handleSave = async (e) => {
    e.preventDefault();
    if (!editing?.title?.trim()) return;
    setSaving(true);
    setStatus(null);
    try {
      const slug = editing.slug?.trim() || slugify(editing.title);
      const { id, ...payload } = editing;
      await upsertCollectionItem('projects', id || slug, {
        ...payload,
        slug,
        order: Number(payload.order) || 0,
        published: payload.published !== false,
      });
      setEditing(null);
      setStatus({ type: 'success', text: `Project "${editing.title}" saved.` });
      onSaved?.();
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'Failed to save project.' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (project) => {
    if (!window.confirm(`Delete project "${project.title}"? This cannot be undone.`)) return;
    try {
      await deleteCollectionItem('projects', project.id);
      setStatus({ type: 'success', text: `Deleted "${project.title}".` });
      onSaved?.();
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  };

  const toggleFeatured = async (project) => {
    try {
      await upsertCollectionItem('projects', project.id, {
        featured: !project.featured,
      });
      onSaved?.();
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  };

  const moveOrder = async (idx, dir) => {
    const target = projects[idx + dir];
    if (!target) return;
    const curr = projects[idx];
    try {
      await Promise.all([
        upsertCollectionItem('projects', curr.id, { order: target.order ?? idx + dir }),
        upsertCollectionItem('projects', target.id, { order: curr.order ?? idx }),
      ]);
      onSaved?.();
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  };

  const handleGalleryUpload = async (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    setUploadingGallery(true);
    try {
      const urls = await Promise.all(
        files.map((f) => uploadImage(f, { folder: 'portfolio/projects', maxWidth: 1000, maxBytes: 180000 }))
      );
      setEditing((prev) => ({
        ...prev,
        images: [...(prev.images || []), ...urls],
      }));
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'Image upload failed.' });
    } finally {
      setUploadingGallery(false);
      e.target.value = '';
    }
  };

  const addTech = () => {
    if (!techInput.trim()) return;
    setEditing((prev) => ({
      ...prev,
      techStack: [...(prev.techStack || []), techInput.trim()],
    }));
    setTechInput('');
  };

  return (
    <div className="space-y-5">
      {status && (
        <div
          className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm border ${
            status.type === 'error'
              ? 'bg-red-500/10 border-red-500/30 text-red-300'
              : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
          }`}
        >
          <span>{status.text}</span>
          <button type="button" onClick={() => setStatus(null)}>
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-heading text-lg font-semibold text-white">Projects CMS</h3>
          <p className="text-xs text-white/50">
            Manage published and draft projects, tech stacks, images, and ordering.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90"
        >
          <Plus className="w-3.5 h-3.5" /> New Project
        </button>
      </div>

      {editing && (
        <form
          ref={formRef}
          onSubmit={handleSave}
          className="scroll-mt-20 lg:scroll-mt-6 rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6 space-y-5"
        >
          <div className="flex items-center justify-between">
            <h4 className="font-heading text-base font-semibold text-white">
              {editing.id ? `Edit: ${editing.title}` : 'Create Project'}
            </h4>
            <button
              type="button"
              onClick={() => setPreview(editing)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 text-xs text-white/80 hover:text-white"
            >
              <Eye className="w-3.5 h-3.5" /> Preview
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Project Title *</label>
              <input
                required
                className={inputCls}
                value={editing.title}
                onChange={(e) => {
                  const title = e.target.value;
                  setEditing({
                    ...editing,
                    title,
                    slug: editing.id ? editing.slug : slugify(title),
                  });
                }}
              />
            </div>
            <div>
              <label className={labelCls}>Slug *</label>
              <input
                required
                className={inputCls}
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })}
              />
            </div>
            <div>
              <label className={labelCls}>Category</label>
              <input
                className={inputCls}
                value={editing.category || ''}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                placeholder="AI / Full-Stack"
              />
            </div>
            <div>
              <label className={labelCls}>Badge / Subtitle Tag</label>
              <input
                className={inputCls}
                value={editing.badge || ''}
                onChange={(e) => setEditing({ ...editing, badge: e.target.value })}
                placeholder="Production · Healthcare AI"
              />
            </div>
            <div>
              <label className={labelCls}>Project Status</label>
              <select
                className={inputCls}
                value={editing.status || 'Live'}
                onChange={(e) => setEditing({ ...editing, status: e.target.value })}
              >
                <option value="Live" className="bg-black">Live</option>
                <option value="In Progress" className="bg-black">In Progress</option>
                <option value="Completed" className="bg-black">Completed</option>
                <option value="Archived" className="bg-black">Archived</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Display Order</label>
              <input
                type="number"
                className={inputCls}
                value={editing.order ?? 0}
                onChange={(e) => setEditing({ ...editing, order: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>GitHub Repository URL</label>
              <input
                className={inputCls}
                value={editing.githubUrl || ''}
                onChange={(e) => setEditing({ ...editing, githubUrl: e.target.value })}
                placeholder="https://github.com/..."
              />
            </div>
            <div>
              <label className={labelCls}>Live Project URL</label>
              <input
                className={inputCls}
                value={editing.liveUrl || ''}
                onChange={(e) => setEditing({ ...editing, liveUrl: e.target.value })}
                placeholder="https://..."
              />
            </div>
            <div>
              <label className={labelCls}>Start Date</label>
              <input
                className={inputCls}
                value={editing.startDate || ''}
                onChange={(e) => setEditing({ ...editing, startDate: e.target.value })}
                placeholder="Jan 2026"
              />
            </div>
            <div>
              <label className={labelCls}>Completion Date / Year</label>
              <input
                className={inputCls}
                value={editing.completionDate || editing.year || ''}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    completionDate: e.target.value,
                    year: e.target.value,
                  })
                }
                placeholder="2026"
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Short Description *</label>
              <textarea
                required
                rows={2}
                className={inputCls}
                value={editing.summary || ''}
                onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Detailed Description</label>
              <textarea
                rows={4}
                className={inputCls}
                value={editing.detailedDescription || editing.problem || ''}
                onChange={(e) =>
                  setEditing({ ...editing, detailedDescription: e.target.value })
                }
              />
            </div>
            <div className="sm:col-span-2">
              <ImageField
                label="Project Thumbnail / Banner"
                value={editing.bannerUrl || ''}
                onChange={(url) => setEditing({ ...editing, bannerUrl: url })}
                maxWidth={1200}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Additional Project Gallery Images</label>
            <div className="flex flex-wrap gap-2 mb-3">
              <input
                className={`${inputCls} flex-1 min-w-[200px]`}
                value={galleryUrl}
                onChange={(e) => setGalleryUrl(e.target.value)}
                placeholder="Paste image URL and click Add..."
              />
              <button
                type="button"
                onClick={() => {
                  if (!galleryUrl.trim()) return;
                  setEditing({
                    ...editing,
                    images: [...(editing.images || []), galleryUrl.trim()],
                  });
                  setGalleryUrl('');
                }}
                className="px-4 py-2 rounded-xl bg-white/10 text-xs text-white"
              >
                Add URL
              </button>
              <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-white/15 bg-white/[0.04] hover:bg-white/10 text-xs text-white cursor-pointer">
                {uploadingGallery ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <ImagePlus className="w-3.5 h-3.5" />
                )}
                Upload Images
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  className="hidden"
                  onChange={handleGalleryUpload}
                />
              </label>
            </div>
            {(editing.images || []).length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {editing.images.map((img, i) => (
                  <div
                    key={i}
                    className="relative group rounded-xl overflow-hidden border border-white/10 bg-black/40"
                  >
                    <img src={img} alt="" className="w-full h-24 object-cover" />
                    <button
                      type="button"
                      onClick={() =>
                        setEditing({
                          ...editing,
                          images: editing.images.filter((_, idx) => idx !== i),
                        })
                      }
                      className="absolute top-1.5 right-1.5 p-1 rounded-full bg-black/70 text-red-400"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className={labelCls}>Technologies / Tech Stack</label>
            <div className="flex gap-2 mb-2">
              <input
                className={inputCls}
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                placeholder="React, FastAPI, Firebase..."
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addTech();
                  }
                }}
              />
              <button
                type="button"
                onClick={addTech}
                className="px-4 py-2 rounded-xl bg-white/10 text-xs text-white"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(editing.techStack || []).map((t, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 text-xs text-white"
                >
                  {t}
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        techStack: editing.techStack.filter((_, idx) => idx !== i),
                      })
                    }
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-6 pt-2">
            <label className="flex items-center gap-2 text-sm text-white/80 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(editing.featured)}
                onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
              />
              Featured on Home (/)
            </label>
            <label className="flex items-center gap-2 text-sm text-white/80 cursor-pointer">
              <input
                type="checkbox"
                checked={editing.published !== false}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
              />
              Published (visible publicly)
            </label>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2 rounded-full border border-white/15 text-xs text-white/70"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-white text-black text-xs font-semibold"
            >
              {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
              Save Project
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((p, idx) => (
          <div
            key={p.id || p.slug}
            className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden flex flex-col"
          >
            {p.bannerUrl && (
              <img src={p.bannerUrl} alt={p.title} className="w-full h-36 object-cover bg-black/40" />
            )}
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-heading text-base font-semibold text-white truncate">
                    {p.title}
                  </h4>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleFeatured(p)}
                      title={p.featured ? 'Featured on Home (click to remove)' : 'Click to feature on Home (/)'}
                      className="p-1 rounded-lg hover:bg-white/10 transition-colors"
                    >
                      <Star
                        className={`w-3.5 h-3.5 ${
                          p.featured ? 'text-amber-400 fill-amber-400' : 'text-white/30'
                        }`}
                      />
                    </button>
                    {p.published === false ? (
                      <EyeOff className="w-3.5 h-3.5 text-white/30" />
                    ) : (
                      <Eye className="w-3.5 h-3.5 text-emerald-400" />
                    )}
                  </div>
                </div>
                <p className="text-xs text-white/55 line-clamp-2 mt-1">{p.summary}</p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-white/5">
                <span className="text-[11px] font-mono text-white/40">
                  #{p.order ?? idx} · {p.status || 'Live'}
                  {p.featured ? ' · Home (/)' : ''}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveOrder(idx, -1)}
                    title="Move up"
                    className="p-1.5 rounded-lg hover:bg-white/10 text-white/60 disabled:opacity-30"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === projects.length - 1}
                    onClick={() => moveOrder(idx, 1)}
                    title="Move down"
                    className="p-1.5 rounded-lg hover:bg-white/10 text-white/60 disabled:opacity-30"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="p-1.5 rounded-lg hover:bg-white/10 text-white/60"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => openEditor(p)}
                    className="p-1.5 rounded-lg hover:bg-white/10 text-white/70 hover:text-white"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(p)}
                    className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {preview && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-2xl w-full max-h-[85vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0a0a0a] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-white/50">PROJECT PREVIEW</span>
              <button
                type="button"
                onClick={() => setPreview(null)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/70"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {preview.bannerUrl && (
              <img src={preview.bannerUrl} alt={preview.title} className="w-full h-56 object-cover rounded-xl" />
            )}
            <h2 className="font-heading text-2xl font-bold text-white">{preview.title}</h2>
            <p className="text-sm text-white/70">{preview.summary}</p>
            {preview.detailedDescription && (
              <p className="text-sm text-white/60 whitespace-pre-line">{preview.detailedDescription}</p>
            )}
            <div className="flex flex-wrap gap-1.5">
              {(preview.techStack || []).map((t) => (
                <span key={t} className="px-2.5 py-1 rounded-full bg-white/10 text-xs text-white/80">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
