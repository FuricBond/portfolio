'use client';

import { useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Sets html[data-navigated] once the visitor moves to another page. Only then do case studies fade in: on a
 * direct visit the fade would just hold back the title (2 s later on slow phones).
 */
export function NavigationMark() {
  const pathname = usePathname();
  const landedOn = useRef(pathname);

  // A layout effect runs before the new page is painted, so its fade starts on the first frame.
  useLayoutEffect(() => {
    if (pathname !== landedOn.current) document.documentElement.dataset.navigated = '';
  }, [pathname]);

  return null;
}
