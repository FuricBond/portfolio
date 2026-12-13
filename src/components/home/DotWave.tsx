'use client';

import { useEffect, useRef } from 'react';
import { useMotion } from '@/components/layout/MotionProvider';
import { WAVES, approach, waveZ, type WaveParams, type WaveTab } from '@/lib/wave';

const COLS = 30;
const ROWS = 22;

function draw(ctx: CanvasRenderingContext2D, w: number, h: number, f: WaveParams, s: number) {
  ctx.clearRect(0, 0, w, h);
  const gx = w / COLS;
  const gy = h / ROWS;
  for (let j = 0; j < ROWS; j++) {
    for (let i = 0; i < COLS; i++) {
      const z = waveZ(i / COLS, j / ROWS, s, f);
      const a = Math.min(1, 0.25 + (z + 1.5) / 4);
      ctx.fillStyle = `rgba(160,123,255,${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(i * gx + gx / 2, j * gy + gy / 2 + z * gy * 1.2, Math.max(0.6, 1.3 + z * 0.8), 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

/** A field of violet dots whose wave eases into a new shape when the tab changes. */
export function DotWave({ tab }: { tab: WaveTab }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const target = useRef<WaveParams>(WAVES[tab]);
  const { enabled } = useMotion();

  useEffect(() => {
    target.current = WAVES[tab];
  }, [tab]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    let w = 0;
    let h = 0;
    let frame = 0;
    let visible = false;
    let live: WaveParams = [...target.current];

    const size = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width;
      h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const loop = (t: number) => {
      frame = 0;
      if (!visible || document.hidden) return;
      live = approach(live, target.current) as WaveParams;
      draw(ctx, w, h, live, t / 1000);
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (enabled && visible && !frame) frame = requestAnimationFrame(loop);
    };

    size();
    draw(ctx, w, h, target.current, 0);
    const ro = new ResizeObserver(() => {
      size();
      draw(ctx, w, h, enabled ? live : target.current, 0);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      start();
    });
    io.observe(canvas);
    document.addEventListener('visibilitychange', start);

    return () => {
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', start);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  // With motion off, redraw the static frame for the new tab.
  useEffect(() => {
    if (enabled) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const r = canvas.getBoundingClientRect();
    draw(ctx, r.width, r.height, WAVES[tab], 0);
  }, [tab, enabled]);

  return <canvas ref={ref} aria-hidden="true" className="block aspect-[1.3] w-full" />;
}
