import React, { useState, useEffect } from 'react';

const LOADER_MASCOTS = [
  { src: '/mascot-loader-1.png', label: 'Sprouting ideas...', glow: 'drop-shadow-[0_8px_18px_rgba(250,204,21,0.28)]' },
  { src: '/mascot-loader-2.png', label: 'Packing pixels...', glow: 'drop-shadow-[0_8px_18px_rgba(244,114,182,0.28)]' },
  { src: '/mascot-loader-3.png', label: 'Warming up...', glow: 'drop-shadow-[0_8px_18px_rgba(251,146,60,0.28)]' },
  { src: '/mascot-loader-4.png', label: 'Almost there...', glow: 'drop-shadow-[0_8px_18px_rgba(74,222,128,0.28)]' },
];

export function PageLoader() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIdx((prev) => (prev + 1) % LOADER_MASCOTS.length);
    }, 900);
    return () => clearInterval(interval);
  }, []);

  const current = LOADER_MASCOTS[idx];

  return (
    <div
      className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 py-16 select-none"
      role="status"
      aria-live="polite"
    >
      {/* Speech Bubble */}
      <div className="mb-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-sans text-xs font-medium bg-white/95 dark:bg-zinc-900/95 text-zinc-800 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800 shadow-xs">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
        <span>{current.label}</span>
      </div>

      {/* Bouncing Cute Mascot */}
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
        <img
          key={current.src}
          src={current.src}
          alt="Loading mascot"
          draggable="false"
          className={`w-20 h-20 sm:w-24 sm:h-24 object-contain animate-creature-hop ${current.glow}`}
        />
      </div>

      {/* Subtle Ground Shadow */}
      <div className="w-14 h-2 rounded-full bg-zinc-900/10 dark:bg-white/10 blur-[2px] -mt-1 mb-5" />

      {/* Progress Dots */}
      <div className="flex items-center gap-2">
        {LOADER_MASCOTS.map((m, i) => (
          <span
            key={m.src}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === idx
                ? 'w-6 bg-zinc-900 dark:bg-white'
                : 'w-1.5 bg-zinc-300 dark:bg-zinc-700'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
