import type { Art } from '@/content/types';
import { GLYPH_H, GLYPH_W, glyphPaths } from '@/lib/glyphs';

/** Artwork for a project image that has no screenshot. Sizes follow the frame (cqw), so it fits cards and heroes. */
export function ProjectArt({ art, alt, className = '' }: { art: Art; alt: string; className?: string }) {
  return (
    <div role="img" aria-label={alt} data-art={art.kind} className={`art @container relative overflow-hidden ${className}`}>
      {art.kind === 'glyph' && (
        <svg viewBox={`0 0 ${GLYPH_W} ${GLYPH_H}`} className="absolute inset-0 h-full w-full" strokeLinecap="round" fill="none">
          {glyphPaths(art.glyph).map((p) => (
            <path key={`${p.accent}-${p.width}`} d={p.d} strokeWidth={p.width} stroke={p.accent ? 'var(--accent)' : '#e2dcf8'} />
          ))}
        </svg>
      )}

      {art.kind === 'flow' && (
        <div className="art-text flex h-full flex-col items-center justify-center">
          {art.steps.map((step, i) => (
            <div key={step.join()} className="flex flex-col items-center">
              {i > 0 && <span className="my-[1.1cqw] h-[2.6cqw] w-px bg-accent/70" />}
              <div className="flex flex-wrap justify-center gap-[1.4cqw]">
                {step.map((s) => (
                  <span
                    key={s}
                    className={`rounded-[1.4cqw] border px-[2.6cqw] py-[1.3cqw] ${
                      i === art.steps.length - 1 ? 'border-accent bg-accent/15' : 'border-line bg-bg/70'
                    }`}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {art.kind === 'bars' && (
        <div className="art-text flex h-full flex-col justify-center gap-[3cqw] px-[9cqw]">
          {art.rows.map((r) => (
            <div key={r.label}>
              <div className="flex justify-between">
                <span>{r.label}</span>
                <span className="text-accent">{r.percent}%</span>
              </div>
              <div className="mt-[1.2cqw] h-[1.8cqw] rounded-full bg-line">
                <div className="h-full rounded-full bg-accent" style={{ width: `${(r.percent / art.rows[0].percent) * 100}%` }} />
              </div>
            </div>
          ))}
        </div>
      )}

      {art.kind === 'figure' && (
        <div className="art-text flex h-full flex-col items-center justify-center px-[8cqw] text-center">
          <span className="text-[9.5cqw] leading-none font-semibold tracking-[-0.02em] text-accent">{art.value}</span>
          <span className="mt-[3.5cqw] max-w-[66cqw] leading-relaxed text-muted">{art.label}</span>
        </div>
      )}
    </div>
  );
}
