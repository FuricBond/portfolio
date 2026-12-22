import { test, expect } from '@playwright/test';

test('arrow keys move between the what-I-do tabs', async ({ page }) => {
  await page.goto('/');
  const about = page.locator('#about');
  const ml = about.getByRole('tab', { name: 'ML', exact: true });
  await expect(ml).toHaveAttribute('aria-selected', 'true');
  await expect(about.getByRole('tabpanel')).toContainText('Models that learn.');
  await ml.focus();
  await page.keyboard.press('ArrowRight');
  const mlops = about.getByRole('tab', { name: 'MLOps' });
  await expect(mlops).toHaveAttribute('aria-selected', 'true');
  await expect(mlops).toBeFocused();
  await expect(about.getByRole('tabpanel')).toContainText('Pipelines that ship.');
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  await expect(about.getByRole('tab', { name: 'Full-stack' })).toHaveAttribute('aria-selected', 'true');
});

test('clicking a tab swaps the panel', async ({ page }) => {
  await page.goto('/');
  await page.locator('#about').getByRole('tab', { name: 'Full-stack' }).click();
  await expect(page.locator('#about').getByRole('tabpanel')).toContainText('Products people use.');
});

test('the dot wave is decorative', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#about canvas')).toHaveAttribute('aria-hidden', 'true');
});

test('the patent spotlight shows the published application', async ({ page }) => {
  await page.goto('/');
  const patent = page.locator('#patent');
  await patent.scrollIntoViewIfNeeded();
  await expect(patent.getByText('202621012931')).toBeVisible();
  await expect(patent).toContainText('Published');
  await expect(patent).toContainText('Automated Image-Based System for Identifying Lost and Found Items');
});
