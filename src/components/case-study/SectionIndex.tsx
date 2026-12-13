const items = [
  { id: 'problem', label: '01 Problem' },
  { id: 'how-it-works', label: '02 How it works' },
  { id: 'highlights', label: '03 Highlights' },
  { id: 'results', label: '04 Results' },
];

/** Small sticky "on this page" index, wide screens only. */
export function SectionIndex() {
  return (
    <nav aria-label="On this page" className="sticky top-28 hidden self-start xl:block">
      <ol className="space-y-3 font-mono text-xs text-muted">
        {items.map((it) => (
          <li key={it.id}>
            <a href={`#${it.id}`} className="hover:text-accent">
              {it.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
