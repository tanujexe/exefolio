import React, { useState, useEffect, useRef } from 'react';

const CREATURES = [
  {
    id: 'ghost',
    name: 'Moonlight Ghost',
    glow: 'drop-shadow-[0_3px_8px_rgba(167,139,250,0.35)]',
  },
  {
    id: 'chick',
    name: 'Dawn Chick',
    glow: 'drop-shadow-[0_3px_8px_rgba(251,191,36,0.35)]',
  },
  {
    id: 'sprout',
    name: 'Sprout Blob',
    glow: 'drop-shadow-[0_3px_8px_rgba(34,211,238,0.3)]',
  },
  {
    id: 'axolotl',
    name: 'Happy Axolotl',
    glow: 'drop-shadow-[0_3px_8px_rgba(244,114,182,0.35)]',
  },
  {
    id: 'fox',
    name: 'Sunset Fox',
    glow: 'drop-shadow-[0_3px_8px_rgba(251,146,60,0.35)]',
  },
  {
    id: 'tako',
    name: 'Cosmic Octopus',
    glow: 'drop-shadow-[0_3px_8px_rgba(129,140,248,0.35)]',
  },
];

function getFourHourSlot() {
  return Math.floor(new Date().getHours() / 4) % CREATURES.length;
}

function CreatureFace({
  isHappy,
  eyeY = 22.8,
  cheekY = 26.2,
  smileY = 26.8,
  cheekColor = '#FB7185',
  beak = false,
  nose = false,
}) {
  return (
    <>
      <ellipse cx="14.2" cy={cheekY} rx="2.4" ry="1.4" fill={cheekColor} fillOpacity={isHappy ? '0.85' : '0.6'} />
      <ellipse cx="29.8" cy={cheekY} rx="2.4" ry="1.4" fill={cheekColor} fillOpacity={isHappy ? '0.85' : '0.6'} />

      {isHappy ? (
        <>
          <path
            d={`M14.5 ${eyeY + 0.4}C15.5 ${eyeY - 1.2} 17.5 ${eyeY - 1.2} 18.5 ${eyeY + 0.4}`}
            stroke="#0F172A"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d={`M25.5 ${eyeY + 0.4}C26.5 ${eyeY - 1.2} 28.5 ${eyeY - 1.2} 29.5 ${eyeY + 0.4}`}
            stroke="#0F172A"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </>
      ) : (
        <g className="animate-creature-blink">
          <circle cx="16.5" cy={eyeY} r="2.2" fill="#0F172A" />
          <circle cx="17.2" cy={eyeY - 0.7} r="0.75" fill="white" />
          <circle cx="27.5" cy={eyeY} r="2.2" fill="#0F172A" />
          <circle cx="28.2" cy={eyeY - 0.7} r="0.75" fill="white" />
        </g>
      )}

      {beak ? (
        <path d={`M20.2 ${smileY - 1.6}L23.8 ${smileY - 1.6}L22 ${smileY + 1}Z`} fill="#F97316" stroke="#EA580C" strokeWidth="0.8" strokeLinejoin="round" />
      ) : (
        <>
          {nose && <ellipse cx="22" cy={smileY - 1.7} rx="1.4" ry="1" fill="#0F172A" />}
          <path
            d={
              isHappy
                ? `M19.5 ${smileY}C20.5 ${smileY + 2} 23.5 ${smileY + 2} 24.5 ${smileY}`
                : `M20 ${smileY}C21 ${smileY + 1.2} 23 ${smileY + 1.2} 24 ${smileY}`
            }
            stroke="#0F172A"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </>
      )}
    </>
  );
}

function renderCreatureSvg(id, isHappy) {
  switch (id) {
    case 'ghost':
      return (
        <>
          <defs>
            <linearGradient id="ghostBodyGrad" x1="10" y1="8" x2="34" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E0E7FF" />
              <stop offset="55%" stopColor="#C4B5FD" />
              <stop offset="100%" stopColor="#818CF8" />
            </linearGradient>
          </defs>
          {/* Floating little star */}
          <path d="M33 9L34 11.5L36.5 12.5L34 13.5L33 16L32 13.5L29.5 12.5L32 11.5Z" fill="#FDE68A" />
          {/* Little ghost arms */}
          <ellipse cx="9.5" cy="24.5" rx="3.4" ry="2.2" transform="rotate(-22 9.5 24.5)" fill="#C4B5FD" />
          <ellipse cx="34.5" cy="24.5" rx="3.4" ry="2.2" transform="rotate(22 34.5 24.5)" fill="#A5B4FC" />
          {/* Ghost body with wavy bottom */}
          <path
            d="M11 23C11 14.8 15.8 10 22 10C28.2 10 33 14.8 33 23V33.5C33 34.8 31.2 35.3 30.2 34.2L28.5 32.5C27.6 31.6 26.2 31.6 25.3 32.5L23.6 34.2C22.7 35.1 21.3 35.1 20.4 34.2L18.7 32.5C17.8 31.6 16.4 31.6 15.5 32.5L13.8 34.2C12.8 35.3 11 34.8 11 33.5V23Z"
            fill="url(#ghostBodyGrad)"
          />
          <ellipse cx="17.5" cy="15" rx="3.8" ry="1.6" transform="rotate(-20 17.5 15)" fill="white" fillOpacity="0.5" />
          <CreatureFace isHappy={isHappy} eyeY={22} cheekY={25.5} smileY={26.2} />
        </>
      );

    case 'chick':
      return (
        <>
          <defs>
            <linearGradient id="chickBodyGrad" x1="10" y1="10" x2="34" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="60%" stopColor="#FACC15" />
              <stop offset="100%" stopColor="#FB923C" />
            </linearGradient>
          </defs>
          {/* Crest tuft */}
          <path d="M21.5 11.5C20 8.5 22 6.5 23.5 8C24.5 6.5 26 8 24.5 11.5" fill="#FDE047" stroke="#F59E0B" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          {/* Little wings */}
          <ellipse cx="9.2" cy="24.5" rx="3.8" ry="2.6" transform="rotate(-24 9.2 24.5)" fill="#FBBF24" />
          <ellipse cx="34.8" cy="24.5" rx="3.8" ry="2.6" transform="rotate(24 34.8 24.5)" fill="#FBBF24" />
          {/* Round chick body */}
          <circle cx="22" cy="23.5" r="12" fill="url(#chickBodyGrad)" />
          <ellipse cx="17.5" cy="16.2" rx="4" ry="1.7" transform="rotate(-22 17.5 16.2)" fill="white" fillOpacity="0.48" />
          {/* Tiny orange feet */}
          <path d="M16.5 35.2V37.2M15 37.2H18M27.5 35.2V37.2M26 37.2H29" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" />
          <CreatureFace isHappy={isHappy} eyeY={22.2} cheekY={25.5} smileY={25.8} beak />
        </>
      );

    case 'axolotl':
      return (
        <>
          <defs>
            <linearGradient id="axolotlGrad" x1="10" y1="12" x2="34" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FECDD3" />
              <stop offset="55%" stopColor="#FDA4AF" />
              <stop offset="100%" stopColor="#F472B6" />
            </linearGradient>
          </defs>
          {/* Fluffy gill fronds left & right */}
          <path d="M11.5 19L6.5 16M10.5 22.5L5.5 22M11 26L6.8 27.5" stroke="#FB7185" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M32.5 19L37.5 16M33.5 22.5L38.5 22M33 26L37.2 27.5" stroke="#FB7185" strokeWidth="2.8" strokeLinecap="round" />
          {/* Squishy head/body */}
          <rect x="10.5" y="13" width="23" height="21.5" rx="10.5" fill="url(#axolotlGrad)" />
          <ellipse cx="17.5" cy="17.2" rx="4" ry="1.6" transform="rotate(-18 17.5 17.2)" fill="white" fillOpacity="0.45" />
          {/* Stubby feet */}
          <ellipse cx="16.8" cy="35" rx="2.5" ry="1.4" fill="#F472B6" />
          <ellipse cx="27.2" cy="35" rx="2.5" ry="1.4" fill="#F472B6" />
          <CreatureFace isHappy={isHappy} eyeY={22.8} cheekY={26.2} smileY={26.8} cheekColor="#E11D48" />
        </>
      );

    case 'fox':
      return (
        <>
          <defs>
            <linearGradient id="foxBodyGrad" x1="10" y1="12" x2="34" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="60%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          {/* Pointy fox ears */}
          <path d="M12 19L10.5 9.5L18.5 14.5Z" fill="#FB923C" stroke="#EA580C" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M12.5 17L11.7 11.7L16.4 14.7Z" fill="#FEF3C7" />
          <path d="M32 19L33.5 9.5L25.5 14.5Z" fill="#FB923C" stroke="#EA580C" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M31.5 17L32.3 11.7L27.6 14.7Z" fill="#FEF3C7" />
          {/* Round fox head */}
          <ellipse cx="22" cy="24.5" rx="12" ry="10.5" fill="url(#foxBodyGrad)" />
          {/* Cream lower face/cheeks */}
          <path
            d="M10.5 25.5C12.5 23.5 16.5 24.5 22 25.8C27.5 24.5 31.5 23.5 33.5 25.5C32.8 31.5 28 35 22 35C16 35 11.2 31.5 10.5 25.5Z"
            fill="#FFFBEB"
            fillOpacity="0.92"
          />
          <ellipse cx="17.5" cy="17.5" rx="3.4" ry="1.4" transform="rotate(-15 17.5 17.5)" fill="white" fillOpacity="0.4" />
          <CreatureFace isHappy={isHappy} eyeY={22.2} cheekY={26.4} smileY={27.4} nose />
        </>
      );

    case 'tako':
      return (
        <>
          <defs>
            <linearGradient id="takoBodyGrad" x1="10" y1="10" x2="34" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#C4B5FD" />
              <stop offset="55%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          {/* Cute tentacles */}
          <path
            d="M12 28.5C9.5 30.5 9 33.5 11 34.5C12.5 35.2 14 33.2 14.5 31.5M17.5 30.5C17 33 17.5 35.5 19.2 35.5C20.8 35.5 21.2 33 21.2 31M22.8 31C22.8 33 23.2 35.5 24.8 35.5C26.5 35.5 27 33 26.5 30.5M29.5 31.5C30 33.2 31.5 35.2 33 34.5C35 33.5 34.5 30.5 32 28.5"
            stroke="#6366F1"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          {/* Octopus dome */}
          <path
            d="M10.5 23C10.5 15.2 15.4 10.5 22 10.5C28.6 10.5 33.5 15.2 33.5 23C33.5 28.5 29.8 31.5 22 31.5C14.2 31.5 10.5 28.5 10.5 23Z"
            fill="url(#takoBodyGrad)"
          />
          {/* Little headband star */}
          <circle cx="29.5" cy="14.5" r="2.1" fill="#FDE047" />
          <ellipse cx="17.5" cy="15.5" rx="4" ry="1.6" transform="rotate(-20 17.5 15.5)" fill="white" fillOpacity="0.45" />
          <CreatureFace isHappy={isHappy} eyeY={22} cheekY={25.4} smileY={26} />
        </>
      );

    case 'sprout':
    default:
      return (
        <>
          <defs>
            <linearGradient id="creatureBodyGrad" x1="8" y1="10" x2="36" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#67E8F9" />
              <stop offset="55%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
            <linearGradient id="creatureEarGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#A5F3FC" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>
          </defs>
          {/* Little sprout on top */}
          <path
            d="M22 12C22 8.5 23.5 6.5 26.5 5.5C25.5 8 24.5 9.8 22 10.5"
            stroke="#4ADE80"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="#86EFAC"
          />
          <path
            d="M22 10.5C19.5 9.8 18 8 17.5 6C20 6.5 21.5 8 22 10.5Z"
            fill="#4ADE80"
            stroke="#22C55E"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Cute chubby side fins */}
          <ellipse cx="9" cy="24" rx="4.2" ry="3" transform="rotate(-18 9 24)" fill="url(#creatureEarGrad)" />
          <ellipse cx="35" cy="24" rx="4.2" ry="3" transform="rotate(18 35 24)" fill="url(#creatureEarGrad)" />
          {/* Squishy mochi-blob body */}
          <path
            d="M10.5 25C10.5 16.8 15.4 11.5 22 11.5C28.6 11.5 33.5 16.8 33.5 25C33.5 32 30.2 35.5 22 35.5C13.8 35.5 10.5 32 10.5 25Z"
            fill="url(#creatureBodyGrad)"
          />
          <ellipse cx="17.5" cy="16.5" rx="4.2" ry="1.8" transform="rotate(-20 17.5 16.5)" fill="white" fillOpacity="0.45" />
          <CreatureFace isHappy={isHappy} />
          {/* Little stubby feet */}
          <ellipse cx="17" cy="35.6" rx="2.6" ry="1.5" fill="#2DD4BF" />
          <ellipse cx="27" cy="35.6" rx="2.6" ry="1.5" fill="#2DD4BF" />
        </>
      );
  }
}

export function CuteCreature() {
  const [slot, setSlot] = useState(getFourHourSlot);
  const [isHappy, setIsHappy] = useState(false);
  const happyTimerRef = useRef(null);

  useEffect(() => {
    const handleSiteClick = () => {
      setSlot((prev) => (prev + 1) % CREATURES.length);
      setIsHappy(true);
      clearTimeout(happyTimerRef.current);
      happyTimerRef.current = setTimeout(() => setIsHappy(false), 600);
    };

    window.addEventListener('click', handleSiteClick, { capture: true, passive: true });
    return () => {
      window.removeEventListener('click', handleSiteClick, { capture: true });
      clearTimeout(happyTimerRef.current);
    };
  }, []);

  const creature = CREATURES[slot];

  return (
    <button
      type="button"
      title={`${creature.name} • Changes on every click!`}
      aria-label={`${creature.name} — cute interactive creature`}
      className={`group relative inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 cursor-pointer focus:outline-none transition-transform duration-200 hover:scale-110 active:scale-95 ${
        isHappy ? '-translate-y-1.5 scale-115' : 'animate-creature-hop'
      }`}
    >
      {/* Tiny floating sparkle when booped or hovered */}
      <span
        className={`pointer-events-none absolute -top-2 -right-1 text-[10px] transition-all duration-300 ${
          isHappy
            ? 'opacity-100 -translate-y-1 scale-110'
            : 'opacity-0 group-hover:opacity-100 group-hover:-translate-y-0.5'
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 16 16" className="w-3 h-3 text-amber-300 fill-current drop-shadow-[0_0_4px_rgba(252,211,77,0.8)]">
          <path d="M8 0L9.8 6.2L16 8L9.8 9.8L8 16L6.2 9.8L0 8L6.2 6.2L8 0Z" />
        </svg>
      </span>

      <svg
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-full ${creature.glow}`}
      >
        {renderCreatureSvg(creature.id, isHappy)}
      </svg>
    </button>
  );
}
