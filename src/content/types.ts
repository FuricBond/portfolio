import type { Glyph } from '@/lib/glyphs';

export type Slug = 'research-connect-ai' | 'etaflow' | 'smart-agriculture' | 'lost-and-found';

/** A kind of work. */
export type Area = 'ml' | 'mlops' | 'fullstack';

/** What to draw where there is no screenshot: a dot picture, a short flow, weighted bars or one big figure. */
export type Art =
  | { kind: 'glyph'; glyph: Glyph }
  | { kind: 'flow'; steps: string[][] }
  | { kind: 'bars'; rows: { label: string; percent: number }[] }
  | { kind: 'figure'; value: string; label: string };

/** A screenshot in a browser frame, or artwork while there is no screenshot. `alt` describes whichever is shown. */
export type ProjectImage =
  | { src: string; alt: string; urlBar: string }
  | { src: null; alt: string; art: Art };

/** A display-ready metric, e.g. `{ value: '58K+', label: 'papers indexed' }`. */
export type Metric = { value: string; label: string };

/** A number that counts up, e.g. 94.59 with 2 decimals and suffix '%'. */
export type CountStat = { end: number; decimals: number; suffix: string; label: string };

export type DiagramNode = {
  id: string;
  label: string;
  sub?: string;
  x: number;
  y: number;
  w: number;
  h: number;
  accent?: boolean;
};

export type Diagram = {
  viewBox: [number, number];
  /** One-sentence description of the flow, read by screen readers. */
  summary: string;
  nodes: DiagramNode[];
  edges: { from: string; to: string }[];
  zones?: { label: string; x: number; y: number; w: number; h: number }[];
};

export type Project = {
  slug: Slug;
  title: string;
  pitch: string;
  cardDescription: string;
  metricChip: string;
  stackChips: string[];
  liveUrl: string | null;
  codeUrl: string;
  role: string;
  timeline: string;
  stackLine: string;
  hostedOrTeam: string;
  myPart: string | null;
  numbers: Metric[];
  heroImage: ProjectImage;
  highlightImages: ProjectImage[];
};
