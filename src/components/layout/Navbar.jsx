import React, { useState, useEffect } from 'react';
import {
  Menu,
  X,
  FileText,
  Sun,
  Moon,
  ExternalLink,
  ArrowUpRight
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { personalInfo } from '../../data/personalInfo';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const navLinks = [
    { label: 'About', to: '/about' },
    { label: 'Projects', to: '/projects' },
    { label: 'Blog', to: '/blog' },
    { label: 'Contact', to: '/contact' }
  ];

  return (
    <>
    <header className="sticky top-3 z-50 w-full flex flex-col items-center px-3 sm:px-4 transition-all">
      <div className="w-full max-w-3xl lg:max-w-4xl h-14 flex items-center justify-between px-4 sm:px-6 rounded-full border backdrop-blur-md bg-[#FFFDF9]/85 dark:bg-black/85 border-[#E6DFD3] dark:border-zinc-800 shadow-[0_4px_20px_-2px_rgba(41,37,36,0.06)] dark:shadow-[0_4px_25px_-2px_rgba(0,0,0,0.6)] transition-all duration-300">
        {/* Brand */}
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 group text-zinc-900 dark:text-white font-mono font-medium text-xs sm:text-sm tracking-tight"
        >
          <div className="w-7 h-7 rounded-lg overflow-hidden bg-white border border-zinc-200 dark:border-zinc-800 flex items-center justify-center p-0.5 group-hover:border-zinc-400 dark:group-hover:border-zinc-600 transition shadow-sm">
            <img
              src="/logo.png"
              alt="Tanuj Agrawal Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <span className="font-semibold text-zinc-900 dark:text-white">tanuj.exe</span>
        </Link>

        {/* Desktop Nav Links with Animated Pill & Underline */}
        <nav className="hidden md:flex items-center space-x-2 text-sm font-inter font-medium">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to ||
              (link.to === '/projects' && location.pathname.startsWith('/project'));

            return (
              <Link
                key={link.label}
                to={link.to}
                className={`relative px-3 py-1.5 rounded-full transition-all duration-200 ease-out hover:-translate-y-0.5 active:scale-95 after:content-[''] after:absolute after:bottom-0.5 after:left-3 after:right-3 after:h-[2px] after:rounded-full after:bg-zinc-950 dark:after:bg-white after:transition-transform after:duration-300 after:origin-center ${isActive
                  ? 'text-zinc-950 dark:text-white font-semibold bg-zinc-100/80 dark:bg-zinc-900/70 after:scale-x-100'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:bg-zinc-100/60 dark:hover:bg-zinc-900/50 after:scale-x-0 hover:after:scale-x-100'
                  }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          {/* Theme Toggle (Light / Dark) */}
          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-full text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900/90 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 transition-all cursor-pointer shadow-sm active:scale-90"
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
          >
            {isDark ? (
              <Sun className="w-3.5 h-3.5 text-amber-300 transition-transform duration-300 hover:rotate-45" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-zinc-700 transition-transform duration-300 -rotate-12" />
            )}
          </button>

          {/* Resume button */}
          <a
            href={personalInfo.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-white dark:text-black dark:hover:bg-zinc-200 transition font-sans shadow-sm active:scale-95 cursor-pointer"
            title="Open Résumé (Google Docs)"
          >
            <FileText className="w-3 h-3" />
            <span>CV</span>
            <ExternalLink className="w-2.5 h-2.5 opacity-60" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-1.5 rounded-full text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-all duration-200 active:scale-90 cursor-pointer"
            aria-label="Toggle Menu"
            aria-expanded={mobileMenuOpen}
          >
            <span className={`block transition-transform duration-300 ${mobileMenuOpen ? 'rotate-90' : 'rotate-0'}`}>
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </span>
          </button>
        </div>
      </div>
    </header>

    {/* Full-Screen Glass Overlay Mobile Menu */}
    <div
      aria-hidden={!mobileMenuOpen}
      className={`fixed inset-0 z-40 md:hidden flex flex-col justify-between px-6 pt-24 pb-8 backdrop-blur-xl bg-[#FAF7F2]/92 dark:bg-black/90 transition-all duration-300 ease-out ${
        mobileMenuOpen
          ? 'opacity-100 scale-100 pointer-events-auto'
          : 'opacity-0 scale-95 pointer-events-none'
      }`}
      onClick={() => setMobileMenuOpen(false)}
    >
      <nav
        aria-label="Mobile Navigation"
        className="flex flex-col space-y-3 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {[{ label: 'Home', to: '/' }, ...navLinks].map((link, idx) => {
          const isActive =
            link.to === '/'
              ? location.pathname === '/'
              : location.pathname === link.to ||
                (link.to === '/projects' && location.pathname.startsWith('/project'));

          return (
            <Link
              key={link.label}
              to={link.to}
              onClick={() => setMobileMenuOpen(false)}
              style={{ transitionDelay: mobileMenuOpen ? `${idx * 55}ms` : '0ms' }}
              className={`group flex items-center justify-between py-3 px-4 rounded-2xl border transition-all duration-300 ease-out active:scale-[0.98] ${
                mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              } ${
                isActive
                  ? 'bg-zinc-950 text-white border-zinc-950 dark:bg-white dark:text-black dark:border-white shadow-lg'
                  : 'bg-white/60 dark:bg-zinc-900/50 text-zinc-800 dark:text-zinc-200 border-zinc-200/80 dark:border-zinc-800/80 hover:border-zinc-400 dark:hover:border-zinc-600'
              }`}
            >
              <span className="font-display text-2xl font-bold tracking-tight">
                {link.label}
              </span>

              <ArrowUpRight
                className={`w-5 h-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                  isActive ? 'opacity-100' : 'opacity-50 group-hover:opacity-100'
                }`}
              />
            </Link>
          );
        })}
      </nav>
    </div>
    </>
  );
}
