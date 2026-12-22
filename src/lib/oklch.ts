/**
 * OKLCH colour maths. OKLCH describes a colour the way eyes see it (lightness, chroma, hue), so two colours
 * with the same lightness really look equally light. Formulas: Björn Ottosson, https://bottosson.github.io/posts/oklab/.
 */
export type Oklch = [lightness: number, chroma: number, hue: number];

const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const toGamma = (c: number) => (c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055);

function linearRgb([L, C, H]: Oklch): number[] {
  const a = C * Math.cos((H * Math.PI) / 180);
  const b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

/** Whether an ordinary (sRGB) screen can show this colour. */
export const inGamut = (c: Oklch) => linearRgb(c).every((v) => v >= -0.0005 && v <= 1.0005);

/** To hex. A colour too strong for the screen loses chroma until it fits; its lightness and hue stay. */
export function toHex(color: Oklch): string {
  const [L, C, H] = color;
  let chroma = C;
  if (!inGamut(color)) {
    let low = 0;
    let high = C;
    for (let i = 0; i < 20; i++) {
      chroma = (low + high) / 2;
      if (inGamut([L, chroma, H])) low = chroma;
      else high = chroma;
    }
    chroma = low;
  }
  return `#${linearRgb([L, chroma, H])
    .map((v) => Math.round(255 * toGamma(Math.min(1, Math.max(0, v)))).toString(16).padStart(2, '0'))
    .join('')}`;
}

export function fromHex(hex: string): Oklch {
  const [r, g, b] = [1, 3, 5].map((i) => toLinear(parseInt(hex.slice(i, i + 2), 16) / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    Math.hypot(A, B),
    ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360,
  ];
}

const between = (a: Oklch, b: Oklch, t: number) => a.map((v, i) => v + (b[i] - v) * t) as Oklch;

/** `n` evenly spaced colours through the stops. Hue runs straight from stop to stop; write 407 for "47, going up". */
export function ramp(stops: Oklch[], n: number): string[] {
  return Array.from({ length: n }, (_, i) => {
    const x = (i / (n - 1)) * (stops.length - 1);
    const k = Math.min(stops.length - 2, Math.floor(x));
    return toHex(between(stops[k], stops[k + 1], x - k));
  });
}

/** A colour part of the way from one to another, along the shorter way round the hue circle. */
export function mix(from: string, to: string, t: number): string {
  const a = fromHex(from);
  const b = fromHex(to);
  const turn = ((b[2] - a[2] + 540) % 360) - 180;
  return toHex(between(a, [b[0], b[1], a[2] + turn], t));
}
