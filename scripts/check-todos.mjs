// Lists every TODO(vidal) left in the site's content and exits 1 if any remain.
//   node scripts/check-todos.mjs
import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';

const ROOT = join('src', 'content');

async function* files(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) yield* files(p);
    else if (/\.(ts|tsx|md|mdx)$/.test(entry.name)) yield p;
  }
}

const found = [];
for await (const file of files(ROOT)) {
  const lines = (await readFile(file, 'utf8')).split(/\r?\n/);
  lines.forEach((line, i) => {
    if (line.includes('TODO(vidal)')) found.push(`${relative('.', file)}:${i + 1}  ${line.trim()}`);
  });
}

if (found.length) {
  console.log(`${found.length} TODO(vidal) left before launch:\n`);
  for (const f of found) console.log(`  ${f}`);
  process.exit(1);
}
console.log('No TODO(vidal) left in src/content.');
