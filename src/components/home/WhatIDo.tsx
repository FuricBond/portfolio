'use client';

import { useRef, useState } from 'react';
import { SectionTitle } from '@/components/layout/SectionTitle';
import { areas, sectionTitles, whatIDo } from '@/content/site';
import { DotWave } from './DotWave';

export function WhatIDo() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number) => {
    const n = (i + whatIDo.length) % whatIDo.length;
    setActive(n);
    tabs.current[n]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: whatIDo.length - 1,
    };
    if (e.key in keys) {
      e.preventDefault();
      select(keys[e.key]);
    }
  };

  const tab = whatIDo[active];

  return (
    <section id="about" data-project={areas[tab.id].project} aria-labelledby="about-title" className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20">
      <SectionTitle id="about-title">{sectionTitles.about}</SectionTitle>
      <div role="tablist" aria-label="What I do" className="mt-8 inline-flex gap-1 rounded-full bg-surface p-1 transition-colors" onKeyDown={onKeyDown}>
        {whatIDo.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={i === active}
            aria-controls="whatido-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`rounded-full px-4 py-2 text-sm transition-colors ${
              i === active ? 'bg-accent font-bold text-bg' : 'font-medium text-muted hover:text-text'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="mt-8 grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <DotWave tab={tab.id} />
        <div id="whatido-panel" role="tabpanel" aria-labelledby={`tab-${tab.id}`} tabIndex={0}>
          <h3 className="text-3xl font-bold tracking-[-0.03em] md:text-4xl">{tab.heading}</h3>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{tab.body}</p>
        </div>
      </div>
    </section>
  );
}
