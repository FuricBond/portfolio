import { useLayoutEffect, useRef, type RefObject } from 'react';
import { useMotion } from '@/components/layout/MotionProvider';

/** Slide a list's items (marked `data-flip`) from their old spot to the new one when the order changes. */
export function useFlip(listRef: RefObject<HTMLElement | null>, order: string) {
  const { enabled } = useMotion();
  const tops = useRef(new Map<string, number>());

  useLayoutEffect(() => {
    const next = new Map<string, number>();
    for (const el of listRef.current?.querySelectorAll<HTMLElement>(':scope > [data-flip]') ?? []) {
      const id = el.dataset.flip!;
      const top = el.offsetTop;
      const before = tops.current.get(id);
      next.set(id, top);
      if (enabled && before !== undefined && before !== top) {
        el.animate([{ transform: `translateY(${before - top}px)` }, { transform: 'none' }], {
          duration: 380,
          easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)',
        });
      }
    }
    tops.current = next;
  }, [listRef, order, enabled]);
}
