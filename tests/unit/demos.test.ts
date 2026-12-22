import { expect, test } from 'vitest';
import { foundItems, fusionQueries, papers } from '@/content/demos';
import { CUT_OFF, rankMatches } from '@/lib/match-score';
import { fuse } from '@/lib/rrf';

test('the sample shows why one signal is not enough: CLIP alone picks a different item', () => {
  const byClip = [...foundItems].sort((a, b) => b.signals.clip - a.signals.clip)[0];
  const ranked = rankMatches(foundItems);
  expect(ranked[0].id).not.toBe(byClip.id);
  expect(ranked[0].total).toBeGreaterThanOrEqual(CUT_OFF);
  ranked.slice(1).forEach((r) => expect(r.total).toBeLessThan(CUT_OFF));
});

test('every query lists real sample papers, and a paper found by both searches wins', () => {
  expect(fusionQueries).toHaveLength(3);
  for (const q of fusionQueries) {
    [...q.keyword, ...q.meaning].forEach((id) => expect(papers[id], id).toBeTruthy());
    const [top] = fuse({ keyword: q.keyword, meaning: q.meaning });
    expect(Object.keys(top.ranks).sort()).toEqual(['keyword', 'meaning']);
  }
});
