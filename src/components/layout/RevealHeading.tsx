'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import { useMotion } from './MotionProvider';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

type Props = {
  as?: 'h1' | 'h2' | 'h3';
  id?: string;
  className?: string;
  children: React.ReactNode;
};

/** Heading whose lines slide up from behind a mask when scrolled into view (motion on only). */
export function RevealHeading({ as: Tag = 'h2', id, className, children }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { enabled } = useMotion();

  useGSAP(
    () => {
      if (!enabled || !ref.current) return;
      const el = ref.current;
      SplitText.create(el, {
        type: 'lines',
        mask: 'lines',
        linesClass: 'reveal-line', // its mask gets room for g, y and p in globals.css
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.lines, {
            yPercent: 125,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.08,
            scrollTrigger: { trigger: el, start: 'top 88%', once: true },
          }),
      });
    },
    { dependencies: [enabled], revertOnUpdate: true },
  );

  return (
    <Tag ref={ref} id={id} className={className}>
      {children}
    </Tag>
  );
}
