import Link from 'next/link';
import type { Project } from '@/content/types';

/** A band in the next project's colour. */
export function NextProject({ project }: { project: Project }) {
  return (
    <div data-project={project.slug} className="bg-surface transition-colors hover:bg-raised">
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <Link href={`/work/${project.slug}`} aria-label={`Next project: ${project.title}`} className="block py-12 md:py-16">
          <span className="text-muted">Next project</span>
          <span className="mt-2 block text-[clamp(1.6rem,8vw,2.25rem)] leading-tight font-bold tracking-[-0.04em] text-accent md:text-6xl">
            {project.title}
          </span>
        </Link>
      </div>
    </div>
  );
}
