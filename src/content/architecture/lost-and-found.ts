import type { Diagram } from '../types';

/** Source: Lost & Found README "AI Matching Pipeline" and "Signals Explained". */
export const lostAndFoundDiagram: Diagram = {
  viewBox: [1000, 320],
  summary:
    'A photo is cropped to its main object by YOLOv8, filtered by category, radius and time, shortlisted by CLIP to 50 candidates, then re-ranked with CLIP 40%, perceptual hash 25%, ORB keypoints 20% and GPS 15% into the top 10 matches.',
  zones: [{ label: 'RE-RANK SIGNALS', x: 560, y: 140, w: 420, h: 95 }],
  nodes: [
    { id: 'photo', label: 'Photo', sub: 'up to 6 per item', x: 20, y: 50, w: 130, h: 50 },
    { id: 'yolo', label: 'YOLOv8n', sub: 'crop the object', x: 180, y: 50, w: 150, h: 50 },
    { id: 'meta', label: 'Metadata filter', sub: 'category · radius · time', x: 360, y: 50, w: 175, h: 50 },
    { id: 'clip', label: 'CLIP shortlist', sub: 'ViT-B/32 · top 50', x: 565, y: 50, w: 165, h: 50, accent: true },
    { id: 'rerank', label: 'Re-rank', sub: 'weighted score', x: 760, y: 50, w: 220, h: 50, accent: true },
    { id: 'sclip', label: 'CLIP', sub: '40%', x: 575, y: 172, w: 90, h: 44 },
    { id: 'sphash', label: 'pHash', sub: '25%', x: 675, y: 172, w: 90, h: 44 },
    { id: 'sorb', label: 'ORB', sub: '20%', x: 775, y: 172, w: 90, h: 44 },
    { id: 'sgps', label: 'GPS', sub: '15%', x: 880, y: 172, w: 90, h: 44 },
    { id: 'out', label: 'Top 10 matches', sub: 'score + breakdown', x: 760, y: 260, w: 220, h: 50, accent: true },
  ],
  edges: [
    { from: 'photo', to: 'yolo' },
    { from: 'yolo', to: 'meta' },
    { from: 'meta', to: 'clip' },
    { from: 'clip', to: 'rerank' },
    { from: 'rerank', to: 'out' },
  ],
};
