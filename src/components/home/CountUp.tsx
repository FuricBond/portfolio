'use client';

import { useEffect, useRef } from 'react';
import { useMotion } from '@/components/layout/MotionProvider';
import { easeOutCubic, formatCount } from '@/lib/count';

const DURATION_MS = 1400;

type Props = { end: number; decimals: number; suffix: string; className?: string };

/**
 * Counts from 0 to `end` the first time it scrolls into view (motion on). The server HTML holds the
 * final value, so readers without JavaScript (or with motion off) see it straight away.
 */
export function CountUp({ end, decimals, suffix, className = '' }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const { enabled } = useMotion();
  const final = `${formatCount(end, decimals)}${suffix}`;

  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) {
      if (el) el.textContent = final;
      return;
    }
    let raf = 0;
    el.textContent = `${formatCount(0, decimals)}${suffix}`;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const k = Math.min(1, (now - t0) / DURATION_MS);
          el.textContent = `${formatCount(end * easeOutCubic(k), decimals)}${suffix}`;
          if (k < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = final;
    };
  }, [enabled, end, decimals, suffix, final]);

  return (
    <span ref={ref} aria-hidden data-testid="stat-value" className={className}>
      {final}
    </span>
  );
}
