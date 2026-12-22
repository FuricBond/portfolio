import Link from 'next/link';
import { ViewTransition } from 'react';
import { BrowserFrame } from '@/components/shared/BrowserFrame';
import { Screenshot } from '@/components/shared/Screenshot';
import type { Project } from '@/content/types';

export function ProjectCard({ project }: { project: Project }) {
  const p = project;
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <BrowserFrame urlBar={p.heroImage.urlBar} plain={p.heroImage.src === null} className="rounded-none border-0 border-b">
        <div className="overflow-hidden">
          <div className="transition-transform duration-500 ease-out group-hover:scale-[1.04]">
            {/* Shares its name with the case-study hero, so the screenshot morphs between pages. */}
            <ViewTransition name={`shot-${p.slug}`} share="morph" default="none">
              <Screenshot image={p.heroImage} title={p.title} sizes="(min-width: 768px) 46vw, 85vw" />
            </ViewTransition>
          </div>
        </div>
      </BrowserFrame>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-2xl font-bold tracking-[-0.02em]">{p.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm md:line-clamp-2 leading-relaxed text-muted">{p.cardDescription}</p>
        <ul className="mt-4 flex flex-wrap gap-2 font-mono text-[11px]" aria-label="Highlights and stack">
          <li className="rounded-full border border-accent px-2.5 py-1 text-accent">{p.metricChip}</li>
          {p.stackChips.map((c) => (
            <li key={c} className="rounded-full border border-line px-2.5 py-1">
              {c}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap gap-5 pt-4 text-sm">
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noopener" className="border-b border-accent pb-0.5 hover:text-accent">
              Live ↗
            </a>
          )}
          <a href={p.codeUrl} target="_blank" rel="noopener" className="border-b border-accent pb-0.5 hover:text-accent">
            Code ↗
          </a>
          <Link href={`/work/${p.slug}`} className="border-b border-accent pb-0.5 hover:text-accent">
            Case study →
          </Link>
        </div>
      </div>
    </article>
  );
}
