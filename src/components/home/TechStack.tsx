'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useMotion } from '@/components/layout/MotionProvider';
import { SectionTitle } from '@/components/layout/SectionTitle';
import { areas, sectionTitles, techStack } from '@/content/site';
import type { Area } from '@/content/types';

const BOX_HEIGHT = 416; // px, the physics box (desktop)
const WALL = 10_000; // walls far longer than any box, so nothing can slip past an end
const radiusFor = (i: number) => 38 + ((i * 37) % 19); // 38–56px

/** The skills to choose from. Languages belong to no single project, so they stay white. */
const KEY: { area: Area | null; label: string }[] = [
  ...(Object.keys(areas) as Area[]).map((area) => ({ area, label: areas[area].label })),
  { area: null, label: 'Languages' },
];
const HOP = 9; // speed at which chosen balls jump, px per frame

const WIDE = '(min-width: 768px)';
const subscribeWide = (cb: () => void) => {
  const mq = window.matchMedia(WIDE);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};
const useWide = () =>
  useSyncExternalStore(subscribeWide, () => window.matchMedia(WIDE).matches, () => false);

/**
 * Tools as balls you can push around (Matter.js, desktop + motion on, loaded lazily when in view).
 * The same <ul> is always in the DOM, so screen readers and phones get a plain list of pills.
 * Choosing a skill drains the colour from every other tool, so the groups don't depend on telling colours apart.
 */
export function TechStack() {
  const { enabled } = useMotion();
  const wide = useWide();
  const boxRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [physics, setPhysics] = useState(false);
  const [picked, setPicked] = useState<(typeof KEY)[number] | null>(null);
  const hop = useRef<((area: Area | null) => void) | null>(null);

  const pick = (choice: (typeof KEY)[number]) => {
    const next = picked === choice ? null : choice;
    setPicked(next);
    if (next) hop.current?.(next.area);
  };

  useEffect(() => {
    const box = boxRef.current;
    const items = itemRefs.current;
    if (!box || !enabled || !wide) return;

    let disposed = false;
    let frame = 0;
    let visible = false;
    let teardown: (() => void) | null = null;
    let loop: (() => void) | null = null;

    const run = () => {
      if (loop && visible && !document.hidden && !frame) frame = requestAnimationFrame(loop);
    };

    const start = async () => {
      const Matter = await import('matter-js');
      if (disposed) return;
      const { Engine, Bodies, Body, Composite } = Matter;
      let w = box.clientWidth;
      const h = BOX_HEIGHT;
      const engine = Engine.create({ gravity: { x: 0, y: 1 } });
      const wall = { isStatic: true };
      // Floor and side walls run far above the box; the ceiling sits above every spawn point,
      // so balls can only ever fall into the box.
      const floor = Bodies.rectangle(w / 2, h + 100, WALL, 200, wall);
      const left = Bodies.rectangle(-100, 0, 200, WALL, wall);
      const right = Bodies.rectangle(w + 100, 0, 200, WALL, wall);
      const ceiling = Bodies.rectangle(w / 2, -WALL / 2, WALL, 200, wall);
      Composite.add(engine.world, [floor, left, right, ceiling]);

      // Spawn in a grid just above the box: columns across the width, rows stacked upwards.
      const cols = Math.max(3, Math.floor((w - 40) / 120));
      const balls = techStack.map((_, i) => {
        const r = radiusFor(i);
        const x = 60 + (i % cols) * ((w - 120) / Math.max(1, cols - 1));
        const y = -r - 20 - Math.floor(i / cols) * 125;
        return Bodies.circle(x, y, r, { restitution: 0.6, friction: 0.05, frictionAir: 0.01 });
      });
      Composite.add(engine.world, balls);

      // Follow width changes: move the right wall and floor, and pull any ball back inside.
      const ro = new ResizeObserver(() => {
        const nw = box.clientWidth;
        if (Math.abs(nw - w) < 1) return;
        w = nw;
        Body.setPosition(right, { x: w + 100, y: 0 });
        Body.setPosition(floor, { x: w / 2, y: h + 100 });
        balls.forEach((b, i) => {
          const r = radiusFor(i);
          if (b.position.x > w - r) Body.setPosition(b, { x: Math.max(r, w - r - 1), y: Math.min(b.position.y, h - r) });
        });
        run();
      });
      ro.observe(box);
      hop.current = (area) =>
        balls.forEach((b, i) => {
          if (techStack[i].area === area) Body.setVelocity(b, { x: b.velocity.x, y: -HOP });
        });

      const pusher = Bodies.circle(-500, -500, 40, { isStatic: true });
      Composite.add(engine.world, pusher);

      let last = { x: -500, y: -500 };
      const onMove = (e: PointerEvent) => {
        const r = box.getBoundingClientRect();
        const p = { x: e.clientX - r.left, y: e.clientY - r.top };
        Body.setVelocity(pusher, { x: p.x - last.x, y: p.y - last.y });
        Body.setPosition(pusher, p);
        last = p;
      };
      const onLeave = () => {
        Body.setPosition(pusher, { x: -500, y: -500 });
        last = { x: -500, y: -500 };
      };
      box.addEventListener('pointermove', onMove);
      box.addEventListener('pointerleave', onLeave);

      loop = () => {
        frame = 0;
        Engine.update(engine, 1000 / 60);
        balls.forEach((b, i) => {
          const el = items[i];
          if (!el) return;
          const r = radiusFor(i);
          el.style.transform = `translate(${(b.position.x - r).toFixed(1)}px, ${(b.position.y - r).toFixed(1)}px) rotate(${b.angle.toFixed(3)}rad)`;
        });
        run();
      };

      teardown = () => {
        hop.current = null;
        ro.disconnect();
        box.removeEventListener('pointermove', onMove);
        box.removeEventListener('pointerleave', onLeave);
        Composite.clear(engine.world, false);
        Engine.clear(engine);
      };
      setPhysics(true);
      run();
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !loop) void start();
      run();
    });
    io.observe(box);
    document.addEventListener('visibilitychange', run);

    return () => {
      disposed = true;
      io.disconnect();
      document.removeEventListener('visibilitychange', run);
      cancelAnimationFrame(frame);
      teardown?.();
      items.forEach((el) => el?.style.removeProperty('transform'));
      setPhysics(false);
    };
  }, [enabled, wide]);

  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-title"
      data-physics={physics ? 'on' : undefined}
      className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-8">
        <SectionTitle id="tech-stack-title">{sectionTitles.techStack}</SectionTitle>
        <div data-testid="tool-colours" role="group" aria-label="Show the tools for one skill" className="flex flex-wrap gap-2">
          {KEY.map((k) => (
            <button
              key={k.label}
              type="button"
              data-project={k.area ? areas[k.area].project : undefined}
              aria-pressed={picked === k}
              onClick={() => pick(k)}
              className={`flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                picked === k ? 'bg-accent text-bg' : 'bg-raised hover:bg-edge'
              }`}
            >
              <span aria-hidden className={`h-2.5 w-2.5 rounded-full forced-color-adjust-none ${picked === k ? 'bg-bg' : 'bg-accent'}`} />
              {k.label}
            </button>
          ))}
        </div>
      </div>
      <div
        ref={boxRef}
        data-physics-box
        className={`mt-8 ${physics ? 'relative overflow-hidden rounded-2xl border border-line' : ''}`}
        style={physics ? { height: BOX_HEIGHT, touchAction: 'pan-y' } : undefined}
      >
        <ul className={physics ? 'absolute inset-0' : 'flex flex-wrap gap-2'}>
          {techStack.map((tool, i) => {
            const r = radiusFor(i);
            const dim = picked !== null && picked.area !== tool.area;
            return (
              <li
                key={tool.name}
                data-project={tool.area && !dim ? areas[tool.area].project : undefined}
                data-dim={dim || undefined}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className={
                  physics
                    ? 'ball absolute top-0 left-0 grid place-items-center rounded-full text-center text-xs leading-tight font-bold will-change-transform select-none'
                    : `rounded-full px-3.5 py-1.5 text-sm transition-colors ${dim ? 'bg-surface text-muted' : 'bg-raised text-tint'}`
                }
                style={physics ? { width: r * 2, height: r * 2 } : undefined}
              >
                {tool.name}
              </li>
            );
          })}
        </ul>
        <p role="status" className="sr-only">
          {picked && `${picked.label}: ${techStack.filter((t) => t.area === picked.area).map((t) => t.name).join(', ')}`}
        </p>
      </div>
    </section>
  );
}
