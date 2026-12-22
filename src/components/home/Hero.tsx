import { MagneticButton } from '@/components/layout/MagneticButton';
import { hero } from '@/content/site';
import { DotPortrait } from './DotPortrait';
import { RoleRoller } from './RoleRoller';

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-name" className="relative isolate overflow-hidden">
      <DotPortrait />

      <div className="relative mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-7xl flex-col justify-end px-5 pt-[58vw] pb-16 md:justify-center md:px-10 md:pt-0 md:pb-24">
        <div className="md:w-[52%]">
          <h1
            id="hero-name"
            data-hero-text
            className="text-[clamp(3.25rem,8.4vw,7.75rem)] leading-[0.95] font-bold tracking-[-0.05em]"
          >
            {hero.name}
          </h1>
          <RoleRoller roles={hero.roles} spoken={hero.rolesSpoken} />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">{hero.pitch}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticButton href={hero.primaryCta.href}>{hero.primaryCta.label}</MagneticButton>
            <MagneticButton href={hero.secondaryCta.href} variant="quiet" target="_blank">
              {hero.secondaryCta.label}
            </MagneticButton>
          </div>
          <p className="mt-8 flex items-center gap-2.5 text-sm">
            <span aria-hidden className="h-2 w-2 shrink-0 rounded-full bg-ok" />
            <span className="text-balance">{hero.badge}</span>
          </p>
        </div>
      </div>
    </section>
  );
}
