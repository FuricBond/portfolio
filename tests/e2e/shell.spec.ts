import { test, expect } from '@playwright/test';

const nav = (page: import('@playwright/test').Page) => page.getByRole('navigation', { name: 'Main' });

test('résumé pill opens the PDF in a new tab', async ({ page, request }) => {
  await page.goto('/');
  const resume = nav(page).getByRole('link', { name: /résumé/i });
  await expect(resume).toBeVisible();
  await expect(resume).toHaveAttribute('href', '/resume.pdf');
  await expect(resume).toHaveAttribute('target', '_blank');
  const res = await request.get('/resume.pdf');
  expect(res.status()).toBe(200);
  expect(res.headers()['content-type']).toContain('application/pdf');
});

test('wordmark links home and section links point at anchors', async ({ page }, info) => {
  test.skip(info.project.name === 'mobile', 'links are in the menu on mobile');
  await page.goto('/');
  await expect(nav(page).getByRole('link', { name: 'Vidal Deo' })).toHaveAttribute('href', '/');
  await expect(nav(page).getByRole('link', { name: 'Work' })).toHaveAttribute('href', '/#work');
  await expect(nav(page).getByRole('link', { name: 'About' })).toHaveAttribute('href', '/#about');
  await expect(nav(page).getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/#contact');
});

test('on phones the links collapse into a menu but the résumé stays visible', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'mobile only');
  await page.goto('/');
  await expect(nav(page).getByRole('link', { name: /résumé/i })).toBeVisible();
  await expect(nav(page).getByRole('link', { name: 'Work' })).toBeHidden();
  await nav(page).getByRole('button', { name: 'Menu' }).click();
  await expect(nav(page).getByRole('link', { name: 'Work' })).toBeVisible();
});

test('progress bar fills as the page scrolls', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => {
    const spacer = document.createElement('div');
    spacer.style.height = '5000px';
    document.body.appendChild(spacer);
  });
  const bar = page.getByTestId('scroll-progress');
  const before = await bar.evaluate((el) => getComputedStyle(el).transform);
  await page.evaluate(() => window.scrollTo(0, 2000));
  await expect
    .poll(() => bar.evaluate((el) => getComputedStyle(el).transform))
    .not.toBe(before);
});

test('footer credits Vidal and links out', async ({ page }) => {
  await page.goto('/');
  const footer = page.getByRole('contentinfo');
  await expect(footer).toContainText('Designed & built by Vidal Deo');
  await expect(footer.getByRole('link', { name: /github/i })).toHaveAttribute('href', 'https://github.com/FuricBond');
  await expect(footer.getByRole('link', { name: /linkedin/i })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/vidaldeo/',
  );
});
