'use client';

import { useRef } from 'react';
import { useMotion } from './MotionProvider';

type Props = {
  href: string;
  variant?: 'solid' | 'outline';
  className?: string;
  target?: '_blank';
  children: React.ReactNode;
};

const styles = {
  solid: 'bg-accent text-accent-ink font-bold hover:brightness-110',
  outline: 'border border-line text-text hover:border-accent',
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
      className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm transition-[transform,filter,border-color] duration-200 ease-out ${styles[variant]} ${className}`}
    >
      {children}
    </a>
  );
}
