import { test, expect } from '@playwright/test';

const SLUGS = ['research-connect-ai', 'etaflow', 'smart-agriculture', 'lost-and-found'];

test('four project cards link to their case studies', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('#work article');
  await expect(cards).toHaveCount(4);
  for (const [i, slug] of SLUGS.entries()) {
    await expect(cards.nth(i).getByRole('link', { name: /case study/i })).toHaveAttribute('href', `/work/${slug}`);
  }
});

test('only ResearchConnect has a live link', async ({ page }) => {
  await page.goto('/');
  const live = page.locator('#work').getByRole('link', { name: /live/i });
  await expect(live).toHaveCount(1);
  await expect(live).toHaveAttribute('href', 'https://research-connect-ai.vercel.app');
});

test('projects without screenshots show their artwork', async ({ page }) => {
  await page.goto('/');
  const cards = page.locator('#work article');
  await expect(cards.nth(0).locator('[data-art]')).toHaveCount(0);
  await expect(cards.nth(0).locator('img')).toHaveCount(1);
  for (const i of [1, 2, 3]) await expect(cards.nth(i).locator('[data-art]')).toHaveCount(1);
});

test('no image, script or document request fails', async ({ page }) => {
  const bad: string[] = [];
  page.on('response', (r) => {
    if (r.status() >= 400) bad.push(`${r.status()} ${r.url()}`);
  });
  await page.goto('/');
  await page.locator('#work').scrollIntoViewIfNeeded();
  const img = page.locator('#work article').first().locator('img');
  await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth > 0)).toBe(true);
  await page.waitForTimeout(1500);
  expect(bad).toEqual([]);
});

test('on phones the work track swipes instead of pinning', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'mobile only');
  await page.goto('/');
  await expect(page.locator('.pin-spacer #work')).toHaveCount(0);
  const snap = await page.getByTestId('work-track').evaluate((el) => getComputedStyle(el).scrollSnapType);
  expect(snap).toContain('x');
});

test('with motion off the cards sit in a plain two-column grid', async ({ page }, info) => {
  test.skip(info.project.name !== 'reduced', 'reduced only');
  await page.goto('/');
  const cards = page.locator('#work article');
  const [first, second, third] = await Promise.all([0, 1, 2].map(async (i) => (await cards.nth(i).boundingBox())!));
  expect(second.y).toBe(first.y);
  expect(second.x).toBeGreaterThan(first.x + first.width - 1);
  expect(third.y).toBeGreaterThan(first.y + first.height - 1);
  await expect(page.locator('.pin-spacer #work')).toHaveCount(0);
});

/** Scroll through the pinned section and record which cards' "Case study" links were ever fully on screen. */
async function linksSeenDuringPin(page: import('@playwright/test').Page) {
  const { start, end } = await page.locator('.pin-spacer').evaluate((el) => {
    const top = el.getBoundingClientRect().top + window.scrollY;
    return { start: top, end: top + el.getBoundingClientRect().height - window.innerHeight };
  });
  const seen = new Set<number>();
  for (let y = start; y <= end + 1; y += 80) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(120);
    const visible = await page.locator('#work article').evaluateAll((cards) =>
      cards.map((c) => {
        const r = c.querySelector('a[href^="/work/"]')!.getBoundingClientRect();
        return r.top >= 0 && r.bottom <= window.innerHeight && r.left >= 0 && r.right <= window.innerWidth;
      }),
    );
    visible.forEach((v, i) => v && seen.add(i));
  }
  return [...seen].sort();
}

for (const size of [
  { width: 1366, height: 657 },
  { width: 1536, height: 730 },
  { width: 1440, height: 900 },
]) {
  test(`every card's links come on screen during the pin at ${size.width}×${size.height}`, async ({ page }, info) => {
    test.skip(info.project.name !== 'desktop', 'desktop only');
    await page.setViewportSize(size);
    await page.goto('/');
    await expect(page.locator('.pin-spacer #work')).toHaveCount(1);
    expect(await linksSeenDuringPin(page)).toEqual([0, 1, 2, 3]);
  });
}

test('on very short desktop screens the cards become a grid instead of pinning', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'desktop only');
  await page.setViewportSize({ width: 1280, height: 600 });
  await page.goto('/');
  await expect(page.locator('.pin-spacer #work')).toHaveCount(0);
  const { sw, iw } = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth }));
  expect(sw).toBeLessThanOrEqual(iw);
  const boxes = await page.locator('#work article').evaluateAll((cs) => cs.map((c) => c.getBoundingClientRect().right));
  boxes.forEach((right) => expect(right).toBeLessThanOrEqual(1280));
});

test('tabbing through the pinned cards keeps each focused link on screen', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'desktop only');
  await page.goto('/');
  await page.locator('#hero').getByRole('link', { name: 'Download résumé' }).focus();
  const offscreen: string[] = [];
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    await page.waitForTimeout(350);
    const f = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement;
      if (!el.closest('#work article')) return null;
      const r = el.getBoundingClientRect();
      const on = r.left >= 0 && r.right <= window.innerWidth && r.top >= 0 && r.bottom <= window.innerHeight;
      return { on, label: `${el.closest('article')!.querySelector('h3')!.textContent} → ${el.textContent}` };
    });
    if (f && !f.on) offscreen.push(f.label);
  }
  expect(offscreen).toEqual([]);
});

test('on desktop with motion on the section pins and the track moves sideways', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'desktop only');
  await page.goto('/');
  await expect(page.locator('.pin-spacer #work')).toHaveCount(1);
  const track = page.getByTestId('work-track');
  const before = (await track.boundingBox())!.x;
  const top = await page.locator('.pin-spacer').evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
  await page.evaluate((y) => window.scrollTo(0, y + 900), top);
  await expect.poll(async () => (await track.boundingBox())!.x, { timeout: 4000 }).toBeLessThan(before - 100);
});
