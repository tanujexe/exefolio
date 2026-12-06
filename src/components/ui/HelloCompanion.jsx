import React, { useState, useEffect, useRef } from 'react';

const EMOTES = [
  {
    id: 'wave',
    text: 'Hello!',
    emote: '👋',
    particles: ['👋', '✨', '💙'],
    animClass: 'animate-companion-sway',
    glow: 'drop-shadow-[0_6px_18px_rgba(103,232,249,0.32)]',
  },
  {
    id: 'joy',
    text: 'Hey there!',
    emote: '✨',
    particles: ['✨', '⭐', '💫'],
    animClass: 'animate-companion-joy',
    glow: 'drop-shadow-[0_8px_20px_rgba(250,204,21,0.32)]',
  },
  {
    id: 'love',
    text: 'Welcome!',
    emote: '💖',
    particles: ['💖', '💕', '✨'],
    animClass: 'animate-companion-sway',
    glow: 'drop-shadow-[0_8px_20px_rgba(244,114,182,0.35)]',
  },
  {
    id: 'boop',
    text: 'Boop!',
    emote: '🐾',
    particles: ['🐾', '💥', '✨'],
    animClass: 'animate-companion-boop',
    glow: 'drop-shadow-[0_6px_18px_rgba(103,232,249,0.38)]',
  },
  {
    id: 'hype',
    text: "Let's build!",
    emote: '⚡',
    particles: ['⚡', '🚀', '✨'],
    animClass: 'animate-companion-wiggle',
    glow: 'drop-shadow-[0_8px_20px_rgba(56,189,248,0.35)]',
  },
  {
    id: 'chill',
    text: 'Glad u visited!',
    emote: '🌟',
    particles: ['🌟', '🎵', '💫'],
    animClass: 'animate-companion-joy',
    glow: 'drop-shadow-[0_8px_20px_rgba(167,139,250,0.35)]',
  },
];

export function HelloCompanion() {
  const [emoteIdx, setEmoteIdx] = useState(0);
  const [isEmoting, setIsEmoting] = useState(true);
  const [popKey, setPopKey] = useState(1);
  const timerRef = useRef(null);

  const playEmote = (nextIndex) => {
    setEmoteIdx((prev) => (typeof nextIndex === 'number' ? nextIndex : (prev + 1) % EMOTES.length));
    setIsEmoting(true);
    setPopKey((k) => k + 1);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setIsEmoting(false), 1100);
  };

  useEffect(() => {
    timerRef.current = setTimeout(() => setIsEmoting(false), 1500);

    const autoCycle = setInterval(() => {
      if (document.documentElement.classList.contains('low-end')) return;
      playEmote();
    }, 60000);

    return () => {
      clearTimeout(timerRef.current);
      clearInterval(autoCycle);
    };
  }, []);

  const current = EMOTES[emoteIdx];

  return (
    <div className="relative inline-flex flex-col items-end sm:flex-row sm:items-center gap-1.5 sm:gap-2.5 shrink-0 select-none">
      {/* Speech Bubble */}
      <button
        type="button"
        onClick={() => playEmote()}
        aria-label={`Hero companion says ${current.text}`}
        className="relative inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full font-sans text-[11px] sm:text-xs font-medium leading-none bg-white/95 dark:bg-zinc-900/95 text-zinc-800 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700/80 shadow-xs cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95"
      >
        <span>{current.text}</span>
        <span className="text-xs leading-none" aria-hidden="true">
          {current.emote}
        </span>
        <span
          aria-hidden="true"
          className="hidden sm:block w-2 h-2 rotate-45 bg-white dark:bg-zinc-900 border-r border-t border-zinc-200 dark:border-zinc-700/80 -mr-4 ml-0.5 shrink-0"
        />
      </button>

      {/* Cute Character Image with Animated Emotes */}
      <button
        type="button"
        onClick={() => playEmote()}
        onMouseEnter={() => playEmote()}
        title={`${current.text} • Click or hover for next emote!`}
        aria-label="Cute hero companion — click to trigger an emote"
        className="group relative inline-flex items-center justify-center w-20 sm:w-28 md:w-32 cursor-pointer focus:outline-none"
      >
        {/* Multi-particle Emote Burst */}
        {isEmoting && (
          <div key={popKey} className="pointer-events-none absolute inset-0" aria-hidden="true">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-sm sm:text-base leading-none animate-emote-pop">
              {current.particles[0]}
            </span>
            <span
              className="absolute -top-1 left-1 text-xs leading-none animate-emote-pop"
              style={{ animationDelay: '90ms' }}
            >
              {current.particles[1]}
            </span>
            <span
              className="absolute -top-1 right-1 text-xs leading-none animate-emote-pop"
              style={{ animationDelay: '160ms' }}
            >
              {current.particles[2]}
            </span>
          </div>
        )}

        {/* Waving Hand Emote */}
        <span
          className="pointer-events-none absolute bottom-2 left-3 sm:left-5 z-10 text-sm sm:text-base leading-none animate-creature-wave drop-shadow-xs"
          aria-hidden="true"
        >
          👋
        </span>

        <div
          key={isEmoting ? `anim-${popKey}` : 'idle'}
          className={`relative w-full aspect-[888/554] transition-transform duration-200 group-hover:scale-105 active:scale-95 ${isEmoting ? current.animClass : 'animate-creature-hop'
            } ${current.glow}`}
        >
          {/* Left Ear (perks up periodically & on emote/hover) */}
          <img
            src="/hero-companion-ear-left.png"
            alt=""
            aria-hidden="true"
            draggable="false"
            className={`absolute inset-0 z-0 w-full h-full object-contain transition-transform duration-300 ease-out ${isEmoting ? 'ear-up-left' : 'animate-ear-left group-hover:rotate-[20deg]'
              }`}
          />

          {/* Right Ear (perks up periodically & on emote/hover) */}
          <img
            src="/hero-companion-ear-right.png"
            alt=""
            aria-hidden="true"
            draggable="false"
            className={`absolute inset-0 z-0 w-full h-full object-contain transition-transform duration-300 ease-out ${isEmoting ? 'ear-up-right' : 'animate-ear-right group-hover:-rotate-[20deg]'
              }`}
          />

          {/* Main Character Body & Face */}
          <img
            src="/hero-companion-body.png"
            alt="Cute cyan character companion"
            draggable="false"
            className="relative z-[1] w-full h-full object-contain"
          />
        </div>
      </button>
    </div>
  );
}
