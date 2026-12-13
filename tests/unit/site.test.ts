import { test, expect } from 'vitest';
import * as siteModule from '@/content/site';
import { proofStats, techStack, experiments, whatIDo } from '@/content/site';
import { getProjects } from '@/content/projects';

test('proof stats match the résumé', () =>
  expect(proofStats.map((s) => `${s.end}${s.suffix}`)).toEqual(['58K+', '115K+', '94.59%', '111', '1']));

test('no phone number or vidal.dev in site copy', () => {
  const all = JSON.stringify({ ...siteModule, projects: getProjects() });
  // Any Indian mobile number (10 digits starting 6–9, optional +91 and space).
  expect(all).not.toMatch(/(?:\+91[\s-]?)?\b[6-9]\d{4}[\s-]?\d{5}\b/);
  expect(all).not.toMatch(/vidal\.dev/);
});

test('tech stack lists the 17 tools from the spec', () => expect(techStack).toHaveLength(17));

test('the patent is described as an application, never as a granted patent', () => {
  const all = JSON.stringify({ ...siteModule, projects: getProjects() });
  expect(all).not.toMatch(/published patent(?! application)|Patent published/i);
  expect(proofStats.at(-1)!.label).toBe('patent application published');
});

test('six experiments, each linking to a FuricBond repo', () => {
  expect(experiments).toHaveLength(6);
  experiments.forEach((e) => expect(e.repoUrl).toMatch(/^https:\/\/github\.com\/FuricBond\/[\w.-]+$/));
});

test('what-I-do has the three tabs in order', () =>
  expect(whatIDo.map((t) => t.id)).toEqual(['ml', 'mlops', 'fullstack']));
