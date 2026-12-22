import { test, expect } from '@playwright/test';

test('hero name, pitch and résumé link are in the server HTML', async ({ request }) => {
  const html = await (await request.get('/')).text();
  expect(html).toMatch(/<h1[^>]*>[\s\S]*?vidal deo[\s\S]*?<\/h1>/i);
  expect(html).toContain('I train models and ship them');
  expect(html).toContain('href="/resume.pdf"');
});

test('hero buttons point at the work section and the résumé', async ({ page }) => {
  await page.goto('/');
  const hero = page.locator('#hero');
  await expect(hero.getByRole('link', { name: 'See my projects' })).toHaveAttribute('href', '#work');
  await expect(hero.getByRole('link', { name: 'Download résumé' })).toHaveAttribute('href', '/resume.pdf');
  await expect(hero).toContainText('Open to ML & MLOps internships');
});

test('the dot portrait canvas is decorative', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#hero canvas')).toHaveAttribute('aria-hidden', 'true');
});

test('the role roller cycles when motion is on', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'desktop only');
  await page.goto('/');
  const roller = page.getByTestId('role-roller');
  await expect(roller).toHaveText('ML ENGINEER');
  await expect(roller).toHaveText('MLOPS BUILDER', { timeout: 4000 });
});

test('with motion off the roller stays on the first role', async ({ page }, info) => {
  test.skip(info.project.name !== 'reduced', 'reduced only');
  await page.goto('/');
  const roller = page.getByTestId('role-roller');
  await expect(roller).toHaveText('ML ENGINEER');
  await page.waitForTimeout(3000);
  await expect(roller).toHaveText('ML ENGINEER');
});

test('roles are announced once as static text', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#hero')).toContainText('ML engineer, MLOps builder, full-stack developer');
  await expect(page.getByTestId('role-roller')).toHaveAttribute('aria-hidden', 'true');
});

test('on phones the hero name fits the screen', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'mobile only');
  await page.goto('/');
  const box = (await page.locator('#hero h1').boundingBox())!;
  expect(box.x).toBeGreaterThanOrEqual(0);
  expect(box.x + box.width).toBeLessThanOrEqual(375);
});
