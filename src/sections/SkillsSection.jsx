import React, { useState } from 'react';
import { 
  Code2, 
  Layers, 
  Database, 
  Wrench, 
  Cpu, 
  ChevronsDownUp, 
  ChevronsUpDown,
  Sparkles
} from 'lucide-react';
import { techStackCategories } from '../data/skills';
import { TechIcon } from '../components/ui/TechIcon';

function TechCategoryCard({ category }) {
  const [isExpanded, setIsExpanded] = useState(true);

  const getCategoryIcon = (iconName) => {
    switch (iconName) {
      case 'Code2':
        return <Code2 className="w-4 h-4 text-emerald-500 dark:text-emerald-400 shrink-0" />;
      case 'Layers':
        return <Layers className="w-4 h-4 text-indigo-500 dark:text-indigo-400 shrink-0" />;
      case 'Database':
        return <Database className="w-4 h-4 text-cyan-500 dark:text-cyan-400 shrink-0" />;
      case 'Wrench':
        return <Wrench className="w-4 h-4 text-amber-500 dark:text-amber-400 shrink-0" />;
      default:
        return <Cpu className="w-4 h-4 text-zinc-500 shrink-0" />;
    }
  };

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-white/70 dark:bg-zinc-950/60 border border-zinc-200/90 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700/80 transition-all duration-300 shadow-xs flex flex-col">
      {/* Card Header Row */}
      <div
        className={`flex items-center justify-between gap-3 transition-all duration-200 ${
          isExpanded ? 'pb-3.5 border-b border-zinc-100 dark:border-zinc-900' : 'pb-0 border-b-0'
        }`}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center shrink-0 shadow-2xs">
            {getCategoryIcon(category.icon)}
          </div>
          <div>
            <h3 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white font-space tracking-tight">
              {category.category}
            </h3>
            {!isExpanded && (
              <span className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 block">
                {category.skills.length} skills
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {isExpanded && (
            <span className="text-[11px] font-mono text-zinc-400 dark:text-zinc-500 hidden sm:inline-block">
              {category.skills.length} skills
            </span>
          )}

          {/* Minimise / Maximise Button */}
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            title={isExpanded ? 'Minimise category' : 'Maximise category'}
            aria-label={isExpanded ? 'Minimise category' : 'Maximise category'}
            className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 hover:bg-zinc-200 dark:bg-zinc-900/80 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all cursor-pointer flex items-center justify-center shrink-0 active:scale-95 shadow-2xs"
          >
            {isExpanded ? (
              <ChevronsDownUp className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" />
            ) : (
              <ChevronsUpDown className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
            )}
          </button>
        </div>
      </div>

      {/* Skills Badges Grid (Collapsible) */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
          isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
      >
        <div className="overflow-hidden">
          <div className="flex flex-wrap gap-2 pt-3.5">
            {category.skills.map((skill) => (
              <div
                key={skill.name}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-zinc-100/80 hover:bg-zinc-200/90 dark:bg-zinc-900/70 dark:hover:bg-zinc-800/90 text-zinc-800 dark:text-zinc-200 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-200 cursor-default select-none shadow-2xs group hover:-translate-y-0.5"
              >
                <TechIcon
                  name={skill.name}
                  className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:scale-110"
                />
                <span className="text-xs font-mono font-medium tracking-tight">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="space-y-4 pt-6 pb-6">
      {/* Editorial Header matching user photo */}
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/80 pb-3 flex-wrap gap-3">
        <div className="flex items-baseline gap-2.5 flex-wrap">
          <div className="flex items-center gap-2">
            <Cpu className="w-4 h-4 text-zinc-900 dark:text-white" />
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-white font-space relative inline-block group">
              <span>My Tech Stack</span>
              <span className="absolute -bottom-1 left-0 w-full h-[2px] bg-gradient-to-r from-emerald-500 via-indigo-500 to-transparent rounded-full" />
            </h2>
          </div>
          <span className="text-xs sm:text-sm font-sans text-zinc-500 dark:text-zinc-400 italic">
            ~ That I have worked with
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 dark:text-zinc-500">
          <span className="inline-flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-emerald-500" />
            {techStackCategories.length} Domains &bull; {techStackCategories.reduce((acc, cat) => acc + cat.skills.length, 0)} Technologies
          </span>
        </div>
      </div>

      {/* 2x2 Tech Stack Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 pt-1 items-start">
        {techStackCategories.map((category) => (
          <TechCategoryCard key={category.id} category={category} />
        ))}
      </div>
    </section>
  );
}
