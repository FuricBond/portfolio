import Image from 'next/image';
import type { ProjectImage } from '@/content/types';
import { ProjectArt } from './ProjectArt';

type Props = {
  image: ProjectImage;
  title: string;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * A screenshot cropped to its top-left, or — while the real one is missing — artwork or a striped placeholder
 * in the site's style. The placeholder makes no network request.
 */
export function Screenshot({ image, title, sizes, priority, className = 'aspect-[16/10]' }: Props) {
  if (image.src === null && image.art) return <ProjectArt art={image.art} alt={image.alt} className={className} />;
  if (!image.src) {
    return (
      <div
        data-placeholder
        role="img"
        aria-label={`${image.alt} (screenshot coming soon)`}
        className={`grid place-items-center ${className}`}
        style={{
          background:
            'repeating-linear-gradient(135deg, rgba(160,123,255,.07) 0 12px, transparent 12px 24px), var(--surface)',
        }}
      >
        <span className="px-4 text-center font-mono text-xs text-muted">
          {title}
          <span className="mt-1 block text-[10px] opacity-70">screenshot coming soon</span>
        </span>
      </div>
    );
  }
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover object-left-top"
      />
    </div>
  );
}
