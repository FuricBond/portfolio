/**
 * Reciprocal Rank Fusion, ported from backend/app/search/rrf.py in ResearchConnect AI:
 * score(d) = Σ 1 / (60 + rank), ties broken by id so the order is always the same.
 */
export const RRF_K = 60;

export type Channel = 'keyword' | 'meaning';
export type Fused = { id: string; score: number; ranks: Partial<Record<Channel, number>> };

export function fuse(lists: Partial<Record<Channel, readonly string[]>>, k = RRF_K): Fused[] {
  const byId = new Map<string, Fused>();
  for (const channel of ['keyword', 'meaning'] as const) {
    lists[channel]?.forEach((id, i) => {
      const entry = byId.get(id) ?? { id, score: 0, ranks: {} };
      entry.score += 1 / (k + i + 1);
      entry.ranks[channel] = i + 1;
      byId.set(id, entry);
    });
  }
  return [...byId.values()].sort((a, b) => b.score - a.score || (a.id < b.id ? -1 : 1));
}
