import { ImageResponse } from 'next/og';
import { ogFonts } from '@/lib/og';

export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

/** "VD" monogram, accent on background. */
export default async function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#07060b',
          borderRadius: 14,
          color: '#a07bff',
          fontSize: 34,
          fontWeight: 700,
          letterSpacing: -2,
          fontFamily: 'Space Grotesk',
        }}
      >
        VD
      </div>
    ),
    { ...size, fonts: await ogFonts() },
  );
}
