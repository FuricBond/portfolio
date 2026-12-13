export const MOTION_STORAGE_KEY = 'vd-motion';

export type StoredMotion = 'on' | 'off' | null;

/** A stored choice wins; otherwise follow the OS "reduce motion" setting. */
export function resolveMotion(osPrefersReduced: boolean, stored: StoredMotion): boolean {
  if (stored === 'on') return true;
  if (stored === 'off') return false;
  return !osPrefersReduced;
}

/**
 * Runs in <head> before first paint so CSS and effects see the right mode immediately.
 * Must stay in sync with resolveMotion (kept tiny and dependency-free on purpose).
 */
export const MOTION_INIT_SCRIPT = `(function(){try{var s=null;try{s=localStorage.getItem('${MOTION_STORAGE_KEY}')}catch(e){}var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;var on=s==='on'?true:s==='off'?false:!r;document.documentElement.dataset.motion=on?'on':'off'}catch(e){document.documentElement.dataset.motion='on'}})();`;
