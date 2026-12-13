import { test, expect } from '@playwright/test';

test('without physics the tools are a plain list of 17 pills', async ({ page }, info) => {
  test.skip(info.project.name === 'desktop', 'mobile and reduced only');
  await page.goto('/');
  const section = page.locator('#tech-stack');
  await section.scrollIntoViewIfNeeded();
  await expect(section.locator('ul > li')).toHaveCount(17);
  await expect(section.locator('ul')).toBeVisible();
  await page.waitForTimeout(1500);
  await expect(page.locator('[data-physics="on"]')).toHaveCount(0);
});

/** Ids of tools whose ball centre is outside the visible physics box. */
async function ballsOutsideBox(page: import('@playwright/test').Page) {
  return page.evaluate(() => {
    const box = document.querySelector('#tech-stack [data-physics-box]')!.getBoundingClientRect();
    return [...document.querySelectorAll<HTMLLIElement>('#tech-stack li')]
      .filter((li) => {
        const r = li.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        return cx < box.left || cx > box.right || cy < box.top || cy > box.bottom;
      })
      .map((li) => li.textContent);
  });
}

test('every ball settles inside the box, also after a resize', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'desktop only');
  await page.goto('/');
  await page.locator('#tech-stack').scrollIntoViewIfNeeded();
  await expect(page.locator('#tech-stack[data-physics="on"]')).toHaveCount(1, { timeout: 3000 });
  await expect.poll(() => ballsOutsideBox(page), { timeout: 8000 }).toEqual([]);
  await page.setViewportSize({ width: 900, height: 900 });
  await page.locator('#tech-stack').scrollIntoViewIfNeeded();
  await expect.poll(() => ballsOutsideBox(page), { timeout: 8000 }).toEqual([]);
});

test('shrinking below tablet width turns physics off and shows the pill list', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'desktop only');
  await page.goto('/');
  await page.locator('#tech-stack').scrollIntoViewIfNeeded();
  await expect(page.locator('#tech-stack[data-physics="on"]')).toHaveCount(1, { timeout: 3000 });
  await page.setViewportSize({ width: 600, height: 900 });
  await expect(page.locator('#tech-stack[data-physics="on"]')).toHaveCount(0, { timeout: 3000 });
});

test('on desktop the physics loads only once the section is in view', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'desktop only');
  await page.goto('/');
  const section = page.locator('#tech-stack');
  await expect(section.locator('ul > li')).toHaveCount(17);
  for (const name of ['Python', 'PyTorch', 'GitHub Actions', 'C++']) await expect(section).toContainText(name);
  await page.waitForTimeout(1000);
  await expect(page.locator('[data-physics="on"]')).toHaveCount(0);
  await section.scrollIntoViewIfNeeded();
  await expect(page.locator('#tech-stack[data-physics="on"]')).toHaveCount(1, { timeout: 3000 });
});
