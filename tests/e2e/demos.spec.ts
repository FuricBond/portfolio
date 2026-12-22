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

test.describe('ResearchConnect fusion demo', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/work/research-connect-ai#try-it');
  });

  test('fuses both searches and puts a paper found by both on top', async ({ page }) => {
    const demo = page.locator('#try-it');
    await expect(demo).toContainText(/sample/i);
    const top = demo.getByRole('list', { name: /fused/i }).locator('> li').first();
    await expect(top).toContainText(/keyword #\d/i);
    await expect(top).toContainText(/meaning #\d/i);
  });

  test('switching a search off fuses only what is left', async ({ page }) => {
    const demo = page.locator('#try-it');
    const fused = demo.getByRole('list', { name: /fused/i }).locator('> li');
    const both = await fused.count();
    await demo.getByRole('switch', { name: /meaning/i }).click();
    await expect(fused).toHaveCount(4);
    expect(both).toBeGreaterThan(4);
    for (let i = 0; i < 4; i++) await expect(fused.nth(i)).not.toContainText(/meaning #/i);
    await demo.getByRole('switch', { name: /keyword/i }).click();
    await expect(demo).toContainText(/both searches are off/i);
  });

  test('choosing another query changes the results', async ({ page }) => {
    const demo = page.locator('#try-it');
    const top = demo.getByRole('list', { name: /fused/i }).locator('> li').first();
    const before = await top.textContent();
    await demo.getByRole('radio').nth(1).check({ force: true });
    await expect(top).not.toHaveText(before!);
  });
});
