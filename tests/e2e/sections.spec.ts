import { test, expect } from '@playwright/test';

test('six experiments link to FuricBond repos, plus an all-repos link', async ({ page }) => {
  await page.goto('/');
  const list = page.locator('#experiments');
  const rows = list.locator('ul > li > a');
  await expect(rows).toHaveCount(6);
  for (let i = 0; i < 6; i++) await expect(rows.nth(i)).toHaveAttribute('href', /github\.com\/FuricBond\//);
  await expect(list.getByRole('link', { name: /all repositories/i })).toHaveAttribute('href', 'https://github.com/FuricBond');
});

test('contact has the email, GitHub, LinkedIn and résumé', async ({ page }) => {
  await page.goto('/');
  const contact = page.locator('#contact');
  await expect(contact.locator('a[href="mailto:vidaldeo2006@gmail.com"]')).toHaveCount(1);
  await expect(contact.getByRole('link', { name: /github/i })).toHaveAttribute('href', 'https://github.com/FuricBond');
  await expect(contact.getByRole('link', { name: /linkedin/i })).toHaveAttribute('href', 'https://www.linkedin.com/in/vidaldeo/');
  await expect(contact.getByRole('link', { name: /résumé/i })).toHaveAttribute('href', '/resume.pdf');
});

test('copy email still works, or falls back cleanly, without a Clipboard API', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true }),
  );
  await page.goto('/');
  const contact = page.locator('#contact');
  await contact.scrollIntoViewIfNeeded();
  await contact.getByRole('button', { name: /copy/i }).click();
  await expect(contact.getByText(/Copied ✓|Press Ctrl\+C/)).toBeVisible();
  expect(errors).toEqual([]);
});

test('with motion off every journey step is marked reached', async ({ page }, info) => {
  test.skip(info.project.name !== 'reduced', 'reduced only');
  await page.goto('/');
  const steps = page.locator('#journey li');
  await expect(steps).toHaveCount(4);
  for (let i = 0; i < 4; i++) await expect(steps.nth(i)).toHaveAttribute('data-reached', 'true');
});

test('the journey steps light up as the line reaches them', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'desktop only');
  await page.goto('/');
  const steps = page.locator('#journey li');
  await expect(steps.last()).not.toHaveAttribute('data-reached', 'true');
  await page.locator('#contact').scrollIntoViewIfNeeded();
  await expect(steps.last()).toHaveAttribute('data-reached', 'true', { timeout: 4000 });
});
