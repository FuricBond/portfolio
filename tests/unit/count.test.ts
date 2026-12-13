import { test, expect } from 'vitest';
import { easeOutCubic, formatCount, parseMetric } from '@/lib/count';

test('easeOutCubic starts at 0, ends at 1 and front-loads progress', () => {
  expect(easeOutCubic(0)).toBe(0);
  expect(easeOutCubic(1)).toBe(1);
  expect(easeOutCubic(0.5)).toBeCloseTo(0.875);
});

test('formatCount keeps the requested decimals', () => {
  expect(formatCount(94.59, 2)).toBe('94.59');
  expect(formatCount(57.6, 0)).toBe('58');
});

test('parseMetric reads a leading number and keeps the rest as suffix', () => {
  expect(parseMetric('58K+')).toEqual({ end: 58, decimals: 0, suffix: 'K+' });
  expect(parseMetric('94.59%')).toEqual({ end: 94.59, decimals: 2, suffix: '%' });
  expect(parseMetric('6.14 min')).toEqual({ end: 6.14, decimals: 2, suffix: ' min' });
});

test('parseMetric refuses values that are not a single leading number', () => {
  expect(parseMetric('MAE 6.14 min')).toBeNull();
  expect(parseMetric('2 → 1')).toBeNull();
});
