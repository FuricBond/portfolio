import { test, expect, type Page } from '@playwright/test';

const CASES = ['/work/research-connect-ai', '/work/etaflow', '/work/smart-agriculture', '/work/lost-and-found'];
const AVAILABILITY = 'Open to ML & MLOps internships · Summer 2027';

test('nothing on the site says "coming soon"', async ({ request }) => {
  const pages = await Promise.all(['/', ...CASES].map(async (r) => (await request.get(r)).text()));
  pages.forEach((html) => expect(html).not.toMatch(/coming soon/i));
});

/** Lines whose mask is too short to show letters that hang below the baseline (g, y, p). */
const clippedLines = (page: Page) =>
  page.locator('main :is(h1, h2)').evaluateAll((hs) =>
    hs.flatMap((h) => {
      const size = parseFloat(getComputedStyle(h).fontSize);
      return [...h.children]
        .filter((c) => getComputedStyle(c).overflow === 'clip')
        .filter((c) => c.getBoundingClientRect().height < size * 1.12)
        .map((c) => c.textContent);
    }),
  );

for (const route of ['/', '/work/lost-and-found']) {
  test(`heading letters are not cut off at the bottom: ${route}`, async ({ page }, info) => {
    test.skip(info.project.name === 'reduced', 'headings are only masked with motion on');
    await page.goto(route);
    await expect.poll(() => page.locator('main h2 > div').count()).toBeGreaterThan(0);
    expect(await clippedLines(page)).toEqual([]);
  });
}

test('the Motion button never floats over the page', async ({ page }, info) => {
  await page.goto('/');
  if (info.project.name === 'mobile') {
    await expect(page.getByRole('button', { name: 'Motion' })).toHaveCount(0);
    await page.getByRole('button', { name: 'Menu' }).click();
  }
  const toggle = page.getByRole('navigation', { name: 'Main' }).getByRole('button', { name: 'Motion' });
  await expect(toggle).toHaveCount(1);
  await expect(toggle).toBeVisible();
});

test('recruiters see the role and the dates in the hero and the contact section', async ({ page }) => {
  await page.goto('/');
  const badge = page.locator('#hero').getByText(AVAILABILITY);
  await expect(badge).toBeInViewport();
  await expect(page.locator('#contact').getByText(AVAILABILITY)).toHaveCount(1);
});

for (const route of CASES) {
  test(`case study ends with a way to get in touch: ${route}`, async ({ page }) => {
    await page.goto(route);
    const cta = page.getByRole('region', { name: /hiring/i });
    await expect(cta).toContainText(AVAILABILITY);
    await expect(cta.getByRole('link', { name: /email/i })).toHaveAttribute('href', 'mailto:vidaldeo2006@gmail.com');
    await expect(cta.getByRole('link', { name: /résumé/i })).toHaveAttribute('href', '/resume.pdf');
  });
}

test('on phones no portrait dots sit behind the hero text', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'mobile only');
  await page.goto('/');
  await page.waitForTimeout(3500);
  const lit = await page.evaluate(() => {
    const canvas = document.querySelector<HTMLCanvasElement>('#hero canvas')!;
    const label = document.querySelector('#hero .label-mono')!.getBoundingClientRect();
    const box = canvas.getBoundingClientRect();
    const k = canvas.width / box.width;
    const y = Math.round((label.top - box.top) * k);
    const count = (y0: number, h: number) => {
      const px = canvas.getContext('2d')!.getImageData(0, y0, canvas.width, h).data;
      let n = 0;
      for (let i = 3; i < px.length; i += 4) if (px[i] > 8) n++;
      return n;
    };
    return { behindText: count(y, canvas.height - y), portrait: count(0, y) };
  });
  expect(lit.portrait).toBeGreaterThan(2000);
  expect(lit.behindText).toBe(0);
});

test('the whole email address is readable on phones', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'mobile only');
  await page.goto('/');
  for (const width of [375, 320]) {
    await page.setViewportSize({ width, height: 812 });
    const cut = await page.locator('#contact a[href^="mailto:"]').evaluate((el) => el.scrollWidth - el.clientWidth);
    expect(cut).toBeLessThanOrEqual(0);
  }
});
