import { test, expect } from 'vitest';
import { MOTION_STORAGE_KEY, resolveMotion } from '@/lib/motion';

test('follows the OS when nothing is stored', () => {
  expect(resolveMotion(true, null)).toBe(false);
  expect(resolveMotion(false, null)).toBe(true);
});

test('a stored choice beats the OS setting', () => {
  expect(resolveMotion(true, 'on')).toBe(true);
  expect(resolveMotion(false, 'off')).toBe(false);
});

test('storage key is vd-motion', () => expect(MOTION_STORAGE_KEY).toBe('vd-motion'));
