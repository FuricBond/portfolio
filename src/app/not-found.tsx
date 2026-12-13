import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70svh] max-w-7xl flex-col justify-center px-5 md:px-10">
      <p className="label-mono">&gt; error_404</p>
      <h1 className="mt-4 text-[clamp(3rem,9vw,7rem)] leading-[0.95] font-bold tracking-[-0.03em]">Model returned 404</h1>
      <p className="mt-6 max-w-xl text-lg text-muted">
        Confidence: 0%. This page isn&apos;t in the training data. Let&apos;s get you back to something real.
      </p>
      <Link
        href="/"
        className="mt-10 inline-flex w-fit items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-bold text-accent-ink"
      >
        ← Back home
      </Link>
    </main>
  );
}
