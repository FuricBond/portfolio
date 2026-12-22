/** One row of the problem section: the problem in grey, what I did about it in white. */
export function PainFix({ pain, fix }: { pain: string; fix: string }) {
  return (
    <div className="grid gap-2 border-b border-line py-5 last:border-b-0 md:grid-cols-2 md:gap-12">
      <p className="text-muted">{pain}</p>
      <p>
        <span className="sr-only">Fix: </span>
        {fix}
      </p>
    </div>
  );
}
