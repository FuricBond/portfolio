// Lighthouse gate (mobile) without chrome-launcher: Playwright's Chromium exposes a debugging port
// and Lighthouse connects to it. Requires `npm run build` first.
//   node scripts/lighthouse.mjs
// Lighthouse imitates a phone by slowing this computer 4×, so the same build scores lower when the computer itself
// runs slower. The printed computer speed tells whether two runs can be compared.
import { spawn } from 'node:child_process';
import { chromium } from '@playwright/test';
import lighthouse from 'lighthouse';

const PORT = 3100;
const DEBUG_PORT = 9223;
const URLS = [`http://localhost:${PORT}/`, `http://localhost:${PORT}/work/research-connect-ai`];
const MIN = { performance: 0.9, accessibility: 0.95, 'best-practices': 0.95, seo: 0.95 };

async function waitFor(url, ms = 60_000) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    try {
      if ((await fetch(url)).ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error(`server did not start: ${url}`);
}

const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-p', String(PORT)], { stdio: 'ignore' });
let browser;
let failed = false;
try {
  await waitFor(URLS[0]);
  browser = await chromium.launch({ args: [`--remote-debugging-port=${DEBUG_PORT}`] });
  for (const url of URLS) {
    const { lhr } = await lighthouse(url, { port: DEBUG_PORT, output: 'json', logLevel: 'error' });
    const scores = Object.fromEntries(Object.keys(MIN).map((k) => [k, lhr.categories[k].score]));
    const bad = Object.entries(MIN).filter(([k, min]) => scores[k] < min);
    console.log(`${bad.length ? '✘' : '✔'} ${url}  ${Object.entries(scores).map(([k, v]) => `${k} ${Math.round(v * 100)}`).join(' · ')}  (computer speed ${Math.round(lhr.environment.benchmarkIndex)})`);
    for (const [k] of bad) {
      failed = true;
      const audits = Object.values(lhr.audits)
        .filter((a) => a.score !== null && a.score < 0.9 && lhr.categories[k].auditRefs.some((r) => r.id === a.id && r.weight > 0))
        .map((a) => `    - ${a.id}: ${a.displayValue ?? ''} (score ${a.score})`);
      console.log(`  ${k} below ${MIN[k]}:\n${audits.join('\n')}`);
    }
  }
} finally {
  await browser?.close();
  server.kill();
}
process.exit(failed ? 1 : 0);
