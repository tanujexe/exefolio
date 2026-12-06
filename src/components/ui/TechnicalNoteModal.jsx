import React, { useEffect } from 'react';
import { X, Clock, Calendar, Tag, BookOpen, Share2, Check } from 'lucide-react';

function renderInlineFormatting(text) {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="px-1.5 py-0.5 rounded bg-zinc-900 text-zinc-200 border border-zinc-800 font-mono text-[11px]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export function TechnicalNoteModal({ note, onClose }) {
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!note) return null;

  function handleCopy() {
    const shareUrl = `${window.location.origin}/blog/${note.id}`;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl max-h-[85vh] flex flex-col bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden text-left"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-zinc-800/80 bg-zinc-900/40 flex items-start justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-zinc-400">
              <span className="px-2 py-0.5 rounded bg-zinc-800 text-zinc-200 border border-zinc-700">
                {note.category}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3 text-zinc-500" />
                {note.date}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3 text-zinc-500" />
                {note.readTime}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
              {note.title}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-sans">
              {note.subtitle}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 transition shrink-0"
            aria-label="Close Note"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 text-zinc-300 text-sm leading-relaxed font-sans">
          {/* Executive Summary */}
          <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800 text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans">
            <span className="text-white font-mono text-[11px] font-bold block mb-1">TL;DR:</span>
            {note.summary}
          </div>

          {/* Formatted Content */}
          <div className="prose prose-invert prose-zinc max-w-none text-xs sm:text-sm space-y-4">
            {note.content.split('\n\n').map((paragraph, idx) => {
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={idx} className="text-base sm:text-lg font-bold text-white pt-3 border-t border-zinc-900">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }
              if (paragraph.startsWith('```')) {
                const lines = paragraph.split('\n');
                const code = lines.slice(1, -1).join('\n');
                return (
                  <pre key={idx} className="p-3.5 rounded-xl bg-black border border-zinc-800 font-mono text-xs text-zinc-200 overflow-x-auto">
                    <code>{code}</code>
                  </pre>
                );
              }
              if (paragraph.startsWith('1. ') || paragraph.startsWith('- ')) {
                const items = paragraph.split('\n');
                return (
                  <ul key={idx} className="space-y-1.5 list-disc pl-5 text-zinc-300">
                    {items.map((item, iIdx) => (
                      <li key={iIdx}>
                        {renderInlineFormatting(item.replace(/^[0-9]+\.\s+|^-\s+/, ''))}
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={idx} className="text-zinc-300 leading-relaxed">
                  {renderInlineFormatting(paragraph)}
                </p>
              );
            })}
          </div>

          {/* Tags */}
          <div className="pt-4 border-t border-zinc-800/80 flex flex-wrap items-center gap-2">
            <Tag className="w-3.5 h-3.5 text-zinc-500" />
            {note.tags.map((tag) => (
              <span key={tag} className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                #{tag}
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 px-6 border-t border-zinc-800/80 bg-black flex items-center justify-between text-xs font-sans text-zinc-400">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Tanuj Agrawal &bull; Technical Insights</span>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
              <span>{copied ? 'Link Copied' : 'Share'}</span>
            </button>
            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white border border-zinc-700 transition"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
