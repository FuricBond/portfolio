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
  u: number; // home position within the picture, 0 to 1
  v: number;
  light: number; // brightness in the photo, 0 to 1
  tone: number; // step on the heat scale, set by warm()
};

export type SampleOptions = { step: number; originX: number; originY: number };

/** A place in the picture, 0 to 1 each way: what the heat is centred on. */
export type Spot = { u: number; v: number };
export const FACE: Spot = { u: 0.47, v: 0.22 };

/** How bright a dot can get: past this, white skin and a white shirt would merge into a flat patch. */
const MAX_LIGHT = 0.78;

/**
 * How much attention a dot gets, 0 (cold) to 1 (hot), drawn like a Grad-CAM heatmap: hottest at `spot`, cooling
 * with distance and in shadow. `light` is the dot's brightness, (u, v) its place in the picture, all 0 to 1.
 */
export function attention(light: number, u: number, v: number, spot: Spot = FACE): number {
  const away = Math.hypot((u - spot.u) * 0.9, v - spot.v);
  return Math.min(1, Math.max(0, 1.1 - 1.35 * away - 0.45 * (1 - light)));
}

/** Colour every dot for a heat centred on `spot`. `tones` is how many steps the heat scale has. */
export function warm(dots: Dot[], spot: Spot, tones: number): void {
  for (const d of dots) d.tone = Math.round(attention(d.light, d.u, d.v, spot) * (tones - 1));
}

const GLIDE = 0.12;

/** One step from one spot towards another. Returns `to` itself on arrival, so callers can tell. */
export function aim(from: Spot, to: Spot): Spot {
  const du = to.u - from.u;
  const dv = to.v - from.v;
  return Math.hypot(du, dv) < 0.004 ? to : { u: from.u + du * GLIDE, v: from.v + dv * GLIDE };
}

/** The place in a picture of side `S` at (x0, y0) that a point lands on, or null outside it. */
export function spotAt(x: number, y: number, p: { S: number; x0: number; y0: number }): Spot | null {
  const u = (x - p.x0) / p.S;
  const v = (y - p.y0) / p.S;
  return u >= 0 && u <= 1 && v >= 0 && v <= 1 ? { u, v } : null;
}

/** Turn an RGBA buffer (size × size) into dots. */
export function sampleDots(rgba: Uint8ClampedArray, size: number, o: SampleOptions): Dot[] {
  const dots: Dot[] = [];
  for (let j = 0; j < size; j++) {
    for (let i = 0; i < size; i++) {
      const k = (j * size + i) * 4;
      const lum = (0.299 * rgba[k] + 0.587 * rgba[k + 1] + 0.114 * rgba[k + 2]) / 255;
      const L = Math.min(MAX_LIGHT, Math.pow(lum, 0.85) * 1.15) * (rgba[k + 3] / 255);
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
        u: (i + 0.5) / size,
        v: (j + 0.5) / size,
        light: L / MAX_LIGHT,
        tone: 0,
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

export type DotGroup = { tone: number; alpha: number; dots: Dot[] };

/** Group dots by colour and brightness (rounded up to `levels` steps), so a frame is a few big fills. */
export function groupDots(dots: Dot[], levels: number): DotGroup[] {
  const groups = new Map<number, DotGroup>();
  for (const d of dots) {
    const level = Math.min(levels, Math.max(1, Math.ceil(d.a * levels)));
    const key = d.tone * (levels + 1) + level;
    const group = groups.get(key) ?? { tone: d.tone, alpha: level / levels, dots: [] };
    group.dots.push(d);
    groups.set(key, group);
  }
  return [...groups.entries()].sort(([a], [b]) => a - b).map(([, g]) => g);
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
