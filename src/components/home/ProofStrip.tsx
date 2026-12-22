import { proofStats } from '@/content/site';
import { formatCount } from '@/lib/count';
import { CountUp } from './CountUp';

/** Vidal chose to keep this section in its first look: violet numbers on near-black, in a ruled grid. */
export function ProofStrip() {
  return (
    <section aria-label="Highlights in numbers" data-testid="proof-strip" data-tone="violet" className="border-y border-line md:mb-12">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {proofStats.map((s, i) => (
          <li
            key={s.label}
            className={`border-line px-5 py-8 md:px-8 md:py-10 ${i < proofStats.length - 1 ? 'lg:border-r' : ''} ${
              i === proofStats.length - 1 ? 'col-span-2 md:col-span-1' : ''
            } border-b lg:border-b-0`}
          >
            <span className="sr-only">{`${formatCount(s.end, s.decimals)}${s.suffix} ${s.label}`}</span>
            <CountUp
              end={s.end}
              decimals={s.decimals}
              suffix={s.suffix}
              className="block text-4xl font-medium tracking-[-0.03em] text-accent md:text-5xl"
            />
            <span aria-hidden className="mt-2 block text-sm leading-snug text-muted">
              {s.label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
