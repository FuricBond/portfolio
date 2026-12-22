'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useMotion } from '@/components/layout/MotionProvider';
import { SectionTitle } from '@/components/layout/SectionTitle';
import { journey, sectionTitles } from '@/content/site';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Timeline whose line draws down with scroll; each step lights up as the line reaches it. */
export function Journey() {
  const listRef = useRef<HTMLOListElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const { enabled } = useMotion();

  useGSAP(
    () => {
      const list = listRef.current!;
      const line = lineRef.current!;
      const steps = Array.from(list.querySelectorAll<HTMLLIElement>('li'));
      const reach = (p: number) => {
        const h = list.offsetHeight || 1;
        steps.forEach((s) => (s.dataset.reached = String(p >= (s.offsetTop + 8) / h)));
      };
      if (!enabled) {
        gsap.set(line, { scaleY: 1 });
        reach(1);
        return;
      }
      reach(0);
      gsap.fromTo(
        line,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: list,
            start: 'top 75%',
            end: 'bottom 55%',
            scrub: 0.6,
            onUpdate: (self) => reach(self.progress),
          },
        },
      );
    },
    { dependencies: [enabled], revertOnUpdate: true },
  );

  return (
    <section id="journey" aria-labelledby="journey-title" className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20">
      <SectionTitle id="journey-title">{sectionTitles.journey}</SectionTitle>
      <div className="relative mt-10 ml-2 pl-10">
        <div aria-hidden className="absolute top-0 bottom-0 left-0 w-[3px] bg-line" />
        <div ref={lineRef} aria-hidden className="absolute top-0 bottom-0 left-0 heat-line w-[3px] origin-top" />
        <ol ref={listRef}>
          {journey.map((j) => (
            <li key={j.year} data-reached="true" className="journey-step relative pb-12 last:pb-0">
              <p className="font-medium text-(--step)">{j.year}</p>
              <p className="mt-1 text-xl font-medium md:text-2xl">{j.title}</p>
              <p className="mt-1 text-muted">{j.sub}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
