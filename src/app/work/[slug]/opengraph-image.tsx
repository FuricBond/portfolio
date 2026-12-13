import { notFound } from 'next/navigation';
import { ImageResponse } from 'next/og';
import { getProject, getProjects } from '@/content/projects';
import { OG_SIZE, OgFrame, ogFonts } from '@/lib/og';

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
  return new ImageResponse(
    <OgFrame label={`case_study / 0${p.index}`} title={p.title} chip={p.metricChip} footer="Vidal Deo · Case study" />,
    { ...size, fonts: await ogFonts() },
  );
}
