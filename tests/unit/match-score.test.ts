import { expect, test } from 'vitest';
import { CUT_OFF, WEIGHTS, locationScore, matchScore, rankMatches } from '@/lib/match-score';

test("weights are the project's own and add up to 1", () => {
  expect(WEIGHTS).toEqual({ clip: 0.4, phash: 0.25, orb: 0.2, location: 0.15 });
  expect(Object.values(WEIGHTS).reduce((a, b) => a + b, 0)).toBeCloseTo(1);
  expect(CUT_OFF).toBe(0.7);
});

test('location falls in a straight line and reaches 0 at 50 km', () => {
  expect(locationScore(0)).toBe(1);
  expect(locationScore(25)).toBeCloseTo(0.5);
  expect(locationScore(50)).toBe(0);
  expect(locationScore(80)).toBe(0);
});

test('the score is the weighted sum of its four parts', () => {
  const s = matchScore({ clip: 0.8, phash: 0.6, orb: 0.5, distanceKm: 10 });
  expect(s.parts).toEqual({
    clip: expect.closeTo(0.32),
    phash: expect.closeTo(0.15),
    orb: expect.closeTo(0.1),
    location: expect.closeTo(0.12),
  });
  expect(s.total).toBeCloseTo(0.69);
});

test('ranking sorts by total, best first, without touching the input', () => {
  const items = [
    { id: 'low', signals: { clip: 0.5, phash: 0.5, orb: 0.1, distanceKm: 40 } },
    { id: 'high', signals: { clip: 0.9, phash: 0.8, orb: 0.6, distanceKm: 1 } },
  ];
  expect(rankMatches(items).map((r) => r.id)).toEqual(['high', 'low']);
  expect(items.map((i) => i.id)).toEqual(['low', 'high']);
});
