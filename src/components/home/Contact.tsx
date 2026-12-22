import { MagneticButton } from '@/components/layout/MagneticButton';
import { RevealHeading } from '@/components/layout/RevealHeading';
import { availability, contact, sectionTitles } from '@/content/site';
import { CopyEmail } from './CopyEmail';

export function Contact() {
  return (
    <section id="contact" data-tone="hot" aria-labelledby="contact-title" className="mt-10 md:mt-16">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
        <RevealHeading id="contact-title" className="text-[clamp(3rem,9vw,8rem)] leading-[0.95] font-bold tracking-[-0.05em]">
          {sectionTitles.contact}
        </RevealHeading>
        <p className="mt-8 flex items-center gap-2.5">
          <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-ok" />
          <span className="text-balance">{availability}</span>
        </p>
        <div className="mt-8">
          <CopyEmail email={contact.email} />
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <MagneticButton href={contact.githubUrl} variant="quiet" target="_blank">
            GitHub
          </MagneticButton>
          <MagneticButton href={contact.linkedinUrl} variant="quiet" target="_blank">
            LinkedIn
          </MagneticButton>
          <MagneticButton href="/resume.pdf" target="_blank">
            Résumé
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
