import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { CaseContact } from '@/components/case-study/CaseContact';
import { CaseHeader } from '@/components/case-study/CaseHeader';
import { CaseNumbers } from '@/components/case-study/CaseNumbers';
import { Highlight } from '@/components/case-study/Highlight';
import { NextProject } from '@/components/case-study/NextProject';
import { SectionIndex } from '@/components/case-study/SectionIndex';
import { getNextProject, getProject, getProjects } from '@/content/projects';
import { PROJECT_SHADES } from '@/lib/palette';

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  const title = `${p.title} · Case study · Vidal Deo`;
  return {
    title,
    description: p.pitch,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { type: 'article', title, description: p.pitch },
  };
}

/** The phone's browser bar joins the panel at the top of the page. */
export async function generateViewport({ params }: PageProps<'/work/[slug]'>): Promise<Viewport> {
  const p = getProject((await params).slug);
  return p ? { themeColor: PROJECT_SHADES[p.slug].surface } : {};
}

export default async function CaseStudyPage({ params }: PageProps<'/work/[slug]'>) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const { default: Body } = await import(`@/content/case-studies/${project.slug}.mdx`);
  const components = {
    Highlight: (props: Omit<React.ComponentProps<typeof Highlight>, 'project'>) => (
      <Highlight project={project} {...props} />
    ),
  };

  return (
    <main data-project={project.slug} className="page-in">
      <CaseHeader project={project} />
      <CaseNumbers numbers={project.numbers} />
      <div className="mx-auto grid max-w-7xl gap-10 px-5 md:px-10 xl:grid-cols-[10rem_1fr]">
        <SectionIndex />
        {/* min-w-0: the wide diagram scrolls inside its own box instead of stretching the page on phones. */}
        <article className="min-w-0">
          <Body components={components} />
        </article>
      </div>
      <CaseContact />
      <NextProject project={getNextProject(project.slug)} />
    </main>
  );
}
