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
  // The panel stops behind the picture, so the picture bridges it and the page below.
  return (
    <header className="bg-surface pt-10 md:pt-16">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <Link href="/#work" className="text-sm text-muted hover:text-text">
          ← All work
        </Link>
        <h1 className="mt-10 text-[clamp(2.1rem,10.5vw,2.75rem)] leading-[0.95] font-bold tracking-[-0.04em] md:text-[clamp(2.75rem,7vw,6rem)]">{p.title}</h1>
        <p className="mt-5 max-w-3xl text-balance text-lg leading-relaxed text-muted md:text-xl">{p.pitch}</p>

        <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-6 md:grid-cols-4">
          {meta.map((m) => (
            <div key={m.k}>
              <dt className="text-sm text-muted">{m.k}</dt>
              <dd className="mt-1 leading-snug">{m.v}</dd>
            </div>
          ))}
        </dl>

        {p.myPart && (
          <aside className="mt-8 max-w-4xl border-t border-line pt-6">
            <p className="text-sm text-muted">My part</p>
            <p className="mt-1 leading-relaxed">{p.myPart}</p>
          </aside>
        )}

        <div className="mt-8 flex flex-wrap gap-3">
          {p.liveUrl && (
            <MagneticButton href={p.liveUrl} variant="accent" target="_blank">
              Live demo
            </MagneticButton>
          )}
          <MagneticButton href={p.codeUrl} variant="quiet" target="_blank">
            GitHub
          </MagneticButton>
        </div>
      </div>

      <div className="mt-12 bg-linear-to-b from-transparent from-50% to-bg to-50%">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <BrowserFrame image={p.heroImage} className="relative">
            <ViewTransition name={`shot-${p.slug}`} share="morph" default="none">
              <Screenshot image={p.heroImage} sizes="(min-width: 1280px) 1200px, 100vw" priority />
            </ViewTransition>
          </BrowserFrame>
        </div>
      </div>
    </header>
  );
}
