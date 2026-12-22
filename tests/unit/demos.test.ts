import { expect, test } from 'vitest';
import { foundItems } from '@/content/demos';
import { CUT_OFF, rankMatches } from '@/lib/match-score';

test('the sample shows why one signal is not enough: CLIP alone picks a different item', () => {
  const byClip = [...foundItems].sort((a, b) => b.signals.clip - a.signals.clip)[0];
  const ranked = rankMatches(foundItems);
  expect(ranked[0].id).not.toBe(byClip.id);
  expect(ranked[0].total).toBeGreaterThanOrEqual(CUT_OFF);
  ranked.slice(1).forEach((r) => expect(r.total).toBeLessThan(CUT_OFF));
});
