import { test, expect } from 'vitest';
import { copyText } from '@/lib/clipboard';

function fakeDoc(execResult: boolean | 'throw') {
  const removed: unknown[] = [];
  const doc = {
    removed,
    createElement: () => ({ value: '', style: {}, setAttribute() {}, select() {}, remove() { removed.push(this); } }),
    body: { appendChild() {} },
    execCommand: () => {
      if (execResult === 'throw') throw new Error('nope');
      return execResult;
    },
  };
  return doc as unknown as Document & { removed: unknown[] };
}

const nav = (clipboard: unknown) => ({ clipboard }) as unknown as Navigator;

test('uses the Clipboard API when it works', async () => {
  let written = '';
  const n = nav({ writeText: async (t: string) => void (written = t) });
  await expect(copyText('hi@x.dev', n, fakeDoc(false))).resolves.toBe('copied');
  expect(written).toBe('hi@x.dev');
});

test('falls back to execCommand when the Clipboard API rejects', async () => {
  const n = nav({ writeText: () => Promise.reject(new Error('denied')) });
  await expect(copyText('a', n, fakeDoc(true))).resolves.toBe('copied');
});

test('falls back to execCommand when there is no Clipboard API', async () => {
  const doc = fakeDoc(true);
  await expect(copyText('a', nav(undefined), doc)).resolves.toBe('copied');
  expect(doc.removed).toHaveLength(1);
});

test('reports failure when both paths fail', async () => {
  await expect(copyText('a', nav(undefined), fakeDoc(false))).resolves.toBe('failed');
});

test('never throws, even when execCommand throws', async () => {
  await expect(copyText('a', nav(undefined), fakeDoc('throw'))).resolves.toBe('failed');
});
