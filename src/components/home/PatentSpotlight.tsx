import { MagneticButton } from '@/components/layout/MagneticButton';
import { SectionTitle } from '@/components/layout/SectionTitle';
import { patent, sectionTitles } from '@/content/site';

export function PatentSpotlight() {
  return (
    <section id="patent" data-project="lost-and-found" aria-labelledby="patent-title" className="my-10 bg-surface md:my-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 md:grid-cols-[1fr_1.4fr] md:gap-16 md:px-10 md:py-28">
        <SectionTitle id="patent-title">{sectionTitles.patent}</SectionTitle>
        <div>
          <p className="text-2xl leading-snug font-medium tracking-[-0.02em] text-balance md:text-3xl">{patent.title}</p>
          <dl className="mt-8 border-t border-line">
            {patent.facts.map((f) => (
              <div key={f.k} className="flex flex-wrap justify-between gap-x-6 border-b border-line py-3.5">
                <dt className="text-muted">{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8">
            <MagneticButton href="/work/lost-and-found#try-it" variant="accent">
              Try how the matching works
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
