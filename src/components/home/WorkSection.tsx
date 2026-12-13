'use client';

import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { RevealHeading } from '@/components/layout/RevealHeading';
import { useMotion } from '@/components/layout/MotionProvider';
import { getProjects } from '@/content/projects';
import { sections } from '@/content/site';
import { scrollToY } from '@/lib/lenis';
import { ProjectCard } from './ProjectCard';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Selected work. Desktop + motion on: the section pins and scrolling moves the cards sideways. */
export function WorkSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { enabled } = useMotion();

  useGSAP(
    () => {
      if (!enabled) return;
      const mm = gsap.matchMedia();
      // Only pin where a card fits on screen; shorter desktops get the grid from globals.css.
      mm.add('(min-width: 768px) and (min-height: 640px)', () => {
        const track = trackRef.current!;
        const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
        const tween = gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => '+=' + distance(),
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });

        // Keyboard users: when a card link takes focus, move the pin to where that card is on screen.
        const onFocus = (e: FocusEvent) => {
          const el = e.target as HTMLElement;
          // Mouse clicks focus links too; jumping then would move the link away mid-click.
          if (!el.matches(':focus-visible')) return;
          const card = el.closest('article');
          const st = tween.scrollTrigger;
          const d = distance();
          if (!card || !st || d <= 0) return;
          const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
          const progress = Math.min(1, Math.max(0, (card.offsetLeft - pad) / d));
          scrollToY(st.start + progress * (st.end - st.start));
          tween.progress(progress);
        };
        track.addEventListener('focusin', onFocus);
        return () => track.removeEventListener('focusin', onFocus);
      });
      return () => mm.revert();
    },
    { dependencies: [enabled], revertOnUpdate: true },
  );

  return (
    <section id="work" ref={sectionRef} aria-labelledby="work-title" className="overflow-x-clip py-20 md:flex md:min-h-svh md:flex-col md:justify-center md:py-8">
      <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-6 px-5 md:px-10">
        <div>
          <p className="label-mono">{sections.work.label}</p>
          <RevealHeading id="work-title" className="mt-3 text-5xl font-bold tracking-[-0.03em] md:text-6xl">
            {sections.work.title}
          </RevealHeading>
        </div>
        <p className="work-hint hidden font-mono text-xs text-muted md:block">scroll → moves sideways</p>
      </div>
      <div ref={trackRef} data-testid="work-track" className="work-track mt-10 px-5 md:mt-8 md:px-10">
        {getProjects().map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  );
}
