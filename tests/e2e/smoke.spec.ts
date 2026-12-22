import { test, expect } from '@playwright/test';

test('home renders wordmark on the charcoal background', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Vidal Deo').first()).toBeVisible();
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).toBe('rgb(20, 20, 20)');
});
