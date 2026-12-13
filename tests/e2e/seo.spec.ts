import { test, expect } from '@playwright/test';

const ROUTES = ['/', '/work/research-connect-ai', '/work/etaflow', '/work/smart-agriculture', '/work/lost-and-found'];

test('sitemap lists the five pages', async ({ request }) => {
  const xml = await (await request.get('/sitemap.xml')).text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
  expect(locs.sort()).toEqual([...ROUTES].sort());
});

test('robots allows everything and points at the sitemap', async ({ request }) => {
  const txt = await (await request.get('/robots.txt')).text();
  expect(txt).toMatch(/User-Agent: \*/i);
  expect(txt).toMatch(/Allow: \//);
  expect(txt).toMatch(/Sitemap: .*\/sitemap\.xml/);
});

test('home has a title, an OG image and Person structured data', async ({ page, request }) => {
  await page.goto('/');
  await expect(page).toHaveTitle('Vidal Deo · AI & Data Science · ML, MLOps & Full-stack');
  const og = await page.locator('meta[property="og:image"]').first().getAttribute('content');
  expect(og).toBeTruthy();
  const img = await request.get(new URL(og!).pathname);
  expect(img.status()).toBe(200);
  expect(img.headers()['content-type']).toContain('image/png');
  const ld = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!);
  expect(ld).toMatchObject({
    '@type': 'Person',
    name: 'Vidal Deo',
    alumniOf: { name: 'Vishwakarma Institute of Technology, Pune' },
    sameAs: ['https://github.com/FuricBond', 'https://www.linkedin.com/in/vidaldeo/'],
  });
});

test('case studies have their own titles and OG images', async ({ page, request }) => {
  for (const [slug, title] of [
    ['research-connect-ai', 'ResearchConnect AI'],
    ['etaflow', 'ETAFlow'],
  ]) {
    await page.goto(`/work/${slug}`);
    await expect(page).toHaveTitle(`${title} · Case study · Vidal Deo`);
    const og = await page.locator('meta[property="og:image"]').first().getAttribute('content');
    expect(new URL(og!).pathname).toContain(`/work/${slug}/opengraph-image`);
    expect((await request.get(new URL(og!).pathname)).status()).toBe(200);
  }
});

test('there is a favicon', async ({ page }) => {
  await page.goto('/');
  const href = await page.locator('link[rel="icon"]').first().getAttribute('href');
  expect(href).toBeTruthy();
});

test('unknown pages show the styled 404', async ({ page }) => {
  const res = await page.goto('/nope');
  expect(res?.status()).toBe(404);
  await expect(page.getByText('Model returned 404')).toBeVisible();
  await expect(page.getByRole('link', { name: /back home/i })).toHaveAttribute('href', '/');
});
