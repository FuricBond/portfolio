import { MagneticButton } from '@/components/layout/MagneticButton';
import { RevealHeading } from '@/components/layout/RevealHeading';
import { availability, contact, sections } from '@/content/site';
import { CopyEmail } from './CopyEmail';

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
      <p className="label-mono">{sections.contact.label}</p>
      <RevealHeading id="contact-title" className="mt-4 text-[clamp(3rem,9vw,8rem)] leading-[0.95] font-bold tracking-[-0.03em]">
        {sections.contact.title} <span className="text-accent">{sections.contact.accent}</span>
      </RevealHeading>
      <p className="mt-8 flex items-center gap-2.5 font-mono text-xs md:text-sm">
        <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-ok shadow-[0_0_10px_var(--ok)]" />
        {availability}
      </p>
      <div className="mt-8">
        <CopyEmail email={contact.email} />
      </div>
      <div className="mt-10 flex flex-wrap gap-3">
        <MagneticButton href={contact.githubUrl} variant="outline" target="_blank">
          GitHub ↗
        </MagneticButton>
        <MagneticButton href={contact.linkedinUrl} variant="outline" target="_blank">
          LinkedIn ↗
        </MagneticButton>
        <MagneticButton href="/resume.pdf" target="_blank">
          Résumé ↓
        </MagneticButton>
      </div>
    </section>
  );
}
