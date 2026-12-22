import { MagneticButton } from '@/components/layout/MagneticButton';
import { hero } from '@/content/site';
import { DotPortrait } from './DotPortrait';
import { RoleRoller } from './RoleRoller';

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-name" className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(45vw 35vw at 0% 100%, rgba(140,92,255,.28), transparent 70%), radial-gradient(35vw 30vw at 100% 0%, rgba(140,92,255,.18), transparent 70%)',
        }}
      />
      <DotPortrait />

      <div className="relative mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-7xl flex-col justify-end px-5 pt-[58vw] pb-16 md:justify-center md:px-10 md:pt-0 md:pb-24">
        <div className="md:w-[52%]">
          <p data-hero-text className="label-mono">
            {hero.label}
          </p>
          <h1
            id="hero-name"
            className="mt-3 text-[clamp(3.25rem,8.4vw,8rem)] leading-[0.92] font-bold tracking-[-0.03em] uppercase"
          >
            {hero.name}
          </h1>
          <RoleRoller roles={hero.roles} spoken={hero.rolesSpoken} />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">{hero.pitch}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticButton href={hero.primaryCta.href}>{hero.primaryCta.label}</MagneticButton>
            <MagneticButton href={hero.secondaryCta.href} variant="outline" target="_blank">
              {hero.secondaryCta.label}
            </MagneticButton>
          </div>
        </div>
        <p className="mt-10 flex items-center gap-2 font-mono text-xs text-muted md:absolute md:bottom-8 md:left-10 md:mt-0">
          <span aria-hidden className="h-2 w-2 rounded-full bg-ok shadow-[0_0_10px_var(--ok)]" />
          {hero.badge}
        </p>
      </div>
    </section>
  );
}
