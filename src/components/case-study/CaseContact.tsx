import { MagneticButton } from '@/components/layout/MagneticButton';
import { availability, caseCta, contact } from '@/content/site';

/** The last thing a recruiter reads on a case study: what Vidal is looking for and how to reach them. */
export function CaseContact() {
  return (
    <section aria-labelledby="hiring-title" className="mx-auto mb-8 max-w-6xl px-5 md:px-10">
      <div className="glow-card flex flex-col gap-6 rounded-2xl border border-accent/45 p-6 md:flex-row md:items-center md:justify-between md:p-10">
        <div>
          <p className="flex items-center gap-2 font-mono text-xs text-ok">
            <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-ok" />
            {availability}
          </p>
          <h2 id="hiring-title" className="mt-3 text-3xl font-bold tracking-[-0.03em] md:text-4xl">
            {caseCta.title}
          </h2>
          <p className="mt-3 max-w-xl leading-relaxed text-muted">{caseCta.body}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">
          <MagneticButton href={`mailto:${contact.email}`}>Email me</MagneticButton>
          <MagneticButton href="/resume.pdf" variant="outline" target="_blank">
            Résumé ↓
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
