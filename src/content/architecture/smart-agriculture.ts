import type { Diagram } from '../types';

/** Source: Smart Agriculture README "System Architecture" and "Data Flow". */
export const smartAgricultureDiagram: Diagram = {
  viewBox: [1000, 300],
  summary:
    'The React dashboard calls a FastAPI server, which routes each request to the disease engine (EfficientNet with Grad-CAM), the crop engine (a voting ensemble) or the yield engine (XGBoost). Gemini turns the predictions into advice, returned to the dashboard as one JSON response.',
  nodes: [
    { id: 'dash', label: 'React dashboard', sub: 'images · soil · area', x: 20, y: 125, w: 160, h: 50 },
    { id: 'api', label: 'FastAPI', sub: 'validate · route', x: 215, y: 125, w: 150, h: 50, accent: true },
    { id: 'disease', label: 'Disease engine', sub: 'EfficientNet-B0 + Grad-CAM', x: 405, y: 30, w: 210, h: 50 },
    { id: 'crop', label: 'Crop engine', sub: 'RF + XGBoost + LightGBM', x: 405, y: 125, w: 210, h: 50 },
    { id: 'yield', label: 'Yield engine', sub: 'XGBoost regressor', x: 405, y: 220, w: 210, h: 50 },
    { id: 'gemini', label: 'Gemini', sub: 'advisory + chat', x: 655, y: 125, w: 145, h: 50, accent: true },
    { id: 'resp', label: 'JSON response', sub: 'heatmaps · top-3 · risks', x: 835, y: 125, w: 155, h: 50 },
  ],
  edges: [
    { from: 'dash', to: 'api' },
    { from: 'api', to: 'disease' },
    { from: 'api', to: 'crop' },
    { from: 'api', to: 'yield' },
    { from: 'disease', to: 'gemini' },
    { from: 'crop', to: 'gemini' },
    { from: 'yield', to: 'gemini' },
    { from: 'gemini', to: 'resp' },
  ],
};
