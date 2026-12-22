import type { Slug } from '@/content/types';
import { ramp, toHex, toP3, type Oklch } from './oklch';

/**
 * The site's colours, for code that can't read CSS variables (canvas, link previews, charts).
 * globals.css holds the same values; tests/unit/palette.test.ts keeps the two equal. RICH is for newer screens.
 *
 * The page is neutral charcoal. Colour comes from two places:
 *  - the heat scale, like a Grad-CAM heatmap: cold indigo to hot amber. Amber is where to look or click.
 *  - one hue per project, also worn by the skill that project shows.
 */

/** Cold to hot. Hue only goes up and lightness never drops, so it reads as "more" even without colour. */
const HEAT_LCH: Oklch[] = [
  [0.64, 0.19, 277],
  [0.66, 0.22, 347],
  [0.72, 0.19, 407],
  [0.84, 0.17, 442],
];
export const HEAT_STOPS = HEAT_LCH.map(toHex);
/** Fine steps, so the portrait shades smoothly instead of in rings. */
export const HEAT = ramp(HEAT_LCH, 49);

/** Phones and Macs with a Display P3 screen can go further: up to a third more chroma, but never so much that pink takes over. */
const richer = ([L, C, H]: Oklch): Oklch => [L, Math.min(C * 1.35, 0.25), H];

export const COLORS = {
  bg: '#141414',
  surface: '#191919',
  raised: '#242424',
  line: '#2b2b2b',
  edge: '#484848',
  text: '#f2f2f2',
  muted: '#9e9e9e',
  hot: HEAT_STOPS[3],
  ok: toHex([0.695, 0.165, 160]), // the green of Smart Agriculture
};

/**
 * One colour per project. As neighbours in a chart they stay apart for colour-blind readers, and all sit in
 * the same narrow band of lightness, so none shouts over the others.
 */
const ACCENTS: Record<Slug, Oklch> = {
  'research-connect-ai': [0.67, 0.175, 277],
  etaflow: [0.695, 0.2, 47],
  'smart-agriculture': [0.695, 0.165, 160],
  'lost-and-found': [0.66, 0.22, 347],
};

/** The other shades of a project's hue: the same lightness for every project, so panels carry equal weight. */
const SHADES = {
  surface: [0.265, 0.08],
  raised: [0.35, 0.095],
  line: [0.38, 0.075],
  edge: [0.52, 0.1],
  muted: [0.8, 0.035],
  tint: [0.88, 0.065],
};

/** Dark orange looks brown. Turned towards red, its dark shades look like rust instead. */
const DARK_HUES: Partial<Record<Slug, number>> = { etaflow: 39 };

export type ProjectShades = Record<'accent' | keyof typeof SHADES, string>;

const mapSlugs = <T>(make: (slug: Slug) => T) => Object.fromEntries((Object.keys(ACCENTS) as Slug[]).map((slug) => [slug, make(slug)])) as Record<Slug, T>;

export const PROJECT_COLORS = mapSlugs((slug) => toHex(ACCENTS[slug]));

/** The same colours for Display P3 screens. Equally light, so contrast stays as it was. */
export const RICH = {
  heat: ramp(HEAT_LCH.map(richer), HEAT.length, toP3),
  stops: HEAT_LCH.map(richer).map(toP3),
  projects: mapSlugs((slug) => toP3(richer(ACCENTS[slug]))),
};

/** A project's colour as numbers, to build shades from. */
export const projectOklch = (slug: Slug, rich: boolean): Oklch => (rich ? richer(ACCENTS[slug]) : ACCENTS[slug]);

export const PROJECT_SHADES = mapSlugs((slug) => {
  const hue = ACCENTS[slug][2];
  const shades = Object.entries(SHADES).map(([name, [l, c]]) => [name, toHex([l, c, l < 0.6 ? (DARK_HUES[slug] ?? hue) : hue])]);
  return { accent: PROJECT_COLORS[slug], ...Object.fromEntries(shades) } as ProjectShades;
});
