import type { Signals } from '@/lib/match-score';

/** Made-up sample data for the two in-page demos. The maths behind them is the projects' own (src/lib). */

export type FoundItem = { id: string; name: string; note: string; signals: Signals };

export const lostReport = 'Lost: a black backpack, last seen at the college library.';

/** Chosen so the most alike photo (highest CLIP) is not the right item. */
export const foundItems: FoundItem[] = [
  { id: 'black', name: 'Black backpack', note: 'Handed in near the library', signals: { clip: 0.86, phash: 0.64, orb: 0.46, distanceKm: 2 } },
  { id: 'grey', name: 'Dark grey backpack', note: 'Found across the city', signals: { clip: 0.91, phash: 0.57, orb: 0.14, distanceKm: 38 } },
  { id: 'laptop', name: 'Black laptop bag', note: 'Found at a bus stop', signals: { clip: 0.79, phash: 0.55, orb: 0.12, distanceKm: 4 } },
  { id: 'duffel', name: 'Navy duffel bag', note: 'Found at a gym', signals: { clip: 0.74, phash: 0.52, orb: 0.08, distanceKm: 12 } },
];
