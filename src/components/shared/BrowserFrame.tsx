/** A browser-window frame: three dots and a monospace URL bar around its content. */
export function BrowserFrame({ urlBar, children, className = '' }: { urlBar: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-line bg-surface ${className}`}>
      <div className="flex items-center gap-1.5 border-b border-line px-3.5 py-2.5" aria-hidden>
        <i className="h-2 w-2 rounded-full bg-text/20" />
        <i className="h-2 w-2 rounded-full bg-text/20" />
        <i className="h-2 w-2 rounded-full bg-text/20" />
        <span className="ml-3 truncate font-mono text-[11px] text-muted">{urlBar}</span>
      </div>
      {children}
    </div>
  );
}
