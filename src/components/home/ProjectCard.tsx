import Link from 'next/link';
import { ViewTransition } from 'react';
import { Screenshot } from '@/components/shared/Screenshot';
import type { Project } from '@/content/types';

export function ProjectCard({ project }: { project: Project }) {
  const p = project;
  return (
    <article data-project={p.slug} className="flex flex-col overflow-hidden rounded-2xl bg-surface">
      {/* Shares its name with the case-study hero, so the picture morphs between pages. */}
      <ViewTransition name={`shot-${p.slug}`} share="morph" default="none">
        <Screenshot image={p.heroImage} sizes="(min-width: 768px) 46vw, 85vw" />
      </ViewTransition>
      <div className="@container flex flex-1 flex-col p-5 md:p-6">
        <div className="flex flex-col gap-1 @sm:flex-row @sm:items-baseline @sm:justify-between @sm:gap-4">
          <h3 className="text-2xl font-bold tracking-[-0.03em]">{p.title}</h3>
          <p className="flex items-center gap-2 text-sm font-medium text-tint">
            <span aria-hidden className="h-2 w-2 rounded-full bg-accent" />
            {p.metricChip}
          </p>
        </div>
        <p className="mt-2 leading-relaxed text-muted">{p.cardDescription}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-5 text-sm">
          <Link href={`/work/${p.slug}`} className="rounded-full bg-accent px-4 py-2 font-bold text-bg transition-colors hover:bg-tint">
            Case study
          </Link>
          {p.liveUrl && (
            <a href={p.liveUrl} target="_blank" rel="noopener" className="text-tint underline-offset-4 hover:text-text hover:underline">
              Live site
            </a>
          )}
          <a href={p.codeUrl} target="_blank" rel="noopener" className="text-tint underline-offset-4 hover:text-text hover:underline">
            Code
          </a>
          <p className="order-first w-full text-muted @md:order-none @md:ml-auto @md:w-auto">{p.stackChips.slice(0, 3).join(', ')}</p>
        </div>
      </div>
    </article>
  );
}
