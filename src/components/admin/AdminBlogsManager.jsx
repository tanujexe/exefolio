import { useState, useRef } from 'react';
import {
  Plus,
  Edit3,
  Trash2,
  Eye,
  EyeOff,
  Star,
  X,
  Check,
  Loader2,
  ExternalLink,
} from 'lucide-react';
import { upsertCollectionItem, deleteCollectionItem } from '../../services/cmsService';
import { ImageField } from './ImageField';
import { RichTextEditor } from './RichTextEditor';
import { normalizeBlogHtml } from '../../utils/markdownParser';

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

function estimateReadingTime(htmlOrText) {
  const plain = (htmlOrText || '').replace(/<[^>]+>/g, ' ').trim();
  const words = plain ? plain.split(/\s+/).length : 0;
  const mins = Math.max(1, Math.ceil(words / 200));
  return `${mins} min read`;
}

export default function AdminBlogsManager({ blogs = [], blogViews = {}, onSaved }) {
  const [editing, setEditing] = useState(null);
  const [preview, setPreview] = useState(null);
  const [tagInput, setTagInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null);
  const formRef = useRef(null);

  const scrollToForm = () => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  };

  const openEditor = (item) => {
    setEditing(item);
    scrollToForm();
  };

  const startNew = () =>
    setEditing({
      title: '',
      slug: '',
      subtitle: '',
      summary: '',
      coverImage: '',
      author: 'Tanuj Agrawal',
      authorAvatar: '/avatar.png',
      contentHtml: '<p>Write your story here...</p>',
      category: 'Engineering',
      tags: [],
      readTime: '3 min read',
      date: new Date().toISOString().slice(0, 10),
      published: false,
      featured: false,
      seoTitle: '',
      seoDescription: '',
    });

  const handleSave = async (e) => {
    e.preventDefault();
    if (!editing?.title?.trim()) return;
    setSaving(true);
    setStatus(null);
    try {
      const slug = editing.slug?.trim() || slugify(editing.title);
      const duplicate = blogs.find(
        (b) => (b.slug === slug || b.id === slug) && b.id !== editing.id
      );
      if (duplicate) {
        throw new Error(`Slug "${slug}" is already used by another post.`);
      }

      const normalizedHtml = normalizeBlogHtml(editing.contentHtml || editing.content || '');
      const computedReadTime = editing.readTime?.trim() || estimateReadingTime(normalizedHtml);
      const { id, ...payload } = editing;

      await upsertCollectionItem('blogs', id || slug, {
        ...payload,
        contentHtml: normalizedHtml,
        slug,
        readTime: computedReadTime,
        published: Boolean(payload.published),
        publishedAt: payload.published
          ? payload.publishedAt || new Date().toISOString()
          : null,
        views: payload.views ?? 0,
      });

      setEditing(null);
      setStatus({
        type: 'success',
        text: `Blog "${editing.title}" ${editing.published ? 'published' : 'saved as draft'}.`,
      });
      onSaved?.();
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'Failed to save blog.' });
    } finally {
      setSaving(false);
    }
  };

  const togglePublish = async (blog) => {
    try {
      const nextPub = blog.published === false;
      await upsertCollectionItem('blogs', blog.id, {
        published: nextPub,
        publishedAt: nextPub ? blog.publishedAt || new Date().toISOString() : null,
      });
      onSaved?.();
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  };

  const handleDelete = async (blog) => {
    if (!window.confirm(`Delete blog "${blog.title}"? This cannot be undone.`)) return;
    try {
      await deleteCollectionItem('blogs', blog.id);
      setStatus({ type: 'success', text: `Deleted "${blog.title}".` });
      onSaved?.();
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  };

  const addTag = () => {
    if (!tagInput.trim()) return;
    setEditing((prev) => ({
      ...prev,
      tags: Array.from(new Set([...(prev.tags || []), tagInput.trim()])),
    }));
    setTagInput('');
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
          <h3 className="font-heading text-lg font-semibold text-white">Blog CMS</h3>
          <p className="text-xs text-white/50">
            Create, edit, publish/unpublish posts with TipTap rich text & SEO metadata.
          </p>
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90"
        >
          <Plus className="w-3.5 h-3.5" /> New Blog Post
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
              {editing.id ? `Editing: ${editing.title}` : 'New Blog Post'}
            </h4>
            <button
              type="button"
              onClick={() => setPreview(editing)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/15 text-xs text-white/80 hover:text-white"
            >
              <Eye className="w-3.5 h-3.5" /> Preview Post
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className={labelCls}>Blog Title *</label>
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
              <label className={labelCls}>Unique Slug *</label>
              <input
                required
                className={inputCls}
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: slugify(e.target.value) })}
              />
            </div>
            <div>
              <label className={labelCls}>Subtitle</label>
              <input
                className={inputCls}
                value={editing.subtitle || ''}
                onChange={(e) => setEditing({ ...editing, subtitle: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Category</label>
              <input
                className={inputCls}
                value={editing.category || ''}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Published Date</label>
              <input
                type="date"
                className={inputCls}
                value={editing.date || ''}
                onChange={(e) => setEditing({ ...editing, date: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Author Name</label>
              <input
                className={inputCls}
                value={editing.author || ''}
                onChange={(e) => setEditing({ ...editing, author: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Reading Time</label>
              <input
                className={inputCls}
                value={editing.readTime || ''}
                onChange={(e) => setEditing({ ...editing, readTime: e.target.value })}
                placeholder="Auto-calculated if cleared"
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Short Excerpt / Summary *</label>
              <textarea
                required
                rows={2}
                className={inputCls}
                value={editing.summary || ''}
                onChange={(e) => setEditing({ ...editing, summary: e.target.value })}
              />
            </div>
            <div className="sm:col-span-2">
              <ImageField
                label="Cover Image"
                value={editing.coverImage || ''}
                onChange={(url) => setEditing({ ...editing, coverImage: url })}
                maxWidth={1200}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Main Content (Rich Text Editor)</label>
            <RichTextEditor
              value={editing.contentHtml || editing.content || ''}
              onChange={(html) =>
                setEditing((prev) => ({
                  ...prev,
                  contentHtml: html,
                  readTime: estimateReadingTime(html),
                }))
              }
            />
          </div>

          <div>
            <label className={labelCls}>Tags</label>
            <div className="flex gap-2 mb-2">
              <input
                className={inputCls}
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                placeholder="Linux, Termux, Networking..."
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addTag();
                  }
                }}
              />
              <button
                type="button"
                onClick={addTag}
                className="px-4 py-2 rounded-xl bg-white/10 text-xs text-white"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(editing.tags || []).map((t) => (
                <span
                  key={t}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 text-xs text-white"
                >
                  #{t}
                  <button
                    type="button"
                    onClick={() =>
                      setEditing({
                        ...editing,
                        tags: editing.tags.filter((x) => x !== t),
                      })
                    }
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/10">
            <div>
              <label className={labelCls}>SEO Title (optional)</label>
              <input
                className={inputCls}
                value={editing.seoTitle || ''}
                onChange={(e) => setEditing({ ...editing, seoTitle: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>SEO Meta Description (optional)</label>
              <input
                className={inputCls}
                value={editing.seoDescription || ''}
                onChange={(e) => setEditing({ ...editing, seoDescription: e.target.value })}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-6 pt-1">
            <label className="flex items-center gap-2 text-sm text-white/80 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(editing.published)}
                onChange={(e) => setEditing({ ...editing, published: e.target.checked })}
              />
              Publish immediately
            </label>
            <label className="flex items-center gap-2 text-sm text-white/80 cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(editing.featured)}
                onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
              />
              Featured Blog
            </label>
          </div>

          <div className="flex justify-end gap-2">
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
              {editing.published ? 'Save & Publish' : 'Save Draft'}
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {blogs.map((b) => {
          const slug = b.slug || b.id;
          const views = (blogViews[slug] || 0) + (b.views || 0);
          return (
            <div
              key={b.id || slug}
              className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.02]"
            >
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <h4 className="font-heading text-sm font-semibold text-white truncate">
                    {b.title}
                  </h4>
                  {b.featured && <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 shrink-0" />}
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                      b.published !== false
                        ? 'bg-emerald-500/15 text-emerald-300'
                        : 'bg-white/10 text-white/50'
                    }`}
                  >
                    {b.published !== false ? 'Published' : 'Draft'}
                  </span>
                </div>
                <p className="text-xs text-white/45 mt-1 truncate">
                  /blog/{slug} · {b.category} · {b.readTime} · {views} views
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <a
                  href={`/blog/${slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg hover:bg-white/10 text-white/60"
                  title="Open blog link"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => togglePublish(b)}
                  className="p-2 rounded-lg hover:bg-white/10 text-white/60"
                  title={b.published !== false ? 'Unpublish' : 'Publish'}
                >
                  {b.published !== false ? (
                    <Eye className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <EyeOff className="w-4 h-4 text-white/40" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => openEditor(b)}
                  className="p-2 rounded-lg hover:bg-white/10 text-white/70 hover:text-white"
                >
                  <Edit3 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(b)}
                  className="p-2 rounded-lg hover:bg-red-500/10 text-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {preview && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="max-w-3xl w-full max-h-[85vh] overflow-y-auto rounded-2xl border border-white/15 bg-[#0a0a0a] p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-white/50">BLOG POST PREVIEW</span>
              <button
                type="button"
                onClick={() => setPreview(null)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/70"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {preview.coverImage && (
              <img src={preview.coverImage} alt={preview.title} className="w-full h-56 object-cover rounded-xl" />
            )}
            <h1 className="font-heading text-2xl sm:text-3xl font-bold text-white">{preview.title}</h1>
            {preview.subtitle && <p className="text-base text-white/60">{preview.subtitle}</p>}
            <div
              className="max-w-none text-sm text-white/80 leading-relaxed space-y-3 [&_h1]:text-2xl [&_h1]:font-bold [&_h1]:text-white [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-white [&_h2]:pt-3 [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-white [&_strong]:font-semibold [&_strong]:text-white [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1 [&_hr]:border-white/15 [&_hr]:my-4 [&_blockquote]:border-l-2 [&_blockquote]:border-emerald-500 [&_blockquote]:pl-4 [&_blockquote]:italic [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:bg-white/10 [&_code]:font-mono [&_code]:text-xs [&_pre]:p-3 [&_pre]:rounded-xl [&_pre]:bg-black/60 [&_pre]:overflow-x-auto [&_a]:text-emerald-400 [&_a]:underline"
              dangerouslySetInnerHTML={{
                __html: normalizeBlogHtml(preview.contentHtml || preview.content || ''),
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
