import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, FolderGit2 } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';

const LOST_QUOTES = [
  { text: 'Uh oh! Wrong turn?', emote: '😵‍💫' },
  { text: '404... nobody here!', emote: '👀' },
  { text: 'Boop! Take me home!', emote: '🐾' },
  { text: 'Lost in the void...', emote: '✨' },
];

export function NotFoundPage() {
  useSEO({
    title: '404 — Page Not Found',
    description: 'The requested page could not be found on Tanuj Agrawal portfolio.',
    noindex: true,
  });

  const [quoteIdx, setQuoteIdx] = useState(0);
  const [isBooped, setIsBooped] = useState(false);

  const handleBoop = () => {
    setQuoteIdx((prev) => (prev + 1) % LOST_QUOTES.length);
    setIsBooped(true);
    setTimeout(() => setIsBooped(false), 600);
  };

  const current = LOST_QUOTES[quoteIdx];

  return (
    <div className="min-h-[72vh] flex flex-col items-center justify-center text-center px-4 py-12 font-sans space-y-5 select-none">
      {/* Interactive Speech Bubble */}
      <button
        type="button"
        onClick={handleBoop}
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/95 dark:bg-zinc-900/95 text-zinc-800 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-800 shadow-xs cursor-pointer transition-transform hover:scale-105 active:scale-95"
      >
        <span>{current.text}</span>
        <span>{current.emote}</span>
      </button>

      {/* Surprised 404 Mascot */}
      <button
        type="button"
        onClick={handleBoop}
        title="Click to boop!"
        aria-label="Lost mascot — click for a reaction"
        className={`relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center cursor-pointer focus:outline-none transition-transform duration-200 hover:scale-105 active:scale-95 ${
          isBooped ? 'animate-companion-boop' : 'animate-creature-hop'
        }`}
      >
        <img
          src="/mascot-404.png"
          alt="Surprised cute 404 character"
          draggable="false"
          className="w-full h-full object-contain drop-shadow-[0_10px_24px_rgba(244,63,94,0.28)]"
        />
      </button>

      {/* Heading & Copy */}
      <div className="space-y-2">
        <h1 className="text-6xl sm:text-7xl font-extrabold tracking-tight text-zinc-950 dark:text-white font-display">
          404
        </h1>
        <h2 className="text-lg sm:text-xl font-bold text-zinc-800 dark:text-zinc-200 font-display">
          Page Not Found
        </h2>
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 max-w-md mx-auto leading-relaxed">
          Even this little guy couldn&apos;t find that route on{' '}
          <code className="font-mono text-zinc-800 dark:text-zinc-200 px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            tanuj.exe
          </code>
          . Let&apos;s get you back on track.
        </p>
      </div>

      {/* Navigation CTAs */}
      <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-950 hover:bg-zinc-800 text-white dark:bg-white dark:hover:bg-zinc-200 dark:text-black font-semibold text-xs transition shadow-sm active:scale-95"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Homepage</span>
        </Link>

        <Link
          to="/projects"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-zinc-300 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 text-zinc-800 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-700 font-medium text-xs transition active:scale-95"
        >
          <FolderGit2 className="w-4 h-4" />
          <span>View Projects</span>
        </Link>
      </div>
    </div>
  );
}
