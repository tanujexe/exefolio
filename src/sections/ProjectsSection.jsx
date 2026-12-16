import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useProjectsData } from '../hooks/usePortfolioCMS';
import { ProjectCard } from '../components/projects/ProjectCard';

export function ProjectsSection() {
  const { data: projects } = useProjectsData();
  return (
    <section id="projects" className="py-8 space-y-4">
      {/* Header with Divider Line */}
      <div className="flex items-center justify-between gap-3 mb-2">
        <div className="flex items-center gap-3 flex-1">
          <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
            Featured Projects
          </h2>
          <div className="h-px bg-zinc-200 dark:bg-zinc-800/80 flex-1" />
        </div>
        <Link
          to="/projects"
          className="text-xs font-sans font-medium text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white inline-flex items-center gap-1 transition-colors shrink-0 px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 bg-zinc-50 dark:bg-zinc-900/60"
        >
          <span>View all</span>
          <ArrowUpRight className="w-3 h-3" />
        </Link>
      </div>

      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-sans mb-4">
        Production platforms, AI prototypes, and full-stack systems.
      </p>

      {/* 2-Column Editorial Hairline Grid */}
      <div className="relative border-t border-l border-r border-zinc-200 dark:border-zinc-800/80 rounded-xl overflow-hidden">
        {/* Subtle Corner Crosshairs */}
        <span
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute top-1.5 left-1.5 text-[10px] font-mono leading-none text-zinc-400 dark:text-zinc-600 z-10 select-none"
        >
          +
        </span>
        <span
          aria-hidden="true"
          className="pointer-events-none hidden sm:block absolute top-1.5 right-1.5 text-[10px] font-mono leading-none text-zinc-400 dark:text-zinc-600 z-10 select-none"
        >
          +
        </span>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {(() => {
            const sorted = [...projects].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
            const featured = sorted.filter((p) => p.featured === true);
            const list =
              featured.length > 0
                ? featured
                : sorted.filter((p) => p.slug !== 'ecommerce-inventory');

            return list.map((project, idx) => (
              <div
                key={project.id || project.slug}
                className="border-b border-zinc-200 dark:border-zinc-800/80 md:odd:border-r"
              >
                <ProjectCard project={project} variant="editorial" index={idx} />
              </div>
            ));
          })()}
        </div>
      </div>
    </section>
  );
}
