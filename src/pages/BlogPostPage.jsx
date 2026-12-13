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
import { useBlogPostData, useBlogsData } from '../hooks/usePortfolioCMS';
import { useSEO } from '../hooks/useSEO';
import { useRealtimeCounter } from '../hooks/useRealtimeCounter';
import { normalizeBlogHtml } from '../utils/markdownParser';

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

  const { post: note, loading } = useBlogPostData(slug);
  const { data: allBlogs } = useBlogsData();
  const noteKey = note ? note.slug || note.id : null;
  const views = useRealtimeCounter(noteKey ? `counters/blogs/${noteKey}` : null, {
    increment: Boolean(noteKey),
  });

  useSEO({
    title: note ? note.seoTitle || note.title : 'Article Not Found',
    description: note ? note.seoDescription || note.summary : 'The requested blog post could not be found.',
    canonical: noteKey ? `https://tanujagrawal.dev/blog/${noteKey}` : undefined,
    type: note ? 'article' : 'website',
    noindex: !note && !loading,
  });

  if (loading && !note) {
    return <div className="py-24 text-center text-sm text-zinc-500">Loading article...</div>;
  }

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

      {/* Cover Image (CMS) */}
      {note.coverImage && (
        <div className="rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
          <img src={note.coverImage} alt={note.title} className="w-full max-h-96 object-cover" />
        </div>
      )}

      {/* TL;DR Summary */}
      <div className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
        <span className="text-zinc-950 dark:text-white font-mono text-[11px] font-bold block mb-1">
          TL;DR
        </span>
        {note.summary}
      </div>

      {/* Article Body */}
      {note.contentHtml ? (
        <div
          className="text-sm sm:text-[15px] text-zinc-700 dark:text-zinc-300 leading-relaxed space-y-4 [&_h1]:text-2xl [&_h1]:sm:text-3xl [&_h1]:font-bold [&_h1]:text-zinc-950 [&_h1]:dark:text-white [&_h1]:font-display [&_h1]:pt-4 [&_h2]:text-lg [&_h2]:sm:text-xl [&_h2]:font-bold [&_h2]:text-zinc-950 [&_h2]:dark:text-white [&_h2]:font-display [&_h2]:pt-5 [&_h2]:border-t [&_h2]:border-zinc-200 [&_h2]:dark:border-zinc-800/80 [&_h3]:text-base [&_h3]:sm:text-lg [&_h3]:font-semibold [&_h3]:text-zinc-900 [&_h3]:dark:text-zinc-100 [&_h3]:pt-3 [&_strong]:font-semibold [&_strong]:text-zinc-950 [&_strong]:dark:text-white [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1.5 [&_hr]:border-zinc-200 [&_hr]:dark:border-zinc-800 [&_hr]:my-6 [&_blockquote]:border-l-2 [&_blockquote]:border-emerald-500 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-zinc-600 [&_blockquote]:dark:text-zinc-400 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:rounded [&_code]:bg-zinc-100 [&_code]:dark:bg-zinc-900 [&_code]:font-mono [&_code]:text-[12px] [&_pre]:p-4 [&_pre]:rounded-xl [&_pre]:bg-zinc-950 [&_pre]:text-zinc-100 [&_pre]:overflow-x-auto [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_a]:text-emerald-600 [&_a]:dark:text-emerald-400 [&_a]:underline [&_img]:rounded-xl [&_img]:my-4"
          dangerouslySetInnerHTML={{ __html: normalizeBlogHtml(note.contentHtml) }}
        />
      ) : (
      <div className="space-y-4 text-sm sm:text-[15px] text-zinc-700 dark:text-zinc-300 leading-relaxed">
        {(note.content || '').split('\n\n').map((paragraph, idx) => {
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
      )}

      {/* Tags & Bottom Share */}
      <footer className="pt-5 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <Tag className="w-3.5 h-3.5 text-zinc-500" />
          {(note.tags || []).map((tag) => (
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

      {/* Related Blogs */}
      {allBlogs.filter((b) => (b.slug || b.id) !== noteKey).length > 0 && (
        <section className="pt-6 border-t border-zinc-200 dark:border-zinc-800 space-y-3">
          <h3 className="text-sm font-semibold text-zinc-900 dark:text-white font-display">
            More Articles
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {allBlogs
              .filter((b) => (b.slug || b.id) !== noteKey)
              .slice(0, 2)
              .map((rel) => {
                const relSlug = rel.slug || rel.id;
                return (
                  <Link
                    key={relSlug}
                    to={`/blog/${relSlug}`}
                    className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 transition block"
                  >
                    <p className="text-sm font-semibold text-zinc-900 dark:text-white line-clamp-1">
                      {rel.title}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 mt-1">
                      {rel.summary}
                    </p>
                  </Link>
                );
              })}
          </div>
        </section>
      )}
    </article>
  );
}
