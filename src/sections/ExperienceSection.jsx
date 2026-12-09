import React, { useState } from 'react';
import { Briefcase, ArrowUpRight, Rocket, ChevronsDownUp, ChevronsUpDown } from 'lucide-react';
import { useExperienceData } from '../hooks/usePortfolioCMS';

function ExperienceCard({ exp }) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="p-5 sm:p-6 rounded-2xl bg-white/70 dark:bg-zinc-950/60 border border-zinc-200/90 dark:border-zinc-800/80 hover:border-zinc-300 dark:hover:border-zinc-700/80 transition-all duration-300 shadow-xs">
      {/* Company Header Row (Prateek Singh style) */}
      <div
        className={`flex items-center justify-between gap-3 flex-wrap transition-all duration-200 ${
          isExpanded ? 'pb-3.5 border-b border-zinc-100 dark:border-zinc-900' : 'pb-0 border-b-0'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center shrink-0 shadow-2xs overflow-hidden">
            {exp.logo ? (
              <img src={exp.logo} alt={exp.company} className="w-full h-full object-contain p-1" />
            ) : (
              <Rocket className="w-4 h-4 text-emerald-500" />
            )}
          </div>
          <div className="flex items-center gap-2.5 flex-wrap">
            <a
              href={exp.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base sm:text-lg font-bold text-zinc-900 dark:text-white hover:text-emerald-500 dark:hover:text-emerald-400 transition-colors inline-flex items-center gap-1 group font-space"
            >
              <span>{exp.company}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-emerald-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
            {!isExpanded && (
              <span className="text-xs font-sans text-zinc-500 dark:text-zinc-400 hidden sm:inline-flex items-center gap-1.5">
                &bull; <span>{exp.role}</span>
              </span>
            )}
          </div>
        </div>

        {/* Location, Beacon & Minimise/Maximise Button */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
            <span>{exp.location}</span>
            {exp.status === 'Working' && (
              <span className="relative flex h-2 w-2 shrink-0" title="Active & Working">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            title={isExpanded ? 'Minimise section' : 'Maximise section'}
            aria-label={isExpanded ? 'Minimise section' : 'Maximise section'}
            className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 hover:bg-zinc-200 dark:bg-zinc-900/80 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-all cursor-pointer flex items-center justify-center shrink-0 active:scale-95 shadow-2xs"
          >
            {isExpanded ? (
              <ChevronsDownUp className="w-4 h-4 text-zinc-500 dark:text-zinc-400" />
            ) : (
              <ChevronsUpDown className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
            )}
          </button>
        </div>
      </div>

      {/* Vertical Timeline Track (Collapsible, supports single role or multi-role promotions) */}
      <div
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-in-out ${
          isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
      >
        <div className="overflow-hidden">
          {(() => {
            const baseRole = exp.role
              ? {
                  title: exp.role,
                  period: exp.period,
                  highlight: exp.highlight,
                  bullets: exp.bullets || [],
                  technologies: exp.technologies || [],
                }
              : null;

            const extraRoles = Array.isArray(exp.roles) ? exp.roles : [];
            const baseAlreadyInRoles =
              baseRole &&
              extraRoles.some(
                (r) => (r.title || '').trim().toLowerCase() === baseRole.title.trim().toLowerCase()
              );

            const rolesList =
              extraRoles.length > 0
                ? baseRole && !baseAlreadyInRoles
                  ? [...extraRoles, baseRole]
                  : extraRoles
                : baseRole
                  ? [baseRole]
                  : [];

            return (
              <div className="relative ml-2 sm:ml-2.5 border-l border-zinc-200 dark:border-zinc-800/90 pl-5 sm:pl-6 space-y-6 pt-3.5 pb-1">
                {rolesList.map((roleItem, rIdx) => {
                  const bullets = Array.isArray(roleItem.bullets) ? roleItem.bullets : [];
                  const techs =
                    Array.isArray(roleItem.technologies) && roleItem.technologies.length > 0
                      ? roleItem.technologies
                      : rIdx === 0
                        ? exp.technologies || []
                        : [];

                  return (
                    <div key={rIdx} className="relative space-y-3">
                      {/* Timeline Bullet Dot */}
                      <div
                        className={`absolute -left-[25px] sm:-left-[29px] top-1.5 w-2.5 h-2.5 rounded-full ring-4 ring-white dark:ring-zinc-950 transition-transform ${
                          rIdx === 0 ? 'bg-emerald-500' : 'bg-zinc-400 dark:bg-zinc-600'
                        }`}
                      />

                      {/* Role Header & Date */}
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5">
                        <h3 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-white tracking-tight">
                          {roleItem.title || exp.role}
                        </h3>
                        <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400 shrink-0">
                          <span>{roleItem.period || exp.period}</span>
                          {roleItem.highlight && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 font-semibold">
                              {roleItem.highlight}
                            </span>
                          )}
                        </div>
                      </div>

                      {roleItem.description && (
                        <p className="text-xs sm:text-[13px] text-zinc-600 dark:text-zinc-400 font-sans leading-relaxed">
                          {roleItem.description}
                        </p>
                      )}

                      {/* Responsibilities / Accomplishments Bullets */}
                      {bullets.length > 0 && (
                        <ul className="space-y-2 font-sans text-xs sm:text-[13px] text-zinc-700 dark:text-zinc-300 pt-0.5">
                          {bullets.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex items-start gap-2.5 leading-relaxed">
                              <span className="text-emerald-500 dark:text-emerald-400 mt-1 select-none font-bold text-xs shrink-0">
                                &rsaquo;
                              </span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {/* Technologies Badges */}
                      {techs.length > 0 && (
                        <div className="pt-1.5 flex flex-wrap items-center gap-1.5">
                          {techs.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900/90 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
}

export function ExperienceSection() {
  const { data: experiences } = useExperienceData();

  return (
    <section id="experience" className="space-y-4 pt-6">
      {/* Editorial Header */}
      <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800/80 pb-3">
        <div className="flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-zinc-900 dark:text-white" />
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white font-space">
            Experience
          </h2>
        </div>
        <span className="text-xs font-mono text-zinc-400 dark:text-zinc-500">
          Production Platform
        </span>
      </div>

      {/* Experience Timeline Track */}
      <div className="space-y-6 pt-1">
        {experiences.map((exp) => (
          <ExperienceCard key={exp.id} exp={exp} />
        ))}
      </div>
    </section>
  );
}
