'use client';

import { useRef, useState } from 'react';
import { copyText } from '@/lib/clipboard';

export function CopyEmail({ email }: { email: string }) {
  const emailRef = useRef<HTMLAnchorElement>(null);
  const [status, setStatus] = useState<'' | 'copied' | 'failed'>('');
  const timer = useRef<number | undefined>(undefined);

  const onCopy = async () => {
    const result = await copyText(email);
    setStatus(result);
    if (result === 'failed' && emailRef.current) {
      // Select the address so the visitor can copy it by hand.
      window.getSelection()?.selectAllChildren(emailRef.current);
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus(''), result === 'copied' ? 2000 : 6000);
  };

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="inline-flex max-w-full items-center gap-1 rounded-full border-[1.5px] border-outline py-2 pr-2 pl-4 md:gap-2 md:pl-5">
        <a ref={emailRef} href={`mailto:${email}`} className="truncate text-[clamp(0.8rem,4.2vw,1.125rem)] underline-offset-4 hover:underline md:text-2xl">
          {email}
        </a>
        <button
          type="button"
          onClick={onCopy}
          className="shrink-0 rounded-full bg-raised px-3 py-1.5 text-sm font-medium transition-colors hover:bg-text hover:text-bg"
        >
          Copy
        </button>
      </div>
      <span role="status" aria-live="polite" className="text-sm text-muted">
        {status === 'copied' ? 'Copied ✓' : status === 'failed' ? 'Press Ctrl+C' : ''}
      </span>
    </div>
  );
}
