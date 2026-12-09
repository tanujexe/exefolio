import React, { useState } from 'react';
import { 
  ArrowLeft, 
  Search, 
  BookOpen, 
  Clock, 
  Eye,
  Tag, 
  ArrowRight,
  Share2,
  Check,
  Sparkles,
  FileText
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useBlogsData } from '../hooks/usePortfolioCMS';
import { useSEO } from '../hooks/useSEO';
import { useRealtimeCounter } from '../hooks/useRealtimeCounter';

function BlogViewCount({ noteId }) {
  const views = useRealtimeCounter(`counters/blogs/${noteId}`, { increment: false });
  if (views === null) return null;
  return (
    <span className="inline-flex items-center gap-1 text-xs font-sans text-zinc-400">
      <Eye className="w-3 h-3 text-emerald-500" />
      <span>{views.toLocaleString()}</span>
    </span>
  );
}

export function BlogPage() {
  useSEO({
    title: 'Engineering Blog & Notes',
    description:
      'Hands-on engineering blog by Tanuj Agrawal covering turning an old Android phone into a Linux server with Termux, SSH, Tailscale, Cloudflare Tunnels, and tmux.',
    canonical: 'https://tanujagrawal.dev/blog',
    type: 'blog',
  });

  const { data: technicalNotes } = useBlogsData();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [copiedId, setCopiedId] = useState(null);

  const handleShareNote = async (e, note) => {
    e.preventDefault();
    e.stopPropagation();
    const noteSlug = note.slug || note.id;
    const shareUrl = `${window.location.origin}/blog/${noteSlug}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: note.title, text: note.subtitle, url: shareUrl });
        return;
      } catch {
        // Fallback to copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedId(noteSlug);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Ignore clipboard error
    }
  };

  const categories = ['All', ...Array.from(new Set(technicalNotes.map((n) => n.category)))];

  const filteredNotes = technicalNotes.filter((note) => {
    const matchesCategory = selectedCategory === 'All' || note.category === selectedCategory;
    const matchesSearch = 
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-8 space-y-8 w-full">
      {/* Top Breadcrumb */}
      <div>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-sans font-medium text-zinc-400 hover:text-white transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2">
            Engineering Journal
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 font-sans">
            Hands-on notes on Linux, networking, self-hosting, and building infrastructure from first principles.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 text-xs font-sans font-medium text-zinc-400">
          <BookOpen className="w-3.5 h-3.5 text-zinc-300" />
          <span>{technicalNotes.length} {technicalNotes.length === 1 ? 'Article' : 'Articles'}</span>
        </div>
      </div>

      {/* Search and Category Filter Toolbar */}
      <div className="space-y-3">
        {/* Search input */}
        <div className="relative">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search engineering notes by title, topic, or keyword..."
            className="w-full pl-10 pr-4 py-2.5 bg-zinc-950/80 border border-zinc-800 rounded-xl text-xs sm:text-sm font-sans text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-zinc-600 transition"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5 font-sans text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg border transition-colors ${
                selectedCategory === cat
                  ? 'bg-white text-black font-semibold border-white'
                  : 'bg-zinc-950/80 text-zinc-400 border-zinc-800 hover:text-white hover:border-zinc-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Notes List */}
      <div className="space-y-4">
        {filteredNotes.length === 0 ? (
          <div className="p-8 text-center rounded-2xl bg-zinc-950/40 border border-zinc-800 text-zinc-500 font-sans text-xs sm:text-sm">
            No engineering notes found matching "{searchQuery}".
          </div>
        ) : (
          filteredNotes.map((note) => (
            <Link
              key={note.id}
              to={`/blog/${note.id}`}
              className="block group p-5 sm:p-6 rounded-2xl bg-zinc-950/80 hover:bg-zinc-900/50 border border-zinc-800/80 hover:border-zinc-700 transition-all space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded bg-zinc-900 text-zinc-300 border border-zinc-800">
                    {note.category}
                  </span>
                  <span className="text-xs font-sans text-zinc-500">
                    {note.date}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={(e) => handleShareNote(e, note)}
                    title="Copy shareable link"
                    className="inline-flex items-center gap-1 text-xs font-sans font-medium text-zinc-400 hover:text-white px-2 py-0.5 rounded-md bg-zinc-900/80 border border-zinc-800 hover:border-zinc-700 transition cursor-pointer"
                  >
                    {copiedId === note.id ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3 h-3" />
                        <span>Share</span>
                      </>
                    )}
                  </button>

                  <BlogViewCount noteId={note.id} />

                  <div className="flex items-center gap-1 text-xs font-sans text-zinc-400">
                    <Clock className="w-3 h-3" />
                    <span>{note.readTime}</span>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-base sm:text-lg font-bold text-zinc-100 group-hover:text-white transition-colors flex items-center justify-between">
                  <span>{note.title}</span>
                  <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-white group-hover:translate-x-1 transition-all shrink-0 ml-2" />
                </h2>
                <p className="text-xs sm:text-sm font-sans text-zinc-400 mt-0.5">
                  {note.subtitle}
                </p>
              </div>

              <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                {note.summary}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {note.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900/80 text-zinc-400 border border-zinc-800/60"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
