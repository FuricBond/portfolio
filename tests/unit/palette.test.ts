import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { expect, test } from 'vitest';
import { getProjects } from '@/content/projects';
import { fromHex } from '@/lib/oklch';
import { COLORS, HEAT, HEAT_STOPS, PROJECT_COLORS, PROJECT_SHADES } from '@/lib/palette';

const css = readFileSync(resolve(__dirname, '../../src/app/globals.css'), 'utf8');

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a: string, b: string) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const shades = Object.values(PROJECT_SHADES);
type Shade = keyof (typeof shades)[number];

/** The declarations inside one CSS rule. */
const rule = (selector: string) => {
  const at = css.indexOf(`${selector} {`);
  expect(at, selector).toBeGreaterThan(-1);
  return css.slice(at, css.indexOf('}', at));
};

test('globals.css and palette.ts hold the same colours', () => {
  for (const [name, value] of Object.entries(COLORS)) expect(rule(':root'), name).toContain(`--${name}: ${value};`);
  for (const [slug, set] of Object.entries(PROJECT_SHADES))
    for (const [name, value] of Object.entries(set)) expect(rule(`[data-project='${slug}']`), `${slug} ${name}`).toContain(`--${name}: ${value};`);
  HEAT_STOPS.forEach((value, i) => expect(rule(':root')).toContain(`--heat-${i + 1}: ${value};`));
});

test('the page itself stays neutral charcoal, so the colours stand out', () => {
  for (const name of ['bg', 'surface', 'raised', 'line', 'edge', 'text', 'muted'] as const) expect(fromHex(COLORS[name])[1], name).toBeLessThan(0.002);
});

test('text is readable on every surface', () => {
  for (const surface of [COLORS.bg, COLORS.surface, COLORS.raised])
    for (const ink of [COLORS.text, COLORS.muted]) expect(contrast(ink, surface)).toBeGreaterThanOrEqual(4.5);
  for (const s of shades) {
    for (const surface of [COLORS.bg, s.surface, s.raised])
      for (const ink of [COLORS.text, s.muted, s.tint]) expect(contrast(ink, surface)).toBeGreaterThanOrEqual(4.5);
    expect(contrast(COLORS.bg, s.accent), 'dark text on an accent button').toBeGreaterThanOrEqual(4.5);
    expect(contrast(s.accent, COLORS.bg), 'accent text on charcoal').toBeGreaterThanOrEqual(4.5);
    expect(contrast(s.accent, s.surface), 'accent marks and large text on a panel').toBeGreaterThanOrEqual(3);
  }
  expect(contrast(COLORS.bg, COLORS.hot)).toBeGreaterThanOrEqual(7);
  for (const stop of HEAT_STOPS) expect(contrast(stop, COLORS.bg), 'timeline dates on charcoal').toBeGreaterThanOrEqual(4.5);
});

test('the same shade is equally light in every project, so no project shouts over another', () => {
  for (const name of ['surface', 'raised', 'line', 'edge', 'muted', 'tint'] as Shade[]) {
    const l = shades.map((s) => fromHex(s[name])[0]);
    expect(Math.max(...l) - Math.min(...l), name).toBeLessThan(0.012);
  }
  const accents = shades.map((s) => fromHex(s.accent)[0]);
  expect(Math.max(...accents) - Math.min(...accents)).toBeLessThan(0.05);
});

test('project panels are clearly coloured, not grey', () => {
  for (const s of shades) {
    expect(fromHex(s.surface)[1]).toBeGreaterThan(0.055);
    expect(fromHex(s.accent)[1]).toBeGreaterThan(0.15);
  }
});

test('the heat scale only gets lighter from cold to hot, and ends in the action colour', () => {
  const l = HEAT.map((c) => fromHex(c)[0]);
  l.slice(1).forEach((v, i) => expect(v).toBeGreaterThan(l[i] - 0.001));
  expect(HEAT[0]).toBe(HEAT_STOPS[0]);
  expect(HEAT.at(-1)).toBe(COLORS.hot);
});

test('every project has its own colour', () => {
  expect(Object.keys(PROJECT_COLORS)).toEqual(getProjects().map((p) => p.slug));
  expect(new Set(Object.values(PROJECT_COLORS)).size).toBe(4);
});
