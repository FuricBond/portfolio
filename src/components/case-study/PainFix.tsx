/** One "pain → fix" row of the problem section. */
export function PainFix({ pain, fix }: { pain: string; fix: string }) {
  return (
    <div className="rise grid gap-2 border-b border-line py-5 last:border-b-0 md:grid-cols-[1fr_auto_1fr] md:items-start md:gap-6">
      <p className="text-muted">{pain}</p>
      <span aria-hidden className="hidden font-mono text-accent md:block">
        →
      </span>
      <p>
        <span className="sr-only">Fix: </span>
        <span aria-hidden className="mr-2 font-mono text-accent md:hidden">
          →
        </span>
        {fix}
      </p>
    </div>
  );
}
