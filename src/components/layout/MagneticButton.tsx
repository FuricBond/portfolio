'use client';

import { useRef } from 'react';
import { useMotion } from './MotionProvider';

type Props = {
  href: string;
  variant?: 'solid' | 'accent' | 'quiet';
  className?: string;
  target?: '_blank';
  children: React.ReactNode;
};

const styles = {
  // Amber, the hot end of the scale: the one thing to click. Dark text on a bright fill looks thin, so it is bold.
  solid: 'bg-hot text-bg font-bold hover:bg-text',
  // The project's own colour, inside its panel.
  accent: 'bg-accent text-bg font-bold hover:bg-tint',
  // The outline only shows on amber blocks, where the fill alone is hard to see.
  quiet: 'bg-raised text-text font-medium inset-ring-[1.5px] inset-ring-outline hover:bg-edge',
};

const MAX_SHIFT = 6;

/** A link button that drifts slightly toward the cursor (fine pointers, motion on). */
export function MagneticButton({ href, variant = 'solid', className = '', target, children }: Props) {
  const ref = useRef<HTMLAnchorElement>(null);
  const { enabled } = useMotion();

  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el || !enabled || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * MAX_SHIFT;
    const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * MAX_SHIFT;
    el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = '';
  };

  return (
    <a
      ref={ref}
      href={href}
      target={target}
      rel={target ? 'noopener' : undefined}
      onPointerMove={onMove}
      onPointerLeave={reset}
      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm transition-[transform,background-color] duration-200 ease-out ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
