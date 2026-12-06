import React, { useState } from 'react';
import { Terminal as TerminalIcon, Copy, Check, CornerDownLeft } from 'lucide-react';
import { personalInfo } from '../../data/personalInfo';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';

export function TerminalWidget() {
  const [inputVal, setInputVal] = useState('');
  const { copiedText, copy } = useCopyToClipboard();
  const [history, setHistory] = useState([
    {
      command: 'tanuj.exe --info',
      output: [
        '✨ Tanuj Agrawal — B.Tech Artificial Intelligence @ MITS Gwalior',
        '⚡ Focus: Full-Stack Engineering (MERN) + AI-Accelerated Workflows',
        '🚀 Shipped: creatokite.in (Live client platform)',
        '📍 Location: Gwalior, India (Open to Bengaluru relocation)',
        '🎯 Status: Open to SDE Internships & Entry-Level Roles'
      ]
    }
  ]);

  const commandPresets = [
    { label: 'tanuj.exe --info', cmd: 'tanuj.exe --info' },
    { label: 'cat stack.json', cmd: 'cat stack.json' },
    { label: 'cat projects.md', cmd: 'cat projects.md' },
    { label: 'npx tanujagrawal', cmd: 'npx tanujagrawal' },
    { label: 'clear', cmd: 'clear' }
  ];

  function runCommand(cmdText) {
    const trimmed = cmdText.trim().toLowerCase();
    if (!trimmed) return;

    if (trimmed === 'clear') {
      setHistory([]);
      setInputVal('');
      return;
    }

    let output = [];
    if (trimmed.includes('--info') || trimmed.includes('whoami')) {
      output = [
        '✨ Tanuj Agrawal — B.Tech Artificial Intelligence @ MITS Gwalior',
        '⚡ Focus: Full-Stack Engineering (MERN) + AI-Accelerated Workflows',
        '🚀 Shipped: creatokite.in (Live client platform)',
        '📍 Location: Gwalior, India (Open to Bengaluru relocation)',
        '🎯 Status: Open to SDE Internships & Entry-Level Roles'
      ];
    } else if (trimmed.includes('stack')) {
      output = [
        '{',
        '  "languages": ["C++", "Python", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3"],',
        '  "frontend": ["React.js", "Tailwind CSS", "Modular Component Architecture"],',
        '  "backend": ["Node.js", "Express.js", "RESTful APIs", "System Design", "OOP Service Layers"],',
        '  "database": ["MongoDB", "Mongoose"],',
        '  "tools": ["Git", "GitHub", "Postman", "VS Code", "Linux/Bash"]',
        '}'
      ];
    } else if (trimmed.includes('projects')) {
      output = [
        '1. CreatoKite (creatokite.in) -> Production agency marketing platform [LIVE]',
        '2. NirogyaSathi -> AI-powered diagnostic & healthcare triage prototype',
        '3. E-Commerce Suite -> Strict OOP architecture, atomic inventory in MongoDB'
      ];
    } else if (trimmed.includes('npx')) {
      copy('npx tanujagrawal', { triggerConfetti: true });
      output = [
        '✔ Copied "npx tanujagrawal" to clipboard!',
        'Run this in your local terminal to see the interactive CLI dev card.'
      ];
    } else if (trimmed.includes('contact') || trimmed.includes('email')) {
      output = [
        `Email: ${personalInfo.email}`,
        `Phone: ${personalInfo.phone}`,
        `LinkedIn: ${personalInfo.linkedin}`,
        `GitHub: ${personalInfo.github}`
      ];
    } else {
      output = [
        `command not found: ${cmdText}`,
        'Available commands: tanuj.exe --info, cat stack.json, cat projects.md, npx tanujagrawal, contact, clear'
      ];
    }

    setHistory((prev) => [...prev, { command: cmdText, output }]);
    setInputVal('');
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      runCommand(inputVal);
    }
  }

  return (
    <div className="w-full rounded-2xl bg-[#090D16] border border-white/10 shadow-2xl overflow-hidden font-mono text-xs">
      {/* Terminal Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-slate-900/80 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
          </div>
          <span className="text-slate-400 text-[11px] ml-2 flex items-center gap-1">
            <TerminalIcon className="w-3 h-3 text-cyan-400" /> tanuj@mits-gwalior:~
          </span>
        </div>

        <button
          onClick={() => copy('npx tanujagrawal', { triggerConfetti: true })}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 transition"
          title="Copy NPX CLI command"
        >
          {copiedText === 'npx tanujagrawal' ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>npx tanujagrawal</span>
            </>
          )}
        </button>
      </div>

      {/* Preset Clickable Commands */}
      <div className="px-4 py-2 bg-slate-950/40 border-b border-white/5 flex flex-wrap gap-1.5 items-center">
        <span className="text-[10px] text-slate-500 uppercase tracking-wider mr-1">Quick Run:</span>
        {commandPresets.map((item) => (
          <button
            key={item.label}
            onClick={() => runCommand(item.cmd)}
            className="px-2 py-0.5 rounded text-[11px] bg-white/5 text-slate-300 hover:text-cyan-300 hover:bg-cyan-950/40 border border-white/5 hover:border-cyan-800/40 transition"
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Terminal Screen */}
      <div className="p-4 max-h-64 overflow-y-auto space-y-3 font-mono leading-relaxed">
        {history.map((entry, idx) => (
          <div key={idx} className="space-y-1">
            <div className="flex items-center gap-2 text-cyan-400 font-semibold">
              <span className="text-slate-500">❯</span>
              <span>{entry.command}</span>
            </div>
            <div className="text-slate-300 pl-4 space-y-0.5">
              {entry.output.map((line, lineIdx) => (
                <div key={lineIdx} className={line.startsWith('{') || line.startsWith('  "') ? 'text-indigo-300' : ''}>
                  {line}
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Active Input Line */}
        <div className="flex items-center gap-2 text-cyan-400 pt-1">
          <span className="text-slate-500">❯</span>
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="type a command (e.g. help, contact, stack)..."
            className="w-full bg-transparent text-slate-200 placeholder-slate-600 focus:outline-none text-xs font-mono"
          />
          <CornerDownLeft className="w-3.5 h-3.5 text-slate-600 shrink-0" />
        </div>
      </div>
    </div>
  );
}
