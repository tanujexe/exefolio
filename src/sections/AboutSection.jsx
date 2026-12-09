import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { personalInfo } from '../data/personalInfo';
import { useAboutData } from '../hooks/usePortfolioCMS';

export function AboutSection() {
  const { data: about } = useAboutData();
  return (
    <section id="about" className="about-section group/about relative py-8 space-y-6">
      {/* Header Row: .about + 1px divider + subtle crosshair */}
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs tracking-[0.12em] text-zinc-500 dark:text-zinc-400">
          {about?.heading || 'about'}
        </span>
        <div className="h-px bg-zinc-200 dark:bg-zinc-800/80 flex-1" />
        <div
          aria-hidden="true"
          className="w-6 h-6 flex items-center justify-center text-zinc-300 dark:text-zinc-700 animate-[spin_24s_linear_infinite]"
        >
          <svg viewBox="0 0 32 32" className="w-full h-full" fill="none">
            <circle cx="16" cy="16" r="8" stroke="currentColor" strokeWidth="1" />
            <line x1="2" y1="16" x2="30" y2="16" stroke="currentColor" strokeWidth="1" />
            <line x1="16" y1="7" x2="16" y2="25" stroke="currentColor" strokeWidth="1" />
          </svg>
        </div>
      </div>

      {/* Editorial 2-Column Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-center">
        {/* Left: Editorial Statement + Micro Stats */}
        <div className="md:col-span-7 space-y-6">
          <p className="font-display text-xl sm:text-[1.65rem] font-medium leading-[1.45] tracking-[-0.025em] text-zinc-700 dark:text-zinc-300">
            {about?.introduction && about.introduction !== personalInfo.tagline ? (
              about.introduction
            ) : (
              <>
                I&apos;m {personalInfo.name.split(' ')[0]} — an AI engineering student &amp;{' '}
                <span className="about-highlight font-semibold">full-stack developer</span>{' '}
                building scalable web products, practical AI workflows, and interfaces that feel fast,
                intentional, and memorable.
              </>
            )}
          </p>

          <p className="text-xs sm:text-sm font-sans leading-relaxed text-zinc-500 dark:text-zinc-400 max-w-xl">
            {about?.description ||
              'Currently pursuing B.Tech in Artificial Intelligence at MITS Gwalior. From shipping production MERN platforms like creatokite.in to designing low-latency backend architectures, I care deeply about clean systems and crafted user experiences.'}
          </p>
        </div>

        {/* Right: Grayscale-to-Color Editorial Portrait Card + Bordered CTA */}
        <div className="md:col-span-5 flex flex-col items-center gap-4">
          <div className="group/portrait relative w-full max-w-[260px] aspect-[3/4] rounded-xl overflow-hidden border border-zinc-200 dark:border-[#1a1a1a] bg-[#080808] transition-all duration-500 hover:border-zinc-400 dark:hover:border-[#333333] hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)]">
            {/* Full-bleed Studio Portrait: Monochrome -> Full Color on Hover */}
            <img
              src="/tanuj-editorial.jpg"
              alt={personalInfo.name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover object-top grayscale contrast-115 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/portrait:grayscale-0 group-hover/portrait:contrast-100 group-hover/portrait:scale-105"
            />

            {/* Subtle Bottom Gradient Vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"
            />

            {/* Viewfinder Corner Marks */}
            <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 w-2.5 h-2.5 border-t border-l border-white/25" />
            <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 w-2.5 h-2.5 border-t border-r border-white/25" />

            {/* Bottom Frame Caption */}
            <div className="absolute bottom-0 inset-x-0 z-10 px-3.5 py-2 border-t border-white/10 bg-black/50 backdrop-blur-sm flex items-center justify-between font-mono text-[10px] text-zinc-300">
              <span>{personalInfo.handle}</span>
              <span>GWALIOR, IN</span>
            </div>
          </div>

          {/* Editorial CTA */}
          <Link
            to="/about"
            className="w-full max-w-[255px] inline-flex items-center justify-center gap-1.5 py-2.5 px-5 rounded-lg border border-zinc-300 dark:border-white/25 text-xs font-sans font-medium tracking-wide text-zinc-900 dark:text-zinc-100 hover:border-zinc-950 dark:hover:border-white hover:bg-zinc-100/70 dark:hover:bg-white/5 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            <span>about me</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
