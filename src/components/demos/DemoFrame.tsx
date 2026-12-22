type Props = { title: string; intro: string; source: string; children: React.ReactNode };

/** The shared frame around an in-page demo. It always says that the data is made up. */
export function DemoFrame({ title, intro, source, children }: Props) {
  return (
    <section
      id="try-it"
      aria-labelledby="try-it-title"
      className="my-12 scroll-mt-24 rounded-2xl border border-accent/45 bg-surface p-5 md:p-8"
    >
      <p className="label-mono">try_it</p>
      <h3 id="try-it-title" className="mt-2 text-2xl font-bold tracking-[-0.02em] md:text-3xl">
        {title}
      </h3>
      <p className="mt-2 max-w-2xl leading-relaxed text-muted">{intro}</p>
      <div className="mt-8">{children}</div>
      <p className="mt-8 border-t border-line pt-4 text-sm leading-relaxed text-muted">{source}</p>
    </section>
  );
}
