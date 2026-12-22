/** Dot-portrait engine: sampling an image into dots, and the dots' spring/repel physics. */

export type Dot = {
  hx: number; // home position
  hy: number;
  x: number; // current position
  y: number;
  vx: number;
  vy: number;
  r: number; // radius
  a: number; // alpha
  accent: boolean;
};

export type SampleOptions = {
  step: number;
  originX: number;
  originY: number;
  accentRatio: number;
  rng: () => number;
};

/** Turn an RGBA buffer (size × size) into dots. Values are fixed by the approved mockup. */
export function sampleDots(rgba: Uint8ClampedArray, size: number, o: SampleOptions): Dot[] {
  const dots: Dot[] = [];
  for (let j = 0; j < size; j++) {
    for (let i = 0; i < size; i++) {
      const k = (j * size + i) * 4;
      const lum = (0.299 * rgba[k] + 0.587 * rgba[k + 1] + 0.114 * rgba[k + 2]) / 255;
      const L = Math.min(0.78, Math.pow(lum, 0.85) * 1.15) * (rgba[k + 3] / 255);
      if (L < 0.05) continue;
      const hx = o.originX + i * o.step + o.step / 2;
      const hy = o.originY + j * o.step + o.step / 2;
      dots.push({
        hx,
        hy,
        x: hx,
        y: hy,
        vx: 0,
        vy: 0,
        r: 0.25 + L * o.step * 0.55,
        a: 0.35 + L * 0.65,
        accent: o.rng() < o.accentRatio,
      });
    }
  }
  return dots;
}

const PUSH = 2.4;
const SPRING = 0.06;
const DAMPING = 0.84;

/** One physics step: push away from the pointer within `radius`, then spring home with damping. */
export function stepDots(dots: Dot[], pointer: { x: number; y: number } | null, radius: number): void {
  const R2 = radius * radius;
  for (const d of dots) {
    if (pointer) {
      const dx = d.x - pointer.x;
      const dy = d.y - pointer.y;
      const q = dx * dx + dy * dy;
      if (q < R2) {
        const f = (1 - q / R2) * PUSH;
        const len = Math.sqrt(q) || 1;
        d.vx += (dx / len) * f;
        d.vy += (dy / len) * f;
      }
    }
    d.vx = (d.vx + (d.hx - d.x) * SPRING) * DAMPING;
    d.vy = (d.vy + (d.hy - d.y) * SPRING) * DAMPING;
    d.x += d.vx;
    d.y += d.vy;
  }
}

/** Throw every dot to a random spot in a w × h box (homes unchanged), for the fly-in. */
export function scatter(dots: Dot[], w: number, h: number, rng: () => number): void {
  for (const d of dots) {
    d.x = rng() * w;
    d.y = rng() * h;
    d.vx = 0;
    d.vy = 0;
  }
}

/** Fade dots out as they near `limit` (over `range` px) and drop those past it, so text below stays clean. */
export function fadeAbove(dots: Dot[], limit: number, range: number): Dot[] {
  return dots
    .map((d) => ({ ...d, a: d.a * Math.min(1, Math.max(0, (limit - d.hy) / range)) }))
    .filter((d) => d.a > 0);
}
