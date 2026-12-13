import { RevealHeading } from '@/components/layout/RevealHeading';

const LABELS: Record<string, string> = {
  problem: 'the_problem',
  'how-it-works': 'how_it_works',
  highlights: 'highlights',
  results: 'results_and_lessons',
};

/** A numbered case-study section: mono label, revealed heading, then the MDX content. */
export function Section({ n, id, title, children }: { n: string; id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 py-14 md:py-20">
      <p className="label-mono">
        {n} / {LABELS[id] ?? id}
      </p>
      <RevealHeading id={`${id}-title`} className="mt-3 text-4xl font-bold tracking-[-0.03em] md:text-5xl">
        {title}
      </RevealHeading>
      <div className="mt-8">{children}</div>
    </section>
  );
}

/** Results and lessons: the MDX list, styled with violet markers. */
export function Results({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-lg leading-relaxed [&_li]:mb-3 [&_li::marker]:text-accent [&_strong]:font-medium [&_ul]:list-disc [&_ul]:pl-6">
      {children}
    </div>
  );
}
