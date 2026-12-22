import type { ProjectImage } from '@/content/types';

type Props = { image: ProjectImage; children: React.ReactNode; className?: string };

/** A frame around a project picture. Real screenshots get a browser bar with their address; artwork gets none. */
export function BrowserFrame({ image, children, className = '' }: Props) {
  return (
    <div className={`overflow-hidden rounded-2xl border border-line bg-surface ${className}`}>
      {image.src !== null && (
        <div className="flex items-center gap-1.5 border-b border-line px-3.5 py-2.5" aria-hidden>
          <i className="h-2 w-2 rounded-full bg-edge" />
          <i className="h-2 w-2 rounded-full bg-edge" />
          <i className="h-2 w-2 rounded-full bg-edge" />
          <span className="ml-3 truncate font-mono text-[11px] text-muted">{image.urlBar}</span>
        </div>
      )}
      {children}
    </div>
  );
}
