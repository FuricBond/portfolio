import Link from 'next/link';
import { ViewTransition } from 'react';
import { MagneticButton } from '@/components/layout/MagneticButton';
import { BrowserFrame } from '@/components/shared/BrowserFrame';
import { Screenshot } from '@/components/shared/Screenshot';
import type { Project } from '@/content/types';

export function CaseHeader({ project: p }: { project: Project }) {
  const meta = [
    { k: 'Role', v: p.role },
    { k: 'Timeline', v: p.timeline },
    { k: 'Stack', v: p.stackLine },
    { k: p.myPart ? 'Team' : 'Hosted on', v: p.hostedOrTeam },
  ];
  return (
    <header className="mx-auto max-w-6xl px-5 pt-10 md:px-10 md:pt-16">
      <Link href="/#work" className="font-mono text-sm text-muted hover:text-text">
        ← All work
      </Link>
      <p className="label-mono mt-10">case_study / 0{p.index}</p>
      <h1 className="mt-3 text-[clamp(2.1rem,10.5vw,2.75rem)] leading-[0.95] font-bold tracking-[-0.03em] md:text-[clamp(2.75rem,7vw,6rem)]">{p.title}</h1>
      <p className="mt-5 max-w-3xl text-lg leading-relaxed text-muted md:text-xl">{p.pitch}</p>

      <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-6 md:grid-cols-4">
        {meta.map((m) => (
          <div key={m.k}>
            <dt className="font-mono text-[11px] tracking-[0.08em] text-muted uppercase">{m.k}</dt>
            <dd className="mt-1.5 text-sm leading-snug">{m.v}</dd>
          </div>
        ))}
      </dl>

      {p.myPart && (
        <aside className="mt-8 rounded-xl border border-accent/40 bg-accent/5 p-5">
          <p className="font-mono text-xs text-accent">My part</p>
          <p className="mt-2 leading-relaxed">{p.myPart}</p>
        </aside>
      )}

      <div className="mt-8 flex flex-wrap gap-3">
        {p.liveUrl && (
          <MagneticButton href={p.liveUrl} target="_blank">
            Live demo ↗
          </MagneticButton>
        )}
        <MagneticButton href={p.codeUrl} variant="outline" target="_blank">
          GitHub ↗
        </MagneticButton>
      </div>

      <BrowserFrame urlBar={p.heroImage.urlBar} plain={p.heroImage.src === null} className="mt-12 shadow-[0_30px_80px_rgba(0,0,0,.5),0_0_80px_rgba(160,123,255,.1)]">
        <ViewTransition name={`shot-${p.slug}`} share="morph" default="none">
          <Screenshot image={p.heroImage} title={p.title} sizes="(min-width: 1152px) 1072px, 100vw" priority />
        </ViewTransition>
      </BrowserFrame>
    </header>
  );
}
