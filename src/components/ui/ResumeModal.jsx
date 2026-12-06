import React from 'react';
import { Download, Printer, Copy, Check, X, ExternalLink } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

export function ResumeModal({ isOpen, onClose }) {
  const { copiedText, copy } = useCopyToClipboard();

  if (!isOpen) return null;

  const rawResumeText = `TANUJ AGRAWAL
Gwalior, MP, India (Open to Relocation: Bengaluru) | +91 7000153790 | tanujagrawal1432@gmail.com
LinkedIn: ${personalInfo.linkedin} | GitHub: ${personalInfo.github}

PROFESSIONAL SUMMARY
Detail-oriented B.Tech Artificial Intelligence student with a strong foundation in software engineering principles, Object-Oriented Programming (OOP), Data Structures & Algorithms, and full-stack development. Experienced in designing, building, and deploying scalable production web applications and RESTful APIs using C++, Python, TypeScript, JavaScript, and the MERN stack.

TECHNICAL SKILLS
Programming Languages: C++, Python, TypeScript, JavaScript (ES6+), HTML5, CSS3
Software Engineering & Core CS: System Design, Object-Oriented Programming (OOP), Data Structures & Algorithms (DSA), RESTful APIs, SDLC, Modular Architecture, Git Workflows & Code Reviews, Computer Networks, Operating Systems
Frameworks & Libraries: React.js, Node.js, Express.js, Tailwind CSS, EJS
Databases & Developer Tools: MongoDB, Git, GitHub, Postman, VS Code, AI-Assisted Development, Linux/Bash

EDUCATION
Madhav Institute of Technology and Science (MITS) — Gwalior, India
Bachelor of Technology (B.Tech) in Artificial Intelligence (2025 – Present)
Relevant Coursework: Data Structures & Algorithms, OOP, Computer Networks, Operating Systems
Academics: High Academic Standing | Class XII: 81.4% | Class X: 89.6%

SOFTWARE ENGINEERING PROJECTS
1. CreatoKite – Brand & Influencer Marketing Platform (creatokite.in) | MERN Stack, Tailwind CSS, AI Workflows (2026)
- Engineered and deployed a production-grade full-stack web platform (creatokite.in) for a brand and influencer marketing agency using MongoDB, Express.js, React.js, and Node.js.
- Implemented scalable backend APIs for client inquiries, campaign portfolios, and creator onboarding, optimizing page-load performance and SEO.

2. NirogyaSathi – AI-Powered Diagnostic & Healthcare System | Python, Node.js, Express.js, React.js, AI/ML (2026)
- Architected a full-stack, AI-powered platform capable of predicting probable health conditions from user-reported symptoms using ML inference.
- Developed a location-aware recommendation algorithm to filter and rank nearby doctors and hospitals with low query latency.

3. Full-Stack E-Commerce & Inventory Management System | Node.js, Express.js, React.js, MongoDB, OOP (2026)
- Designed and built a full-stack platform applying OOP principles to structure reusable service classes for authentication, cart state, and order processing.
- Implemented secure role-based access control and atomic inventory decrement workflows in MongoDB.

ACHIEVEMENTS
- Top 15 Finalist – Hacksagon 2026 Hackathon (Web Development category)
- Algorithmic Problem Solving – 150+ DSA Problems Solved in C++ (Graphs, DP, Trees)
- Production Delivery – Live client-facing software at creatokite.in`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="w-full max-w-3xl max-h-[92vh] flex flex-col rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 border-b border-zinc-800 bg-black">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <span>Tanuj Agrawal — Official Résumé</span>
              <span className="text-xs font-mono font-normal px-2 py-0.5 rounded bg-zinc-900 text-zinc-300 border border-zinc-800">
                Verified 2026
              </span>
            </h3>
            <p className="text-xs text-zinc-400 font-sans">B.Tech Artificial Intelligence &bull; Full-Stack Developer</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => copy(rawResumeText, { triggerConfetti: true })}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-sans text-zinc-300 bg-zinc-900 border border-zinc-800 hover:text-white transition"
              title="Copy plain text résumé"
            >
              {copiedText ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedText ? 'Copied' : 'Copy Text'}</span>
            </button>

            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-sans text-zinc-300 bg-zinc-900 border border-zinc-800 hover:text-white transition"
              title="Print résumé"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>

            <a
              href={personalInfo.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-sans text-zinc-200 bg-zinc-900 border border-zinc-700 hover:bg-zinc-800 hover:text-white transition"
              title="Open Google Docs Résumé"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Google Docs</span>
            </a>

            <a
              href="/resume.pdf"
              download="Tanuj_Agrawal_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-sans text-black font-semibold bg-white hover:bg-zinc-200 transition"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <button
              onClick={onClose}
              className="p-1.5 ml-1 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-900 transition"
              aria-label="Close Résumé Modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Résumé Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-6 bg-zinc-950 text-zinc-300 text-xs sm:text-sm leading-relaxed font-sans">
          {/* Header */}
          <div className="text-center pb-5 border-b border-zinc-800">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight uppercase">
              TANUJ AGRAWAL
            </h1>
            <p className="mt-1 text-xs text-zinc-400 font-sans">
              Gwalior, MP, India (Open to Relocation: Bengaluru) &nbsp;|&nbsp; 
              <a href="tel:+917000153790" className="hover:text-white underline decoration-zinc-700 underline-offset-2 ml-1">
                +91 7000153790
              </a> &nbsp;|&nbsp; 
              <a href={`mailto:${personalInfo.email}`} className="hover:text-white underline decoration-zinc-700 underline-offset-2 ml-1">
                {personalInfo.email}
              </a>
            </p>
            <div className="mt-2 flex justify-center items-center gap-4 text-xs font-sans text-zinc-300">
              <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="hover:underline flex items-center gap-1">
                LinkedIn <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-zinc-700">•</span>
              <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hover:underline flex items-center gap-1">
                GitHub <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Professional Summary */}
          <div>
            <h2 className="text-xs font-display font-bold uppercase tracking-wider text-white pb-1 border-b border-zinc-800 mb-2">
              Professional Summary
            </h2>
            <p className="text-zinc-300">
              Detail-oriented B.Tech Artificial Intelligence student with a strong foundation in software engineering principles, Object-Oriented Programming (OOP), Data Structures &amp; Algorithms, and full-stack development. Experienced in designing, building, and deploying scalable production web applications and RESTful APIs using C++, Python, TypeScript, JavaScript, and the MERN stack.
            </p>
          </div>

          {/* Technical Skills */}
          <div>
            <h2 className="text-xs font-display font-bold uppercase tracking-wider text-white pb-1 border-b border-zinc-800 mb-2">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              <div>
                <span className="font-semibold text-white">Programming Languages:</span> C++, Python, TypeScript, JavaScript (ES6+), HTML5, CSS3
              </div>
              <div>
                <span className="font-semibold text-white">Frameworks &amp; Libraries:</span> React.js, Node.js, Express.js, Tailwind CSS, EJS
              </div>
              <div>
                <span className="font-semibold text-white">Software Engineering &amp; Core CS:</span> System Design, OOP, DSA, RESTful APIs, SDLC, Modular Architecture, Git Workflows, Computer Networks, Operating Systems
              </div>
              <div>
                <span className="font-semibold text-white">Databases &amp; Tools:</span> MongoDB, Git, GitHub, Postman, VS Code, Linux/Bash
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-display font-bold uppercase tracking-wider text-white pb-1 border-b border-zinc-800 mb-2">
              Education
            </h2>
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-0.5">
              <span className="font-bold text-white text-sm">Madhav Institute of Technology and Science (MITS)</span>
              <span className="text-xs font-mono text-zinc-400">Gwalior, India &bull; 2025 – Present</span>
            </div>
            <p className="text-xs text-zinc-400 italic mb-1">
              Bachelor of Technology (B.Tech) in Artificial Intelligence
            </p>
            <p className="text-xs text-zinc-400">
              <span className="font-medium text-white">Coursework:</span> Data Structures &amp; Algorithms, Object-Oriented Programming, Computer Networks, Operating Systems.
            </p>
            <p className="text-xs text-zinc-400 mt-0.5">
              <span className="font-medium text-white">Academics:</span> Class XII: 81.4% &bull; Class X: 89.6%
            </p>
          </div>

          {/* Software Engineering Projects */}
          <div>
            <h2 className="text-xs font-display font-bold uppercase tracking-wider text-white pb-1 border-b border-zinc-800 mb-3">
              Software Engineering Projects
            </h2>

            {/* Project 1 */}
            <div className="mb-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-0.5">
                <span className="font-bold text-white text-sm flex items-center gap-1.5">
                  CreatoKite – Brand &amp; Influencer Platform (creatokite.in)
                  <a href="https://creatokite.in/" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-white inline-flex items-center text-xs">
                    [Live <ExternalLink className="w-2.5 h-2.5 ml-0.5" />]
                  </a>
                </span>
                <span className="text-xs font-mono text-zinc-500">2026</span>
              </div>
              <p className="text-xs font-mono text-zinc-400 mb-1">MERN Stack, Tailwind CSS, AI Workflows</p>
              <ul className="list-disc list-outside pl-4 space-y-1 text-xs text-zinc-300">
                <li>Engineered and deployed a production-grade full-stack web platform (<a href="https://creatokite.in/" target="_blank" rel="noreferrer" className="text-white underline">creatokite.in</a>) using MongoDB, Express.js, React.js, and Node.js.</li>
                <li>Implemented scalable backend APIs for client inquiries, campaign portfolios, and creator onboarding, optimizing page-load performance and SEO.</li>
              </ul>
            </div>

            {/* Project 2 */}
            <div className="mb-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-0.5">
                <span className="font-bold text-white text-sm">
                  NirogyaSathi – AI Diagnostic &amp; Healthcare System
                </span>
                <span className="text-xs font-mono text-zinc-500">2026</span>
              </div>
              <p className="text-xs font-mono text-zinc-400 mb-1">Python, Node.js, Express.js, React.js, AI/ML</p>
              <ul className="list-disc list-outside pl-4 space-y-1 text-xs text-zinc-300">
                <li>Architected an AI-powered platform capable of predicting probable health conditions from user-reported symptoms using machine learning inference pipelines.</li>
                <li>Developed a location-aware recommendation algorithm to filter and rank nearby doctors and hospitals with low query latency.</li>
              </ul>
            </div>

            {/* Project 3 */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between mb-0.5">
                <span className="font-bold text-white text-sm">
                  Full-Stack E-Commerce &amp; Inventory Management System
                </span>
                <span className="text-xs font-mono text-zinc-500">2026</span>
              </div>
              <p className="text-xs font-mono text-zinc-400 mb-1">Node.js, Express.js, React.js, MongoDB, OOP</p>
              <ul className="list-disc list-outside pl-4 space-y-1 text-xs text-zinc-300">
                <li>Designed and built an e-commerce platform applying Object-Oriented Programming (OOP) principles to structure reusable service classes for authentication, cart state, and order processing.</li>
                <li>Implemented atomic database updates in MongoDB to prevent race conditions during concurrent checkouts.</li>
              </ul>
            </div>
          </div>

          {/* Achievements */}
          <div>
            <h2 className="text-xs font-display font-bold uppercase tracking-wider text-white pb-1 border-b border-zinc-800 mb-2">
              Achievements &amp; Problem Solving
            </h2>
            <ul className="list-disc list-outside pl-4 space-y-1 text-xs text-zinc-300">
              <li>
                <span className="font-semibold text-white">Top 15 Finalist – Hacksagon 2026 Hackathon:</span> Ranked among the Top 15 teams in Web Development; shipped functional prototype with Git branching and peer reviews.
              </li>
              <li>
                <span className="font-semibold text-white">Algorithmic Problem Solving:</span> 150+ DSA Problems Solved in C++ (Graphs, DP, Trees).
              </li>
              <li>
                <span className="font-semibold text-white">Production Web Delivery:</span> Deployed live client software (<a href="https://creatokite.in/" target="_blank" rel="noreferrer" className="text-white underline">creatokite.in</a>).
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 bg-black border-t border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-500">
          <span>Tanuj Agrawal &bull; Gwalior, India</span>
          <button 
            onClick={onClose}
            className="hover:text-white transition"
          >
            Close [Esc]
          </button>
        </div>
      </div>
    </div>
  );
}
