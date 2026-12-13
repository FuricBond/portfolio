import type { Diagram, Slug } from '../types';
import { etaflowDiagram } from './etaflow';
import { lostAndFoundDiagram } from './lost-and-found';
import { researchConnectDiagram } from './research-connect-ai';
import { smartAgricultureDiagram } from './smart-agriculture';

export const diagrams: Record<Slug, Diagram> = {
  'research-connect-ai': researchConnectDiagram,
  etaflow: etaflowDiagram,
  'smart-agriculture': smartAgricultureDiagram,
  'lost-and-found': lostAndFoundDiagram,
};
