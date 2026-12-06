import React, { useState } from 'react';
import { ShieldCheck, ExternalLink, Check } from 'lucide-react';

export function SocialHoverCard({
  icon: Icon,
  href,
  onClick,
  title,
  name = "Tanuj Agrawal",
  handle,
  role,
  bio,
  stats,
  badge,
  avatarSrc = "/tanuj-photo.png",
  bannerSrc,
  bannerType = "math", // "math", "code", "network", "github-contributions", "batman", "pill"
  statusEmoji,
  variant, // "card" or "pill"
  cardTheme, // "white" or "dark"
  external = true
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  const isPillVariant = variant === 'pill' || bannerType === 'pill' || bannerType === 'gmail';
  const isWhiteCard = cardTheme === 'white' || cardTheme === 'github-card' || bannerType === 'github-contributions' || bannerSrc === '/linkedin-banner.png' || bannerType === 'batman' || bannerType === 'linkedin-banner';
  const effectiveStatusEmoji = statusEmoji !== undefined ? statusEmoji : (bannerType === 'github-contributions' ? "🎯" : null);

  function renderBanner() {
    if (bannerSrc) {
      return (
        <img
          src={bannerSrc}
          alt={`${name} banner`}
          className="w-full h-full object-cover"
        />
      );
    }

    if (bannerType === 'batman' || bannerType === 'linkedin-banner') {
      return (
        <img
          src="/linkedin-banner.png"
          alt="Batman banner"
          className="w-full h-full object-cover"
        />
      );
    }

    if (bannerType === 'github-contributions') {
      // Recreates the vibrant GitHub green contribution heatmap squares from Kartikey Verma's screenshot
      const rows = 7;
      const cols = 20;
      const cellWidth = 12;
      const gap = 3;
      // Predefined intensity shades mimicking GitHub commits
      const colors = [
        '#161b22', // Inactive (dark slate)
        '#0e4429', // Low
        '#006d32', // Medium-low
        '#26a641', // Medium-high
        '#39d353', // High (bright green)
        '#4ae168'  // Peak (vibrant neon)
      ];
      // Pattern inspired directly by the screenshot in media_1792568902531.png
      const pattern = [
        [0, 1, 0, 3, 4, 0, 1, 3, 2, 0, 1, 4, 3, 1, 0, 2, 4, 5, 3, 0],
        [1, 0, 3, 4, 5, 3, 1, 4, 5, 4, 2, 3, 5, 4, 2, 1, 4, 5, 4, 2],
        [0, 2, 3, 5, 4, 2, 0, 3, 4, 2, 1, 4, 3, 2, 4, 3, 5, 4, 3, 1],
        [1, 4, 3, 2, 4, 2, 5, 3, 1, 0, 2, 4, 5, 3, 2, 4, 5, 4, 2, 0],
        [0, 1, 3, 5, 3, 1, 2, 4, 3, 2, 4, 5, 4, 1, 0, 3, 4, 3, 1, 0],
        [0, 0, 1, 4, 2, 0, 1, 3, 2, 0, 1, 4, 3, 0, 1, 2, 4, 4, 2, 0],
        [0, 1, 2, 3, 1, 0, 0, 2, 1, 0, 2, 3, 2, 0, 0, 1, 3, 4, 1, 0]
      ];

      return (
        <svg className="w-full h-full object-cover" viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg">
          <rect width="300" height="110" fill="#0A0C10" />
          <g transform="translate(6, 6)">
            {pattern.map((row, rIdx) =>
              row.map((val, cIdx) => (
                <rect
                  key={`${rIdx}-${cIdx}`}
                  x={cIdx * (cellWidth + gap)}
                  y={rIdx * (cellWidth + gap)}
                  width={cellWidth}
                  height={cellWidth}
                  rx="2.8"
                  fill={colors[val]}
                />
              ))
            )}
          </g>
        </svg>
      );
    }

    if (bannerType === 'math') {
      return (
        <img
          src="/math-chalkboard-banner.png"
          alt="Mathematics Blackboard Banner"
          className="w-full h-full object-cover"
        />
      );
    }

    if (bannerType === 'code') {
      return (
        <div className="w-full h-full bg-zinc-950 p-2.5 font-mono text-[9px] text-zinc-400 select-none overflow-hidden space-y-0.5">
          <div className="text-zinc-600">// tanuj.exe --status</div>
          <div><span className="text-zinc-300">const</span> engineer = {'{'}</div>
          <div className="pl-2">shipped: <span className="text-zinc-200">"creatokite.in"</span>,</div>
          <div className="pl-2">focus: <span className="text-zinc-200">"MERN + AI"</span>,</div>
          <div className="pl-2">dsa: <span className="text-zinc-200">"C++"</span></div>
          <div>{'}'};</div>
        </div>
      );
    }

    // Default network / graph
    return (
      <svg className="w-full h-full object-cover opacity-60" viewBox="0 0 300 110" xmlns="http://www.w3.org/2000/svg">
        <rect width="300" height="110" fill="#0C0C0C" />
        <line x1="40" y1="30" x2="120" y2="70" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.3" />
        <line x1="120" y1="70" x2="200" y2="40" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.3" />
        <line x1="200" y1="40" x2="260" y2="85" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.3" />
        <line x1="120" y1="70" x2="150" y2="105" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.3" />
        <circle cx="40" cy="30" r="4" fill="#FFFFFF" opacity="0.8" />
        <circle cx="120" cy="70" r="5" fill="#FFFFFF" opacity="0.9" />
        <circle cx="200" cy="40" r="4" fill="#FFFFFF" opacity="0.8" />
        <circle cx="260" cy="85" r="4" fill="#FFFFFF" opacity="0.7" />
        <circle cx="150" cy="105" r="3" fill="#FFFFFF" opacity="0.6" />
        <text x="140" y="30" fill="#FFFFFF" fontSize="9" fontFamily="monospace" opacity="0.5">MITS GWALIOR</text>
      </svg>
    );
  }

  // Exact pink geometric identicon pattern from Tanuj's screenshot
  function renderTanujIdenticon() {
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full bg-[#f4f4f5]">
        <rect width="100" height="100" fill="#f4f4f5" />
        <rect x="20" y="10" width="60" height="20" fill="#DD88B8" />
        <rect x="10" y="20" width="20" height="60" fill="#DD88B8" />
        <rect x="70" y="20" width="20" height="60" fill="#DD88B8" />
        <rect x="40" y="30" width="20" height="20" fill="#DD88B8" />
        <rect x="20" y="55" width="60" height="25" fill="#DD88B8" />
        <rect x="30" y="80" width="40" height="15" fill="#DD88B8" />
      </svg>
    );
  }

  return (
    <div 
      className="relative inline-block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Trigger Button / Link */}
      {href ? (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="bg-zinc-100 hover:bg-zinc-200 dark:bg-[#0a0a0a] dark:hover:bg-zinc-900 border border-zinc-200 dark:border-[#1a1a1a] hover:border-zinc-300 dark:hover:border-[#333333] rounded-xl h-10 w-10 flex items-center justify-center cursor-pointer transition-all duration-200"
          aria-label={title}
        >
          <Icon className="w-5 h-5" />
        </a>
      ) : (
        <button
          type="button"
          onClick={onClick}
          className="bg-zinc-100 hover:bg-zinc-200 dark:bg-[#0a0a0a] dark:hover:bg-zinc-900 border border-zinc-200 dark:border-[#1a1a1a] hover:border-zinc-300 dark:hover:border-[#333333] rounded-xl h-10 w-10 flex items-center justify-center cursor-pointer transition-all duration-200"
          aria-label={title}
        >
          <Icon className="w-5 h-5" />
        </button>
      )}

      {/* Floating Hover Card (desktop/tablet hover only for clean touch taps on small screens) */}
      <div 
        className={`hidden sm:block absolute z-50 left-1/2 -translate-x-1/2 bottom-full mb-3 pointer-events-none transition-all duration-200 ease-out max-w-[calc(100vw-2rem)] ${
          isHovered ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' : 'opacity-0 scale-95 translate-y-2 pointer-events-none'
        }`}
        style={{ width: isPillVariant ? 'max-content' : '280px' }}
      >
        {isPillVariant ? (
          /* Kartikey Verma Gmail style horizontal pill card with @ badge */
          <div className="relative flex items-center gap-3 px-3.5 py-2.5 rounded-full bg-white shadow-2xl shadow-black/90 border border-zinc-200 text-left whitespace-nowrap">
            {/* Avatar container with @ badge */}
            <div className="relative w-10 h-10 rounded-full border border-zinc-300 bg-zinc-100 shadow-sm shrink-0 overflow-hidden">
              {avatarSrc && !imgError ? (
                <img
                  src={avatarSrc}
                  alt={name}
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                renderTanujIdenticon()
              )}
            </div>

            {/* @ Badge on bottom-right of avatar */}
            <span className="absolute left-10.5 bottom-2 w-4 h-4 rounded-full bg-black text-white border-2 border-white flex items-center justify-center text-[9px] font-bold shadow-sm select-none">
              @
            </span>

            {/* Name and Handle info */}
            <div className="pr-2 font-sans">
              <h4 className="font-bold text-[14px] text-zinc-950 leading-tight">
                {name}
              </h4>
              <p className="text-[12px] font-mono text-zinc-500 pt-0.5">
                {handle}
              </p>
            </div>
          </div>
        ) : isWhiteCard ? (
          /* Profile Card with Banner & White lower body (matches user requested white cover) */
          <div className="relative flex flex-col rounded-2xl bg-white shadow-2xl shadow-black/90 overflow-hidden text-left border border-zinc-200">
            {/* Top Banner */}
            <div className="h-24 w-full bg-[#0A0C10] relative overflow-hidden">
              {renderBanner()}
              {badge && (
                <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[9px] font-mono bg-black/75 text-zinc-200 border border-zinc-700 backdrop-blur-sm">
                  {badge}
                </span>
              )}
            </div>

            {/* Profile Avatar overlapping Banner */}
            <div className="absolute top-11 left-3.5">
              <div className="relative h-15 w-15 rounded-full border-2 border-white bg-zinc-100 shadow-md overflow-hidden">
                {avatarSrc && !imgError ? (
                  <img
                    src={avatarSrc}
                    alt={name}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  renderTanujIdenticon()
                )}
              </div>

              {effectiveStatusEmoji && (
                <span className="absolute bottom-0 right-0 w-4.5 h-4.5 rounded-full bg-[#161b22] border-2 border-white flex items-center justify-center text-[10px] shadow-sm">
                  {effectiveStatusEmoji}
                </span>
              )}
            </div>

            {/* Card Body Info (clean white aesthetic) */}
            <div className="p-4 pt-8 pb-4 font-sans space-y-1">
              <div className="flex items-center gap-1.5">
                <h4 className="font-bold text-[15px] text-zinc-950 leading-tight">
                  {name}
                </h4>
                <ShieldCheck className="w-4 h-4 text-zinc-900 shrink-0" />
              </div>

              {handle && (
                <p className="text-[12px] font-mono text-zinc-500 pt-0.5">
                  {handle}
                </p>
              )}

              {stats && (
                <p className="text-[11px] font-medium text-zinc-700 pt-0.5 flex items-center gap-1.5">
                  <span>{stats}</span>
                </p>
              )}

              {role && (
                <p className="text-[12px] text-zinc-800 leading-snug pt-0.5 font-normal">
                  {role}
                </p>
              )}

              {bio && (
                <p className="text-[10px] text-zinc-600 leading-relaxed pt-0.5">
                  {bio}
                </p>
              )}
            </div>
          </div>
        ) : (
          /* Obsidian / Dark card for Fallback */
          <div className="relative flex flex-col border border-zinc-800 rounded-2xl bg-zinc-950 shadow-2xl shadow-black/95 overflow-hidden text-left">
            {/* Top Banner */}
            <div className="h-20 w-full bg-zinc-900 relative overflow-hidden border-b border-zinc-800/80">
              {renderBanner()}
              {badge && (
                <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[9px] font-mono bg-black/80 text-zinc-300 border border-zinc-800 backdrop-blur-sm">
                  {badge}
                </span>
              )}
            </div>

            {/* Profile Avatar overlapping Banner */}
            <div className="absolute top-9 left-3.5">
              <div className="relative h-14 w-14 rounded-full border-2 border-black bg-zinc-900 shadow-xl overflow-hidden">
                {avatarSrc && !imgError ? (
                  <img
                    src={avatarSrc}
                    alt={name}
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  renderTanujIdenticon()
                )}
              </div>
              {effectiveStatusEmoji && (
                <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-black border border-zinc-800 flex items-center justify-center text-[9px]">
                  {effectiveStatusEmoji}
                </span>
              )}
            </div>

            {/* Card Body Info */}
            <div className="p-4 pt-7 pb-4 space-y-1 font-sans">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-sm text-white">{name}</span>
              </div>

              {handle && (
                <p className="text-[11px] font-mono text-zinc-400">
                  {handle}
                </p>
              )}

              {stats && (
                <p className="text-[11px] font-mono text-zinc-300 pt-0.5">
                  {stats}
                </p>
              )}

              {role && (
                <p className="text-[11px] text-zinc-300 leading-tight pt-1 font-sans">
                  {role}
                </p>
              )}

              {bio && (
                <p className="text-[10px] text-zinc-400 leading-normal font-sans pt-0.5">
                  {bio}
                </p>
              )}
            </div>
          </div>
        )}

        {/* Pointer Arrow */}
        <div className={`w-2.5 h-2.5 border-r border-b rotate-45 mx-auto -mt-1.5 shadow-sm ${
          isWhiteCard || isPillVariant ? 'bg-white border-zinc-200' : 'bg-zinc-950 border-zinc-800'
        }`} />
      </div>
    </div>
  );
}
