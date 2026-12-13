import { test, expect } from 'vitest';
import { diagrams } from '@/content/architecture';
import type { Diagram, DiagramNode } from '@/content/types';
import { edgePath, validateDiagram } from '@/lib/diagram';

const box = (id: string, x: number, y: number, w = 100, h = 50): DiagramNode => ({ id, label: id, x, y, w, h });

test('all four project diagrams are valid', () => {
  expect(Object.keys(diagrams).sort()).toEqual(['etaflow', 'lost-and-found', 'research-connect-ai', 'smart-agriculture']);
  for (const [slug, d] of Object.entries(diagrams)) expect(validateDiagram(d), slug).toEqual([]);
});

test('every diagram has a spoken summary', () => {
  for (const d of Object.values(diagrams)) expect(d.summary.length).toBeGreaterThan(40);
});

test('left-to-right edges are cubic curves from right-middle to left-middle', () => {
  const a = box('a', 10, 20);
  const b = box('b', 300, 120);
  expect(edgePath(a, b)).toBe('M110,45 C205,45 205,145 300,145');
});

test('edges to a box below run straight from bottom-middle to top-middle', () => {
  expect(edgePath(box('a', 0, 0), box('b', 20, 200))).toBe('M50,50 L70,200');
});

test('edges to a box above run straight from top-middle to bottom-middle', () => {
  expect(edgePath(box('a', 0, 200), box('b', 20, 0))).toBe('M50,200 L70,50');
});

test('validateDiagram reports edges to unknown nodes and nodes outside the view box', () => {
  const d: Diagram = {
    viewBox: [500, 300],
    summary: 'x'.repeat(50),
    nodes: [box('a', 0, 0), box('far', 480, 0)],
    edges: [{ from: 'a', to: 'missing' }],
  };
  const errors = validateDiagram(d);
  expect(errors).toHaveLength(2);
  expect(errors.join(' ')).toContain('missing');
  expect(errors.join(' ')).toContain('far');
});
