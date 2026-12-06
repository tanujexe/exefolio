import React from 'react';
import { ArrowUpRight, Terminal } from 'lucide-react';

export function ProofStrip() {
  return (
    <div className="my-8 p-5 sm:p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-950/80 font-sans text-xs shadow-sm">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
        {/* Metric 1 */}
        <div className="space-y-1">
          <strong className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-white tracking-tight font-space block">
            creatokite.in
          </strong>
          <p className="text-zinc-500 dark:text-zinc-400 text-[11px] leading-snug">
            production platform shipped for agency client
          </p>
        </div>

        {/* Metric 2: The Quote */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-emerald-500 dark:text-emerald-400">
            <Terminal className="w-3.5 h-3.5" />
            <span className="text-[10px] uppercase tracking-wider font-semibold font-mono">Dev Ethos</span>
          </div>
          <strong className="text-sm sm:text-[15px] font-bold text-zinc-900 dark:text-white tracking-tight font-space italic block leading-snug">
            “A dev fighting against the machine.”
          </strong>
          <p className="text-zinc-500 dark:text-zinc-400 text-[11px] leading-snug">
            0 &rarr; 1 engineering &bull; building daily
          </p>
        </div>

        {/* Metric 3: Explore Projects Action */}
        <a
          href="#projects"
          className="group flex flex-col justify-between p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 hover:bg-zinc-100 dark:hover:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 transition-all text-zinc-700 dark:text-zinc-300 hover:text-black dark:hover:text-white"
        >
          <div className="flex items-center justify-between text-zinc-500 dark:text-zinc-400 group-hover:text-black dark:group-hover:text-white">
            <span className="text-[10px] uppercase tracking-wider font-semibold">The Evidence</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>
          <p className="text-xs text-zinc-900 dark:text-white font-space font-semibold mt-1">
            Explore projects &rarr;
          </p>
        </a>
      </div>
    </div>
  );
}
