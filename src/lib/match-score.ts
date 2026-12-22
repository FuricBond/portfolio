/**
 * Lost & Found's match score, ported from app/services/matching.py in the project's repo:
 * the same weights, the same straight-line location score and the same default cut-off.
 */
export const WEIGHTS = { clip: 0.4, phash: 0.25, orb: 0.2, location: 0.15 } as const;
export const RADIUS_KM = 50;
export const CUT_OFF = 0.7;

export type SignalKey = keyof typeof WEIGHTS;
export type Signals = { clip: number; phash: number; orb: number; distanceKm: number };
export type MatchScore = { total: number; parts: Record<SignalKey, number> };

export function locationScore(distanceKm: number): number {
  return distanceKm >= RADIUS_KM ? 0 : 1 - distanceKm / RADIUS_KM;
}

export function matchScore(s: Signals): MatchScore {
  const parts = {
    clip: WEIGHTS.clip * s.clip,
    phash: WEIGHTS.phash * s.phash,
    orb: WEIGHTS.orb * s.orb,
    location: WEIGHTS.location * locationScore(s.distanceKm),
  };
  return { total: parts.clip + parts.phash + parts.orb + parts.location, parts };
}

export function rankMatches<T extends { signals: Signals }>(items: readonly T[]): (T & MatchScore)[] {
  return items.map((item) => ({ ...item, ...matchScore(item.signals) })).sort((a, b) => b.total - a.total);
}
