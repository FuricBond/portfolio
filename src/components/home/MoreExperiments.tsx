import { allReposUrl, experiments, sections } from '@/content/site';

export function MoreExperiments() {
  return (
    <section id="experiments" aria-labelledby="experiments-title" className="mx-auto max-w-7xl px-5 py-16 md:px-10 md:py-20">
      <h2 id="experiments-title" className="label-mono">
        {sections.experiments.label}
      </h2>
      <ul className="mt-6 border-t border-line">
        {experiments.map((e) => (
          <li key={e.repoUrl}>
            <a
              href={e.repoUrl}
              target="_blank"
              rel="noopener"
              className="group flex items-center justify-between gap-6 border-b border-line px-2 py-5 transition-colors hover:bg-surface md:px-4 md:py-6"
            >
              <span>
                <span className="block font-mono text-xs text-muted">{e.tag}</span>
                <span className="mt-1 block text-xl font-medium md:text-2xl">{e.title}</span>
              </span>
              <span aria-hidden className="text-2xl text-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                ↗
              </span>
            </a>
          </li>
        ))}
      </ul>
      <a
        href={allReposUrl}
        target="_blank"
        rel="noopener"
        className="mt-8 inline-block border-b border-accent pb-0.5 text-sm hover:text-accent"
      >
        All repositories ↗
      </a>
    </section>
  );
}
