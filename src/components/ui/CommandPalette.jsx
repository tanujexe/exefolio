import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Terminal, 
  FileText, 
  Mail, 
  ExternalLink, 
  Layers, 
  Trophy, 
  Briefcase, 
  Sparkles,
  X
} from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

export function CommandPalette({ isOpen, onClose, onOpenResume, onToggleRecruiter }) {
  const [query, setQuery] = useState('');
  const { copy } = useCopyToClipboard();
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    function handleKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(true);
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const actions = [
    {
      id: 'email',
      icon: Mail,
      title: 'Copy Email Address',
      subtitle: personalInfo.email,
      badge: 'Action',
      run: () => {
        copy(personalInfo.email, { triggerConfetti: true });
        setFeedback('Email copied to clipboard!');
        setTimeout(() => onClose(), 800);
      }
    },
    {
      id: 'resume',
      icon: FileText,
      title: 'Open Résumé (Google Docs)',
      subtitle: 'Verified B.Tech AI & Software Engineering profile',
      badge: 'Docs',
      run: () => {
        window.open(personalInfo.resumeUrl, '_blank', 'noopener,noreferrer');
        onClose();
      }
    },
    {
      id: 'creatokite',
      icon: ExternalLink,
      title: 'Visit Live Platform: CreatoKite',
      subtitle: 'creatokite.in',
      badge: 'Production',
      run: () => {
        window.open('https://creatokite.in/', '_blank');
        onClose();
      }
    },
    {
      id: 'recruiter',
      icon: Sparkles,
      title: 'Toggle Recruiter Fast Mode',
      subtitle: '30-second summary of strengths & proof',
      badge: 'Recruiter',
      run: () => {
        onClose();
        if (onToggleRecruiter) onToggleRecruiter();
      }
    },
    {
      id: 'projects',
      icon: Briefcase,
      title: 'Jump to Featured Projects',
      subtitle: 'CreatoKite, NirogyaSathi, E-Commerce suite',
      badge: 'Navigate',
      run: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      }
    },
    {
      id: 'skills',
      icon: Layers,
      title: 'Jump to Technical Skills',
      subtitle: 'C++, Python, React, Node.js, MongoDB',
      badge: 'Navigate',
      run: () => {
        document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      }
    },
    {
      id: 'achievements',
      icon: Trophy,
      title: 'Jump to Achievements',
      subtitle: 'Top 15 Finalist at Hacksagon 2026, 150+ DSA Solved',
      badge: 'Navigate',
      run: () => {
        document.getElementById('achievements')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      }
    },
    {
      id: 'experience',
      icon: Briefcase,
      title: 'Jump to Work & Builder Experience',
      subtitle: 'CreatoKite, Hacksagon 2026, MITS Gwalior',
      badge: 'Navigate',
      run: () => {
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      }
    },
    {
      id: 'notes',
      icon: Layers,
      title: 'Jump to Technical Notes & Insights',
      subtitle: 'First-principles essays on AI, ACID transactions & C++',
      badge: 'Navigate',
      run: () => {
        document.getElementById('notes')?.scrollIntoView({ behavior: 'smooth' });
        onClose();
      }
    },
    {
      id: 'npx',
      icon: Terminal,
      title: 'Copy: npx tanujagrawal',
      subtitle: 'Terminal developer card',
      badge: 'CLI',
      run: () => {
        copy('npx tanujagrawal', { triggerConfetti: true });
        setFeedback('Command copied to clipboard!');
        setTimeout(() => onClose(), 800);
      }
    }
  ];

  const filtered = actions.filter(action =>
    action.title.toLowerCase().includes(query.toLowerCase()) ||
    action.subtitle.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-150">
      <div 
        className="w-full max-w-lg rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center px-4 border-b border-zinc-800 bg-black">
          <Search className="w-4 h-4 text-zinc-500 shrink-0 mr-3" />
          <input
            type="text"
            placeholder="Type a command or search... (Esc to close)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
            className="w-full py-3.5 bg-transparent text-white placeholder-zinc-500 focus:outline-none text-xs sm:text-sm font-sans"
          />
          <button 
            onClick={onClose}
            className="p-1 rounded text-zinc-500 hover:text-white transition"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {feedback && (
          <div className="px-4 py-2 bg-zinc-900 border-b border-zinc-800 text-white text-xs font-mono">
            ✓ {feedback}
          </div>
        )}

        <div className="max-h-72 overflow-y-auto p-1.5 divide-y divide-zinc-900">
          {filtered.length === 0 ? (
            <div className="py-6 text-center text-zinc-600 text-xs font-mono">
              No matching commands.
            </div>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={item.run}
                  className="w-full flex items-center justify-between p-2.5 rounded-lg hover:bg-zinc-900 text-left group transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="p-1.5 rounded-md bg-zinc-900 border border-zinc-800 text-zinc-400 group-hover:text-white transition-colors">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="text-xs font-medium text-zinc-200 group-hover:text-white">
                        {item.title}
                      </div>
                      <div className="text-[11px] text-zinc-500 font-sans">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                    {item.badge}
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 bg-black border-t border-zinc-800 flex items-center justify-between text-[10px] text-zinc-500 font-mono">
          <span>Press <kbd className="px-1 rounded bg-zinc-800 text-zinc-300">Esc</kbd> to exit</span>
          <span>tanuj.exe</span>
        </div>
      </div>
    </div>
  );
}
