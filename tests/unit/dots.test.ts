import { test, expect } from 'vitest';
import { FACE, aim, attention, fadeAbove, groupDots, sampleDots, scatter, spotAt, stepDots, warm, type Dot } from '@/lib/dots';

const opts = (over: Partial<Parameters<typeof sampleDots>[2]> = {}) => ({
  step: 4,
  originX: 0,
  originY: 0,
  ...over,
});

/** size×size RGBA buffer filled by a per-pixel function. */
function image(size: number, px: (i: number, j: number) => [number, number, number, number]) {
  const data = new Uint8ClampedArray(size * size * 4);
  for (let j = 0; j < size; j++)
    for (let i = 0; i < size; i++) data.set(px(i, j), (j * size + i) * 4);
  return data;
}

test('a fully transparent image yields no dots', () => {
  expect(sampleDots(image(4, () => [255, 255, 255, 0]), 4, opts())).toEqual([]);
});

test('brighter pixels make bigger dots', () => {
  const data = image(2, (i) => (i === 0 ? [60, 60, 60, 255] : [230, 230, 230, 255]));
  const dots = sampleDots(data, 2, opts());
  const dark = dots.find((d) => d.hx < 4)!;
  const bright = dots.find((d) => d.hx > 4)!;
  expect(bright.r).toBeGreaterThan(dark.r);
});

test('dots sit at the centre of their grid cell, offset by the origin', () => {
  const dots = sampleDots(image(1, () => [255, 255, 255, 255]), 1, opts({ originX: 100, originY: 50 }));
  expect(dots[0]).toMatchObject({ hx: 102, hy: 52, x: 102, y: 52 });
});

test('attention is hottest on the face and cools towards the shirt hem and sleeves', () => {
  const face = attention(1, 0.47, 0.22);
  const collar = attention(1, 0.47, 0.5);
  const hem = attention(1, 0.1, 1);
  expect(face).toBe(1);
  expect(collar).toBeLessThan(face);
  expect(hem).toBeLessThan(collar);
  expect(hem).toBeGreaterThanOrEqual(0);
  expect(attention(0.3, 0.47, 0.3), 'shadows are cooler').toBeLessThan(attention(1, 0.47, 0.3));
});

test('attention follows the spot it is pointed at', () => {
  const hem = { u: 0.47, v: 0.95 };
  expect(attention(1, 0.47, 0.95, hem)).toBe(1);
  expect(attention(1, FACE.u, FACE.v, hem)).toBeLessThan(0.2);
  expect(attention(1, FACE.u, FACE.v)).toBe(attention(1, FACE.u, FACE.v, FACE));
});

test('each dot gets a colour step from its place in the picture, and new ones when the spot moves', () => {
  const dots = sampleDots(image(10, () => [255, 255, 255, 255]), 10, opts());
  const at = (i: number, j: number) => dots.find((d) => d.hx === i * 4 + 2 && d.hy === j * 4 + 2)!.tone;
  warm(dots, FACE, 10);
  expect(at(4, 2)).toBe(9);
  expect(at(0, 9)).toBeLessThan(at(4, 5));
  expect(dots.every((d) => Number.isInteger(d.tone) && d.tone >= 0 && d.tone < 10)).toBe(true);
  warm(dots, { u: 0.45, v: 0.95 }, 10);
  expect(at(4, 9)).toBe(9);
  expect(at(4, 2)).toBeLessThan(at(4, 9));
});

test('the spot glides to its target, then stops there', () => {
  const to = { u: 0.8, v: 0.9 };
  let spot = aim(FACE, to);
  expect(spot.u).toBeGreaterThan(FACE.u);
  expect(spot.u).toBeLessThan(to.u);
  for (let i = 0; i < 120; i++) spot = aim(spot, to);
  expect(spot).toBe(to);
  expect(aim(spot, to)).toBe(to);
});

test('a point on the page maps to a place in the picture, or to none outside it', () => {
  const picture = { S: 200, x0: 100, y0: 50 };
  expect(spotAt(200, 100, picture)).toEqual({ u: 0.5, v: 0.25 });
  expect(spotAt(90, 100, picture)).toBeNull();
  expect(spotAt(200, 260, picture)).toBeNull();
});

test('dots are grouped by colour and brightness, and none is lost', () => {
  const dots = [dot({ a: 0.1 }), dot({ a: 0.12 }), dot({ a: 0.9 }), dot({ a: 0.9, tone: 2 }), dot({ a: 1 })];
  const groups = groupDots(dots, 8);
  expect(groups.flatMap((g) => g.dots)).toHaveLength(5);
  expect(groups.map((g) => [g.tone, g.alpha, g.dots.length])).toEqual([
    [0, 0.125, 2],
    [0, 1, 2],
    [2, 1, 1],
  ]);
});

const dot = (over: Partial<Dot> = {}): Dot => ({ hx: 0, hy: 0, x: 0, y: 0, vx: 0, vy: 0, r: 1, a: 1, u: 0, v: 0, light: 1, tone: 0, ...over });

test('a displaced dot springs back home with no pointer', () => {
  const d = dot({ x: 40, y: -30 });
  for (let k = 0; k < 200; k++) stepDots([d], null, 50);
  expect(Math.hypot(d.x - d.hx, d.y - d.hy)).toBeLessThan(0.5);
});

test('the pointer pushes a nearby dot away', () => {
  const d = dot({ hx: 10, hy: 0, x: 10, y: 0 });
  stepDots([d], { x: 0, y: 0 }, 50);
  expect(d.x).toBeGreaterThan(10);
});

test('scatter moves dots off home but keeps their home', () => {
  const d = dot({ hx: 5, hy: 5, x: 5, y: 5 });
  let n = 0;
  scatter([d], 400, 300, () => [0.9, 0.1][n++ % 2]);
  expect([d.hx, d.hy]).toEqual([5, 5]);
  expect([d.x, d.y]).not.toEqual([5, 5]);
});

test('fadeAbove hides dots that would sit behind text below the line, and leaves the rest alone', () => {
  const at = (hy: number) => dot({ hy, y: hy, a: 0.8 });
  const out = fadeAbove([at(10), at(75), at(100), at(140)], 100, 50);
  expect(out.map((d) => d.hy)).toEqual([10, 75]);
  expect(out[0].a).toBeCloseTo(0.8);
  expect(out[1].a).toBeCloseTo(0.4);
});
