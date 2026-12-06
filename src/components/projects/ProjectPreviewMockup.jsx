import React from 'react';
import { Globe, Activity } from 'lucide-react';

const PREVIEW_CONFIG = {
  creatokite: {
    href: 'https://creatokite.in',
    label: 'https://creatokite.in',
    status: '200 OK',
    isLive: true,
    imgSrc: '/creatokite-banner.png',
    imgAlt: 'CreatoKite - Where creators meet brands',
  },
  nirogyasathi: {
    href: null,
    label: 'nirogyasathi.app',
    status: 'Prototype',
    isLive: false,
    imgSrc: '/nirogyasathi-banner.jpg',
    imgAlt: 'NirogyaSathi - Predict symptoms. Find doctors.',
  },
  'ecommerce-inventory': {
    href: 'https://vendor-hub-lemon.vercel.app/',
    label: 'vendor-hub-lemon.vercel.app',
    status: '200 OK',
    isLive: true,
    imgSrc: '/vendorhub-banner.png',
    imgAlt: 'VendorHub - Curated Multi-Vendor Marketplace',
  },
};

export function ProjectPreviewMockup({ slug }) {
  const config = PREVIEW_CONFIG[slug] ?? PREVIEW_CONFIG['ecommerce-inventory'];
  const Icon = config.isLive ? Globe : Activity;

  return (
    <div className="w-full bg-zinc-950 font-mono text-[11px] select-none overflow-hidden">
      {/* Browser Top Bar */}
      <div className="flex items-center justify-between px-3 py-2 bg-black border-b border-zinc-800 gap-2">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-2 h-2 rounded-full bg-zinc-600" />
          <span className="w-2 h-2 rounded-full bg-zinc-700" />
          <span className="w-2 h-2 rounded-full bg-zinc-800" />
        </div>

        {config.href ? (
          <a
            href={config.href}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-[10px] text-zinc-400 hover:text-white px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 transition truncate"
          >
            <Icon className="w-2.5 h-2.5 text-zinc-400 shrink-0" />
            <span className="truncate">{config.label}</span>
          </a>
        ) : (
          <div className="flex items-center gap-1.5 text-[10px] text-zinc-400 px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 truncate">
            <Icon className="w-2.5 h-2.5 text-zinc-400 shrink-0" />
            <span className="truncate">{config.label}</span>
          </div>
        )}

        <span
          className={`text-[9px] font-mono px-1.5 py-0.5 rounded border shrink-0 ${
            config.isLive
              ? 'text-emerald-400 bg-emerald-950/40 border-emerald-800/40'
              : 'text-zinc-400 bg-zinc-900 border-zinc-800'
          }`}
        >
          {config.status}
        </span>
      </div>

      {/* Real Landing Page Banner Visual */}
      <div className="relative group/banner overflow-hidden aspect-[16/8] sm:aspect-[2/1] bg-black">
        <img
          src={config.imgSrc}
          alt={config.imgAlt}
          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover/banner:scale-[1.02]"
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}
