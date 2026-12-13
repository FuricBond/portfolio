'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from 'react';
import { MOTION_STORAGE_KEY, resolveMotion, type StoredMotion } from '@/lib/motion';

type MotionState = { enabled: boolean; setEnabled: (v: boolean) => void };

const MotionContext = createContext<MotionState>({ enabled: true, setEnabled: () => {} });

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

function readStored(): StoredMotion {
  try {
    const v = window.localStorage.getItem(MOTION_STORAGE_KEY);
    return v === 'on' || v === 'off' ? v : null;
  } catch {
    return null;
  }
}

function osPrefersReduced(): boolean {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function apply(enabled: boolean) {
  document.documentElement.dataset.motion = enabled ? 'on' : 'off';
  notify();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

const getSnapshot = () => document.documentElement.dataset.motion !== 'off';
const getServerSnapshot = () => true;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const enabled = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    // The <head> script already set data-motion; re-resolve here and follow later OS changes.
    apply(resolveMotion(osPrefersReduced(), readStored()));
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => apply(resolveMotion(mq.matches, readStored()));
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const setEnabled = useCallback((v: boolean) => {
    try {
      window.localStorage.setItem(MOTION_STORAGE_KEY, v ? 'on' : 'off');
    } catch {
      // Storage blocked (private mode): the choice still applies for this visit.
    }
    apply(v);
  }, []);

  const value = useMemo(() => ({ enabled, setEnabled }), [enabled, setEnabled]);
  return <MotionContext.Provider value={value}>{children}</MotionContext.Provider>;
}

export const useMotion = () => useContext(MotionContext);
