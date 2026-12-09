import React from 'react';
import { useEducationData } from '../hooks/usePortfolioCMS';

export function EducationSection() {
  const { data: educationList } = useEducationData();

  return (
    <section id="education" className="py-6 space-y-5">
      {/* Section Header */}
      <div className="flex items-center gap-3">
        <h2 className="text-2xl font-bold tracking-tight text-zinc-950 dark:text-white font-display">
          Education
        </h2>
        <div className="h-px bg-zinc-200 dark:bg-zinc-800/80 flex-1" />
      </div>

      {/* Education Rows */}
      <div className="space-y-4">
        {educationList.map((edu, idx) => (
          <div
            key={edu.id || idx}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-2"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-1 flex items-center justify-center shrink-0 shadow-xs overflow-hidden">
                <img
                  src={edu.logo || '/mits-logo.png'}
                  alt={edu.institution}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>

              <div>
                <h3 className="text-sm sm:text-base font-bold text-zinc-950 dark:text-white font-display tracking-tight">
                  {edu.institution}
                </h3>
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-sans mt-0.5">
                  {edu.degree}
                  {edu.field && !edu.degree?.includes(edu.field) ? ` in ${edu.field}` : ''}
                  {edu.grade ? ` · ${edu.grade}` : ''}
                </p>
              </div>
            </div>

            <div className="sm:text-right pl-[54px] sm:pl-0 shrink-0">
              <div className="text-xs sm:text-sm font-medium text-zinc-900 dark:text-zinc-200 font-sans">
                {edu.startDate || '2025'} – {edu.currentlyStudying ? 'Present' : edu.endDate || '2029'}
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400 font-sans mt-0.5">
                {edu.location || 'Gwalior, India'}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
