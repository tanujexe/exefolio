import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Eye,
  Tag,
  Share2,
  Check,
  Link2,
} from 'lucide-react';
import { technicalNotes } from '../data/technicalNotes';
import { useSEO } from '../hooks/useSEO';
import { useRealtimeCounter } from '../hooks/useRealtimeCounter';

function renderInlineFormatting(text) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 font-mono text-[12px]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-zinc-950 dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export function BlogPostPage() {
  const { slug } = useParams();
  const [copied, setCopied] = useState(false);

  const note = technicalNotes.find((n) => n.id === slug);
  const views = useRealtimeCounter(note ? `counters/blogs/${note.id}` : null, {
    increment: Boolean(note),
  });

  useSEO({
    title: note ? note.title : 'Article Not Found',
    description: note ? note.summary : 'The requested blog post could not be found.',
    canonical: note ? `https://tanujagrawal.dev/blog/${note.id}` : undefined,
    type: note ? 'article' : 'website',
    noindex: !note,
  });

  if (!note) {
    return (
      <div className="py-24 text-center max-w-xl mx-auto space-y-4 font-sans">
        <h1 className="text-2xl font-bold text-zinc-950 dark:text-white font-display">
          Article not found
        </h1>
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          The requested blog post does not exist or may have moved.
        </p>
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-950 dark:bg-white text-white dark:text-black font-semibold text-xs transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Blog</span>
        </Link>
      </div>
    );
  }

  const shareUrl = `${window.location.origin}/blog/${note.id}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: note.title,
          text: note.subtitle,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    handleCopyLink();
  };

  return (
    <article className="py-8 space-y-8 max-w-3xl mx-auto font-sans">
      {/* Top Breadcrumb + Share */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Blog</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 transition cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Link2 className="w-3.5 h-3.5" />}
            <span>{copied ? 'Link Copied!' : 'Copy Link'}</span>
          </button>

          <button
            type="button"
            onClick={handleNativeShare}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-950 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-black transition cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* Article Header */}
      <header className="space-y-3 border-b border-zinc-200 dark:border-zinc-800 pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-sans text-zinc-500 dark:text-zinc-400">
          <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800">
            {note.category}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            {note.date}
          </span>
          <span>&bull;</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {note.readTime}
          </span>
          {views !== null && (
            <>
              <span>&bull;</span>
              <span className="flex items-center gap-1 text-zinc-600 dark:text-zinc-300 font-medium">
                <Eye className="w-3 h-3 text-emerald-500" />
                {views.toLocaleString()} {views === 1 ? 'view' : 'views'}
              </span>
            </>
          )}
        </div>

        <h1 className="text-2xl sm:text-4xl font-bold text-zinc-950 dark:text-white tracking-tight font-display leading-snug">
          {note.title}
        </h1>

        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-sans">
          {note.subtitle}
        </p>
      </header>

      {/* TL;DR Summary */}
      <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
        <span className="text-zinc-950 dark:text-white font-mono text-[11px] font-bold block mb-1">
          TL;DR
        </span>
        {note.summary}
      </div>

      {/* Article Body */}
      <div className="space-y-4 text-sm sm:text-[15px] text-zinc-700 dark:text-zinc-300 leading-relaxed">
        {note.content.split('\n\n').map((paragraph, idx) => {
          if (paragraph.startsWith('### ')) {
            return (
              <h2
                key={idx}
                className="text-lg sm:text-xl font-bold text-zinc-950 dark:text-white font-display pt-4 border-t border-zinc-200 dark:border-zinc-800/80"
              >
                {paragraph.replace('### ', '')}
              </h2>
            );
          }
          if (paragraph.startsWith('```')) {
            const lines = paragraph.split('\n');
            const code = lines.slice(1, -1).join('\n');
            return (
              <pre
                key={idx}
                className="p-4 rounded-xl bg-zinc-950 border border-zinc-800 font-mono text-xs text-zinc-200 overflow-x-auto"
              >
                <code>{code}</code>
              </pre>
            );
          }
          if (paragraph.startsWith('1. ') || paragraph.startsWith('- ')) {
            const items = paragraph.split('\n');
            return (
              <ul key={idx} className="space-y-1.5 list-disc pl-5">
                {items.map((item, iIdx) => (
                  <li key={iIdx}>
                    {renderInlineFormatting(item.replace(/^[0-9]+\.\s+|^-\s+/, ''))}
                  </li>
                ))}
              </ul>
            );
          }
          return (
            <p key={idx} className="leading-relaxed">
              {renderInlineFormatting(paragraph)}
            </p>
          );
        })}
      </div>

      {/* Tags & Bottom Share */}
      <footer className="pt-5 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <Tag className="w-3.5 h-3.5 text-zinc-500" />
          {note.tags.map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800"
            >
              #{tag}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={handleCopyLink}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 transition cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Share2 className="w-3.5 h-3.5" />}
          <span>{copied ? 'Copied URL!' : 'Copy Article URL'}</span>
        </button>
      </footer>
    </article>
  );
}
