import React from 'react';
import { TechIcon } from './TechIcon';

export function TechBadge({ text, size = 'sm', showIcon = true }) {
  const sizeClasses = {
    xs: 'text-[11px] px-2.5 py-1 gap-1.5',
    sm: 'text-xs px-2.5 py-1 gap-1.5',
    md: 'text-sm px-3 py-1.5 gap-2'
  };

  const iconSizes = {
    xs: 'w-3 h-3',
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4'
  };

  return (
    <span
      className={`inline-flex items-center font-mono rounded-lg border border-zinc-800/90 bg-zinc-950/80 hover:bg-zinc-900/90 text-zinc-300 hover:text-white hover:border-zinc-700 transition-all duration-200 select-none group shadow-xs ${sizeClasses[size]}`}
    >
      {showIcon && <TechIcon name={text} className={`${iconSizes[size]} shrink-0 transition-transform group-hover:scale-110`} />}
      <span>{text}</span>
    </span>
  );
}
