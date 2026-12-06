import React, { useEffect, useRef } from 'react';

/**
 * ClickTwinkleEffect
 * Pure click-only twinkle sparkle effect:
 * - Zero trailing lines on cursor movement.
 * - On click: Spawns a central 4-pointed twinkle diamond (✦) and 12 radial spark rays
 *   with shimmering micro-twinkle tips that burst outward and fade smoothly.
 * - Automatically adapts to dark and light mode.
 */
export function ClickGlowEffect() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isLowEnd = document.documentElement.classList.contains('low-end');
    const DURATION = 450;
    const SPARK_COUNT = isLowEnd ? 6 : 12;
    const SPARK_RADIUS = 22;
    const SPARK_SIZE = 12;
    const EXTRA_SCALE = 1.25;

    const easeOut = (e) => e * (2 - e);

    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    function syncCanvasSize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    syncCanvasSize();

    let resizeTimer = null;
    function handleResize() {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!canvas) return;
        syncCanvasSize();
      }, 120);
    }
    window.addEventListener('resize', handleResize, { passive: true });

    let sparks = [];
    let twinkles = [];
    let animId = null;

    function getThemeColor() {
      const isDark =
        document.documentElement.classList.contains('dark') ||
        document.documentElement.getAttribute('data-theme') === 'dark';
      return isDark ? '#EDEDE8' : '#18181B';
    }

    function renderLoop(time) {
      ctx.clearRect(0, 0, width, height);
      const color = getThemeColor();

      ctx.save();

      // 1. Draw central 4-pointed twinkle star
      twinkles = twinkles.filter((star) => {
        const elapsed = time - star.startTime;
        const starDuration = 320;
        if (elapsed >= starDuration) return false;

        const t = elapsed / starDuration;
        const alpha = Math.sin(t * Math.PI); // Smooth flare up and fade down
        const outer = star.size * (1 - t * 0.25);
        const inner = outer * 0.22;

        ctx.save();
        ctx.fillStyle = color;
        ctx.globalAlpha = Math.max(0, Math.min(1, alpha * 0.95));
        ctx.beginPath();
        // 4-pointed diamond star
        ctx.moveTo(star.x, star.y - outer);
        ctx.quadraticCurveTo(star.x, star.y, star.x + inner, star.y);
        ctx.lineTo(star.x + outer, star.y);
        ctx.quadraticCurveTo(star.x, star.y, star.x, star.y + inner);
        ctx.lineTo(star.x, star.y + outer);
        ctx.quadraticCurveTo(star.x, star.y, star.x - inner, star.y);
        ctx.lineTo(star.x - outer, star.y);
        ctx.quadraticCurveTo(star.x, star.y, star.x, star.y - inner);
        ctx.closePath();
        ctx.fill();
        ctx.restore();

        return true;
      });

      // 2. Draw radiating twinkle spark rays & micro-shimmer dots
      sparks = sparks.filter((spark) => {
        const elapsed = time - spark.startTime;
        if (elapsed >= DURATION) return false;

        const progress = elapsed / DURATION;
        const eased = easeOut(progress);
        const distance = eased * SPARK_RADIUS * EXTRA_SCALE * spark.speed;
        const length = SPARK_SIZE * (1 - eased);
        const alpha = 1 - eased;

        const cos = Math.cos(spark.angle);
        const sin = Math.sin(spark.angle);

        const x1 = spark.x + distance * cos;
        const y1 = spark.y + distance * sin;
        const x2 = spark.x + (distance + length) * cos;
        const y2 = spark.y + (distance + length) * sin;

        // Spark beam
        ctx.save();
        ctx.strokeStyle = color;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = 1.75;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Shimmering micro-twinkle dot at tip
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x2, y2, 1.25 * (1 - eased * 0.5), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        return true;
      });

      ctx.restore();

      animId = sparks.length > 0 || twinkles.length > 0 ? requestAnimationFrame(renderLoop) : null;
    }

    function handleClick(e) {
      // Primary mouse button or touch
      if (e.button !== undefined && e.button !== 0) return;

      const now = performance.now();
      const x = e.clientX;
      const y = e.clientY;

      // Central twinkle star
      twinkles.push({
        x,
        y,
        startTime: now,
        size: 9
      });

      // 12 radiating twinkle sparks
      for (let i = 0; i < SPARK_COUNT; i++) {
        sparks.push({
          x,
          y,
          angle: (2 * Math.PI * i) / SPARK_COUNT,
          startTime: now,
          speed: 0.95 + (i % 2 === 0 ? 0.15 : -0.05)
        });
      }

      if (!animId) {
        animId = requestAnimationFrame(renderLoop);
      }
    }

    window.addEventListener('pointerdown', handleClick, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleClick);
      window.removeEventListener('resize', handleResize);
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="clickspark-canvas"
      className="pointer-events-none fixed inset-0 z-[9998]"
      aria-hidden="true"
    />
  );
}

export const PriyanshCursorEffect = ClickGlowEffect;
