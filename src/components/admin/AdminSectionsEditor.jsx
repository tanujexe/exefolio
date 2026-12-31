import { useState, useEffect, useRef } from 'react';
import {
  Save,
  Plus,
  Trash2,
  Edit3,
  Check,
  X,
  ArrowUp,
  ArrowDown,
  Loader2,
  Eye,
  EyeOff,
} from 'lucide-react';
import {
  savePortfolioDoc,
  upsertCollectionItem,
  deleteCollectionItem,
} from '../../services/cmsService';
import { ImageField } from './ImageField';

const inputCls =
  'w-full px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white placeholder-white/30 focus:outline-none focus:border-white/30 transition-colors';
const labelCls = 'block text-xs font-medium text-white/60 mb-1.5';
const cardCls = 'rounded-2xl border border-white/10 bg-white/[0.02] p-5 sm:p-6';

function StatusBanner({ status, onClear }) {
  if (!status) return null;
  const isErr = status.type === 'error';
  return (
    <div
      className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm border ${isErr
        ? 'bg-red-500/10 border-red-500/30 text-red-300'
        : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
        }`}
    >
      <span>{status.text}</span>
      <button type="button" onClick={onClear} className="opacity-70 hover:opacity-100">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

export function HeroSettingsEditor({ heroData, settingsData, onSaved }) {
  const [hero, setHero] = useState({
    heading: '',
    name: '',
    headline: '',
    shortIntro: '',
    bio: '',
    profileImage: '',
    resumeUrl: '',
    resumePdfUrl: '',
    primaryCtaText: 'View Projects',
    primaryCtaLink: '/projects',
    secondaryCtaText: 'Contact Me',
    secondaryCtaLink: '/contact',
    availabilityStatus: 'Available for Internships & Full-Stack Roles',
    location: 'Gwalior, India',
    ...(heroData || {}),
  });

  const [settings, setSettings] = useState({
    siteTitle: 'Tanuj Agrawal — AI & Full-Stack Developer',
    siteDescription: '',
    showSiteCounter: true,
    showBlogViews: true,
    footerTagline: '',
    ...(settingsData || {}),
  });

  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (heroData) setHero((prev) => ({ ...prev, ...heroData }));
  }, [heroData]);

  useEffect(() => {
    if (settingsData) setSettings((prev) => ({ ...prev, ...settingsData }));
  }, [settingsData]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      await Promise.all([
        savePortfolioDoc('hero', hero),
        savePortfolioDoc('settings', settings),
      ]);
      setStatus({ type: 'success', text: 'Hero & Portfolio Settings saved to Firestore.' });
      onSaved?.();
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'Failed to save changes.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <StatusBanner status={status} onClear={() => setStatus(null)} />

      <div className={cardCls}>
        <h3 className="font-heading text-lg font-semibold text-white mb-4">Hero Section</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Full Name</label>
            <input
              className={inputCls}
              value={hero.name}
              onChange={(e) => setHero({ ...hero, name: e.target.value })}
              placeholder="Tanuj Agrawal"
            />
          </div>
          <div>
            <label className={labelCls}>Main Heading / Tagline</label>
            <input
              className={inputCls}
              value={hero.heading}
              onChange={(e) => setHero({ ...hero, heading: e.target.value })}
              placeholder="Hey, I'm Tanuj"
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Professional Title / Headline</label>
            <input
              className={inputCls}
              value={hero.headline}
              onChange={(e) => setHero({ ...hero, headline: e.target.value })}
              placeholder="AI Engineering Student & Full-Stack Developer"
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Short Introduction</label>
            <input
              className={inputCls}
              value={hero.shortIntro}
              onChange={(e) => setHero({ ...hero, shortIntro: e.target.value })}
              placeholder="Building production platforms, AI pipelines, and reliable web systems."
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Hero Description / Bio</label>
            <textarea
              rows={3}
              className={inputCls}
              value={hero.bio}
              onChange={(e) => setHero({ ...hero, bio: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Availability Status</label>
            <input
              className={inputCls}
              value={hero.availabilityStatus}
              onChange={(e) => setHero({ ...hero, availabilityStatus: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Location</label>
            <input
              className={inputCls}
              value={hero.location}
              onChange={(e) => setHero({ ...hero, location: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Resume / CV URL</label>
            <input
              className={inputCls}
              value={hero.resumeUrl}
              onChange={(e) => setHero({ ...hero, resumeUrl: e.target.value })}
              placeholder="https://..."
            />
          </div>
          <div>
            <label className={labelCls}>Resume PDF URL</label>
            <input
              className={inputCls}
              value={hero.resumePdfUrl}
              onChange={(e) => setHero({ ...hero, resumePdfUrl: e.target.value })}
              placeholder="/resume.pdf or https://..."
            />
          </div>
          <div>
            <label className={labelCls}>Primary CTA Text</label>
            <input
              className={inputCls}
              value={hero.primaryCtaText}
              onChange={(e) => setHero({ ...hero, primaryCtaText: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Primary CTA Link</label>
            <input
              className={inputCls}
              value={hero.primaryCtaLink}
              onChange={(e) => setHero({ ...hero, primaryCtaLink: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Secondary CTA Text</label>
            <input
              className={inputCls}
              value={hero.secondaryCtaText}
              onChange={(e) => setHero({ ...hero, secondaryCtaText: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Secondary CTA Link</label>
            <input
              className={inputCls}
              value={hero.secondaryCtaLink}
              onChange={(e) => setHero({ ...hero, secondaryCtaLink: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <ImageField
              label="Profile / Hero Image"
              value={hero.profileImage}
              onChange={(url) => setHero({ ...hero, profileImage: url })}
              placeholder="/avatar.png or upload image"
              maxWidth={800}
            />
          </div>
        </div>
      </div>

      <div className={cardCls}>
        <h3 className="font-heading text-lg font-semibold text-white mb-4">General Portfolio Settings</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Site Title (SEO)</label>
            <input
              className={inputCls}
              value={settings.siteTitle}
              onChange={(e) => setSettings({ ...settings, siteTitle: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Footer Tagline</label>
            <input
              className={inputCls}
              value={settings.footerTagline}
              onChange={(e) => setSettings({ ...settings, footerTagline: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Site Meta Description</label>
            <textarea
              rows={2}
              className={inputCls}
              value={settings.siteDescription}
              onChange={(e) => setSettings({ ...settings, siteDescription: e.target.value })}
            />
          </div>
          <label className="flex items-center gap-2.5 text-sm text-white/80 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(settings.showSiteCounter)}
              onChange={(e) => setSettings({ ...settings, showSiteCounter: e.target.checked })}
              className="rounded border-white/20 bg-white/5"
            />
            Show live visitor counter in footer
          </label>
          <label className="flex items-center gap-2.5 text-sm text-white/80 cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(settings.showBlogViews)}
              onChange={(e) => setSettings({ ...settings, showBlogViews: e.target.checked })}
              className="rounded border-white/20 bg-white/5"
            />
            Show view counts on blog posts
          </label>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 disabled:opacity-50 transition-all"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save Hero & Settings
        </button>
      </div>
    </form>
  );
}

export function AboutSocialEditor({ aboutData, socialData, onSaved }) {
  const [about, setAbout] = useState({
    heading: 'about',
    introduction: '',
    description: '',
    profileImage: '',
    highlights: [],
    stats: [],
    email: '',
    location: '',
    ...(aboutData || {}),
  });

  const [social, setSocial] = useState({
    github: '',
    linkedin: '',
    instagram: '',
    twitter: '',
    email: '',
    phone: '',
    ...(socialData || {}),
  });

  const [newHighlight, setNewHighlight] = useState('');
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (aboutData) setAbout((prev) => ({ ...prev, ...aboutData }));
  }, [aboutData]);

  useEffect(() => {
    if (socialData) setSocial((prev) => ({ ...prev, ...socialData }));
  }, [socialData]);

  const addHighlight = () => {
    if (!newHighlight.trim()) return;
    setAbout({ ...about, highlights: [...(about.highlights || []), newHighlight.trim()] });
    setNewHighlight('');
  };

  const removeHighlight = (idx) => {
    setAbout({
      ...about,
      highlights: (about.highlights || []).filter((_, i) => i !== idx),
    });
  };

  const addStat = () => {
    setAbout({
      ...about,
      stats: [...(about.stats || []), { label: '', value: '' }],
    });
  };

  const updateStat = (idx, key, val) => {
    const next = [...(about.stats || [])];
    next[idx] = { ...next[idx], [key]: val };
    setAbout({ ...about, stats: next });
  };

  const removeStat = (idx) => {
    setAbout({
      ...about,
      stats: (about.stats || []).filter((_, i) => i !== idx),
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      await Promise.all([
        savePortfolioDoc('about', about),
        savePortfolioDoc('socialLinks', social),
      ]);
      setStatus({ type: 'success', text: 'About & Social links saved.' });
      onSaved?.();
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'Failed to save.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <StatusBanner status={status} onClear={() => setStatus(null)} />

      <div className={cardCls}>
        <h3 className="font-heading text-lg font-semibold text-white mb-4">About Section</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>About Heading</label>
              <input
                className={inputCls}
                value={about.heading}
                onChange={(e) => setAbout({ ...about, heading: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Location</label>
              <input
                className={inputCls}
                value={about.location}
                onChange={(e) => setAbout({ ...about, location: e.target.value })}
              />
            </div>
          </div>

          <div>
            <label className={labelCls}>Introduction</label>
            <textarea
              rows={2}
              className={inputCls}
              value={about.introduction}
              onChange={(e) => setAbout({ ...about, introduction: e.target.value })}
            />
          </div>

          <div>
            <label className={labelCls}>Detailed Description</label>
            <textarea
              rows={4}
              className={inputCls}
              value={about.description}
              onChange={(e) => setAbout({ ...about, description: e.target.value })}
            />
          </div>

          <ImageField
            label="About Visual / GIF / Image"
            value={about.profileImage}
            onChange={(url) => setAbout({ ...about, profileImage: url })}
            placeholder="https://... or upload image"
          />

          <div>
            <label className={labelCls}>Highlights</label>
            <div className="flex gap-2 mb-2">
              <input
                className={inputCls}
                value={newHighlight}
                onChange={(e) => setNewHighlight(e.target.value)}
                placeholder="Add highlight bullet..."
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addHighlight();
                  }
                }}
              />
              <button
                type="button"
                onClick={addHighlight}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sm text-white shrink-0"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              {(about.highlights || []).map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-sm text-white/80"
                >
                  <span>
                    {typeof item === 'string'
                      ? item
                      : `${item?.label || ''}${item?.value ? `: ${item.value}` : ''}`}
                  </span>
                  <button
                    type="button"
                    onClick={() => removeHighlight(idx)}
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-medium text-white/60">Statistics & Achievements</label>
              <button
                type="button"
                onClick={addStat}
                className="inline-flex items-center gap-1 text-xs text-white/70 hover:text-white"
              >
                <Plus className="w-3.5 h-3.5" /> Add Stat
              </button>
            </div>
            <div className="space-y-2">
              {(about.stats || []).map((st, idx) => (
                <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                  <input
                    className={`${inputCls} sm:col-span-5`}
                    placeholder="Label (e.g. CGPA)"
                    value={st.label || ''}
                    onChange={(e) => updateStat(idx, 'label', e.target.value)}
                  />
                  <input
                    className={`${inputCls} sm:col-span-6`}
                    placeholder="Value (e.g. 8.05)"
                    value={st.value || ''}
                    onChange={(e) => updateStat(idx, 'value', e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => removeStat(idx)}
                    className="sm:col-span-1 flex justify-end sm:justify-center text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className={cardCls}>
        <h3 className="font-heading text-lg font-semibold text-white mb-4">Social & Contact Links</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>GitHub URL</label>
            <input
              className={inputCls}
              value={social.github}
              onChange={(e) => setSocial({ ...social, github: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>LinkedIn URL</label>
            <input
              className={inputCls}
              value={social.linkedin}
              onChange={(e) => setSocial({ ...social, linkedin: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Instagram URL</label>
            <input
              className={inputCls}
              value={social.instagram}
              onChange={(e) => setSocial({ ...social, instagram: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>X / Twitter URL</label>
            <input
              className={inputCls}
              value={social.twitter}
              onChange={(e) => setSocial({ ...social, twitter: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Public Email</label>
            <input
              className={inputCls}
              value={social.email}
              onChange={(e) => setSocial({ ...social, email: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Phone (optional)</label>
            <input
              className={inputCls}
              value={social.phone}
              onChange={(e) => setSocial({ ...social, phone: e.target.value })}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save About & Social
        </button>
      </div>
    </form>
  );
}

const DEFAULT_CATEGORIES = [
  'Programming Languages',
  'Frontend Development',
  'Backend Development',
  'Databases',
  'Tools & Technologies',
  'AI/ML',
];

export function SkillsManager({ skills = [], onSaved }) {
  const [editing, setEditing] = useState(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null);
  const [filterCat, setFilterCat] = useState('All');
  const formRef = useRef(null);

  const openEditor = (item) => {
    setEditing(item);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  };

  const categories = Array.from(
    new Set([...DEFAULT_CATEGORIES, ...skills.map((s) => s.category).filter(Boolean)])
  );

  const startNew = () =>
    setEditing({
      name: '',
      category: categories[0],
      icon: '',
      level: 'Intermediate',
      order: skills.length + 1,
      active: true,
    });

  const handleSave = async (e) => {
    e.preventDefault();
    if (!editing?.name?.trim()) return;
    setSaving(true);
    setStatus(null);
    try {
      const { id, ...payload } = editing;
      await upsertCollectionItem('skills', id || null, {
        ...payload,
        order: Number(payload.order) || 0,
        active: payload.active !== false,
      });
      setEditing(null);
      setStatus({ type: 'success', text: 'Skill saved.' });
      onSaved?.();
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'Failed to save skill.' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this skill?')) return;
    try {
      await deleteCollectionItem('skills', id);
      setStatus({ type: 'success', text: 'Skill deleted.' });
      onSaved?.();
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  };

  const toggleActive = async (item) => {
    try {
      await upsertCollectionItem('skills', item.id, { active: item.active === false });
      onSaved?.();
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  };

  const filtered =
    filterCat === 'All' ? skills : skills.filter((s) => s.category === filterCat);

  return (
    <div className="space-y-5">
      <StatusBanner status={status} onClear={() => setStatus(null)} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {['All', ...categories].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilterCat(cat)}
              className={`px-3 py-1.5 rounded-full text-xs border transition-colors ${filterCat === cat
                ? 'bg-white text-black border-white font-medium'
                : 'border-white/10 text-white/60 hover:text-white'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black text-xs font-semibold hover:bg-white/90"
        >
          <Plus className="w-3.5 h-3.5" /> Add Skill
        </button>
      </div>

      {editing && (
        <form ref={formRef} onSubmit={handleSave} className={`${cardCls} scroll-mt-20 lg:scroll-mt-6`}>
          <h4 className="font-heading text-base font-semibold text-white mb-4">
            {editing.id ? 'Edit Skill' : 'New Skill'}
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Skill Name *</label>
              <input
                required
                className={inputCls}
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Category</label>
              <input
                list="skill-categories"
                className={inputCls}
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              />
              <datalist id="skill-categories">
                {categories.map((c) => (
                  <option key={c} value={c} />
                ))}
              </datalist>
            </div>
            <div>
              <label className={labelCls}>Proficiency Level (optional)</label>
              <select
                className={inputCls}
                value={editing.level || ''}
                onChange={(e) => setEditing({ ...editing, level: e.target.value })}
              >
                <option value="Beginner" className="bg-black">Beginner</option>
                <option value="Intermediate" className="bg-black">Intermediate</option>
                <option value="Advanced" className="bg-black">Advanced</option>
                <option value="Expert" className="bg-black">Expert</option>
              </select>
            </div>
            <div>
              <label className={labelCls}>Display Order</label>
              <input
                type="number"
                className={inputCls}
                value={editing.order}
                onChange={(e) => setEditing({ ...editing, order: e.target.value })}
              />
            </div>
            <div className="sm:col-span-2">
              <ImageField
                label="Skill Icon Upload or URL (leave empty to auto-fetch icon automatically)"
                value={/^(\/|https?:\/\/|data:image\/)/i.test(editing.icon || '') ? editing.icon : ''}
                onChange={(url) => setEditing({ ...editing, icon: url })}
                placeholder="https://... or upload icon (optional)"
                maxWidth={256}
              />
            </div>
            <label className="flex items-center gap-2 text-sm text-white/80">
              <input
                type="checkbox"
                checked={editing.active !== false}
                onChange={(e) => setEditing({ ...editing, active: e.target.checked })}
              />
              Active on portfolio
            </label>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-4 py-2 rounded-full border border-white/15 text-xs text-white/70 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black text-xs font-semibold"
            >
              {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
              Save
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-white/10 bg-white/[0.02]"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                {/^(\/|https?:\/\/|data:image\/)/i.test(item.icon || '') && (
                  <img src={item.icon} alt="" className="w-5 h-5 object-contain rounded" />
                )}
                <span className="text-sm font-medium text-white truncate">{item.name}</span>
              </div>
              <p className="text-xs text-white/45 truncate mt-0.5">
                {item.category} · #{item.order ?? 0}
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => toggleActive(item)}
                title={item.active === false ? 'Inactive' : 'Active'}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/60"
              >
                {item.active === false ? (
                  <EyeOff className="w-3.5 h-3.5 text-white/30" />
                ) : (
                  <Eye className="w-3.5 h-3.5 text-emerald-400" />
                )}
              </button>
              <button
                type="button"
                onClick={() => openEditor(item)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/60 hover:text-white"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item.id)}
                className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
      {filtered.length === 0 && (
        <p className="text-sm text-white/40 text-center py-8">No skills found in this view.</p>
      )}
    </div>
  );
}

export function EducationManager({ education = [], onSaved }) {
  const [editing, setEditing] = useState(null);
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
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      currentlyStudying: false,
      description: '',
      grade: '',
      logo: '',
      order: education.length + 1,
    });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      const { id, ...payload } = editing;
      await upsertCollectionItem('education', id || null, {
        ...payload,
        order: Number(payload.order) || 0,
      });
      setEditing(null);
      setStatus({ type: 'success', text: 'Education entry saved.' });
      onSaved?.();
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this education entry?')) return;
    try {
      await deleteCollectionItem('education', id);
      setStatus({ type: 'success', text: 'Education entry deleted.' });
      onSaved?.();
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  };

  return (
    <div className="space-y-5">
      <StatusBanner status={status} onClear={() => setStatus(null)} />
      <div className="flex justify-between items-center">
        <h3 className="font-heading text-lg font-semibold text-white">Education Entries</h3>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black text-xs font-semibold"
        >
          <Plus className="w-3.5 h-3.5" /> Add Education
        </button>
      </div>

      {editing && (
        <form ref={formRef} onSubmit={handleSave} className={`${cardCls} scroll-mt-20 lg:scroll-mt-6`}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className={labelCls}>Institution Name *</label>
              <input
                required
                className={inputCls}
                value={editing.institution}
                onChange={(e) => setEditing({ ...editing, institution: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Degree *</label>
              <input
                required
                className={inputCls}
                value={editing.degree}
                onChange={(e) => setEditing({ ...editing, degree: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Field of Study</label>
              <input
                className={inputCls}
                value={editing.field}
                onChange={(e) => setEditing({ ...editing, field: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Start Date</label>
              <input
                className={inputCls}
                placeholder="2024"
                value={editing.startDate}
                onChange={(e) => setEditing({ ...editing, startDate: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>End Date</label>
              <input
                className={inputCls}
                placeholder="2028"
                disabled={editing.currentlyStudying}
                value={editing.currentlyStudying ? 'Present' : editing.endDate}
                onChange={(e) => setEditing({ ...editing, endDate: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Grade / CGPA</label>
              <input
                className={inputCls}
                placeholder="8.05 CGPA"
                value={editing.grade}
                onChange={(e) => setEditing({ ...editing, grade: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Display Order</label>
              <input
                type="number"
                className={inputCls}
                value={editing.order}
                onChange={(e) => setEditing({ ...editing, order: e.target.value })}
              />
            </div>
            <div className="sm:col-span-2">
              <label className="flex items-center gap-2 text-sm text-white/80">
                <input
                  type="checkbox"
                  checked={Boolean(editing.currentlyStudying)}
                  onChange={(e) =>
                    setEditing({ ...editing, currentlyStudying: e.target.checked })
                  }
                />
                Currently studying here
              </label>
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Description</label>
              <textarea
                rows={3}
                className={inputCls}
                value={editing.description}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              />
            </div>
            <div className="sm:col-span-2">
              <ImageField
                label="Institution Logo"
                value={editing.logo || ''}
                onChange={(url) => setEditing({ ...editing, logo: url })}
                maxWidth={256}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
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
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black text-xs font-semibold"
            >
              {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
              Save Education
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {education.map((edu) => (
          <div
            key={edu.id}
            className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.02]"
          >
            <div>
              <h4 className="text-sm font-semibold text-white">{edu.institution}</h4>
              <p className="text-xs text-white/60">
                {edu.degree} {edu.field ? `· ${edu.field}` : ''} {edu.grade ? `· ${edu.grade}` : ''}
              </p>
              <p className="text-xs text-white/40 mt-0.5">
                {edu.startDate} – {edu.currentlyStudying ? 'Present' : edu.endDate}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => openEditor(edu)}
                className="p-2 rounded-lg hover:bg-white/10 text-white/70 hover:text-white"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(edu.id)}
                className="p-2 rounded-lg hover:bg-red-500/10 text-red-400"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ExperienceManager({ experiences = [], onSaved }) {
  const [editing, setEditing] = useState(null);
  const [bulletInput, setBulletInput] = useState('');
  const [techInput, setTechInput] = useState('');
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
      company: '',
      role: '',
      employmentType: 'Internship',
      startDate: '',
      endDate: '',
      currentlyWorking: false,
      location: '',
      description: '',
      bullets: [],
      technologies: [],
      roles: [],
      logo: '',
      link: '',
      order: experiences.length + 1,
    });

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      const { id, ...payload } = editing;
      const period = `${payload.startDate || ''}${payload.startDate ? ' – ' : ''
        }${payload.currentlyWorking ? 'Present' : payload.endDate || ''}`;
      await upsertCollectionItem('experience', id || null, {
        ...payload,
        period: payload.period || period,
        order: Number(payload.order) || 0,
      });
      setEditing(null);
      setStatus({ type: 'success', text: 'Experience saved.' });
      onSaved?.();
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this experience entry?')) return;
    try {
      await deleteCollectionItem('experience', id);
      setStatus({ type: 'success', text: 'Experience deleted.' });
      onSaved?.();
    } catch (err) {
      setStatus({ type: 'error', text: err.message });
    }
  };

  const moveOrder = async (idx, dir) => {
    const target = experiences[idx + dir];
    if (!target) return;
    const curr = experiences[idx];
    await Promise.all([
      upsertCollectionItem('experience', curr.id, { order: target.order ?? idx + dir }),
      upsertCollectionItem('experience', target.id, { order: curr.order ?? idx }),
    ]);
    onSaved?.();
  };

  return (
    <div className="space-y-5">
      <StatusBanner status={status} onClear={() => setStatus(null)} />
      <div className="flex justify-between items-center">
        <h3 className="font-heading text-lg font-semibold text-white">Work Experience</h3>
        <button
          type="button"
          onClick={startNew}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black text-xs font-semibold"
        >
          <Plus className="w-3.5 h-3.5" /> Add Experience
        </button>
      </div>

      {editing && (
        <form ref={formRef} onSubmit={handleSave} className={`${cardCls} scroll-mt-20 lg:scroll-mt-6`}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Company / Organization *</label>
              <input
                required
                className={inputCls}
                value={editing.company}
                onChange={(e) => setEditing({ ...editing, company: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Role / Position *</label>
              <input
                required
                className={inputCls}
                value={editing.role}
                onChange={(e) => setEditing({ ...editing, role: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Employment Type</label>
              <input
                className={inputCls}
                value={editing.employmentType || ''}
                onChange={(e) => setEditing({ ...editing, employmentType: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Location</label>
              <input
                className={inputCls}
                value={editing.location || ''}
                onChange={(e) => setEditing({ ...editing, location: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Start Date</label>
              <input
                className={inputCls}
                placeholder="Jan 2026"
                value={editing.startDate || ''}
                onChange={(e) => setEditing({ ...editing, startDate: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>End Date</label>
              <input
                className={inputCls}
                disabled={editing.currentlyWorking}
                value={editing.currentlyWorking ? 'Present' : editing.endDate || ''}
                onChange={(e) => setEditing({ ...editing, endDate: e.target.value })}
              />
            </div>
            <div>
              <label className={labelCls}>Company URL</label>
              <input
                className={inputCls}
                value={editing.link || ''}
                onChange={(e) => setEditing({ ...editing, link: e.target.value })}
              />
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
            <div className="sm:col-span-2">
              <label className="flex items-center gap-2 text-sm text-white/80">
                <input
                  type="checkbox"
                  checked={Boolean(editing.currentlyWorking)}
                  onChange={(e) =>
                    setEditing({ ...editing, currentlyWorking: e.target.checked })
                  }
                />
                Currently working here
              </label>
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Description</label>
              <textarea
                rows={3}
                className={inputCls}
                value={editing.description || ''}
                onChange={(e) => setEditing({ ...editing, description: e.target.value })}
              />
            </div>
            <div className="sm:col-span-2">
              <label className={labelCls}>Responsibilities / Bullet Points</label>
              <div className="flex gap-2 mb-2">
                <input
                  className={inputCls}
                  value={bulletInput}
                  onChange={(e) => setBulletInput(e.target.value)}
                  placeholder="Add responsibility..."
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      if (!bulletInput.trim()) return;
                      setEditing({
                        ...editing,
                        bullets: [...(editing.bullets || []), bulletInput.trim()],
                      });
                      setBulletInput('');
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!bulletInput.trim()) return;
                    setEditing({
                      ...editing,
                      bullets: [...(editing.bullets || []), bulletInput.trim()],
                    });
                    setBulletInput('');
                  }}
                  className="px-4 py-2 rounded-xl bg-white/10 text-white text-xs"
                >
                  Add
                </button>
              </div>
              <div className="space-y-1.5">
                {(editing.bullets || []).map((b, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-white/[0.03] text-xs text-white/80"
                  >
                    <span>{b}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setEditing({
                          ...editing,
                          bullets: editing.bullets.filter((_, idx) => idx !== i),
                        })
                      }
                      className="text-red-400"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className={labelCls}>Technologies Used</label>
              <div className="flex gap-2 mb-2">
                <input
                  className={inputCls}
                  value={techInput}
                  onChange={(e) => setTechInput(e.target.value)}
                  placeholder="React, Node.js, Firebase..."
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      if (!techInput.trim()) return;
                      setEditing({
                        ...editing,
                        technologies: [...(editing.technologies || []), techInput.trim()],
                      });
                      setTechInput('');
                    }
                  }}
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!techInput.trim()) return;
                    setEditing({
                      ...editing,
                      technologies: [...(editing.technologies || []), techInput.trim()],
                    });
                    setTechInput('');
                  }}
                  className="px-4 py-2 rounded-xl bg-white/10 text-white text-xs"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(editing.technologies || []).map((t, i) => (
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
                          technologies: editing.technologies.filter((_, idx) => idx !== i),
                        })
                      }
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="sm:col-span-2">
              <ImageField
                label="Company Logo"
                value={editing.logo || ''}
                onChange={(url) => setEditing({ ...editing, logo: url })}
                maxWidth={256}
              />
            </div>

            {/* Role Progression / Promotions */}
            <div className="sm:col-span-2 pt-3 border-t border-white/10 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <label className="block text-xs font-semibold text-white">
                    Role Progression / Promotions (optional)
                  </label>
                  <p className="text-[11px] text-white/45">
                    Add multiple roles under the same company (newest first) to show promotions on the timeline.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setEditing({
                      ...editing,
                      roles: [
                        ...(editing.roles || []),
                        {
                          title: '',
                          period: '',
                          highlight: 'Promoted',
                          description: '',
                          bullets: [],
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs text-white"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Promoted Role
                </button>
              </div>

              {(editing.roles || []).map((r, rIdx) => (
                <div
                  key={rIdx}
                  className="p-3.5 rounded-xl border border-white/10 bg-black/40 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono text-white/50">
                      Role #{rIdx + 1} {rIdx === 0 ? '(Latest)' : ''}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={rIdx === 0}
                        onClick={() => {
                          const next = [...editing.roles];
                          [next[rIdx - 1], next[rIdx]] = [next[rIdx], next[rIdx - 1]];
                          setEditing({ ...editing, roles: next });
                        }}
                        className="p-1 rounded hover:bg-white/10 text-white/60 disabled:opacity-30"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={rIdx === editing.roles.length - 1}
                        onClick={() => {
                          const next = [...editing.roles];
                          [next[rIdx + 1], next[rIdx]] = [next[rIdx], next[rIdx + 1]];
                          setEditing({ ...editing, roles: next });
                        }}
                        className="p-1 rounded hover:bg-white/10 text-white/60 disabled:opacity-30"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setEditing({
                            ...editing,
                            roles: editing.roles.filter((_, idx) => idx !== rIdx),
                          })
                        }
                        className="p-1 rounded hover:bg-red-500/10 text-red-400"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    <input
                      className={inputCls}
                      placeholder="Role Title (e.g. Lead Developer)"
                      value={r.title || ''}
                      onChange={(e) => {
                        const next = [...editing.roles];
                        next[rIdx] = { ...next[rIdx], title: e.target.value };
                        setEditing({ ...editing, roles: next });
                      }}
                    />
                    <input
                      className={inputCls}
                      placeholder="Period (e.g. Sep 2026 – Nov 2026)"
                      value={r.period || ''}
                      onChange={(e) => {
                        const next = [...editing.roles];
                        next[rIdx] = { ...next[rIdx], period: e.target.value };
                        setEditing({ ...editing, roles: next });
                      }}
                    />
                    <input
                      className={inputCls}
                      placeholder="Badge (e.g. Promoted)"
                      value={r.highlight || ''}
                      onChange={(e) => {
                        const next = [...editing.roles];
                        next[rIdx] = { ...next[rIdx], highlight: e.target.value };
                        setEditing({ ...editing, roles: next });
                      }}
                    />
                  </div>

                  <textarea
                    rows={2}
                    className={inputCls}
                    placeholder="Optional role summary..."
                    value={r.description || ''}
                    onChange={(e) => {
                      const next = [...editing.roles];
                      next[rIdx] = { ...next[rIdx], description: e.target.value };
                      setEditing({ ...editing, roles: next });
                    }}
                  />

                  <textarea
                    rows={2}
                    className={inputCls}
                    placeholder="Role bullet points (one per line)..."
                    value={(r.bullets || []).join('\n')}
                    onChange={(e) => {
                      const next = [...editing.roles];
                      next[rIdx] = {
                        ...next[rIdx],
                        bullets: e.target.value.split('\n').filter((line) => line.trim() !== ''),
                      };
                      setEditing({ ...editing, roles: next });
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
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
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black text-xs font-semibold"
            >
              {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
              Save Experience
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {experiences.map((exp, idx) => (
          <div
            key={exp.id}
            className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl border border-white/10 bg-white/[0.02]"
          >
            <div>
              <h4 className="text-sm font-semibold text-white">
                {exp.role} · <span className="text-white/70">{exp.company}</span>
              </h4>
              <p className="text-xs text-white/45 mt-0.5">
                {exp.period || `${exp.startDate} – ${exp.currentlyWorking ? 'Present' : exp.endDate}`} ·{' '}
                {exp.location}
              </p>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => moveOrder(idx, -1)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/60 disabled:opacity-30"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                disabled={idx === experiences.length - 1}
                onClick={() => moveOrder(idx, 1)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/60 disabled:opacity-30"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => openEditor(exp)}
                className="p-1.5 rounded-lg hover:bg-white/10 text-white/70"
              >
                <Edit3 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(exp.id)}
                className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-400"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ActivityBentoEditor({ activityData, onSaved }) {
  const [form, setForm] = useState({
    statusText: 'Building creatokite.in & AI',
    statusActive: true,
    bookTitle: 'Zero to One',
    bookAuthor: 'Peter Thiel',
    bookBadge: '0 → 1',
    bookCoverUrl: '/zero-to-one-cover.png',
    locationLabel: 'Gwalior, India',
    timezoneLabel: 'IST',
    musicTitle: 'Kaahe Mose',
    musicArtist: 'Garvit - Priyansh • Spotify',
    musicUrl: 'https://open.spotify.com/search/Kaahe%20Mose%20Garvit%20Priyansh',
    musicCoverUrl: '/music-kaahe-mose.jpg',
    upcomingBadge: 'In Stealth',
    upcomingBannerText: 'launching soon',
    upcomingTitle: '(some thing special )',
    upcomingDescription: 'Next-level design currently will going to engineer...(just kidding)',
    learningTitle: 'Learning System Design & Architecture',
    learningDescription:
      'Deep-diving into high-throughput distributed contracts, Redis caching & scalable backend services.',
    learningGifUrl: '/bongo-cat.gif',
    quotes: [
      'The most contrarian thing of all is not to oppose the crowd, but to think for yourself.',
      "Every moment in business happens only once. The next Bill Gates will not build an operating system. If you are copying these people, you aren't learning from them.",
      'Zero to one: Creating something new takes us from 0 to 1; copying things takes us from 1 to n.',
      'Monopoly is the condition of every successful business. All happy companies are different; each one earns a monopoly by solving a unique problem.',
    ],
    ...(activityData || {}),
  });

  const [newQuote, setNewQuote] = useState('');
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState(null);

  useEffect(() => {
    if (activityData) setForm((prev) => ({ ...prev, ...activityData }));
  }, [activityData]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setStatus(null);
    try {
      await savePortfolioDoc('activity', form);
      setStatus({ type: 'success', text: 'Activity & Proof Bento cards saved to Firestore.' });
      onSaved?.();
    } catch (err) {
      setStatus({ type: 'error', text: err.message || 'Failed to save Activity & Proof.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <StatusBanner status={status} onClear={() => setStatus(null)} />

      {/* Active Status + Local Time */}
      <div className={cardCls}>
        <h3 className="font-heading text-lg font-semibold text-white mb-4">
          Active Status &amp; Local Time
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className={labelCls}>Active Status Text</label>
            <input
              className={inputCls}
              value={form.statusText}
              onChange={(e) => setForm({ ...form, statusText: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Location Label</label>
            <input
              className={inputCls}
              value={form.locationLabel}
              onChange={(e) => setForm({ ...form, locationLabel: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Timezone Label</label>
            <input
              className={inputCls}
              value={form.timezoneLabel}
              onChange={(e) => setForm({ ...form, timezoneLabel: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* Currently Reading */}
      <div className={cardCls}>
        <h3 className="font-heading text-lg font-semibold text-white mb-4">Currently Reading</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className={labelCls}>Book Title</label>
            <input
              className={inputCls}
              value={form.bookTitle}
              onChange={(e) => setForm({ ...form, bookTitle: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Author</label>
            <input
              className={inputCls}
              value={form.bookAuthor}
              onChange={(e) => setForm({ ...form, bookAuthor: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Top Badge</label>
            <input
              className={inputCls}
              value={form.bookBadge}
              onChange={(e) => setForm({ ...form, bookBadge: e.target.value })}
            />
          </div>
          <div className="sm:col-span-3">
            <ImageField
              label="Book Cover Background Image"
              value={form.bookCoverUrl}
              onChange={(url) => setForm({ ...form, bookCoverUrl: url })}
              folder="portfolio/activity"
              maxWidth={800}
            />
          </div>
        </div>
      </div>

      {/* On Repeat (Music) */}
      <div className={cardCls}>
        <h3 className="font-heading text-lg font-semibold text-white mb-4">On Repeat (Music)</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Song Title</label>
            <input
              className={inputCls}
              value={form.musicTitle}
              onChange={(e) => setForm({ ...form, musicTitle: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Artist · Platform</label>
            <input
              className={inputCls}
              value={form.musicArtist}
              onChange={(e) => setForm({ ...form, musicArtist: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Spotify / Track URL</label>
            <input
              className={inputCls}
              value={form.musicUrl}
              onChange={(e) => setForm({ ...form, musicUrl: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <ImageField
              label="Album Cover Art"
              value={form.musicCoverUrl}
              onChange={(url) => setForm({ ...form, musicCoverUrl: url })}
              folder="portfolio/activity"
              maxWidth={512}
            />
          </div>
        </div>
      </div>

      {/* Upcoming Project */}
      <div className={cardCls}>
        <h3 className="font-heading text-lg font-semibold text-white mb-4">Upcoming Project</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Status Badge</label>
            <input
              className={inputCls}
              value={form.upcomingBadge}
              onChange={(e) => setForm({ ...form, upcomingBadge: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Banner Text</label>
            <input
              className={inputCls}
              value={form.upcomingBannerText}
              onChange={(e) => setForm({ ...form, upcomingBannerText: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Project Title</label>
            <input
              className={inputCls}
              value={form.upcomingTitle}
              onChange={(e) => setForm({ ...form, upcomingTitle: e.target.value })}
            />
          </div>
          <div className="sm:col-span-2">
            <label className={labelCls}>Description</label>
            <textarea
              rows={2}
              className={inputCls}
              value={form.upcomingDescription}
              onChange={(e) => setForm({ ...form, upcomingDescription: e.target.value })}
            />
          </div>
        </div>
      </div>

      {/* System Design & Quotes */}
      <div className={cardCls}>
        <h3 className="font-heading text-lg font-semibold text-white mb-4">
          System Design &amp; Rotating Quotes
        </h3>
        <div className="space-y-4">
          <div>
            <label className={labelCls}>Card Title</label>
            <input
              className={inputCls}
              value={form.learningTitle}
              onChange={(e) => setForm({ ...form, learningTitle: e.target.value })}
            />
          </div>
          <div>
            <label className={labelCls}>Card Description</label>
            <textarea
              rows={2}
              className={inputCls}
              value={form.learningDescription}
              onChange={(e) => setForm({ ...form, learningDescription: e.target.value })}
            />
          </div>
          <ImageField
            label="Corner GIF / Avatar"
            value={form.learningGifUrl}
            onChange={(url) => setForm({ ...form, learningGifUrl: url })}
            folder="portfolio/activity"
            maxWidth={400}
          />

          <div>
            <label className={labelCls}>Rotating Quotes</label>
            <div className="flex gap-2 mb-2">
              <input
                className={inputCls}
                value={newQuote}
                onChange={(e) => setNewQuote(e.target.value)}
                placeholder="Add an insight or quote..."
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    if (!newQuote.trim()) return;
                    setForm({ ...form, quotes: [...(form.quotes || []), newQuote.trim()] });
                    setNewQuote('');
                  }
                }}
              />
              <button
                type="button"
                onClick={() => {
                  if (!newQuote.trim()) return;
                  setForm({ ...form, quotes: [...(form.quotes || []), newQuote.trim()] });
                  setNewQuote('');
                }}
                className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sm text-white shrink-0"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              {(form.quotes || []).map((q, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white/80"
                >
                  <span className="italic">{q}</span>
                  <button
                    type="button"
                    onClick={() =>
                      setForm({
                        ...form,
                        quotes: form.quotes.filter((_, idx) => idx !== i),
                      })
                    }
                    className="text-red-400 hover:text-red-300 shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 disabled:opacity-50"
        >
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save Activity &amp; Proof
        </button>
      </div>
    </form>
  );
}
