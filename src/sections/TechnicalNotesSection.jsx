import React, { useState } from 'react';
import { BookOpen, Clock, Calendar, ArrowUpRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { technicalNotes } from '../data/technicalNotes';

export function TechnicalNotesSection({ onOpenNote }) {
  return (
    <section id="notes" className="space-y-4 pt-6">
      {/* Editorial Header */}
      <div className="flex items-center justify-between border-b border-zinc-800/80 pb-3">
        <div className="flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-white" />
          <h2 className="text-sm font-display uppercase tracking-wider text-white font-semibold">
            Blog &amp; Technical Notes
          </h2>
        </div>
        <Link 
          to="/blog"
          className="text-xs font-sans text-zinc-400 hover:text-white inline-flex items-center gap-1 transition"
        >
          <span>View all</span>
          <ArrowUpRight className="w-3 h-3" />
        </Link>
      </div>

      <p className="text-xs sm:text-sm text-zinc-400 font-sans">
        Architectural breakdowns on constrained AI inference, distributed database transactions, and C++ memory locality.
      </p>

      {/* Grid of Notes - Yug Gupta style thought leadership */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {technicalNotes.map((note) => (
          <div
            key={note.id}
            onClick={() => onOpenNote(note)}
            className="p-4 sm:p-5 rounded-2xl bg-zinc-950 border border-zinc-800/90 hover:border-zinc-700 transition-all duration-200 cursor-pointer group flex flex-col justify-between text-left space-y-3"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
                <span className="px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-300">
                  {note.category}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {note.readTime}
                </span>
              </div>

              <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-zinc-200 transition leading-snug">
                {note.title}
              </h3>

              <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed">
                {note.summary}
              </p>
            </div>

            <div className="pt-2 border-t border-zinc-900 flex items-center justify-between text-[11px] font-mono text-zinc-500">
              <span>{note.date}</span>
              <span className="text-zinc-300 group-hover:text-white inline-flex items-center gap-1 transition">
                <span>Read note</span>
                <ArrowUpRight className="w-3 h-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
