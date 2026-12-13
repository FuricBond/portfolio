import Link from 'next/link';
import type { Project } from '@/content/types';

export function NextProject({ project }: { project: Project }) {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 md:px-10">
      <Link
        href={`/work/${project.slug}`}
        aria-label={`Next project: ${project.title}`}
        className="group flex items-center justify-between rounded-2xl border border-line p-6 transition-colors hover:border-accent md:p-10"
      >
        <span>
          <span className="label-mono block">next_project →</span>
          <span className="mt-2 block text-4xl font-bold tracking-[-0.03em] md:text-6xl">{project.title}</span>
        </span>
        <span aria-hidden className="text-5xl text-accent transition-transform duration-300 group-hover:translate-x-2">
          →
        </span>
      </Link>
    </div>
  );
}
