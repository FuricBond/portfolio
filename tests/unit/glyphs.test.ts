import { expect, test } from 'vitest';
import { GLYPHS, glyphPaths } from '@/lib/glyphs';

test.each(GLYPHS)('%s draws a stable dot picture that stays inside the frame', (name) => {
  const a = glyphPaths(name);
  expect(a).toEqual(glyphPaths(name));
  const xy = a.flatMap((p) => [...p.d.matchAll(/M([\d.]+) ([\d.]+)h0/g)].map((m) => [Number(m[1]), Number(m[2])]));
  expect(xy.length).toBeGreaterThan(150);
  xy.forEach(([x, y]) => {
    expect(x).toBeGreaterThan(0);
    expect(x).toBeLessThan(160);
    expect(y).toBeGreaterThan(0);
    expect(y).toBeLessThan(100);
  });
  expect(a.some((p) => p.ink === 'accent')).toBe(true);
});

test('only the leaf has a hot spot, like a Grad-CAM heatmap', () => {
  const hot = GLYPHS.filter((g) => glyphPaths(g).some((p) => p.ink === 'hot'));
  expect(hot).toEqual(['leaf']);
});
