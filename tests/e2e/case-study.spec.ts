import { test, expect } from '@playwright/test';

const PROJECTS = [
  { slug: 'research-connect-ai', title: 'ResearchConnect AI', next: 'etaflow' },
  { slug: 'etaflow', title: 'ETAFlow', next: 'smart-agriculture' },
  { slug: 'smart-agriculture', title: 'Smart Agriculture AI', next: 'lost-and-found' },
  { slug: 'lost-and-found', title: 'Lost & Found AI', next: 'research-connect-ai' },
];

for (const p of PROJECTS) {
  test(`case study renders: ${p.slug}`, async ({ page }) => {
    const bad: string[] = [];
    page.on('response', (r) => {
      if (r.status() >= 400) bad.push(`${r.status()} ${r.url()}`);
    });
    const res = await page.goto(`/work/${p.slug}`);
    expect(res?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveText(p.title);
    for (const id of ['problem', 'how-it-works', 'highlights', 'results']) await expect(page.locator(`#${id}`)).toHaveCount(1);
    await expect(page.getByRole('link', { name: /next project/i })).toHaveAttribute('href', `/work/${p.next}`);
    await expect(page.getByRole('link', { name: /all work/i })).toHaveAttribute('href', '/#work');
    const diagram = page.locator('#how-it-works svg[role="img"]');
    await expect(diagram).toHaveCount(1);
    await expect(diagram).toHaveAttribute('aria-label', /.{40,}/);
    await page.waitForTimeout(1000);
    expect(bad).toEqual([]);
  });
}

test('ETAFlow states my part and has no live demo', async ({ page }) => {
  await page.goto('/work/etaflow');
  await expect(page.getByText('My part')).toBeVisible();
  await expect(page.getByRole('link', { name: /live demo/i })).toHaveCount(0);
  await expect(page.getByRole('link', { name: /github/i }).first()).toHaveAttribute(
    'href',
    'https://github.com/chinmayeechoudhari/ETAFlow-Food-Delivery-Intelligence',
  );
});

test('ResearchConnect links its live demo and shows real screenshots', async ({ page }) => {
  await page.goto('/work/research-connect-ai');
  await expect(page.getByRole('link', { name: /live demo/i })).toHaveAttribute('href', 'https://research-connect-ai.vercel.app');
  await expect(page.locator('main img')).toHaveCount(4);
  await expect(page.locator('main [data-art]')).toHaveCount(0);
});

test('projects without screenshots show labelled artwork on their case study', async ({ page }) => {
  await page.goto('/work/smart-agriculture');
  const art = page.locator('main [data-art]');
  await expect(art).toHaveCount(4);
  for (let i = 0; i < 4; i++) await expect(art.nth(i)).toHaveAttribute('aria-label', /.{10,}/);
  await expect(page.locator('main img')).toHaveCount(0);
});

test('an unknown case study is a 404', async ({ page }) => {
  const res = await page.goto('/work/nope');
  expect(res?.status()).toBe(404);
});
