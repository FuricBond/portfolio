import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { test, expect } from 'vitest';

const css = readFileSync(resolve(__dirname, '../../src/app/globals.css'), 'utf8');

test('globals.css defines every colour token from the spec', () => {
  const tokens: Record<string, string> = {
    '--bg': '#07060b',
    '--surface': '#0d0b14',
    '--text': '#eceaf5',
    '--muted': 'rgba(236, 234, 245, 0.58)',
    '--line': 'rgba(236, 234, 245, 0.12)',
    '--accent': '#a07bff',
    '--accent-ink': '#0c0618',
    '--ok': '#35d07f',
  };
  for (const [name, value] of Object.entries(tokens)) {
    expect(css, name).toContain(`${name}: ${value};`);
  }
});
