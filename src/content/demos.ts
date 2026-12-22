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

export type FusionQuery = { id: string; text: string; keyword: string[]; meaning: string[] };

export const papers: Record<string, string> = {
  'eta-1': 'Food delivery time prediction with tree ensembles',
  'eta-2': 'A survey of food delivery platforms',
  'eta-3': 'Predicting demand for city food stalls',
  'eta-4': 'Delivery time windows in online grocery',
  'eta-5': 'Estimating courier arrival from order data',
  'eta-6': 'Travel-time models for last-mile logistics',
  'eta-7': 'Learning how long kitchens take to prepare orders',
  'jrn-1': 'Spotting fake journals from their websites',
  'jrn-2': 'Fake reviews in academic journals',
  'jrn-3': 'How journals spot image manipulation',
  'jrn-4': 'A checklist for spotting fake conferences',
  'jrn-5': 'Warning signs of predatory publishers',
  'jrn-6': 'Do open-access fees predict venue quality?',
  'jrn-7': 'Venue trust scores from citation patterns',
  'crop-1': 'Explaining plant disease predictions with heatmaps',
  'crop-2': 'A plant disease image dataset',
  'crop-3': 'Why explain? Trust in medical image models',
  'crop-4': 'Plant disease spread in humid regions',
  'crop-5': 'What a leaf classifier looks at',
  'crop-6': 'Visual evidence for crop diagnosis models',
  'crop-7': 'Lightweight networks for crop health checks',
};

export const fusionQueries: FusionQuery[] = [
  {
    id: 'eta',
    text: 'food delivery time prediction',
    keyword: ['eta-2', 'eta-1', 'eta-4', 'eta-3'],
    meaning: ['eta-5', 'eta-1', 'eta-6', 'eta-7'],
  },
  {
    id: 'journals',
    text: 'how to spot fake journals',
    keyword: ['jrn-3', 'jrn-2', 'jrn-1', 'jrn-4'],
    meaning: ['jrn-5', 'jrn-1', 'jrn-7', 'jrn-6'],
  },
  {
    id: 'crops',
    text: 'explain plant disease predictions',
    keyword: ['crop-2', 'crop-1', 'crop-4', 'crop-3'],
    meaning: ['crop-6', 'crop-5', 'crop-1', 'crop-7'],
  },
];
