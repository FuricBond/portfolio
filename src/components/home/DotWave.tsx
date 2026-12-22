'use client';

import { useEffect, useRef } from 'react';
import { useMotion } from '@/components/layout/MotionProvider';
import { areas } from '@/content/site';
import type { Area } from '@/content/types';
import { openCanvas } from '@/lib/canvas';
import { mix, steps, toHex, toP3, type Oklch } from '@/lib/oklch';
import { projectOklch } from '@/lib/palette';
import { WAVES, approach, waveZ, type WaveParams } from '@/lib/wave';

const COLS = 30;
const ROWS = 22;

/** The skill's colour from trough to crest: deep, then its full colour, then pale. */
function shadesFor(tab: Area, rich: boolean): Oklch[] {
  const accent = projectOklch(areas[tab].project, rich);
  return steps([[0.42, 0.13, accent[2]], accent, [0.9, 0.08, accent[2]]], 9);
}

function draw(ctx: CanvasRenderingContext2D, w: number, h: number, f: WaveParams, s: number, shades: string[]) {
  ctx.clearRect(0, 0, w, h);
  const gx = w / COLS;
  const gy = h / ROWS;
  for (let j = 0; j < ROWS; j++) {
    for (let i = 0; i < COLS; i++) {
      const z = waveZ(i / COLS, j / ROWS, s, f);
      const height = Math.min(1, Math.max(0, (z / f[2] + 1) / 2));
      ctx.fillStyle = shades[Math.round(height * (shades.length - 1))];
      ctx.beginPath();
      ctx.arc(i * gx + gx / 2, j * gy + gy / 2 + z * gy * 1.2, Math.max(1.1, 2.3 + z), 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

/** A field of dots whose wave eases into a new shape and colour when the tab changes. */
export function DotWave({ tab }: { tab: Area }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const target = useRef(tab);
  const { enabled } = useMotion();

  useEffect(() => {
    target.current = tab;
  }, [tab]);

  useEffect(() => {
    const canvas = ref.current;
    const opened = canvas && openCanvas(canvas);
    if (!canvas || !opened) return;
    const { ctx, rich } = opened;
    const write = rich ? toP3 : toHex;
    let w = 0;
    let h = 0;
    let frame = 0;
    let visible = false;
    let current = target.current;
    let live: WaveParams = [...WAVES[current]];
    let shades = shadesFor(current, rich);
    let from = shades;
    let to = shades;
    let blend = 1;
    let paint = shades.map(write);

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
      live = approach(live, WAVES[target.current]) as WaveParams;
      if (current !== target.current) {
        current = target.current;
        from = shades;
        to = shadesFor(current, rich);
        blend = 0;
      }
      if (blend < 1) {
        blend = Math.min(1, blend + 0.04);
        shades = blend === 1 ? to : from.map((c, i) => mix(c, to[i], blend));
        paint = shades.map(write);
      }
      draw(ctx, w, h, live, t / 1000, paint);
      frame = requestAnimationFrame(loop);
    };
    const start = () => {
      if (enabled && visible && !frame) frame = requestAnimationFrame(loop);
    };

    size();
    draw(ctx, w, h, live, 0, paint);
    const ro = new ResizeObserver(() => {
      size();
      const still = target.current;
      draw(ctx, w, h, enabled ? live : WAVES[still], 0, enabled ? paint : shadesFor(still, rich).map(write));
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
    const opened = canvas && openCanvas(canvas);
    if (!canvas || !opened) return;
    const r = canvas.getBoundingClientRect();
    draw(opened.ctx, r.width, r.height, WAVES[tab], 0, shadesFor(tab, opened.rich).map(opened.rich ? toP3 : toHex));
  }, [tab, enabled]);

  return <canvas ref={ref} aria-hidden="true" className="block aspect-[1.3] w-full" />;
}
