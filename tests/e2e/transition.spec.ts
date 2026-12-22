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

/** Whether the page has a visible fade-in. Motion off keeps the animation but makes it last no time. */
const fadesIn = (page: import('@playwright/test').Page) =>
  page.locator('main').evaluate((el) => {
    const { animationName, animationDuration } = getComputedStyle(el);
    return animationName === 'page-in' && parseFloat(animationDuration) > 0.01;
  });

test('a case study opened from a link shows at once, without fading in', async ({ page }) => {
  await page.goto('/work/research-connect-ai');
  await page.waitForLoadState('networkidle');
  expect(await fadesIn(page)).toBe(false);
});

test('moving to a case study inside the site fades it in, unless motion is off', async ({ page }, info) => {
  await page.goto('/work/research-connect-ai');
  await page.getByRole('link', { name: /etaflow/i }).last().click();
  await expect(page).toHaveURL(/\/work\/etaflow$/);
  await expect(page.locator('h1')).toHaveText('ETAFlow');
  expect(await fadesIn(page)).toBe(info.project.name !== 'reduced');
});
