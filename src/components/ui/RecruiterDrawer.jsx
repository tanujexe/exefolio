import React from 'react';
import { 
  Check, 
  Copy, 
  Download, 
  Mail, 
  Phone, 
  X, 
  ExternalLink, 
  Sparkles, 
  Zap, 
  MapPin, 
  GraduationCap 
} from 'lucide-react';
import { LinkedinIcon } from './Icons';
import { personalInfo } from '../../data/personalInfo';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

export function RecruiterDrawer({ isOpen, onClose, onOpenResume }) {
  const { copiedText, copy } = useCopyToClipboard();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="w-full max-w-xl rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-black">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-white">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span>30-Second Recruiter Brief</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-zinc-900 text-zinc-300 border border-zinc-800">
                  Ready to Hire
                </span>
              </h3>
              <p className="text-xs text-zinc-500 font-sans">Curated executive summary for hiring teams</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {/* Quick Fit Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-sans">
            <div className="p-3 rounded-lg bg-black border border-zinc-800 space-y-0.5">
              <span className="text-zinc-500 flex items-center gap-1.5 font-mono text-[11px]">
                <GraduationCap className="w-3.5 h-3.5 text-zinc-400" /> Education &amp; Major
              </span>
              <p className="text-white font-medium">B.Tech Artificial Intelligence</p>
              <p className="text-zinc-500 text-[11px]">MITS Gwalior (2025–Present)</p>
            </div>

            <div className="p-3 rounded-lg bg-black border border-zinc-800 space-y-0.5">
              <span className="text-zinc-500 flex items-center gap-1.5 font-mono text-[11px]">
                <MapPin className="w-3.5 h-3.5 text-zinc-400" /> Target Roles &amp; Location
              </span>
              <p className="text-white font-medium">SDE Intern / Full-Stack</p>
              <p className="text-zinc-400 text-[11px]">Gwalior &bull; Open to Bengaluru</p>
            </div>
          </div>

          {/* Key Proof Points */}
          <div>
            <h4 className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 mb-2 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-zinc-400" /> Verifiable Proof Points
            </h4>
            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-lg bg-zinc-900/40 border border-zinc-800/80 flex items-start justify-between gap-3">
                <div>
                  <span className="font-semibold text-white">Shipped Live Platform: CreatoKite</span>
                  <p className="text-zinc-400 text-[11px] mt-0.5">
                    Production MERN application for an agency featuring onboarding, campaign showcase, and backend APIs.
                  </p>
                </div>
                <a
                  href="https://creatokite.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-2 py-1 rounded bg-black text-white border border-zinc-700 text-[11px] font-mono hover:bg-zinc-900 shrink-0 inline-flex items-center gap-1"
                >
                  creatokite.in <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="p-3 rounded-lg bg-zinc-900/40 border border-zinc-800/80 flex items-start justify-between gap-3">
                <div>
                  <span className="font-semibold text-white">Top 15 Finalist — Hacksagon 2026</span>
                  <p className="text-zinc-400 text-[11px] mt-0.5">
                    Ranked top 15 in Web Development category; fast-paced team shipping under tight deadlines with Git reviews.
                  </p>
                </div>
                <span className="text-[10px] font-mono text-zinc-400 px-2 py-0.5 rounded bg-black border border-zinc-800 shrink-0">
                  National Hackathon
                </span>
              </div>

              <div className="p-3 rounded-lg bg-zinc-900/40 border border-zinc-800/80 flex items-start justify-between gap-3">
                <div>
                  <span className="font-semibold text-white">150+ Algorithmic Problems in C++</span>
                  <p className="text-zinc-400 text-[11px] mt-0.5">
                    Demonstrated strong problem-solving aptitude across dynamic programming, graph traversals, and trees.
                  </p>
                </div>
                <span className="text-[10px] font-mono text-zinc-400 px-2 py-0.5 rounded bg-black border border-zinc-800 shrink-0">
                  DSA Rigor
                </span>
              </div>
            </div>
          </div>

          {/* Quick Contact & Action Buttons */}
          <div className="pt-2 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => copy(personalInfo.email, { triggerConfetti: true })}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-sans font-medium text-white bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 transition"
              >
                {copiedText === personalInfo.email ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5 text-zinc-400" />}
                <span>{copiedText === personalInfo.email ? 'Copied' : 'Copy Email'}</span>
              </button>

              <a
                href={`mailto:${personalInfo.email}`}
                className="p-2 rounded-lg text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800 transition"
                title="Send Email"
              >
                <Mail className="w-4 h-4" />
              </a>

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-2 rounded-lg text-zinc-400 hover:text-white bg-zinc-900 border border-zinc-800 transition"
                title="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={personalInfo.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-sans text-zinc-300 bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 hover:text-white transition"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Google Doc</span>
              </a>

              <a
                href="/resume.pdf"
                download="Tanuj_Agrawal_Resume.pdf"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-sans font-medium text-black bg-white hover:bg-zinc-200 transition"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF Résumé</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
