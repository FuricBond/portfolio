'use client';

import { useEffect, useRef } from 'react';
import { useMotion } from '@/components/layout/MotionProvider';
import { fadeAbove, sampleDots, scatter, stepDots, type Dot } from '@/lib/dots';

const SRC = '/portrait/cutout.png';
const MOBILE = 768;
const ALPHA_LEVELS = 8;

type Layout = { S: number; x0: number; y0: number; step: number; fade: number };

/** On phones the portrait sits above the text (which starts at `textTop`) instead of behind it. */
function layoutFor(w: number, h: number, textTop: number): Layout {
  if (w < MOBILE) {
    const S = Math.min(w, textTop * 1.12);
    return { S, x0: (w - S) / 2, y0: h * 0.015, step: Math.max(4, S / 80), fade: 0.85 };
  }
  const S = Math.min(h * 1.02, w * 0.56);
  return { S, x0: w - S - w * 0.015, y0: h - S + S * 0.02, step: Math.max(3.2, S / 120), fade: 1 };
}

/** Half the side of a square with the same area as a circle of radius 1. */
const SQUARE = Math.sqrt(Math.PI) / 2;

/**
 * Dots grouped by colour and quantised alpha, so each frame is ~16 fills instead of thousands.
 * `square` skips the smooth edges of round dots, which cost slow phones four times as much per frame.
 */
function draw(ctx: CanvasRenderingContext2D, dots: Dot[], w: number, h: number, fade: number, square: boolean) {
  ctx.clearRect(0, 0, w, h);
  for (const accent of [false, true]) {
    for (let level = 1; level <= ALPHA_LEVELS; level++) {
      const lo = (level - 1) / ALPHA_LEVELS;
      const hi = level / ALPHA_LEVELS;
      const a = (hi * fade).toFixed(3);
      ctx.fillStyle = accent ? `rgba(160,123,255,${a})` : `rgba(226,220,248,${a})`;
      if (!square) ctx.beginPath();
      for (const d of dots) {
        if (d.accent !== accent || d.a <= lo || d.a > hi) continue;
        if (square) {
          const s = d.r * SQUARE;
          ctx.fillRect(d.x - s, d.y - s, s * 2, s * 2);
        } else {
          ctx.moveTo(d.x + d.r, d.y);
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        }
      }
      if (!square) ctx.fill();
    }
  }
}

/** Vidal's photo rebuilt from dots that scatter around the pointer and spring back (spec §8.01). */
export function DotPortrait() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { enabled } = useMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !host || !ctx) return;

    let dots: Dot[] = [];
    let w = 0;
    let h = 0;
    let fade = 1;
    let frame = 0;
    let visible = true;
    let pointer: { x: number; y: number } | null = null;
    let img: HTMLImageElement | null = null;
    let first = true;

    const build = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!img) return;
      const label = host.querySelector('[data-hero-text]');
      const textTop = label ? label.getBoundingClientRect().top - rect.top : h * 0.55;
      const L = layoutFor(w, h, textTop);
      fade = L.fade;
      const n = Math.max(1, Math.floor(L.S / L.step));
      const off = document.createElement('canvas');
      off.width = off.height = n;
      const o = off.getContext('2d', { willReadFrequently: true })!;
      o.drawImage(img, 0, 0, n, n);
      dots = sampleDots(o.getImageData(0, 0, n, n).data, n, {
        step: L.step,
        originX: L.x0,
        originY: L.y0,
        accentRatio: 0.05,
        rng: Math.random,
      });
      if (w < MOBILE) dots = fadeAbove(dots, textTop - 10, 90);
      const flyIn = enabled && first;
      if (flyIn) scatter(dots, w, h, Math.random);
      first = false;
      draw(ctx, dots, w, h, fade, flyIn && w < MOBILE);
    };

    const settled = () => dots.every((d) => Math.abs(d.vx) + Math.abs(d.vy) < 0.02 && Math.abs(d.x - d.hx) + Math.abs(d.y - d.hy) < 0.3);

    const loop = () => {
      frame = 0;
      if (!visible || document.hidden) return;
      stepDots(dots, pointer, Math.max(50, 0.09 * w));
      const moving = pointer !== null || !settled();
      draw(ctx, dots, w, h, fade, moving && w < MOBILE);
      if (moving) frame = requestAnimationFrame(loop);
    };
    const wake = () => {
      if (enabled && !frame) frame = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer = { x: e.clientX - r.left, y: e.clientY - r.top };
      wake();
    };
    const onLeave = () => {
      pointer = null;
      wake();
    };

    const load = () => {
      const image = new Image();
      image.decoding = 'async';
      image.onload = () => {
        img = image;
        build();
        wake();
      };
      image.src = SRC;
    };
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    const idleId = idle(load);

    const ro = new ResizeObserver(() => {
      build();
      wake();
    });
    ro.observe(host);

    const cleanups: (() => void)[] = [() => ro.disconnect()];
    if (enabled) {
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        wake();
      });
      io.observe(host);
      const onVis = () => wake();
      host.addEventListener('pointermove', onMove);
      host.addEventListener('pointerleave', onLeave);
      host.addEventListener('pointercancel', onLeave);
      document.addEventListener('visibilitychange', onVis);
      cleanups.push(
        () => io.disconnect(),
        () => host.removeEventListener('pointermove', onMove),
        () => host.removeEventListener('pointerleave', onLeave),
        () => host.removeEventListener('pointercancel', onLeave),
        () => document.removeEventListener('visibilitychange', onVis),
      );
    }

    return () => {
      cleanups.forEach((c) => c());
      if (typeof idleId === 'number' && window.cancelIdleCallback) window.cancelIdleCallback(idleId);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
