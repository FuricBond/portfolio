import { BrowserFrame } from '@/components/shared/BrowserFrame';
import { Screenshot } from '@/components/shared/Screenshot';
import type { Project } from '@/content/types';

type Props = {
  project: Project;
  kicker: string;
  title: string;
  image: 0 | 1 | 2;
  children: React.ReactNode;
};

/** Screenshot + short story. Even images sit left, odd right; stacked (image first) on phones. */
export function Highlight({ project, kicker, title, image, children }: Props) {
  const img = project.highlightImages[image];
  const imageRight = image % 2 === 1;
  return (
    <div className="grid items-center gap-6 border-b border-line py-10 last:border-b-0 md:grid-cols-[1.25fr_1fr] md:gap-12">
      <div className={`fade-up ${imageRight ? 'md:order-2' : ''}`}>
        <BrowserFrame urlBar={img.urlBar} plain={img.src === null}>
          <Screenshot image={img} title={project.title} sizes="(min-width: 768px) 560px, 100vw" />
        </BrowserFrame>
      </div>
      <div className={imageRight ? 'md:order-1' : ''}>
        <p className="font-mono text-xs tracking-[0.06em] text-accent uppercase">{kicker}</p>
        <h3 className="mt-2 text-2xl leading-tight font-bold tracking-[-0.02em] md:text-3xl">{title}</h3>
        <div className="mt-3 leading-relaxed text-muted [&_strong]:font-medium [&_strong]:text-text">{children}</div>
      </div>
    </div>
  );
}
