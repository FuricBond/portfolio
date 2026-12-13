'use client';

import { useEffect, useState } from 'react';
import { useMotion } from '@/components/layout/MotionProvider';

const INTERVAL_MS = 2000;

/** Cycles the roles visually; screen readers get one static sentence instead. */
export function RoleRoller({ roles, spoken }: { roles: string[]; spoken: string }) {
  const { enabled } = useMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % roles.length), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [enabled, roles.length]);

  const shown = enabled ? i : 0;

  return (
    <p className="mt-3 text-[clamp(1.35rem,2.6vw,2.25rem)] font-bold tracking-[0.02em] text-accent">
      <span className="sr-only">{spoken}</span>
      <span aria-hidden data-testid="role-roller" className="block h-[1.15em] overflow-hidden leading-[1.15]">
        <span key={shown} className="role-in block">
          {roles[shown]}
        </span>
      </span>
    </p>
  );
}
