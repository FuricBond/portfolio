import { expect, test } from 'vitest';
import { fromHex, inGamut, mix, ramp, toHex } from '@/lib/oklch';

test('converts the known sRGB primaries', () => {
  // Reference values from the CSS Color 4 specification.
  const red = fromHex('#ff0000');
  expect(red[0]).toBeCloseTo(0.628, 3);
  expect(red[1]).toBeCloseTo(0.2577, 3);
  expect(red[2]).toBeCloseTo(29.23, 1);
  expect(toHex([1, 0, 0])).toBe('#ffffff');
  expect(toHex([0, 0, 0])).toBe('#000000');
});

test('hex → OKLCH → hex comes back unchanged', () => {
  for (const hex of ['#141414', '#e25d1d', '#1dbf7a', '#ffbe2b', '#202252']) expect(toHex(fromHex(hex))).toBe(hex);
});

test('a colour too strong for the screen loses chroma, not lightness or hue', () => {
  expect(inGamut([0.7, 0.3, 150])).toBe(false);
  const [l, c, h] = fromHex(toHex([0.7, 0.3, 150]));
  expect(l).toBeCloseTo(0.7, 2);
  expect(h).toBeCloseTo(150, 0);
  expect(c).toBeLessThan(0.3);
});

test('a ramp keeps its end colours and passes through its stops', () => {
  const r = ramp([[0.5, 0.1, 300], [0.6, 0.1, 360], [0.7, 0.1, 420]], 5);
  expect(r).toHaveLength(5);
  expect(r[0]).toBe(toHex([0.5, 0.1, 300]));
  expect(r[2]).toBe(toHex([0.6, 0.1, 0]));
  expect(r[4]).toBe(toHex([0.7, 0.1, 60]));
});

test('mix goes from one colour to the other without a grey middle', () => {
  expect(mix('#ff0000', '#0000ff', 0)).toBe('#ff0000');
  expect(mix('#ff0000', '#0000ff', 1)).toBe('#0000ff');
  expect(fromHex(mix('#ff0000', '#0000ff', 0.5))[1]).toBeGreaterThan(0.1);
});
