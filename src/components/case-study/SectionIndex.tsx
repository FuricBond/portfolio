const items = [
  { id: 'problem', label: 'Problem' },
  { id: 'how-it-works', label: 'How it works' },
  { id: 'highlights', label: 'Highlights' },
  { id: 'results', label: 'Results' },
];

/** Small sticky "on this page" index, wide screens only. */
export function SectionIndex() {
  return (
    <nav aria-label="On this page" className="sticky top-28 mt-23 hidden self-start xl:block">
      <ol className="space-y-3 text-sm text-muted">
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
