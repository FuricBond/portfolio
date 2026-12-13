import type Lenis from 'lenis';

/** The running Lenis instance (set by SmoothScroll), so other components can jump the page without a fight. */
let instance: Lenis | null = null;

export function setLenis(lenis: Lenis | null) {
  instance = lenis;
}

/** Jump straight to `y`. Through Lenis when it's running, so it doesn't animate back to its old target. */
export function scrollToY(y: number) {
  if (instance) instance.scrollTo(y, { immediate: true, force: true });
  else window.scrollTo(0, y);
}
