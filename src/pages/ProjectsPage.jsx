import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useProjectsData } from '../hooks/usePortfolioCMS';
import { ProjectCard } from '../components/projects/ProjectCard';
import { useSEO } from '../hooks/useSEO';

export function ProjectsPage() {
  useSEO({
    title: 'Featured Projects & Systems',
    description: 'Production web platforms, full-stack architectures, and AI prototypes engineered by Tanuj Agrawal, including CreatoKite, NirogyaSathi, and VendorHub.',
    canonical: 'https://tanujagrawal.dev/projects'
  });

  const { data: projects } = useProjectsData();
  const sortedProjects = [...projects].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));

  return (
    <div className="py-8 space-y-6 w-full">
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

      <div className="border-b border-zinc-800 pb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Software Engineering Work
        </h1>
        <p className="text-xs sm:text-sm text-zinc-400 font-sans mt-1">
          Production platforms, AI inference pipelines, and full-stack systems.
        </p>
      </div>

      <div className="space-y-4">
        {sortedProjects.map((project) => (
          <ProjectCard
            key={project.id || project.slug}
            project={project}
          />
        ))}
      </div>
    </div>
  );
}
