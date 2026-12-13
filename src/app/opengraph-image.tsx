import { ImageResponse } from 'next/og';
import { OG_SIZE, OgFrame, ogFonts } from '@/lib/og';

export const alt = 'Vidal Deo: AI & Data Science student building ML, MLOps and full-stack projects';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    <OgFrame label="> hello_world, i'm" title="VIDAL DEO" chip="ML · MLOps · Full-stack" footer="AI & Data Science · VIT Pune" />,
    { ...size, fonts: await ogFonts() },
  );
}
