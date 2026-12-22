import { expect, test } from 'vitest';
import { fromHex, inGamut, mix, ramp, toHex, toP3 } from '@/lib/oklch';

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
  const [red, blue] = [fromHex('#ff0000'), fromHex('#0000ff')];
  expect(toHex(mix(red, blue, 0))).toBe('#ff0000');
  expect(toHex(mix(red, blue, 1))).toBe('#0000ff');
  expect(mix(red, blue, 0.5)[1]).toBeGreaterThan(0.1);
});

const channels = (css: string) => css.match(/^color\(display-p3 ([\d.]+) ([\d.]+) ([\d.]+)\)$/)!.slice(1).map(Number);

test('Display P3 output matches known values', () => {
  // sRGB red as a P3 colour, from the CSS Color 4 specification.
  const [r, g, b] = channels(toP3(fromHex('#ff0000')));
  expect(r).toBeCloseTo(0.9175, 3);
  expect(g).toBeCloseTo(0.2003, 3);
  expect(b).toBeCloseTo(0.1386, 3);
  for (const c of channels(toP3([1, 0, 0]))) expect(c).toBeCloseTo(1, 3);
});

test('Display P3 keeps colours an ordinary screen has to weaken, and still fits its own limits', () => {
  const strong = toP3([0.7, 0.21, 160]);
  expect(inGamut([0.7, 0.21, 160])).toBe(false);
  expect(strong).not.toBe(toP3(fromHex(toHex([0.7, 0.21, 160]))));
  for (const c of channels(toP3([0.7, 0.4, 160]))) {
    expect(c).toBeGreaterThanOrEqual(0);
    expect(c).toBeLessThanOrEqual(1);
  }
});

test('a ramp can be written for either kind of screen', () => {
  expect(ramp([[0.5, 0.1, 300], [0.7, 0.1, 420]], 3, toP3).every((c) => c.startsWith('color(display-p3 '))).toBe(true);
});
