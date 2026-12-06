import React from 'react';
import { Trophy, Brain, Rocket, Award } from 'lucide-react';
import { achievements } from '../data/achievements';

export function AchievementsSection() {
  const iconMap = {
    Trophy: Trophy,
    Brain: Brain,
    Rocket: Rocket
  };

  return (
    <section id="achievements" className="py-8 space-y-4">
      {/* Header with Divider Line */}
      <div className="flex items-center gap-3 mb-4">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
          Achievements &amp; Benchmarks
        </h2>
        <div className="h-px bg-zinc-800/80 flex-1" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {achievements.map((item) => {
          const Icon = iconMap[item.icon] || Award;

          return (
            <div
              key={item.id}
              className="p-4 sm:p-5 rounded-xl border border-zinc-800/80 bg-zinc-900/30 hover:border-zinc-700 transition-colors flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between">
                  <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-300">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded bg-zinc-900 text-zinc-200 border border-zinc-800">
                    {item.metrics}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-mono text-zinc-500 block">
                    {item.category} &bull; {item.year}
                  </span>
                  <h3 className="text-sm font-semibold text-white mt-0.5">
                    {item.title}
                  </h3>
                </div>

                <p className="text-xs text-zinc-400 leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>

              <div className="pt-2 border-t border-zinc-800/60 flex flex-wrap gap-1">
                {item.skillsApplied.map((skill) => (
                  <span
                    key={skill}
                    className="text-[10px] font-mono px-2 py-0.5 rounded bg-black text-zinc-400 border border-zinc-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
