import React, { useEffect, useRef } from 'react';

export function AmbientLighting() {
  const spotlightRef = useRef(null);

  useEffect(() => {
    const el = spotlightRef.current;
    if (!el) return;

    const isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches;
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (isCoarsePointer || prefersReducedMotion) return;

    let rafId = null;
    let targetX = -1000;
    let targetY = -1000;

    function applySpotlight() {
      el.style.transform = `translate3d(${targetX - 325}px, ${targetY - 325}px, 0)`;
      el.style.opacity = '1';
      rafId = null;
    }

    function handleMouseMove(e) {
      targetX = e.clientX;
      targetY = e.clientY;
      if (rafId === null) {
        rafId = requestAnimationFrame(applySpotlight);
      }
    }

    function handleMouseLeave() {
      el.style.opacity = '0';
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* GPU-friendly top ambient glows (warm golden-peach in light mode, monochrome silver in dark mode) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-[460px] pointer-events-none">
        {/* Dark Mode Glows */}
        <div
          className="hidden dark:block absolute -top-24 left-[5%] w-[460px] h-[380px] opacity-20"
          style={{
            background:
              'radial-gradient(closest-side, rgba(255,255,255,0.12), rgba(255,255,255,0.04) 55%, transparent 100%)',
          }}
        />
        <div
          className="hidden dark:block absolute -top-20 right-[5%] w-[500px] h-[400px] opacity-20"
          style={{
            background:
              'radial-gradient(closest-side, rgba(255,255,255,0.10), rgba(255,255,255,0.03) 55%, transparent 100%)',
          }}
        />
        <div
          className="hidden dark:block absolute -top-28 left-1/2 -translate-x-1/2 w-[560px] h-[280px] opacity-15"
          style={{
            background:
              'radial-gradient(closest-side, rgba(255,255,255,0.18), transparent 100%)',
          }}
        />

        {/* Warm Light Mode Glows */}
        <div
          className="dark:hidden absolute -top-24 left-[5%] w-[480px] h-[380px] opacity-85"
          style={{
            background:
              'radial-gradient(closest-side, rgba(251, 191, 36, 0.16), rgba(251, 146, 60, 0.06) 55%, transparent 100%)',
          }}
        />
        <div
          className="dark:hidden absolute -top-20 right-[5%] w-[520px] h-[400px] opacity-80"
          style={{
            background:
              'radial-gradient(closest-side, rgba(244, 162, 97, 0.14), rgba(231, 111, 81, 0.04) 55%, transparent 100%)',
          }}
        />
      </div>

      {/* Subtle Background Grid with Radial Mask */}
      <div className="absolute inset-0 bg-grid-pattern opacity-45 dark:opacity-35 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Zero-rerender GPU transform Cursor Spotlight (desktop fine pointer only) */}
      <div
        ref={spotlightRef}
        className="pointer-events-none fixed top-0 left-0 w-[650px] h-[650px] opacity-0 transition-opacity duration-300 will-change-transform hidden dark:block"
        style={{
          background:
            'radial-gradient(closest-side, rgba(255, 255, 255, 0.045), transparent 78%)',
        }}
      />
    </div>
  );
}
