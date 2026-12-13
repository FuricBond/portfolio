import { contact } from '@/content/site';

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-8 text-sm text-muted md:flex-row md:items-center md:justify-between md:px-10">
        <p>© 2026 · Designed &amp; built by Vidal Deo</p>
        <ul className="flex gap-6">
          <li>
            <a href={contact.githubUrl} target="_blank" rel="noopener" className="hover:text-text">
              GitHub ↗
            </a>
          </li>
          <li>
            <a href={contact.linkedinUrl} target="_blank" rel="noopener" className="hover:text-text">
              LinkedIn ↗
            </a>
          </li>
          <li>
            <a href="/resume.pdf" target="_blank" rel="noopener" className="hover:text-text">
              Résumé ↓
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
