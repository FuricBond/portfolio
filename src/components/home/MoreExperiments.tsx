import { SectionTitle } from '@/components/layout/SectionTitle';
import { allReposUrl, areas, experiments, sectionTitles } from '@/content/site';

/** All six are MLOps practice, so the list wears that colour. */
export function MoreExperiments() {
  return (
    <section id="experiments" data-project={areas.mlops.project} aria-labelledby="experiments-title" className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20">
      <SectionTitle id="experiments-title">{sectionTitles.experiments}</SectionTitle>
      <ul className="mt-8 border-t border-line md:mt-10">
        {experiments.map((e) => (
          <li key={e.repoUrl} className="border-b border-line">
            <a
              href={e.repoUrl}
              target="_blank"
              rel="noopener"
              className="group flex flex-col gap-1 py-5 md:flex-row md:items-baseline md:justify-between md:gap-8"
            >
              <span className="text-xl font-medium tracking-[-0.02em] transition-colors group-hover:text-accent md:text-2xl">{e.title}</span>
              <span className="text-accent">{e.tag}</span>
            </a>
          </li>
        ))}
      </ul>
      <a href={allReposUrl} target="_blank" rel="noopener" className="mt-8 inline-block underline decoration-accent underline-offset-4 hover:text-accent">
        See all repositories on GitHub
      </a>
    </section>
  );
}
