import { test, expect } from 'vitest';
import { getNextProject, getProject, getProjects } from '@/content/projects';

test('four projects in spec order', () =>
  expect(getProjects().map((p) => p.slug)).toEqual([
    'research-connect-ai',
    'etaflow',
    'smart-agriculture',
    'lost-and-found',
  ]));

test('next project wraps', () => expect(getNextProject('lost-and-found').slug).toBe('research-connect-ai'));

test('only ETAFlow is a team project', () =>
  expect(getProjects().filter((p) => p.myPart !== null).map((p) => p.slug)).toEqual(['etaflow']));

test('solo projects say so in the role', () =>
  getProjects()
    .filter((p) => p.slug !== 'etaflow')
    .forEach((p) => expect(p.role).toBe('Solo, end to end')));

test('ETAFlow has no live link', () => expect(getProject('etaflow')!.liveUrl).toBeNull());

test('unknown slug is undefined', () => expect(getProject('nope')).toBeUndefined());

test('every project has 3–4 numbers and 3 highlight images', () =>
  getProjects().forEach((p) => {
    expect(p.numbers.length).toBeGreaterThanOrEqual(3);
    expect(p.numbers.length).toBeLessThanOrEqual(4);
    expect(p.highlightImages).toHaveLength(3);
  }));

test('every project image is a real screenshot or artwork, never an empty slot', () =>
  getProjects().forEach((p) => {
    for (const img of [p.heroImage, ...p.highlightImages]) {
      expect(img.alt.length).toBeGreaterThan(10);
      if (img.src === null) expect(img.art, `${p.slug}: ${img.alt}`).toBeTruthy();
      else expect(img.src).toMatch(new RegExp(`^/work/${p.slug}/.+\\.webp$`));
    }
  }));
