import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  ExternalLink, 
  CheckCircle, 
  AlertCircle, 
  Layers, 
  ShieldCheck, 
  Calendar 
} from 'lucide-react';
import { useProjectBySlugData } from '../hooks/usePortfolioCMS';
import { TechBadge } from '../components/ui/TechBadge';
import { useSEO } from '../hooks/useSEO';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const { project, loading } = useProjectBySlugData(slug);

  useSEO({
    title: project ? `${project.title} — Case Study` : 'Project Not Found',
    description: project ? project.summary : 'Engineering case study and architecture breakdown.',
    canonical: project ? `https://tanujagrawal.dev/projects/${project.slug}` : 'https://tanujagrawal.dev/projects'
  });

  if (loading && !project) {
    return <div className="py-24 text-center text-sm text-zinc-500">Loading project...</div>;
  }

  if (!project) {
    return (
      <div className="py-24 text-center font-sans max-w-xl mx-auto space-y-4">
        <h2 className="text-xl font-bold text-white">Project not found</h2>
        <p className="text-xs sm:text-sm text-zinc-500">The requested case study does not exist.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white text-black font-semibold text-xs"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <article className="py-8 space-y-8 max-w-3xl mx-auto">
      {/* Back button */}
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
      <header className="space-y-3 border-b border-zinc-800 pb-6">
        <div className="flex flex-wrap items-center gap-2">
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

        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
          {project.title}
        </h1>

        <p className="text-xs font-sans text-zinc-400">
          Role: <strong className="text-white">{project.role}</strong>
        </p>

        <p className="text-sm sm:text-base text-zinc-300 leading-relaxed font-sans">
          {project.summary}
        </p>

        {project.liveUrl && (
          <div className="pt-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-sans font-medium bg-white text-black hover:bg-zinc-200 transition"
            >
              <span>Visit Live Platform ({project.liveUrl})</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        )}
      </header>

      {/* Project Banner */}
      {project.bannerUrl && (
        <div className="rounded-2xl border border-zinc-800 overflow-hidden bg-black shadow-xl">
          <img
            src={project.bannerUrl}
            alt={`${project.title} Banner`}
            className="w-full h-auto object-cover max-h-96"
          />
        </div>
      )}

      {/* Main Content */}
      <div className="space-y-6 text-zinc-300 text-xs sm:text-sm leading-relaxed">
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
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800 space-y-1.5">
            <h2 className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold">
              The Problem &amp; Context
            </h2>
            <p className="text-xs text-zinc-300 font-sans">
              {project.problem}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800 space-y-1.5">
            <h2 className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-bold">
              The Engineering Solution
            </h2>
            <p className="text-xs text-zinc-300 font-sans">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Tanuj's Contributions */}
        <section className="space-y-3">
          <h2 className="text-xs font-display uppercase tracking-wider text-white font-bold flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-zinc-400" /> Tanuj's Personal Contributions
          </h2>
          <div className="space-y-1.5">
            {project.personalContributions.map((contrib, i) => (
              <div key={i} className="flex items-start gap-2.5 p-3 rounded-lg bg-black border border-zinc-800 text-xs">
                <CheckCircle className="w-3.5 h-3.5 text-white shrink-0 mt-0.5" />
                <span className="text-zinc-300 font-sans">{contrib}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Features Shipped */}
        <section className="space-y-3">
          <h2 className="text-xs font-display uppercase tracking-wider text-white font-bold flex items-center gap-2">
            <Layers className="w-4 h-4 text-zinc-400" /> Key Features Shipped
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {project.features.map((feat, i) => (
              <div key={i} className="p-2.5 rounded-lg bg-black border border-zinc-800 text-xs font-sans text-zinc-300 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Technical Decisions */}
        {project.technicalDecisions && (
          <section className="space-y-3">
            <h2 className="text-xs font-display uppercase tracking-wider text-white font-bold">
              Technical Decisions &amp; Trade-Offs
            </h2>
            <div className="space-y-2">
              {project.technicalDecisions.map((item, idx) => (
                <div key={idx} className="p-3.5 rounded-lg bg-black border border-zinc-800 space-y-1">
                  <span className="font-semibold text-white text-xs block">
                    Decision: {item.decision}
                  </span>
                  <p className="text-xs text-zinc-400 font-sans">
                    <span className="text-zinc-500 font-mono">Rationale:</span> {item.reason}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Takeaways & Learnings */}
        {project.challengesAndLearnings && (
          <div className="p-4 rounded-xl bg-black border border-zinc-800 text-xs space-y-1">
            <h3 className="font-bold text-white font-mono uppercase tracking-wider text-[10px]">
              Challenges &amp; Engineering Learnings
            </h3>
            <p className="text-zinc-300 font-sans">
              {project.challengesAndLearnings}
            </p>
          </div>
        )}

        {/* Tech Stack */}
        <div className="space-y-2 pt-3 border-t border-zinc-800">
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider block">
            Tech Stack
          </span>
          <div className="flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <TechBadge key={tech} text={tech} size="xs" />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
