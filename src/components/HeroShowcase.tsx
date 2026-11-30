import React, { useEffect, useRef } from 'react';
import { drawFruitHalf, drawWholeFruit } from '../game/fruitArt';
import { FruitKind } from '../game/types';

interface HeroShowcaseProps {
  className?: string;
  compact?: boolean;
}

/**
 * Live HTML5 Canvas stage displaying Fruit Slice Arcade's original vector fruits
 * and split cross-sections on a dark gaming backdrop.
 */
export const HeroShowcase: React.FC<HeroShowcaseProps> = ({
  className = '',
  compact = false,
}) => {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 480;
    let height = 340;
    let dpr = 1;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      width = Math.max(240, Math.floor(rect.width));
      height = Math.max(180, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrap);

    const showcaseItems: Array<{
      kind: FruitKind;
      rx: number;
      ry: number;
      scale: number;
      speed: number;
      sliced?: boolean;
    }> = [
      { kind: 'watermelon', rx: 0.5, ry: 0.48, scale: 1.32, speed: 0.35, sliced: true },
      { kind: 'orange', rx: 0.2, ry: 0.3, scale: 0.88, speed: -0.55 },
      { kind: 'dragonfruit', rx: 0.8, ry: 0.28, scale: 0.92, speed: 0.48 },
      { kind: 'starfruit', rx: 0.22, ry: 0.74, scale: 0.86, speed: 0.7 },
      { kind: 'kiwi', rx: 0.79, ry: 0.74, scale: 0.84, speed: -0.5 },
      { kind: 'strawberry', rx: 0.5, ry: 0.17, scale: 0.72, speed: 0.42 },
    ];

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const t = prefersReduced ? 0 : (now - start) / 1000;

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Dark obsidian gaming stage gradient
      const bg = ctx.createRadialGradient(
        width * 0.5,
        height * 0.48,
        Math.min(width, height) * 0.06,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.78
      );
      bg.addColorStop(0, '#2c1911');
      bg.addColorStop(0.55, '#15121d');
      bg.addColorStop(1, '#0c0d14');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Subtle architectural grid lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.lineWidth = 1;
      const step = 40;
      for (let gx = step; gx < width; gx += step) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, height);
        ctx.stroke();
      }
      for (let gy = step; gy < height; gy += step) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(width, gy);
        ctx.stroke();
      }

      // Dynamic slash arc behind centerpiece
      ctx.save();
      const slashGrad = ctx.createLinearGradient(
        width * 0.16,
        height * 0.82,
        width * 0.84,
        height * 0.18
      );
      slashGrad.addColorStop(0, 'rgba(251, 191, 36, 0)');
      slashGrad.addColorStop(0.5, 'rgba(251, 191, 36, 0.45)');
      slashGrad.addColorStop(1, 'rgba(255, 255, 255, 0.75)');
      ctx.strokeStyle = slashGrad;
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(width * 0.18, height * 0.78);
      ctx.quadraticCurveTo(width * 0.52, height * 0.52, width * 0.82, height * 0.22);
      ctx.stroke();
      ctx.restore();

      const baseR = Math.max(22, Math.min(38, Math.min(width, height) * (compact ? 0.12 : 0.11)));

      showcaseItems.forEach((item, idx) => {
        const x = item.rx * width;
        const y = item.ry * height + Math.sin(t * 1.5 + idx * 1.3) * 6;
        const r = baseR * item.scale;

        if (item.sliced) {
          const offset = 10 + Math.sin(t * 2.2) * 3;
          drawFruitHalf(
            ctx,
            item.kind,
            x - offset * 0.55,
            y - offset * 0.65,
            r,
            -0.25 + Math.sin(t * 0.8) * 0.08,
            -0.6,
            'top',
            1
          );
          drawFruitHalf(
            ctx,
            item.kind,
            x + offset * 0.55,
            y + offset * 0.65,
            r,
            -0.25 + Math.sin(t * 0.8) * 0.08,
            -0.6,
            'bottom',
            1
          );
        } else {
          drawWholeFruit(ctx, item.kind, x, y, r, t * item.speed + idx, t);
        }
      });

      ctx.restore();
      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [compact]);

  return (
    <div
      ref={wrapRef}
      className={`relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0c0d14] ${className}`}
    >
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
        aria-label="Original animated fruit artwork preview for Fruit Slice Arcade"
      />
    </div>
  );
};
