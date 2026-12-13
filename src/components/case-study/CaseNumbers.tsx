import { CountUp } from '@/components/home/CountUp';
import type { Metric } from '@/content/types';
import { parseMetric } from '@/lib/count';

export function CaseNumbers({ numbers }: { numbers: Metric[] }) {
  return (
    <section aria-label="Key numbers" className="mx-auto mt-16 max-w-6xl px-5 md:px-10">
      <ul className="grid grid-cols-2 rounded-2xl border border-line md:grid-cols-4">
        {numbers.map((n, i) => {
          const parsed = parseMetric(n.value);
          return (
            <li key={n.label} className={`border-line p-5 md:p-7 ${i % 2 === 0 ? 'border-r' : ''} ${i < 2 ? 'border-b md:border-b-0' : ''} md:border-r md:last:border-r-0`}>
              <span className="sr-only">{`${n.value} ${n.label}`}</span>
              {parsed ? (
                <CountUp {...parsed} className="block text-3xl font-medium tracking-[-0.03em] text-accent md:text-4xl" />
              ) : (
                <span aria-hidden className="rise block text-3xl font-medium tracking-[-0.03em] text-accent md:text-4xl">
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
