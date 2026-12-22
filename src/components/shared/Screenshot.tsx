import Image from 'next/image';
import type { ProjectImage } from '@/content/types';
import { ProjectArt } from './ProjectArt';

type Props = {
  image: ProjectImage;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/** A screenshot cropped to its top-left or, while there is none, the project's artwork (no network request). */
export function Screenshot({ image, sizes, priority, className = 'aspect-[16/10]' }: Props) {
  if (image.src === null) return <ProjectArt art={image.art} alt={image.alt} className={className} />;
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
