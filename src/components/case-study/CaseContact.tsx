import { MagneticButton } from '@/components/layout/MagneticButton';
import { availability, caseCta, contact } from '@/content/site';

/** The last thing a recruiter reads on a case study: what Vidal is looking for and how to reach them. */
export function CaseContact() {
  return (
    <section data-tone="hot" aria-labelledby="hiring-title" className="mt-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-14 md:flex-row md:items-end md:justify-between md:px-10 md:py-20">
        <div>
          <p className="flex items-center gap-2.5 text-sm">
            <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-ok" />
            <span className="text-balance">{availability}</span>
          </p>
          <h2 id="hiring-title" className="mt-3 text-4xl font-bold tracking-[-0.035em] md:text-5xl">
            {caseCta.title}
          </h2>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">{caseCta.body}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <MagneticButton href={`mailto:${contact.email}`}>Email me</MagneticButton>
          <MagneticButton href="/resume.pdf" variant="quiet" target="_blank">
            Résumé
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
