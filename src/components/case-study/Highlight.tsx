import { BrowserFrame } from '@/components/shared/BrowserFrame';
import { Screenshot } from '@/components/shared/Screenshot';
import type { Project } from '@/content/types';

type Props = {
  project: Project;
  title: string;
  image: 0 | 1 | 2;
  children: React.ReactNode;
};

/** Screenshot + short story. Even images sit left, odd right; stacked (image first) on phones. */
export function Highlight({ project, title, image, children }: Props) {
  const img = project.highlightImages[image];
  const imageRight = image % 2 === 1;
  return (
    <div
      className={`grid items-center gap-6 border-b border-line py-10 last:border-b-0 md:gap-12 ${
        imageRight ? 'md:grid-cols-[1fr_1.25fr]' : 'md:grid-cols-[1.25fr_1fr]'
      }`}
    >
      <div className={imageRight ? 'md:order-2' : ''}>
        <BrowserFrame image={img}>
          <Screenshot image={img} sizes="(min-width: 768px) 560px, 100vw" />
        </BrowserFrame>
      </div>
      <div className={imageRight ? 'md:order-1' : ''}>
        <h3 className="text-balance text-2xl leading-tight font-bold tracking-[-0.02em] md:text-3xl">{title}</h3>
        <div className="mt-3 leading-relaxed text-muted [&_strong]:font-medium [&_strong]:text-text">{children}</div>
      </div>
    </div>
  );
}
