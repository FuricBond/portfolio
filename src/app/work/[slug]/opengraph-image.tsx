import { notFound } from 'next/navigation';
import { ImageResponse } from 'next/og';
import { getProject, getProjects } from '@/content/projects';
import { OG_SIZE, OgFrame, ogFonts } from '@/lib/og';
import { PROJECT_SHADES } from '@/lib/palette';

export const alt = 'Case study by Vidal Deo';
export const size = OG_SIZE;
export const contentType = 'image/png';

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const { accent, surface, tint } = PROJECT_SHADES[p.slug];
  return new ImageResponse(
    <OgFrame title={p.title} line={p.cardDescription} footer="A case study by Vidal Deo" colors={[accent]} bg={surface} soft={tint} />,
    { ...size, fonts: await ogFonts() },
  );
}
