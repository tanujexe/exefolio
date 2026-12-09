import React from 'react';
import { ArrowUp, ArrowUpRight, Eye, FileText, Mail } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { GithubIcon, LinkedinIcon } from '../ui/Icons';
import { personalInfo } from '../../data/personalInfo';
import { useLocalTime } from '../../hooks/useLocalTime';
import { useRealtimeCounter } from '../../hooks/useRealtimeCounter';
import { useSettingsData, useSocialLinks, useHeroData } from '../../hooks/usePortfolioCMS';

const MENU_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', sectionId: 'experience' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

export function Footer() {
  const localTime = useLocalTime();
  const siteVisits = useRealtimeCounter('counters/siteVisits', { increment: true });
  const { data: settings } = useSettingsData();
  const { data: social } = useSocialLinks();
  const { data: hero } = useHeroData();
  const navigate = useNavigate();
  const location = useLocation();

  const SOCIAL_LINKS = [
    { label: 'GitHub', href: social?.github || personalInfo.github, icon: GithubIcon },
    { label: 'LinkedIn', href: social?.linkedin || personalInfo.linkedin, icon: LinkedinIcon },
    { label: 'Email', href: `mailto:${social?.email || personalInfo.email}`, icon: Mail, external: false },
    { label: 'Résumé', href: hero?.resumeUrl || personalInfo.resumeUrl, icon: FileText },
  ];

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleMenuAction(item) {
    if (!item.sectionId) {
      if (item.to === '/' && location.pathname === '/') {
        scrollToTop();
      }
      return;
    }

    const scrollToSection = () => {
      const el = document.getElementById(item.sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (location.pathname === '/') {
      scrollToSection();
    } else {
      navigate('/');
      setTimeout(scrollToSection, 120);
    }
  }

  return (
    <footer
      aria-label="Site footer"
      className="w-full mt-20 pt-10 border-t border-zinc-200 dark:border-zinc-800/80 overflow-hidden"
    >
      {/* Top Info Row: Email + CTA on Left & Vertical Social on Right for mobile/tablet, 3-col on desktop */}
      <div className="grid grid-cols-[1fr_auto] lg:grid-cols-3 gap-x-6 gap-y-6 items-start">
        {/* Email */}
        <div className="col-start-1 row-start-1 space-y-2 min-w-0">
          <span className="block text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500">
            Email
          </span>
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-block text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:text-zinc-600 dark:hover:text-white transition-colors break-all"
          >
            {personalInfo.email}
          </a>
        </div>

        {/* Quick Inquiry CTA */}
        <div className="col-start-1 row-start-2 lg:col-start-2 lg:row-start-1 space-y-2">
          <span className="block text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500">
            Wanna ask something?
          </span>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1 text-sm font-medium text-zinc-900 dark:text-zinc-100 hover:text-zinc-600 dark:hover:text-white transition-colors group"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Social Circular Badges (2x2 Grid on mobile/tablet, Horizontal row on desktop) */}
        <div className="col-start-2 row-start-1 row-span-2 lg:col-start-3 lg:row-span-1 justify-self-end space-y-2.5 flex flex-col items-end lg:items-start">
          <span className="block text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500">
            Social
          </span>
          <div className="grid grid-cols-2 lg:flex lg:flex-row items-center gap-2.5">
            {SOCIAL_LINKS.map((item) => {
              const Icon = item.icon;
              const isExternal = item.external !== false;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={isExternal ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  aria-label={item.label}
                  title={item.label}
                  className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 active:scale-95 transition-transform shadow-sm"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Horizontal Divider */}
      <div className="h-px bg-zinc-200 dark:bg-zinc-800/80 my-7" />

      {/* Middle Row: 2x3 Menu + Copyright & Local Time */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <span className="block text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500 mb-3">
            Menu
          </span>
          <nav
            aria-label="Footer navigation"
            className="grid grid-cols-3 gap-x-4 sm:gap-x-7 gap-y-2 text-xs font-sans"
          >
            {MENU_ITEMS.map((item) =>
              item.sectionId ? (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleMenuAction(item)}
                  className="text-left text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ) : (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={() => handleMenuAction(item)}
                  className="text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>
        </div>

        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 text-xs font-sans text-zinc-500 dark:text-zinc-500">
          {settings?.showSiteCounter !== false && siteVisits !== null && (
            <span
              title="Live total website visits"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 font-medium"
            >
              <Eye className="w-3.5 h-3.5 text-emerald-500" />
              <span>{siteVisits.toLocaleString()} {siteVisits === 1 ? 'visit' : 'visits'}</span>
            </span>
          )}
          <span>
            &copy; 2026 {personalInfo.name}
            {localTime ? ` • ${localTime}` : ''}
          </span>
          <button
            type="button"
            onClick={scrollToTop}
            className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-500 hover:text-zinc-950 dark:hover:text-white transition-colors cursor-pointer"
            aria-label="Scroll to top"
            title="Scroll to top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Oversized Bottom Wordmark with Interactive Letter Hover */}
      <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 flex justify-center overflow-hidden select-none">
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Scroll to top"
          title="Back to top"
          className="group/wordmark inline-flex items-baseline font-display font-black uppercase tracking-[-0.045em] group-hover/wordmark:tracking-[-0.02em] leading-[0.74] text-zinc-950 dark:text-white text-[clamp(3.6rem,19vw,12.5rem)] translate-y-[4%] cursor-pointer focus:outline-none"
        >
          {['T', 'A', 'N', 'U', 'J'].map((letter, idx) => (
            <span
              key={letter + idx}
              className="inline-block transition-all duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover/wordmark:opacity-40 hover:!opacity-100 hover:-translate-y-2 sm:hover:-translate-y-3 hover:scale-105 hover:drop-shadow-[0_12px_28px_rgba(28,25,23,0.18)] dark:hover:drop-shadow-[0_12px_28px_rgba(255,255,255,0.25)]"
            >
              {letter}
            </span>
          ))}
        </button>
      </div>
    </footer>
  );
}
