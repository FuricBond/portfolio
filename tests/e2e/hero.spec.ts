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
  await expect(hero).toContainText('Open to ML and MLOps internships');
});

test('the dot portrait canvas is decorative', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#hero canvas')).toHaveAttribute('aria-hidden', 'true');
});

test('the role roller cycles when motion is on', async ({ page }, info) => {
  test.skip(info.project.name !== 'desktop', 'desktop only');
  await page.goto('/');
  const roller = page.getByTestId('role-roller');
  await expect(roller).toHaveText('ML engineer');
  await expect(roller).toHaveText('MLOps builder', { timeout: 4000 });
});

test('with motion off the roller stays on the first role', async ({ page }, info) => {
  test.skip(info.project.name !== 'reduced', 'reduced only');
  await page.goto('/');
  const roller = page.getByTestId('role-roller');
  await expect(roller).toHaveText('ML engineer');
  await page.waitForTimeout(3000);
  await expect(roller).toHaveText('ML engineer');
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

test('on phones the dots fly in as cheap squares and land as round dots; desktop keeps them round', async ({ page }, info) => {
  test.skip(info.project.name === 'reduced', 'no fly-in with motion off');
  // Note, per clear of the hero canvas (one frame), how many circles and squares were drawn.
  await page.addInitScript(() => {
    const w = window as unknown as { __frames: { round: number; square: number }[] };
    w.__frames = [];
    const P = CanvasRenderingContext2D.prototype;
    const { clearRect, arc, fillRect } = P;
    const last = (ctx: CanvasRenderingContext2D) => (ctx.canvas.closest('#hero') ? w.__frames.at(-1) : undefined);
    P.clearRect = function (...a) {
      if (this.canvas.closest('#hero')) w.__frames.push({ round: 0, square: 0 });
      return clearRect.apply(this, a);
    };
    P.arc = function (...a) {
      const f = last(this);
      if (f) f.round++;
      return arc.apply(this, a);
    };
    P.fillRect = function (...a) {
      const f = last(this);
      if (f) f.square++;
      return fillRect.apply(this, a);
    };
  });
  await page.goto('/');
  const frames = () =>
    page.evaluate(() => (window as unknown as { __frames: { round: number; square: number }[] }).__frames.filter((f) => f.round + f.square > 0));
  // The loop stops by itself once every dot is home: wait until no new frame is drawn.
  let seen = -1;
  await expect
    .poll(async () => { const n = (await frames()).length; const still = n > 10 && n === seen; seen = n; return still; }, { intervals: [600], timeout: 15000 })
    .toBe(true);
  const all = await frames();
  const flying = all.slice(0, -1);
  expect(all.at(-1)!.round).toBeGreaterThan(1000);
  expect(all.at(-1)!.square).toBe(0);
  if (info.project.name === 'mobile') expect(flying.every((f) => f.round === 0 && f.square > 1000)).toBe(true);
  else expect(flying.every((f) => f.square === 0)).toBe(true);
});
