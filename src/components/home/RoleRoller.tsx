'use client';

import { useEffect, useState } from 'react';
import { useMotion } from '@/components/layout/MotionProvider';
import { areas } from '@/content/site';
import type { Area } from '@/content/types';

const INTERVAL_MS = 2000;

/** Cycles the roles visually, each in the colour of the project that shows it; screen readers get one static sentence instead. */
export function RoleRoller({ roles, spoken }: { roles: { text: string; area: Area }[]; spoken: string }) {
  const { enabled } = useMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % roles.length), INTERVAL_MS);
    return () => window.clearInterval(id);
  }, [enabled, roles.length]);

  const shown = enabled ? i : 0;

  return (
    <p className="mt-1 text-[clamp(2rem,10.4vw,2.6rem)] font-bold tracking-[-0.04em] md:mt-2 md:text-[clamp(2.5rem,5vw,4.5rem)]">
      <span className="sr-only">{spoken}</span>
      <span aria-hidden data-testid="role-roller" className="block h-[1.15em] overflow-hidden leading-[1.15]">
        <span key={shown} data-project={areas[roles[shown].area].project} className="role-in block text-accent">
          {roles[shown].text}
        </span>
      </span>
    </p>
  );
}
