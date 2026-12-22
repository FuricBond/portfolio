import { test, expect, type Page } from '@playwright/test';

/** Lines whose mask is too short to show letters that hang below the baseline (g, y, p). */
const clippedLines = (page: Page) =>
  page.locator('main :is(h1, h2)').evaluateAll((hs) =>
    hs.flatMap((h) => {
      const size = parseFloat(getComputedStyle(h).fontSize);
      return [...h.children]
        .filter((c) => getComputedStyle(c).overflow === 'clip')
        .filter((c) => c.getBoundingClientRect().height < size * 1.12)
        .map((c) => c.textContent);
    }),
  );

for (const route of ['/', '/work/lost-and-found']) {
  test(`heading letters are not cut off at the bottom: ${route}`, async ({ page }, info) => {
    test.skip(info.project.name === 'reduced', 'headings are only masked with motion on');
    await page.goto(route);
    await expect.poll(() => page.locator('main h2 > div').count()).toBeGreaterThan(0);
    expect(await clippedLines(page)).toEqual([]);
  });
}
