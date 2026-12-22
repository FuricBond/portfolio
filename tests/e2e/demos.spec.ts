import { test, expect } from '@playwright/test';

test.describe('Lost & Found match demo', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/work/lost-and-found#try-it');
  });

  test('ranks sample items with the real weights and says the data is a sample', async ({ page }) => {
    const demo = page.locator('#try-it');
    await expect(demo).toContainText(/sample/i);
    const rows = demo.locator('ol > li');
    await expect(rows).toHaveCount(4);
    await expect(rows.first()).toContainText('Black backpack');
    await expect(rows.first()).toContainText('0.74');
    await expect(demo.getByRole('slider')).toHaveCount(4);
  });

  test('moving a signal re-ranks the list, and Reset puts it back', async ({ page }) => {
    const demo = page.locator('#try-it');
    const rows = demo.locator('ol > li');
    // The black backpack is selected first; take it 50 km away and break its keypoint match.
    await demo.getByRole('slider', { name: /distance/i }).fill('50');
    await demo.getByRole('slider', { name: /keypoints/i }).fill('0');
    await expect(rows.first()).not.toContainText('Black backpack');
    await expect(demo.getByRole('status')).toContainText(/no item/i);
    await demo.getByRole('button', { name: /reset/i }).click();
    await expect(rows.first()).toContainText('Black backpack');
  });

  test('choosing another item points the sliders at it', async ({ page }) => {
    const demo = page.locator('#try-it');
    const distance = demo.getByRole('slider', { name: /distance/i });
    await expect(distance).toHaveValue('2');
    await demo.getByRole('button', { name: /grey backpack/i }).click();
    await expect(distance).toHaveValue('38');
    await expect(demo.getByRole('button', { name: /grey backpack/i })).toHaveAttribute('aria-pressed', 'true');
  });

  test('sliders work from the keyboard', async ({ page }) => {
    const distance = page.locator('#try-it').getByRole('slider', { name: /distance/i });
    await distance.focus();
    await page.keyboard.press('ArrowRight');
    await expect(distance).toHaveValue('3');
  });
});

test('the home page patent section links straight to the match demo', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#patent').getByRole('link', { name: /try/i })).toHaveAttribute('href', '/work/lost-and-found#try-it');
});
