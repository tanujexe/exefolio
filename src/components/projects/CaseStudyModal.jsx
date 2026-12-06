import React from 'react';
import { 
  X, 
  ExternalLink, 
  Layers, 
  CheckCircle, 
  AlertCircle, 
  Lightbulb, 
  Cpu, 
  ShieldCheck, 
  Calendar 
} from 'lucide-react';
import { TechBadge } from '../ui/TechBadge';

export function CaseStudyModal({ project, isOpen, onClose }) {
  if (!isOpen || !project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="w-full max-w-2xl max-h-[90vh] flex flex-col rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-zinc-800 bg-black">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-zinc-900 text-zinc-300 border border-zinc-800">
                  {project.category}
                </span>
                <span className="text-[11px] font-mono text-zinc-500 flex items-center gap-1">
                  <Calendar className="w-3 h-3" /> {project.year}
                </span>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-300 border border-zinc-800">
                  {project.status === 'live' ? '● Deployed Live' : '● Verified Prototype'}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                {project.title}
              </h2>
              <p className="text-xs text-zinc-400 font-sans mt-1">
                Role: <span className="text-white font-medium">{project.role}</span>
              </p>
            </div>

            <div className="flex items-center gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-white text-black hover:bg-zinc-200 transition"
                >
                  <span>{project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition"
                aria-label="Close Case Study"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="overflow-y-auto p-5 sm:p-6 space-y-6 text-zinc-300 text-xs sm:text-sm leading-relaxed">
          {/* Project Banner Image if present */}
          {project.bannerUrl && (
            <div className="rounded-xl border border-zinc-800 overflow-hidden bg-black shadow-lg">
              <img
                src={project.bannerUrl}
                alt={`${project.title} Banner`}
                className="w-full h-auto object-cover max-h-72"
              />
            </div>
          )}

          {/* Disclaimer if prototype */}
          {project.disclaimer && (
            <div className="p-3.5 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300 text-xs flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white block mb-0.5">Prototype Disclaimer:</span>
                {project.disclaimer}
              </div>
            </div>
          )}

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-black border border-zinc-800 space-y-1.5">
              <h4 className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold flex items-center gap-1.5">
                The Problem
              </h4>
              <p className="text-xs text-zinc-300">
                {project.problem}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-black border border-zinc-800 space-y-1.5">
              <h4 className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold flex items-center gap-1.5">
                The Engineering Solution
              </h4>
              <p className="text-xs text-zinc-300">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Personal Contributions */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-display uppercase tracking-wider text-white font-bold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-zinc-400" /> Tanuj's Personal Contributions
            </h3>
            <div className="space-y-1.5">
              {project.personalContributions.map((contrib, i) => (
                <div key={i} className="flex items-start gap-2.5 text-xs p-2.5 rounded-lg bg-black/60 border border-zinc-800">
                  <CheckCircle className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" />
                  <span className="text-zinc-300">{contrib}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Key Shipped Features */}
          <div className="space-y-2.5">
            <h3 className="text-xs font-display uppercase tracking-wider text-white font-bold flex items-center gap-2">
              <Layers className="w-4 h-4 text-zinc-400" /> Key Shipped Features
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {project.features.map((feat, i) => (
                <div key={i} className="p-2.5 rounded-lg bg-black/60 border border-zinc-800 text-xs font-sans text-zinc-300 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Decisions */}
          {project.technicalDecisions && (
            <div className="space-y-2.5">
              <h3 className="text-xs font-display uppercase tracking-wider text-white font-bold flex items-center gap-2">
                <Cpu className="w-4 h-4 text-zinc-400" /> Architectural Decisions &amp; Trade-Offs
              </h3>
              <div className="space-y-2">
                {project.technicalDecisions.map((item, idx) => (
                  <div key={idx} className="p-3 rounded-lg bg-black/60 border border-zinc-800 space-y-1">
                    <span className="font-semibold text-white text-xs block">
                      Decision: {item.decision}
                    </span>
                    <p className="text-xs text-zinc-400">
                      <span className="text-zinc-500 font-mono">Rationale:</span> {item.reason}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Challenges & Learnings */}
          {project.challengesAndLearnings && (
            <div className="p-4 rounded-xl bg-black border border-zinc-800 text-xs space-y-1">
              <h4 className="font-bold text-white font-mono uppercase tracking-wider text-[10px]">
                Engineering Takeaways &amp; Learnings
              </h4>
              <p className="text-zinc-300">
                {project.challengesAndLearnings}
              </p>
            </div>
          )}

          {/* Technologies Used */}
          <div className="space-y-2 pt-2 border-t border-zinc-800">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">
              Technologies &amp; Infrastructure
            </span>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((tech) => (
                <TechBadge key={tech} text={tech} size="xs" />
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-black border-t border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-500">
          <span>{project.title} &bull; Case Study</span>
          <button 
            onClick={onClose}
            className="hover:text-white transition"
          >
            Close [Esc]
          </button>
        </div>
      </div>
    </div>
  );
}
