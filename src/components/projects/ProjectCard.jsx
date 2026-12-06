import React from 'react';
import { ExternalLink, Sparkles, CheckCircle } from 'lucide-react';
import { TechBadge } from '../ui/TechBadge';
import { ProjectPreviewMockup } from './ProjectPreviewMockup';

export function ProjectCard({ project }) {
  const isLive = project.status === 'live';

  return (
    <div className="group relative flex flex-col justify-between rounded-2xl bg-white/80 dark:bg-zinc-900/40 hover:bg-white dark:hover:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800/80 hover:border-zinc-400 dark:hover:border-zinc-600 p-5 sm:p-6 transition-all duration-300 shadow-sm hover:shadow-lg dark:hover:shadow-[0_8px_30px_rgba(255,255,255,0.05)]">
      <div className="space-y-4">
        {/* Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border flex items-center gap-1.5 ${isLive
                ? 'border-emerald-500/30 bg-emerald-500/10 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400'
                : 'border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400'
              }`}>
              {isLive ? (
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
              )}
              <span className="font-semibold">{project.badge}</span>
            </span>

            <span className="text-xs font-sans text-zinc-400 dark:text-zinc-500">
              {project.year}
            </span>
          </div>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-mono text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white inline-flex items-center gap-1 transition-colors px-2 py-0.5 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              <span>{project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>

        {/* Visual Schematics / Live Preview Mockup with smooth hover scale */}
        <div className="border border-zinc-200 dark:border-zinc-800/80 rounded-xl overflow-hidden shadow-inner group-hover:border-zinc-300 dark:group-hover:border-zinc-700 transition-colors">
          <ProjectPreviewMockup slug={project.slug} />
        </div>

        {/* Title & Summary */}
        <div>
          <h3 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white group-hover:text-zinc-700 dark:group-hover:text-zinc-200 transition-colors">
            {project.title}
          </h3>
          <p className="mt-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed font-sans">
            {project.summary}
          </p>
        </div>

        {/* Highlight Banner */}
        <div className="p-3 rounded-xl bg-zinc-50 dark:bg-black/50 border border-zinc-200 dark:border-zinc-800/80 text-xs text-zinc-700 dark:text-zinc-300">
          <span className="text-zinc-500 dark:text-zinc-400 font-mono text-[10px] uppercase tracking-wider block mb-0.5 font-semibold">
            Engineering Contribution:
          </span>
          <p className="font-sans leading-normal">
            {project.highlight}
          </p>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.techStack.map((tech) => (
            <TechBadge key={tech} text={tech} size="xs" />
          ))}
        </div>
      </div>

      {/* Action Footer */}
      <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800/80 flex items-center justify-end gap-3">
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-sans font-semibold bg-zinc-950 text-white dark:bg-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 transition shadow-sm active:scale-95 cursor-pointer"
          >
            <span>Live Site</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        ) : (
          <span className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            Prototype
          </span>
        )}
      </div>
    </div>
  );
}

