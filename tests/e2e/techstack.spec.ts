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

test('choosing a skill lights up its tools and drains the colour from the rest', async ({ page }, info) => {
  await page.goto('/');
  const section = page.locator('#tech-stack');
  await section.scrollIntoViewIfNeeded();
  if (info.project.name === 'desktop') await expect(page.locator('#tech-stack[data-physics="on"]')).toHaveCount(1, { timeout: 3000 });
  const key = page.getByTestId('tool-colours');
  const button = (name: string) => key.getByRole('button', { name, exact: true });
  const lit = section.locator('li:not([data-dim])');

  await button('MLOps').click();
  await expect(button('MLOps')).toHaveAttribute('aria-pressed', 'true');
  await expect(lit).toHaveText(['Docker', 'AWS', 'GitHub Actions', 'Grafana']);
  await expect(section.getByRole('status')).toHaveText('MLOps: Docker, AWS, GitHub Actions, Grafana');
  await expect(section.locator('li[data-dim]').first()).toHaveCSS('color', 'rgb(158, 158, 158)');

  // Another choice replaces the first, also from the keyboard.
  await button('Languages').press('Enter');
  await expect(button('MLOps')).toHaveAttribute('aria-pressed', 'false');
  await expect(lit.first()).toHaveText('Python');
  await expect(lit.filter({ hasText: 'Docker' })).toHaveCount(0);

  // The same button again shows everything.
  await button('Languages').click();
  await expect(section.locator('li[data-dim]')).toHaveCount(0);
  await expect(section.getByRole('status')).toHaveText('');
});

test('the chosen balls hop, and still land inside the box', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'desktop only');
  await page.goto('/');
  await page.locator('#tech-stack').scrollIntoViewIfNeeded();
  await expect(page.locator('#tech-stack[data-physics="on"]')).toHaveCount(1, { timeout: 3000 });
  const heightOf = (name: string) => page.locator('#tech-stack li', { hasText: name }).evaluate((el) => el.getBoundingClientRect().top);
  // Wait until the pile lies still.
  await expect.poll(async () => { const a = await heightOf('Docker'); await page.waitForTimeout(300); return Math.abs(a - (await heightOf('Docker'))); }, { timeout: 15000 }).toBeLessThan(0.5);
  const rest = await heightOf('Docker');
  await page.getByTestId('tool-colours').getByRole('button', { name: 'MLOps' }).click();
  await expect.poll(async () => rest - (await heightOf('Docker')), { intervals: [30] }).toBeGreaterThan(12);
  await expect.poll(() => ballsOutsideBox(page), { timeout: 8000 }).toEqual([]);
});
