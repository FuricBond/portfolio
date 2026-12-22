import { ImageResponse } from 'next/og';
import { ogFonts } from '@/lib/og';
import { COLORS } from '@/lib/palette';

export const size = { width: 64, height: 64 };
export const contentType = 'image/png';

/** "VD" monogram, charcoal on amber. */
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
          background: COLORS.hot,
          borderRadius: 14,
          color: COLORS.bg,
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
