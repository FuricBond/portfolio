import type { Diagram } from '../types';

/** Source: ResearchConnect README "System architecture" (simplified). */
export const researchConnectDiagram: Diagram = {
  viewBox: [1000, 360],
  summary:
    'The browser loads Next.js and calls a FastAPI backend. FastAPI runs full-text and vector search, fuses them with Reciprocal Rank Fusion and ranks the results with explanations. Offline, ingestion and embeddings fill PostgreSQL with pgvector.',
  zones: [{ label: 'OFFLINE PIPELINE', x: 20, y: 250, w: 470, h: 100 }],
  nodes: [
    { id: 'browser', label: 'Browser', x: 20, y: 95, w: 120, h: 50 },
    { id: 'next', label: 'Next.js 15', sub: 'Vercel', x: 170, y: 95, w: 130, h: 50 },
    { id: 'api', label: 'FastAPI', sub: 'Railway', x: 330, y: 95, w: 130, h: 50 },
    { id: 'lex', label: 'Full-text search', sub: 'ts_rank_cd · GIN', x: 500, y: 30, w: 165, h: 50 },
    { id: 'vec', label: 'Vector search', sub: 'pgvector · HNSW', x: 500, y: 160, w: 165, h: 50 },
    { id: 'rrf', label: 'RRF fusion', sub: 'k = 60', x: 700, y: 95, w: 125, h: 50, accent: true },
    { id: 'rank', label: 'Ranker', sub: '+ "why this?"', x: 855, y: 95, w: 130, h: 50, accent: true },
    { id: 'risk', label: 'Venue risk · Deadlines', x: 780, y: 200, w: 205, h: 44 },
    { id: 'ingest', label: 'Ingestion', sub: 'WikiCFP · OpenAlex · Crossref', x: 40, y: 285, w: 210, h: 50 },
    { id: 'embed', label: 'Embeddings', sub: 'MiniLM · 384-d', x: 275, y: 285, w: 195, h: 50 },
    { id: 'db', label: 'PostgreSQL 16 + pgvector', sub: '58K+ papers', x: 520, y: 285, w: 230, h: 50, accent: true },
  ],
  edges: [
    { from: 'browser', to: 'next' },
    { from: 'next', to: 'api' },
    { from: 'api', to: 'lex' },
    { from: 'api', to: 'vec' },
    { from: 'lex', to: 'rrf' },
    { from: 'vec', to: 'rrf' },
    { from: 'rrf', to: 'rank' },
    { from: 'rank', to: 'risk' },
    { from: 'ingest', to: 'embed' },
    { from: 'embed', to: 'db' },
    { from: 'db', to: 'vec' },
  ],
};
