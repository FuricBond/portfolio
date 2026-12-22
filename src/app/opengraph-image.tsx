import { ImageResponse } from 'next/og';
import { OG_SIZE, OgFrame, ogFonts } from '@/lib/og';
import { HEAT } from '@/lib/palette';

export const alt = 'Vidal Deo: AI & Data Science student building ML, MLOps and full-stack projects';
export const size = OG_SIZE;
export const contentType = 'image/png';

/** As many dots as fit across the picture, evenly spaced along the heat scale. */
const DOTS = 22;
const dots = Array.from({ length: DOTS }, (_, i) => HEAT[Math.round((i / (DOTS - 1)) * (HEAT.length - 1))]);

export default async function Image() {
  return new ImageResponse(
    <OgFrame title="Vidal Deo" line="ML, MLOps and full-stack" footer="AI & Data Science, VIT Pune" colors={dots} />,
    { ...size, fonts: await ogFonts() },
  );
}
