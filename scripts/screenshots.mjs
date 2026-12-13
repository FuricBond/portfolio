// Screenshot helper.
//   node scripts/screenshots.mjs fetch-rc        → ResearchConnect screenshots from its GitHub repo
//   node scripts/screenshots.mjs import <slug>   → assets/<slug>/*.{png,jpg,jpeg,webp} → public/work/<slug>/*.webp
// Every image is resized to 1440px wide and saved as WebP (quality 80).
import { mkdir, readdir, readFile } from 'node:fs/promises';
import { basename, extname, join } from 'node:path';
import sharp from 'sharp';

const WIDTH = 1440;
const QUALITY = 80;
const RC_BASE =
  'https://raw.githubusercontent.com/FuricBond/Research-Connect-AI/HEAD/frontend/e2e/visual.spec.ts-snapshots/';
const RC_FILES = {
  'search-results-light-1440-win32.png': 'search.webp',
  'dashboard-light-1440-win32.png': 'dashboard.webp',
  'workspace-item-light-1440-win32.png': 'workspace.webp',
  'applicants-light-1440-win32.png': 'applicants.webp',
  'administration-light-1440-win32.png': 'admin.webp',
};

async function toWebp(input, outPath) {
  const info = await sharp(input).resize({ width: WIDTH, withoutEnlargement: true }).webp({ quality: QUALITY }).toFile(outPath);
  console.log(`wrote ${outPath} (${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB)`);
}

async function fetchRc() {
  const out = join('public', 'work', 'research-connect-ai');
  await mkdir(out, { recursive: true });
  for (const [src, name] of Object.entries(RC_FILES)) {
    const res = await fetch(RC_BASE + src);
    if (!res.ok) throw new Error(`${src}: HTTP ${res.status}`);
    await toWebp(Buffer.from(await res.arrayBuffer()), join(out, name));
  }
}

async function importSlug(slug) {
  if (!/^[a-z0-9-]+$/.test(slug ?? '')) throw new Error('usage: import <slug>');
  const from = join('assets', slug);
  const out = join('public', 'work', slug);
  await mkdir(out, { recursive: true });
  const files = (await readdir(from)).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
  if (!files.length) throw new Error(`no images in ${from}`);
  for (const f of files) await toWebp(await readFile(join(from, f)), join(out, `${basename(f, extname(f))}.webp`));
}

const [cmd, arg] = process.argv.slice(2);
if (cmd === 'fetch-rc') await fetchRc();
else if (cmd === 'import') await importSlug(arg);
else {
  console.error('usage: node scripts/screenshots.mjs fetch-rc | import <slug>');
  process.exit(2);
}
