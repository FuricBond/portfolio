import { test, expect } from '@playwright/test';

const FINAL = ['58K+', '115K+', '94.59%', '111', '1'];

test('with motion off the proof strip shows final values', async ({ page }, info) => {
  test.skip(info.project.name !== 'reduced', 'reduced only');
  await page.goto('/');
  await expect(page.getByTestId('stat-value')).toHaveText(FINAL);
});

test('the proof strip counts up to the final values once in view', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'desktop only');
  await page.goto('/');
  await page.getByTestId('proof-strip').scrollIntoViewIfNeeded();
  await page.waitForTimeout(2000);
  await expect(page.getByTestId('stat-value')).toHaveText(FINAL);
});

test('final values are in the server HTML for screen readers and no-JS readers', async ({ request }) => {
  const html = await (await request.get('/')).text();
  for (const v of ['58K+ research papers indexed', '94.59% disease detection accuracy', '1 patent application published']) {
    expect(html).toContain(v);
  }
});
