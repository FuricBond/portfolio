import { CountUp } from '@/components/home/CountUp';
import type { Metric } from '@/content/types';
import { parseMetric } from '@/lib/count';

export function CaseNumbers({ numbers }: { numbers: Metric[] }) {
  return (
    <section aria-label="Key numbers" className="mx-auto mt-16 max-w-7xl px-5 md:px-10">
      <ul className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
        {numbers.map((n) => {
          const parsed = parseMetric(n.value);
          return (
            <li key={n.label}>
              <span className="sr-only">{`${n.value} ${n.label}`}</span>
              {parsed ? (
                <CountUp {...parsed} className="block text-3xl font-bold tracking-[-0.03em] text-accent md:text-5xl" />
              ) : (
                <span aria-hidden className="block text-3xl font-bold tracking-[-0.03em] text-accent md:text-5xl">
                  {n.value}
                </span>
              )}
              <span aria-hidden className="mt-2 block text-sm leading-snug text-muted">
                {n.label}
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
