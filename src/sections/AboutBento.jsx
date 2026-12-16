import React, { useState } from 'react';
import {
  MapPin,
  Zap,
  Headphones,
  Sun,
  Moon,
  Sparkles,
  Cpu,
  BookOpen,
  Activity,
  RefreshCw,
  Clock,
} from 'lucide-react';
import { useVisitorTimeDiff } from '../hooks/useLocalTime';
import { useActivityData } from '../hooks/usePortfolioCMS';

export function AboutBento() {
  const { visitorTime, indiaTime, diffLabel } = useVisitorTimeDiff();
  const { data: activity } = useActivityData();
  const [isPinging, setIsPinging] = useState(false);
  const [latency, setLatency] = useState(null);
  const [quoteIndex, setQuoteIndex] = useState(0);

  const quotes =
    Array.isArray(activity?.quotes) && activity.quotes.length > 0
      ? activity.quotes
      : [
          'The most contrarian thing of all is not to oppose the crowd, but to think for yourself.',
        ];

  function triggerPing() {
    if (isPinging) return;
    setIsPinging(true);
    // Simulate real distributed round-trip
    setTimeout(() => {
      const randomLatency = Math.floor(Math.random() * 12) + 8; // 8-20ms
      setLatency(randomLatency);
      setIsPinging(false);
    }, 900);
  }

  function nextQuote() {
    setQuoteIndex((prev) => (prev + 1) % quotes.length);
  }

  // Check if current hour in India (Asia/Kolkata) is day or night
  const isDaytime = (() => {
    try {
      const now = new Date();
      const kolkataHour = parseInt(
        new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: 'numeric',
          hour12: false
        }).format(now),
        10
      );
      return kolkataHour >= 6 && kolkataHour < 18;
    } catch {
      return true;
    }
  })();

  return (
    <section id="activity" className="py-6 space-y-4">
      {/* Section Header with Divider */}
      <div className="flex items-center gap-3 mb-4">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
          <span>Activity &amp; Proof</span>
          <span className="text-xs font-mono font-normal text-zinc-500 dark:text-zinc-400 px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
            Realtime
          </span>
        </h2>
        <div className="h-px bg-zinc-200 dark:bg-zinc-800/80 flex-1" />
      </div>

      {/* Responsive Bento Grid: 2x2 on mobile/tablet, 4 cols on desktop (1024px+) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
        {/* Status card */}
        <div className="group relative flex flex-col p-3 sm:p-4 rounded-xl border border-zinc-200 dark:border-zinc-800/80 bg-white/70 dark:bg-[#0a0a0a]/80 hover:bg-white dark:hover:bg-zinc-900/60 hover:border-zinc-400 dark:hover:border-zinc-700 transition-all duration-300 justify-between min-h-[112px] sm:min-h-[120px] shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-200 transition-colors">
              <Zap className="w-3.5 h-3.5 text-zinc-700 dark:text-zinc-300" />
              <span className="text-[10px] font-mono uppercase tracking-widest font-semibold">Active Status</span>
            </div>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          </div>

          <div>
            <div className="font-semibold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 leading-snug">
              {activity?.statusText || 'Building creatokite.in & AI'}
            </div>
          </div>
        </div>

        {/* Currently Reading */}
        <div className="group relative overflow-hidden flex flex-col p-3 sm:p-4 rounded-xl border border-zinc-200 dark:border-zinc-800/80 bg-white/70 dark:bg-[#0a0a0a]/80 hover:border-amber-500/40 dark:hover:border-amber-500/35 transition-all duration-300 justify-between min-h-[112px] sm:min-h-[120px] shadow-sm">
          {/* Book Cover Background */}
          <img
            src={activity?.bookCoverUrl || '/zero-to-one-cover.png'}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-0 w-full h-full object-cover object-center opacity-45 dark:opacity-45 group-hover:opacity-60 group-hover:scale-105 transition-all duration-500"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/85 via-white/50 to-white/20 dark:from-black/85 dark:via-[#0a0a0a]/50 dark:to-black/20"
          />

          <div className="relative z-10 flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5 text-zinc-600 dark:text-zinc-300 group-hover:text-zinc-950 dark:group-hover:text-white transition-colors">
              <BookOpen className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              <span className="text-[10px] font-mono uppercase tracking-widest font-semibold">Reading</span>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-white/80 dark:bg-zinc-900/90 text-zinc-800 dark:text-zinc-200 border border-zinc-300/80 dark:border-zinc-700/80 font-semibold backdrop-blur-xs">
              {activity?.bookBadge || '0 → 1'}
            </span>
          </div>
          <div className="relative z-10 font-inter">
            <div className="font-semibold text-xs sm:text-sm text-zinc-950 dark:text-white leading-snug">
              {activity?.bookTitle || 'Zero to One'}
            </div>
            <span className="text-[11px] text-zinc-600 dark:text-zinc-300 block font-inter mt-0.5">
              ~ {activity?.bookAuthor || 'Peter Thiel'}
            </span>
          </div>
        </div>

        {/* Location card with Live Ticking IST Clock */}
        <div className="group relative flex flex-col p-3 sm:p-4 rounded-xl border border-zinc-200 dark:border-zinc-800/80 bg-white/70 dark:bg-[#0a0a0a]/80 hover:bg-white dark:hover:bg-zinc-900/60 hover:border-zinc-400 dark:hover:border-zinc-700 transition-all duration-300 justify-between min-h-[112px] sm:min-h-[120px] shadow-sm">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-200 transition-colors">
              <MapPin className="w-3.5 h-3.5 text-zinc-700 dark:text-zinc-300" />
              <span className="text-[10px] font-mono uppercase tracking-widest font-semibold">Local Time</span>
            </div>
            {/* Day / Night Indicator Icon */}
            <div className="flex items-center gap-1 text-[11px] font-mono text-zinc-500 dark:text-zinc-400">
              {isDaytime ? (
                <Sun className="w-3.5 h-3.5 text-zinc-700 dark:text-zinc-300 animate-[spin_12s_linear_infinite]" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-zinc-400" />
              )}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5 flex-wrap font-sans [font-feature-settings:'zero'_0] [font-variant-numeric:normal]">
              <Clock className="w-3.5 h-3.5 text-sky-500 dark:text-sky-400 shrink-0" />
              <span className="font-sans font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 tracking-tight tabular-nums">
                {visitorTime || '00:00:00'}
              </span>
              {diffLabel && (
                <span className="text-[11px] font-sans text-zinc-500 dark:text-zinc-400">
                  &quot;{diffLabel}&quot;
                </span>
              )}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400 font-sans [font-feature-settings:'zero'_0] [font-variant-numeric:normal] mt-1">
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="animate-radar-pulse absolute inline-flex h-full w-full rounded-full bg-zinc-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-zinc-900 dark:bg-white"></span>
              </span>
              <span className="truncate">
                {activity?.locationLabel || 'Gwalior, India'}
                {indiaTime ? ` · ${indiaTime} IST` : ''}
              </span>
            </div>
          </div>
        </div>

        {/* Current Fav Music Card (Interactive Spinning Vinyl + Equalizer) */}
        <a
          href={activity?.musicUrl || 'https://open.spotify.com/search/Kaahe%20Mose%20Garvit%20Priyansh'}
          target="_blank"
          rel="noreferrer"
          className="group relative flex flex-col p-3 sm:p-4 rounded-xl border border-zinc-200 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/30 hover:bg-white dark:hover:bg-zinc-900/60 hover:border-emerald-500/40 dark:hover:border-emerald-500/30 transition-all duration-300 justify-between min-h-[112px] sm:min-h-[120px] shadow-sm overflow-hidden"
          title="Listen on Spotify"
        >
          {/* Top Bar with Headphones and Audio Wave */}
          <div className="flex items-center justify-between mb-1.5">
            <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              <Headphones className="w-3.5 h-3.5 text-emerald-500 dark:text-emerald-400" />
              <span className="text-[10px] font-mono uppercase tracking-widest font-semibold">On Repeat</span>
            </div>
            {/* Dancing Equalizer Audio Bars */}
            <div className="flex items-end gap-0.5 h-3.5">
              <span className="w-1 h-2.5 bg-emerald-500 dark:bg-emerald-400 rounded-full animate-music-bar-1" />
              <span className="w-1 h-3.5 bg-emerald-500 dark:bg-emerald-400 rounded-full animate-music-bar-2" />
              <span className="w-1 h-1.5 bg-emerald-500 dark:bg-emerald-400 rounded-full animate-music-bar-3" />
              <span className="w-1 h-3 bg-emerald-500 dark:bg-emerald-400 rounded-full animate-music-bar-4" />
            </div>
          </div>

          <div className="relative z-10 flex items-center gap-2 sm:gap-3">
            {/* Album Sleeve with Slide-Out Vinyl Record */}
            <div className="relative shrink-0">
              <div className="absolute top-0.5 right-0 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-tr from-zinc-950 via-zinc-900 to-zinc-950 border border-zinc-700/60 shadow-md flex items-center justify-center translate-x-2 sm:translate-x-2.5 group-hover:translate-x-3.5 sm:group-hover:translate-x-4 transition-transform duration-300 animate-[spin_5s_linear_infinite]">
                <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border border-zinc-700/40 flex items-center justify-center">
                  <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-red-500/80 border border-zinc-900" />
                </div>
              </div>
              <img
                src={activity?.musicCoverUrl || '/music-kaahe-mose.jpg'}
                alt={activity?.musicTitle || 'Kaahe Mose'}
                className="relative z-10 w-9 h-9 sm:w-11 sm:h-11 rounded-lg object-cover border border-zinc-300 dark:border-zinc-700/80 shrink-0 shadow-md group-hover:scale-102 transition-transform"
              />
            </div>

            <div className="min-w-0">
              <span className="font-semibold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 block truncate group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                {activity?.musicTitle || 'Kaahe Mose'}
              </span>
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400 block font-sans truncate">
                {activity?.musicArtist || 'Garvit - Priyansh • Spotify'}
              </span>
            </div>
          </div>
        </a>

        {/* Startup Card with Rotating Yellowish-Orange Border */}
        <div className="col-span-2 group relative p-[1.5px] rounded-xl amber-border-beam shadow-sm transition-all duration-300 flex flex-col justify-between min-h-[140px] hover:shadow-lg hover:shadow-amber-500/10">
          {/* Inner Card Content */}
          <div className="relative z-10 flex flex-col p-4 rounded-[10.5px] bg-white dark:bg-[#0a0a0a] hover:bg-white dark:hover:bg-zinc-900/90 transition-colors duration-300 justify-between h-full flex-1 overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors">
                <span className="text-[10px] font-mono text-amber-500 dark:text-amber-400 uppercase tracking-widest font-semibold">Upcoming Project</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/10 dark:bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30 font-semibold flex items-center gap-1.5 shadow-2xs">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-500"></span>
                </span>
                <span>{activity?.upcomingBadge || 'In Stealth'}</span>
              </span>
            </div>

            {/* Visual Banner with Calligraphy Launching Soon */}
            <div className="relative my-2 rounded-lg overflow-hidden border border-amber-500/25 dark:border-zinc-800/80 bg-gradient-to-br from-[#292524] via-[#1C1917] to-[#12100E] h-24 sm:h-28 flex items-center justify-center p-3 shadow-xs group-hover:border-amber-500/40 transition-colors">
              <div className="absolute inset-0 bg-grid-pattern opacity-25" />
              <div className="relative text-center">
                <span className="font-calligraphy text-3xl sm:text-4xl text-amber-200 font-bold tracking-wide drop-shadow-[0_2px_16px_rgba(251,191,36,0.3)] select-none transition-transform duration-300 group-hover:scale-105 inline-block">
                  {activity?.upcomingBannerText || 'launching soon'}
                </span>
              </div>
            </div>

            <div>
              <span className="font-bold text-zinc-900 dark:text-white text-sm block font-space">
                {activity?.upcomingTitle || '(some thing special )'}
              </span>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-normal font-sans">
                {activity?.upcomingDescription ||
                  'Next-level design currently will going to engineer...(just kidding)'}
              </p>
            </div>
          </div>
        </div>

        {/* Learning System Design & Stealth Build */}
        <div className="col-span-2 group relative flex flex-col p-4 rounded-xl border border-zinc-200 dark:border-zinc-800/80 bg-white/70 dark:bg-zinc-900/30 hover:bg-white dark:hover:bg-zinc-900/60 hover:border-emerald-500/40 dark:hover:border-emerald-500/30 transition-all duration-300 justify-between min-h-[140px] shadow-sm overflow-hidden">
          {/* Top Bar */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-200 transition-colors">
              <Cpu className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-[10px] font-mono uppercase tracking-widest font-semibold">System Design</span>
            </div>
          </div>

          {/* Title & Description with funny Bongo Cat GIF */}
          <div className="flex items-start justify-between gap-3 my-1">
            <div className="min-w-0 flex-1">
              <span className="font-bold text-zinc-900 dark:text-white text-sm block">
                {activity?.learningTitle || 'Learning System Design & Architecture'}
              </span>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-normal font-sans">
                {activity?.learningDescription ||
                  'Deep-diving into high-throughput distributed contracts, Redis caching & scalable backend services.'}
              </p>
            </div>

            {/* Funny Bongo Cat GIF typing frantically on keyboard */}
            <div className="relative group/gif shrink-0">
              <div className="w-12 h-12 rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-0.5 shadow-sm">
                <img
                  src={activity?.learningGifUrl || '/bongo-cat.gif'}
                  alt="Building furiously"
                  className="w-full h-full object-cover rounded-md"
                />
              </div>
              <div className="absolute bottom-full right-0 mb-1.5 hidden group-hover/gif:block z-20 pointer-events-none">
                <div className="bg-zinc-900 text-white text-[10px] font-mono py-1 px-2 rounded-md shadow-lg border border-zinc-700 whitespace-nowrap">
                  Building main branch... 🐱⚡
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Architecture Playground */}
          <div className="mt-3 pt-2.5 border-t border-zinc-200/80 dark:border-zinc-800/80">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 flex items-center gap-1">
                <Activity className="w-3 h-3 text-emerald-500" />
                <span>Distributed Pipeline Simulation</span>
              </span>

              <button
                onClick={triggerPing}
                className="text-[10px] font-mono font-semibold px-2.5 py-1 rounded-md bg-zinc-100 hover:bg-zinc-950 hover:text-white dark:bg-zinc-800 dark:hover:bg-white dark:hover:text-black text-zinc-700 dark:text-zinc-300 transition-all cursor-pointer flex items-center gap-1 active:scale-95 shadow-2xs"
                title="Click to simulate an API request through the system"
              >
                <Zap className={`w-3 h-3 ${isPinging ? 'animate-bounce' : ''}`} />
                <span>{isPinging ? 'Routing...' : 'Ping Pipeline'}</span>
                {latency && <span className="opacity-80 font-normal">({latency}ms)</span>}
              </button>
            </div>

            {/* Node flow diagram */}
            <div className="relative flex items-center justify-between gap-1 p-2 rounded-lg bg-zinc-100/80 dark:bg-zinc-950/60 border border-zinc-200/60 dark:border-zinc-800/60 font-mono text-[10px] sm:text-[11px]">
              <div className={`px-1.5 sm:px-2 py-0.5 rounded text-center whitespace-nowrap transition-all ${isPinging ? 'border-zinc-900 dark:border-white bg-zinc-900/10 dark:bg-white/10 text-zinc-950 dark:text-white font-bold' : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800'}`}>
                Client UI
              </div>

              <div className="relative flex-1 min-w-3 h-0.5 bg-zinc-300 dark:bg-zinc-800 overflow-hidden mx-0.5 sm:mx-1">
                {isPinging && (
                  <span className="absolute inset-y-0 w-3 bg-zinc-900 dark:bg-white rounded-full animate-ping-flow" />
                )}
              </div>

              <div className={`px-1.5 sm:px-2 py-0.5 rounded text-center whitespace-nowrap transition-all ${isPinging ? 'border-zinc-900 dark:border-white bg-zinc-900/10 dark:bg-white/10 text-zinc-950 dark:text-white font-bold' : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800'}`}>
                Redis Cache
              </div>

              <div className="relative flex-1 min-w-3 h-0.5 bg-zinc-300 dark:bg-zinc-800 overflow-hidden mx-0.5 sm:mx-1">
                {isPinging && (
                  <span className="absolute inset-y-0 w-3 bg-zinc-900 dark:bg-white rounded-full animate-ping-flow-delayed" />
                )}
              </div>

              <div className={`px-1.5 sm:px-2 py-0.5 rounded text-center whitespace-nowrap transition-all ${isPinging ? 'border-zinc-900 dark:border-white bg-zinc-900/10 dark:bg-white/10 text-zinc-950 dark:text-white font-bold' : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800'}`}>
                MongoDB
              </div>
            </div>

            {/* Peter Thiel Contrarian Insight Cycler */}
            <div className="pt-2 flex items-center justify-between">
              <button
                onClick={nextQuote}
                className="text-[11px] font-sans text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white transition-colors flex items-center gap-1.5 cursor-pointer text-left w-full group/quote"
                title="Click to cycle Peter Thiel contrarian insights"
              >
                <RefreshCw className="w-2.5 h-2.5 text-zinc-600 dark:text-zinc-300 group-hover/quote:rotate-180 transition-transform duration-500 shrink-0" />
                <span className="italic truncate">&quot;{quotes[quoteIndex % quotes.length]}&quot;</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
