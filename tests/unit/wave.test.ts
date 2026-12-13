import { test, expect } from 'vitest';
import { WAVES, approach, waveZ } from '@/lib/wave';

test('waveZ is zero at the origin at time zero', () => expect(waveZ(0, 0, 0, [1, 1, 1])).toBe(0));

test('waveZ scales with the amplitude term', () =>
  expect(waveZ(0.1, 0, 0, [1, 1, 2])).toBeCloseTo(2 * waveZ(0.1, 0, 0, [1, 1, 1])));

test('approach converges on the target', () => {
  let cur = [0, 0, 0];
  for (let k = 0; k < 200; k++) cur = approach(cur, [1, 1, 1]);
  cur.forEach((c) => expect(Math.abs(1 - c)).toBeLessThan(0.001));
});

test('each tab has its own wave shape', () =>
  expect(WAVES).toEqual({ ml: [1.2, 0.9, 1], mlops: [3.2, 0.4, 2.2], fullstack: [0.6, 2.4, 0.5] }));
