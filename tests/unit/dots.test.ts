import { test, expect } from 'vitest';
import { sampleDots, scatter, stepDots, type Dot, fadeAbove } from '@/lib/dots';

const opts = (over: Partial<Parameters<typeof sampleDots>[2]> = {}) => ({
  step: 4,
  originX: 0,
  originY: 0,
  accentRatio: 0.05,
  rng: () => 0.5,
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

test('accent dots follow the rng and ratio', () => {
  const data = image(3, () => [200, 200, 200, 255]);
  expect(sampleDots(data, 3, opts({ rng: () => 0.01 })).every((d) => d.accent)).toBe(true);
  expect(sampleDots(data, 3, opts({ rng: () => 0.9 })).some((d) => d.accent)).toBe(false);
});

const dot = (over: Partial<Dot> = {}): Dot => ({ hx: 0, hy: 0, x: 0, y: 0, vx: 0, vy: 0, r: 1, a: 1, accent: false, ...over });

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
  const at = (hy: number) => ({ hx: 0, hy, x: 0, y: hy, vx: 0, vy: 0, r: 1, a: 0.8, accent: false });
  const out = fadeAbove([at(10), at(75), at(100), at(140)], 100, 50);
  expect(out.map((d) => d.hy)).toEqual([10, 75]);
  expect(out[0].a).toBeCloseTo(0.8);
  expect(out[1].a).toBeCloseTo(0.4);
});
