import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { availability } from '@/content/site';
import { COLORS } from './palette';

export const OG_SIZE = { width: 1200, height: 630 };

const fontDir = join(process.cwd(), 'node_modules/@fontsource/space-grotesk/files');

/** Space Grotesk (WOFF; Satori can't read WOFF2) for generated images. */
export async function ogFonts() {
  const [medium, bold] = await Promise.all([
    readFile(join(fontDir, 'space-grotesk-latin-500-normal.woff')),
    readFile(join(fontDir, 'space-grotesk-latin-700-normal.woff')),
  ]);
  return [
    { name: 'Space Grotesk', data: medium, weight: 500 as const, style: 'normal' as const },
    { name: 'Space Grotesk', data: bold, weight: 700 as const, style: 'normal' as const },
  ];
}

type OgProps = { title: string; line: string; footer: string; colors: string[]; bg?: string; soft?: string };

/**
 * Shared 1200×630 frame: a two-tone headline, a footer line, and a row of dots in the given colours.
 * `bg` and `soft` swap charcoal and grey for a project's panel and pale shade.
 */
export function OgFrame({ title, line, footer, colors, bg = COLORS.bg, soft = COLORS.muted }: OgProps) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        background: bg,
        color: COLORS.text,
        fontFamily: 'Space Grotesk',
      }}
    >
      <div style={{ display: 'flex', gap: 14 }}>
        {colors.map((c) => (
          <div key={c} style={{ width: 34, height: 34, borderRadius: 999, background: c }} />
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', fontWeight: 700, letterSpacing: -5, lineHeight: 1.08 }}>
        <div style={{ display: 'flex', fontSize: 116 }}>{title}</div>
        {/* A short line is set as a second headline, a sentence a step smaller. */}
        <div style={{ display: 'flex', fontSize: line.length > 30 ? 48 : 72, letterSpacing: line.length > 30 ? -1.5 : -3, marginTop: line.length > 30 ? 16 : 0, color: soft }}>
          {line}
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 25, color: soft }}>
        <span>{footer}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ width: 14, height: 14, borderRadius: 999, background: COLORS.hot }} />
          {availability}
        </span>
      </div>
    </div>
  );
}
