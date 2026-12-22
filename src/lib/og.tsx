import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { availability } from '@/content/site';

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

/** Shared 1200×630 frame: dark background, violet corner glows, a footer line. */
export function OgFrame({ label, title, chip, footer }: { label: string; title: string; chip: string; footer: string }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        background: '#07060b',
        backgroundImage:
          'radial-gradient(circle at 0% 100%, rgba(140,92,255,0.35), transparent 45%), radial-gradient(circle at 100% 0%, rgba(140,92,255,0.22), transparent 40%)',
        color: '#eceaf5',
        fontFamily: 'Space Grotesk',
      }}
    >
      <div style={{ display: 'flex', fontSize: 30, color: '#a07bff', fontWeight: 500 }}>{label}</div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', fontSize: 112, fontWeight: 700, letterSpacing: -4, lineHeight: 1 }}>{title}</div>
        <div style={{ display: 'flex', marginTop: 36 }}>
          <div
            style={{
              display: 'flex',
              border: '2px solid #a07bff',
              color: '#a07bff',
              borderRadius: 999,
              padding: '10px 26px',
              fontSize: 30,
              fontWeight: 500,
            }}
          >
            {chip}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 28, color: 'rgba(236,234,245,0.6)' }}>
        <span>{footer}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ width: 14, height: 14, borderRadius: 999, background: '#35d07f' }} />
          {availability}
        </span>
      </div>
    </div>
  );
}
