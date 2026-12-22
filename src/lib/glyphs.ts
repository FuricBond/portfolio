/**
 * Dot-matrix pictures for projects that have no screenshot yet, in the same halftone style as the hero
 * portrait. Each picture is a function of (x, y) → brightness, sampled on a grid into a few SVG paths.
 */
export const GLYPHS = ['route', 'leaf', 'match'] as const;
export type Glyph = (typeof GLYPHS)[number];
/** `tint` is the project's pale shade, `hot` the amber end of the heat scale. */
export type Ink = 'accent' | 'tint' | 'hot';
export type GlyphPath = { d: string; width: number; ink: Ink };

/** The picture's coordinate space (16:10, like the screenshots). */
export const GLYPH_W = 160;
export const GLYPH_H = 100;

const STEP = 2.2;
const LEVELS = 5;

type Sample = { v: number; ink: Ink };
const NONE: Sample = { v: 0, ink: 'tint' };

const clamp = (n: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));
const smooth = (edge0: number, edge1: number, x: number) => {
  const t = clamp((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
};

/** Signed distance to a rounded box centred on (cx, cy): negative inside. */
function box(x: number, y: number, cx: number, cy: number, hw: number, hh: number, r: number) {
  const qx = Math.abs(x - cx) - hw + r;
  const qy = Math.abs(y - cy) - hh + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

/** A map pin whose tip touches (cx, tip): negative inside, with a hole in the head. */
function pin(x: number, y: number, cx: number, tip: number, r: number) {
  const cy = tip - r * 2.1;
  const head = Math.hypot(x - cx, y - cy) - r;
  const t = (y - cy) / (tip - cy);
  const tail = t > 0 && t < 1 ? Math.abs(x - cx) - r * 0.92 * (1 - t) : 99;
  const hole = r * 0.42 - Math.hypot(x - cx, y - cy);
  return Math.max(Math.min(head, tail), hole);
}

/** ETAFlow: a delivery route from the restaurant to the customer, part of it already travelled. */
const ROUTE: [number, number][] = [
  [30, 78],
  [58, 78],
  [58, 52],
  [92, 52],
  [92, 72],
  [126, 72],
];
function route(x: number, y: number): Sample {
  const start = pin(x, y, 30, 76, 8);
  if (start < 0) return { v: 0.75, ink: 'tint' };
  const end = pin(x, y, 126, 70, 14);
  if (end < 0) return { v: 1, ink: 'accent' };

  let best = 99;
  let along = 0;
  let walked = 0;
  for (let i = 1; i < ROUTE.length; i++) {
    const [ax, ay] = ROUTE[i - 1];
    const [bx, by] = ROUTE[i];
    const len = Math.hypot(bx - ax, by - ay);
    const t = clamp(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / (len * len));
    const dist = Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay));
    if (dist < best) {
      best = dist;
      along = walked + t * len;
    }
    walked += len;
  }
  if (best < 2.4) return { v: 0.95, ink: along < walked * 0.62 ? 'accent' : 'tint' };
  // City blocks between the streets.
  const street = Math.min(Math.abs(((x + 9) % 34) - 17), Math.abs(((y + 15) % 26) - 13));
  return street > 3.5 ? { v: 0.16, ink: 'tint' } : NONE;
}

/** Smart Agriculture: a leaf in the project colour, with the spot a Grad-CAM heatmap would mark glowing amber. */
function leaf(x: number, y: number): Sample {
  const a = -0.5;
  const dx = x - 80;
  const dy = y - 50;
  const u = (dx * Math.cos(a) - dy * Math.sin(a)) / 56;
  const w = (dx * Math.sin(a) + dy * Math.cos(a)) / 56;
  if (u > -1.32 && u <= -0.98 && Math.abs(w) < 0.025) return { v: 0.8, ink: 'accent' };
  if (Math.abs(u) >= 1) return NONE;
  const half = 0.5 * Math.pow(1 - u * u, 0.8) * (1 - 0.22 * u);
  if (Math.abs(w) > half) return NONE;
  if (Math.abs(w) < 0.022) return NONE;
  const vein = Math.abs((((u - Math.abs(w) * 0.75 + 2) * 4.6) % 1) - 0.5);
  if (vein < 0.09) return { v: 0.14, ink: 'accent' };
  const spot = Math.hypot(u - 0.22, (w + 0.17) * 1.15);
  if (spot < 0.25) return { v: 1 - spot * 1.4, ink: 'hot' };
  return { v: (w < 0 ? 0.82 : 0.52) * (0.6 + 0.4 * smooth(0, 0.12, half - Math.abs(w))), ink: 'accent' };
}

/** Lost & Found: the same backpack in two photos, lined up. */
function bag(x: number, y: number, cx: number, cy: number): number {
  const handle = Math.abs(Math.hypot(x - cx, y - (cy - 25)) - 7);
  if (y < cy - 25 && handle < 1.8) return 0.9;
  if (box(x, y, cx, cy, 20, 26, 12) > 0) return 0;
  const pocket = box(x, y, cx, cy + 11, 13, 9, 4);
  if (Math.abs(pocket) < 1.3) return 0.1;
  if (Math.abs(y - (cy - 8)) < 1.2 && Math.abs(x - cx) < 14) return 0.1;
  return 0.55 + 0.35 * smooth(cx + 20, cx - 20, x);
}
function match(x: number, y: number): Sample {
  const lost = bag(x, y, 48, 54);
  if (lost) return { v: lost, ink: 'tint' };
  const found = bag(x, y, 112, 54);
  if (found) return { v: found, ink: 'accent' };
  // Dotted lines joining the keypoints both photos share.
  for (const ky of [38, 54, 70]) {
    if (Math.abs(y - ky) < STEP / 2 && x > 70 && x < 90) return { v: 0.45, ink: 'tint' };
  }
  return NONE;
}

const PICTURES: Record<Glyph, (x: number, y: number) => Sample> = { route, leaf, match };

export function glyphPaths(name: Glyph): GlyphPath[] {
  const picture = PICTURES[name];
  const paths = new Map<string, GlyphPath>();
  for (let y = STEP; y < GLYPH_H - 1; y += STEP) {
    for (let x = STEP; x < GLYPH_W - 1; x += STEP) {
      const { v, ink } = picture(x, y);
      if (v < 0.08) continue;
      const level = Math.ceil(clamp(v) * LEVELS);
      const key = `${ink}-${level}`;
      const path = paths.get(key) ?? { d: '', width: Number((0.35 + (level / LEVELS) * 1.45).toFixed(2)), ink };
      path.d += `M${x.toFixed(1)} ${y.toFixed(1)}h0`;
      paths.set(key, path);
    }
  }
  return [...paths.values()];
}
