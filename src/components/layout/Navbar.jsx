import React, { useState } from 'react';
import {
  Menu,
  X,
  FileText,
  Sparkles,
  Sun,
  Moon,
  ExternalLink
} from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { personalInfo } from '../../data/personalInfo';

export function Navbar({ onOpenCommand, onOpenResume, onOpenRecruiter }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();

  const navLinks = [
    { label: 'About', to: '/about' },
    { label: 'Projects', to: '/projects' },
    { label: 'Blog', to: '/blog' },
    { label: 'Contact', to: '/contact' }
  ];

  return (
    <header className="sticky top-3 z-40 w-full flex flex-col items-center px-3 sm:px-4 transition-all">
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

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-7 text-sm font-inter font-medium">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.to ||
              (link.to === '/projects' && location.pathname.startsWith('/project'));

            return (
              <Link
                key={link.label}
                to={link.to}
                className={`py-1 transition-all border-b-2 ${isActive
                  ? 'text-zinc-950 dark:text-white border-zinc-950 dark:border-white font-bold'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white border-transparent'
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
            className="md:hidden p-1.5 rounded-full text-zinc-600 dark:text-zinc-400 hover:text-black dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 transition"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="w-full max-w-3xl lg:max-w-4xl mt-2 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/95 dark:bg-black/95 backdrop-blur-md px-5 py-4 space-y-3 font-inter text-sm md:hidden shadow-xl animate-in fade-in slide-in-from-top-2 duration-150">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.to ||
                (link.to === '/projects' && location.pathname.startsWith('/project'));

              return (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-left py-2 px-3 rounded-lg transition ${isActive
                    ? 'bg-zinc-100 dark:bg-zinc-900 text-black dark:text-white font-bold'
                    : 'text-zinc-600 dark:text-zinc-300 hover:text-black dark:hover:text-white hover:bg-zinc-100/50 dark:hover:bg-zinc-900/50'
                    }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>

          <div className="pt-2 border-t border-zinc-200 dark:border-zinc-800 flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="py-2 px-3 rounded-xl text-xs font-sans font-medium bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center gap-1.5"
            >
              {isDark ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5 text-zinc-700" />}
              <span>{isDark ? 'Light' : 'Dark'}</span>
            </button>
            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileMenuOpen(false)}
              className="flex-1 py-2 rounded-xl text-xs font-sans bg-zinc-950 dark:bg-white text-white dark:text-black font-semibold flex items-center justify-center gap-1.5 shadow-sm active:scale-95"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Résumé</span>
              <ExternalLink className="w-3 h-3 opacity-60" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
