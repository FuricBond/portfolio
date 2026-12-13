import { test, expect } from 'vitest';
import { resolveSiteUrl } from '@/lib/site';

test('an explicit NEXT_PUBLIC_SITE_URL wins, without a trailing slash', () =>
  expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: 'https://vidal.example/', VERCEL_PROJECT_PRODUCTION_URL: 'x.vercel.app' })).toBe(
    'https://vidal.example',
  ));

test("on Vercel without it, the project's production address is used", () =>
  expect(resolveSiteUrl({ VERCEL_PROJECT_PRODUCTION_URL: 'vidal-deo.vercel.app', VERCEL_URL: 'vidal-deo-abc123.vercel.app' })).toBe(
    'https://vidal-deo.vercel.app',
  ));

test('a preview deployment falls back to its own URL', () =>
  expect(resolveSiteUrl({ VERCEL_URL: 'vidal-deo-abc123.vercel.app' })).toBe('https://vidal-deo-abc123.vercel.app'));

test('locally it is the test server', () => expect(resolveSiteUrl({})).toBe('http://localhost:3100'));
