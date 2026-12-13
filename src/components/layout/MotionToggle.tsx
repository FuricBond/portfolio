'use client';

import { useMotion } from './MotionProvider';

/** Accessible name stays "Motion"; aria-pressed carries the state, the visible text mirrors it. */
export function MotionToggle({ className = '' }: { className?: string }) {
  const { enabled, setEnabled } = useMotion();
  return (
    <button
      type="button"
      aria-label="Motion"
      aria-pressed={enabled}
      onClick={() => setEnabled(!enabled)}
      className={`inline-flex items-center gap-2 rounded-full border border-line bg-surface/80 px-3 py-1.5 font-mono text-xs text-muted backdrop-blur transition-colors hover:border-accent hover:text-text ${className}`}
    >
      <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${enabled ? 'bg-accent' : 'bg-muted'}`} />
      <span aria-hidden>Motion {enabled ? 'on' : 'off'}</span>
    </button>
  );
}
