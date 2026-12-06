import React, { useState } from 'react';
import { ArrowLeft, Briefcase } from 'lucide-react';
import { Link } from 'react-router-dom';
import { projects } from '../data/projects';
import { ProjectCard } from '../components/projects/ProjectCard';
import { useSEO } from '../hooks/useSEO';

export function ProjectsPage() {
  useSEO({
    title: 'Featured Projects & Systems',
    description: 'Production web platforms, full-stack architectures, and AI prototypes engineered by Tanuj Agrawal, including CreatoKite, NirogyaSathi, and VendorHub.',
    canonical: 'https://tanujagrawal.dev/projects'
  });

  const [filter, setFilter] = useState('All');

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(p => p.category.includes(filter) || p.techStack.includes(filter));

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

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-zinc-800 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Software Engineering Work
          </h1>
          <p className="text-xs sm:text-sm text-zinc-400 font-sans mt-1">
            Production platforms, AI inference pipelines, and full-stack systems.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-zinc-900 border border-zinc-800 font-sans text-xs">
          {['All', 'Full-Stack', 'AI/ML'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1 rounded-md transition-colors ${filter === cat
                  ? 'bg-black text-white border border-zinc-700 font-medium'
                  : 'text-zinc-400 hover:text-white'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
          />
        ))}
      </div>
    </div>
  );
}
