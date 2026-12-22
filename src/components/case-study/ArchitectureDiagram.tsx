'use client';

import { useEffect, useRef, useState } from 'react';
import { diagrams } from '@/content/architecture';
import type { Slug } from '@/content/types';
import { edgePath } from '@/lib/diagram';

/**
 * A project's architecture as an inline SVG. Boxes fade in one by one when scrolled into view, and dashes
 * flow along the arrows (CSS; both stop when motion is off). Scrolls sideways on phones, never the page.
 */
export function ArchitectureDiagram({ slug }: { slug: Slug }) {
  const ref = useRef<SVGSVGElement>(null);
  const boxRef = useRef<HTMLDivElement>(null);
  const [scrolls, setScrolls] = useState(false);
  const d = diagrams[slug];

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        svg.classList.add('in');
        io.disconnect();
      },
      { threshold: 0.25 },
    );
    io.observe(svg);
    return () => io.disconnect();
  }, []);

  // Where the diagram is wider than its box (phones), keyboard users need to focus the box to scroll it.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const ro = new ResizeObserver(() => setScrolls(box.scrollWidth > box.clientWidth + 1));
    ro.observe(box);
    return () => ro.disconnect();
  }, []);

  if (!d) return null;
  const byId = new Map(d.nodes.map((n) => [n.id, n]));
  const [w, h] = d.viewBox;

  return (
    <div
      ref={boxRef}
      {...(scrolls && { tabIndex: 0, role: 'group', 'aria-label': 'Architecture diagram, scrolls sideways' })}
      className="-mx-5 my-10 overflow-x-auto px-5 md:mx-0 md:px-0"
    >
      <svg
        ref={ref}
        role="img"
        aria-label={d.summary}
        viewBox={`0 0 ${w} ${h}`}
        className="dia block w-full min-w-[720px]"
      >
        <defs>
          <marker id={`ah-${slug}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="var(--accent)" />
          </marker>
        </defs>
        {d.zones?.map((z) => (
          <g key={z.label}>
            <rect className="zone" x={z.x} y={z.y} width={z.w} height={z.h} rx={10} />
            <text className="sm" x={z.x + 14} y={z.y + 18}>
              {z.label}
            </text>
          </g>
        ))}
        {d.edges.map((e) => (
          <path
            key={`${e.from}-${e.to}`}
            className="ln"
            d={edgePath(byId.get(e.from)!, byId.get(e.to)!)}
            markerEnd={`url(#ah-${slug})`}
          />
        ))}
        {d.nodes.map((n, i) => (
          <g key={n.id} className="node" style={{ transitionDelay: `${i * 70}ms` }}>
            <rect className={n.accent ? 'bx ac' : 'bx'} x={n.x} y={n.y} width={n.w} height={n.h} rx={8} />
            <text x={n.x + n.w / 2} y={n.y + (n.sub ? n.h / 2 - 2 : n.h / 2 + 5)} textAnchor="middle">
              {n.label}
            </text>
            {n.sub && (
              <text className="sm" x={n.x + n.w / 2} y={n.y + n.h / 2 + 14} textAnchor="middle">
                {n.sub}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}
