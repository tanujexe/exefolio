import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  Layers, 
  Cpu, 
  Rocket, 
  CheckCircle2, 
  ChevronRight,
  ShieldCheck
} from 'lucide-react';

export function EngineeringPhilosophySection() {
  const [activeTab, setActiveTab] = useState(0);

  const steps = [
    {
      number: '01',
      title: 'Understand & Model',
      tagline: 'System design starts with the data contract, not the UI.',
      icon: Layers,
      description: 'Before writing frontend views, I map database schemas and API contracts. On CreatoKite, this meant defining client inquiry schemas and creator vetting pipelines so data enters sanitized and structured.',
      bullets: [
        'Strict schema definition in MongoDB with Mongoose validations',
        'RESTful API contract planning and endpoint grouping',
        'Asynchronous error boundary architecture to prevent runtime crashes'
      ],
      deliverable: 'Sanitized REST API endpoints & validated schemas'
    },
    {
      number: '02',
      title: 'Shape Architecture',
      tagline: 'Encapsulate business logic into reusable, testable layers.',
      icon: Cpu,
      description: 'Avoid monolithic route handlers. On the Full-Stack E-Commerce & Inventory suite, I applied strict Object-Oriented Programming (OOP) principles to structure reusable service classes (AuthService, CartService, InventoryManager) decoupling business rules from HTTP controllers.',
      bullets: [
        'OOP service-oriented pattern separating domain logic from Express routes',
        'Atomic database operations preventing concurrent race conditions',
        'Modular, atomic React components with clean prop drilling minimization'
      ],
      deliverable: 'Decoupled service layers & atomic MongoDB operators'
    },
    {
      number: '03',
      title: 'Ship to Production',
      tagline: 'Delivery means verified reliability, SEO, and responsive UX.',
      icon: Rocket,
      description: 'Software is not done until it runs reliably in the wild. Deployed creatokite.in to production, optimizing mobile responsiveness, asset delivery speed, automated Postman API verification, and cross-browser resilience.',
      bullets: [
        'Automated collection testing via Postman to guard against regressions',
        'Mobile-first responsive styling tested down to 320px screens',
        'AI-assisted development workflows to accelerate boilerplate and audit edge cases'
      ],
      deliverable: 'Live client platform at creatokite.in'
    }
  ];

  const current = steps[activeTab];
  const Icon = current.icon;

  return (
    <section className="py-8 space-y-4">
      {/* Editorial Section Header */}
      <div className="flex items-center gap-3 mb-2">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
          How I Think &amp; Build
        </h2>
        <div className="h-px bg-zinc-200 dark:bg-zinc-800/80 flex-1" />
      </div>

      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-sans mb-4">
        Engineering principles connecting requirements to production delivery.
      </p>

      {/* Interactive Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-2 p-1.5 rounded-2xl bg-zinc-100 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 font-sans text-xs">
        {steps.map((step, idx) => (
          <button
            key={step.number}
            onClick={() => setActiveTab(idx)}
            className={`p-3 rounded-xl text-left transition-all flex items-center justify-between cursor-pointer ${
              activeTab === idx
                ? 'bg-white text-black dark:bg-black dark:text-white border border-zinc-300 dark:border-zinc-700 shadow-sm'
                : 'text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-200/50 dark:hover:bg-zinc-800/50'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span className={`text-[11px] font-mono font-bold ${activeTab === idx ? 'text-zinc-900 dark:text-white' : 'text-zinc-400 dark:text-zinc-500'}`}>
                {step.number}
              </span>
              <span className="font-semibold">{step.title}</span>
            </div>
            <ChevronRight className={`w-3.5 h-3.5 transition-transform ${activeTab === idx ? 'rotate-90 text-zinc-900 dark:text-white' : 'text-zinc-400 dark:text-zinc-600'}`} />
          </button>
        ))}
      </div>

      {/* Active Step Panel */}
      <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/40 space-y-4 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 uppercase tracking-widest block mb-1">
              Step {current.number} &bull; Core Discipline
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-white tracking-tight">
              {current.tagline}
            </h3>
          </div>
          <div className="p-2.5 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 shrink-0">
            <Icon className="w-5 h-5" />
          </div>
        </div>

        <p className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed font-sans">
          {current.description}
        </p>

        <div className="space-y-2 pt-2 border-t border-zinc-200 dark:border-zinc-800/80">
          <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 block font-semibold">
            Applied Engineering Practices:
          </span>
          <div className="space-y-1.5">
            {current.bullets.map((b, i) => (
              <div key={i} className="flex items-start gap-2 text-xs text-zinc-700 dark:text-zinc-300 font-sans">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-2 flex items-center justify-between text-xs font-sans text-zinc-500 dark:text-zinc-400 border-t border-zinc-100 dark:border-zinc-800/50">
          <span className="font-mono text-[11px]">Deliverable:</span>
          <span className="text-zinc-900 dark:text-white font-medium">{current.deliverable}</span>
        </div>
      </div>
    </section>
  );
}
