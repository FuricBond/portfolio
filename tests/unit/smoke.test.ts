import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { test, expect } from 'vitest';

const css = readFileSync(resolve(__dirname, '../../src/app/globals.css'), 'utf8');

test('outside a project the accent is plain text colour, so only the work brings colour', () => {
  expect(css).toMatch(/:root \{[^}]*--accent: var\(--text\);/);
});
