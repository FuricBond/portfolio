'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { setLenis } from '@/lib/lenis';
import { useMotion } from './MotionProvider';

gsap.registerPlugin(ScrollTrigger);

/** Lenis smooth scrolling, driven by GSAP's ticker and synced with ScrollTrigger. Motion on only. */
export function SmoothScroll() {
  const { enabled } = useMotion();

  useEffect(() => {
    if (!enabled) {
      ScrollTrigger.getAll().forEach((t) => t.kill());
      return;
    }
    const lenis = new Lenis({ autoRaf: false, anchors: true });
    setLenis(lenis);
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      setLenis(null);
      lenis.destroy();
    };
  }, [enabled]);

  return null;
}
