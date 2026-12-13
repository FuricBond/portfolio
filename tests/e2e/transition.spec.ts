import { test, expect } from '@playwright/test';

/** Count document.startViewTransition calls (React's <ViewTransition> drives the browser API). */
async function countViewTransitions(page: import('@playwright/test').Page) {
  await page.addInitScript(() => {
    const w = window as unknown as { __vt: number };
    w.__vt = 0;
    const orig = document.startViewTransition?.bind(document);
    if (orig) {
      document.startViewTransition = ((...args: Parameters<typeof orig>) => {
        w.__vt++;
        return orig(...args);
      }) as typeof document.startViewTransition;
    }
  });
}

test('opening a case study from its card runs a view transition', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'desktop only');
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await countViewTransitions(page);
  await page.goto('/');
  const card = page.locator('#work article').first();
  await card.scrollIntoViewIfNeeded();
  await card.getByRole('link', { name: /case study/i }).click();
  await expect(page).toHaveURL(/\/work\/research-connect-ai$/);
  await expect(page.locator('h1')).toHaveText('ResearchConnect AI');
  expect(await page.evaluate(() => (window as unknown as { __vt: number }).__vt)).toBeGreaterThan(0);
  expect(errors).toEqual([]);
});

test('with motion off the card still opens its case study cleanly', async ({ page }, info) => {
  test.skip(info.project.name !== 'reduced', 'reduced only');
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto('/');
  await page.locator('#work article').first().getByRole('link', { name: /case study/i }).click();
  await expect(page).toHaveURL(/\/work\/research-connect-ai$/);
  await expect(page.locator('h1')).toBeVisible();
  expect(errors).toEqual([]);
});
