import AxeBuilder from '@axe-core/playwright';
import { test, expect } from '@playwright/test';

const ROUTES = ['/', '/work/research-connect-ai', '/work/etaflow', '/work/smart-agriculture', '/work/lost-and-found'];

for (const route of ROUTES) {
  test.describe(`quality: ${route}`, () => {
    test('no serious or critical accessibility violations', async ({ page }) => {
      await page.goto(route);
      await page.waitForTimeout(800);
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
      const bad = violations
        .filter((v) => v.impact === 'serious' || v.impact === 'critical')
        .map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(' | ')}`);
      expect(bad).toEqual([]);
    });

    test('no sideways page scroll on phones', async ({ page }, info) => {
      test.skip(info.project.name !== 'mobile', 'mobile only');
      await page.goto(route);
      for (const width of [375, 320]) {
        await page.setViewportSize({ width, height: 812 });
        await page.waitForTimeout(500);
        // Compare with the real screen: on phones innerWidth grows to fit an overflowing page, hiding the bug.
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      }
    });

    test('with motion off nothing loops or pins and every heading shows', async ({ page }, info) => {
      test.skip(info.project.name !== 'reduced', 'reduced only');
      await page.goto(route);
      const looping = await page.evaluate(() =>
        [...document.querySelectorAll('*')]
          .filter((el) => {
            const s = getComputedStyle(el);
            return s.animationName !== 'none' && s.animationIterationCount === 'infinite';
          })
          .map((el) => el.className.toString()),
      );
      expect(looping).toEqual([]);
      await expect(page.locator('.pin-spacer')).toHaveCount(0);
      const headings = page.locator('main h2');
      const n = await headings.count();
      expect(n).toBeGreaterThan(0);
      for (let i = 0; i < n; i++) {
        await headings.nth(i).scrollIntoViewIfNeeded();
        await expect(headings.nth(i)).toBeVisible();
      }
    });

    test('no phone number and no vidal.dev in the HTML', async ({ request }) => {
      const html = await (await request.get(route)).text();
      expect(html).not.toMatch(/(?:\+91[\s-]?)?\b[6-9]\d{4}[\s-]?\d{5}\b/);
      expect(html).not.toMatch(/vidal\.dev/);
    });
  });
}
