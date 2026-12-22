'use client';

import Link from 'next/link';
import { useState } from 'react';
import { MotionToggle } from './MotionToggle';

const links = [
  { label: 'Work', href: '/#work' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
];

export function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/0 bg-bg/70 backdrop-blur-md">
      <nav aria-label="Main">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
          <Link href="/" className="text-lg font-bold tracking-tight">
            Vidal Deo
          </Link>

          <div className="flex items-center gap-3 md:gap-8">
            <ul className="hidden items-center gap-8 text-sm text-muted md:flex">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-text">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="hidden md:block">
              <MotionToggle />
            </div>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener"
              className="rounded-full border border-accent px-4 py-1.5 text-sm transition-colors hover:bg-accent hover:text-accent-ink"
            >
              Résumé ↓
            </a>

            <button
              type="button"
              aria-label="Menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
              className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-full border border-line md:hidden"
            >
              <span
                className={`h-px w-4 bg-text transition-transform ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
              />
              <span
                className={`h-px w-4 bg-text transition-transform ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
              />
            </button>
          </div>
        </div>

        <ul id="mobile-menu" hidden={!open} className="border-t border-line px-5 pb-5 text-lg md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => setOpen(false)} className="block py-3">
                {l.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <MotionToggle />
          </li>
        </ul>
      </nav>
    </header>
  );
}
