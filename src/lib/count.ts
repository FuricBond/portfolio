export const easeOutCubic = (t: number): number => 1 - Math.pow(1 - t, 3);

export const formatCount = (value: number, decimals: number): string => value.toFixed(decimals);

/**
 * Parse a display metric into something CountUp can animate, e.g. "94.59%" → 94.59 / 2 / "%".
 * Only a single leading number counts: "MAE 6.14 min" and "2 → 1" return null (they fade in instead).
 */
export function parseMetric(value: string): { end: number; decimals: number; suffix: string } | null {
  const m = /^(\d+(?:\.\d+)?)(.*)$/.exec(value);
  if (!m || /\d/.test(m[2])) return null;
  const decimals = m[1].includes('.') ? m[1].split('.')[1].length : 0;
  return { end: Number(m[1]), decimals, suffix: m[2] };
}
