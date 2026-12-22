/** A case-study section: a heading that says the point, then the MDX content. */
export function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 py-14 md:py-20">
      <h2 id={`${id}-title`} className="text-4xl font-bold tracking-[-0.035em] text-balance md:text-5xl">
        {title}
      </h2>
      <div className="mt-8">{children}</div>
    </section>
  );
}

/** Results and lessons: the MDX list, with markers in the project's colour. */
export function Results({ children }: { children: React.ReactNode }) {
  return (
    <div className="max-w-[46rem] text-lg leading-relaxed [&_li]:mb-3 [&_li::marker]:text-accent [&_strong]:font-medium [&_ul]:list-disc [&_ul]:pl-6">
      {children}
    </div>
  );
}
