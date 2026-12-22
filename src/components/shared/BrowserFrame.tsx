type Props = {
  urlBar: string;
  children: React.ReactNode;
  className?: string;
  /** Artwork gets a plain title bar: window dots would pass it off as a screenshot. */
  plain?: boolean;
};

/** A browser-window frame: three dots and a monospace URL bar around its content. */
export function BrowserFrame({ urlBar, children, className = '', plain = false }: Props) {
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-surface ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line px-3.5 py-2.5" aria-hidden>
        {!plain && (
          <>
            <i className="h-2 w-2 rounded-full bg-text/20" />
            <i className="h-2 w-2 rounded-full bg-text/20" />
            <i className="h-2 w-2 rounded-full bg-text/20" />
          </>
        )}
        <span className={`truncate font-mono text-[11px] text-muted ${plain ? '' : 'ml-3'}`}>{urlBar}</span>
      </div>
      {children}
    </div>
  );
}
