import { test, expect } from '@playwright/test';

for (const size of [
  { width: 1440, height: 900 },
  { width: 1366, height: 657 },
]) {
  for (const target of ['Contact', 'About']) {
    test(`nav "${target}" from a case study lands on the section at ${size.width}×${size.height}`, async ({ page }, info) => {
      test.skip(info.project.name !== 'desktop', 'desktop only');
      await page.setViewportSize(size);
      // Slow the CPU like a modest laptop: the bug is a race between the hash scroll and the pin spacer.
      const cdp = await page.context().newCDPSession(page);
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 6 });
      await page.goto('/work/etaflow');
      await page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: target }).click();
      const id = target === 'Contact' ? 'contact' : 'about';
      await expect(page).toHaveURL(new RegExp(`/#${id}$`));
      await expect
        .poll(() => page.locator(`#${id}`).evaluate((el) => Math.round(el.getBoundingClientRect().top)), { timeout: 5000 })
        .toBeLessThan(200);
      expect(await page.locator(`#${id}`).evaluate((el) => el.getBoundingClientRect().top)).toBeGreaterThan(-100);
    });
  }
}
