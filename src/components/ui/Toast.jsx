import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export function Toast({ message, visible }) {
  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-zinc-900 text-white border border-zinc-700 shadow-2xl backdrop-blur-md animate-in fade-in duration-200 font-mono text-xs">
      <CheckCircle2 className="w-4 h-4 text-white shrink-0" />
      <span>{message}</span>
    </div>
  );
}
