import { expect, test } from 'vitest';
import { RRF_K, fuse } from '@/lib/rrf';

test('k is 60, as in the project', () => expect(RRF_K).toBe(60));

test('a paper in both lists scores the sum of 1 / (60 + rank)', () => {
  const [top] = fuse({ keyword: ['a', 'b'], meaning: ['b', 'c'] });
  expect(top.id).toBe('b');
  expect(top.ranks).toEqual({ keyword: 2, meaning: 1 });
  expect(top.score).toBeCloseTo(1 / 62 + 1 / 61, 10);
});

test('ties are broken by id, so the order never changes between runs', () => {
  expect(fuse({ keyword: ['z'], meaning: ['a'] }).map((r) => r.id)).toEqual(['a', 'z']);
});

test('one list alone keeps its own order, and no lists give no results', () => {
  expect(fuse({ keyword: ['c', 'a', 'b'] }).map((r) => r.id)).toEqual(['c', 'a', 'b']);
  expect(fuse({})).toEqual([]);
});
