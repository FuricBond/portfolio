import { RevealHeading } from './RevealHeading';

const STYLE = 'text-4xl font-bold tracking-[-0.035em] text-balance md:text-6xl';

/** The heading that opens a home-page section. `reveal` slides it in: kept for the first and last ones. */
export function SectionTitle({ id, reveal = false, children }: { id: string; reveal?: boolean; children: React.ReactNode }) {
  if (reveal) {
    return (
      <RevealHeading id={id} className={STYLE}>
        {children}
      </RevealHeading>
    );
  }
  return (
    <h2 id={id} className={STYLE}>
      {children}
    </h2>
  );
}
