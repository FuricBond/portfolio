import Link from 'next/link';
import { RevealHeading } from '@/components/layout/RevealHeading';
import { patent, sections } from '@/content/site';

export function PatentSpotlight() {
  return (
    <section id="patent" aria-labelledby="patent-title" className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_1.5fr] md:gap-16">
        <div>
          <p className="label-mono">{sections.patent.label}</p>
          <RevealHeading id="patent-title" className="mt-3 text-5xl font-bold tracking-[-0.03em] md:text-6xl">
            {sections.patent.title}
          </RevealHeading>
        </div>
        <div className="rise glow-card rounded-2xl border border-accent/45 p-7 md:p-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-ok px-3 py-1 font-mono text-xs text-ok">
            <span aria-hidden>●</span> {patent.status}
          </span>
          <p className="mt-6 text-2xl leading-snug font-medium md:text-3xl">{patent.title}</p>
          <p className="mt-6 font-mono text-sm leading-relaxed text-muted">{patent.details}</p>
          <Link
            href="/work/lost-and-found#try-it"
            className="mt-6 inline-block border-b border-accent pb-0.5 hover:text-accent"
          >
            Try how the matching works →
          </Link>
        </div>
      </div>
    </section>
  );
}
