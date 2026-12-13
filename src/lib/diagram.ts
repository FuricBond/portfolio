import type { Diagram, DiagramNode } from '@/content/types';

/**
 * SVG path for an arrow from box a to box b:
 * - b fully to the right → cubic from a's right-middle to b's left-middle, controls at the x-midpoint
 * - b below / above      → straight from a's bottom / top middle to b's top / bottom middle
 * - otherwise            → straight between centres
 */
export function edgePath(a: DiagramNode, b: DiagramNode): string {
  if (b.x >= a.x + a.w) {
    const x1 = a.x + a.w;
    const y1 = a.y + a.h / 2;
    const x2 = b.x;
    const y2 = b.y + b.h / 2;
    const mx = (x1 + x2) / 2;
    return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
  }
  if (b.y >= a.y + a.h) return `M${a.x + a.w / 2},${a.y + a.h} L${b.x + b.w / 2},${b.y}`;
  if (b.y + b.h <= a.y) return `M${a.x + a.w / 2},${a.y} L${b.x + b.w / 2},${b.y + b.h}`;
  return `M${a.x + a.w / 2},${a.y + a.h / 2} L${b.x + b.w / 2},${b.y + b.h / 2}`;
}

/** Problems a diagram would render badly with: dangling edges and nodes outside the view box. */
export function validateDiagram(d: Diagram): string[] {
  const errors: string[] = [];
  const ids = new Set(d.nodes.map((n) => n.id));
  for (const e of d.edges) {
    if (!ids.has(e.from)) errors.push(`edge from unknown node "${e.from}"`);
    if (!ids.has(e.to)) errors.push(`edge to unknown node "${e.to}"`);
  }
  const [w, h] = d.viewBox;
  for (const n of d.nodes) {
    if (n.x < 0 || n.y < 0 || n.x + n.w > w || n.y + n.h > h) errors.push(`node "${n.id}" is outside the view box`);
  }
  return errors;
}
