import { expect, test, type Page } from '@playwright/test';
import { COLORS, HEAT_STOPS, PROJECT_COLORS, PROJECT_SHADES, RICH } from '../../src/lib/palette';

const CASES = Object.keys(PROJECT_COLORS) as (keyof typeof PROJECT_COLORS)[];
const rgb = (hex: string) => `rgb(${[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ')})`;

test('every home section opens with a real heading, not a tiny label', async ({ page }) => {
  await page.goto('/');
  const sizes = await page.locator('main section[id]:not(#hero) h2').evaluateAll((hs) => hs.map((h) => parseFloat(getComputedStyle(h).fontSize)));
  expect(sizes).toHaveLength(7);
  sizes.forEach((s) => expect(s).toBeGreaterThanOrEqual(32));
});

test('the main button is amber, the hot end of the scale', async ({ page }) => {
  await page.goto('/');
  const button = page.locator('#hero').getByRole('link', { name: 'See my projects' });
  await expect(button).toHaveCSS('background-color', rgb(COLORS.hot));
  await expect(button).toHaveCSS('color', rgb(COLORS.bg));
});

test('the contact section is an amber block with dark text and a dark button', async ({ page }) => {
  await page.goto('/');
  const contact = page.locator('#contact');
  await expect(contact).toHaveCSS('background-color', rgb(COLORS.hot));
  await expect(contact.locator('h2')).toHaveCSS('color', rgb(COLORS.bg));
  await expect(contact.getByRole('link', { name: 'Résumé' })).toHaveCSS('background-color', rgb(COLORS.bg));
});

test('cards, the patent section and case-study headers are panels in their project colour', async ({ page }) => {
  await page.goto('/');
  for (const slug of CASES) await expect(page.locator(`#work article[data-project="${slug}"]`)).toHaveCSS('background-color', rgb(PROJECT_SHADES[slug].surface));
  await expect(page.locator('#patent')).toHaveCSS('background-color', rgb(PROJECT_SHADES['lost-and-found'].surface));
  await page.goto('/work/etaflow');
  await expect(page.locator('main header')).toHaveCSS('background-color', rgb(PROJECT_SHADES.etaflow.surface));
});

test('each tab takes the colour of the project that shows that skill', async ({ page }) => {
  await page.goto('/');
  const tabs: [string, keyof typeof PROJECT_COLORS][] = [['ML', 'smart-agriculture'], ['MLOps', 'etaflow'], ['Full-stack', 'research-connect-ai']];
  for (const [name, slug] of tabs) {
    const tab = page.locator('#about').getByRole('tab', { name, exact: true });
    await tab.click();
    await expect(tab).toHaveCSS('background-color', rgb(PROJECT_COLORS[slug]));
  }
});

test('the tools name what their colours mean', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('tool-colours')).toHaveText(/ML\s*MLOps\s*Full-stack\s*Languages/);
  await expect(page.locator('#tech-stack li[data-project="etaflow"]')).toHaveText(['Docker', 'AWS', 'GitHub Actions', 'Grafana']);
});

test('the timeline warms up, one colour per step', async ({ page }) => {
  await page.goto('/');
  const colours = await page.locator('#journey li').evaluateAll((els) => els.map((el) => getComputedStyle(el, '::before').borderTopColor));
  expect(colours).toEqual(HEAT_STOPS.map(rgb));
});

const accentOf = (page: Page, selector: string) =>
  page.locator(selector).first().evaluate((el) => {
    const probe = document.createElement('i');
    probe.style.color = 'var(--accent)';
    el.append(probe);
    const color = getComputedStyle(probe).color;
    probe.remove();
    return color;
  });

test('each project keeps its own colour on its card and its case study', async ({ page }) => {
  await page.goto('/');
  for (const slug of CASES) expect(await accentOf(page, `#work article[data-project="${slug}"]`)).toBe(rgb(PROJECT_COLORS[slug]));
  for (const slug of CASES) {
    await page.goto(`/work/${slug}`);
    expect(await accentOf(page, 'main article')).toBe(rgb(PROJECT_COLORS[slug]));
  }
});

test('the numbers section keeps its first look: big violet numbers over grey labels, in a ruled grid', async ({ page }, info) => {
  await page.goto('/');
  const strip = page.getByTestId('proof-strip');
  await expect(strip).toHaveCSS('background-color', 'rgb(7, 6, 11)');
  await expect(strip).toHaveCSS('border-top-width', '1px');
  await expect(strip).toHaveCSS('border-bottom-width', '1px');
  for (const value of await strip.getByTestId('stat-value').all()) await expect(value).toHaveCSS('color', 'rgb(160, 123, 255)');

  const cells = await strip.getByRole('listitem').evaluateAll((items) =>
    items.map((li) => {
      const [value, label] = [...li.querySelectorAll('[aria-hidden]')].map((el) => el.getBoundingClientRect());
      return { left: Math.round(li.getBoundingClientRect().left), labelIsBelow: label.top >= value.bottom };
    }),
  );
  expect(cells).toHaveLength(5);
  cells.forEach((c) => expect(c.labelIsBelow).toBe(true));
  expect(new Set(cells.map((c) => c.left)).size, 'columns').toBe(info.project.name === 'mobile' ? 2 : 5);

  const gap = await page.locator('#work h2').evaluate((h, end) => h.getBoundingClientRect().top - end, await strip.evaluate((el) => el.getBoundingClientRect().bottom));
  expect(gap, 'space before the next heading').toBeGreaterThanOrEqual(79);
});

/** Whether a band of the portrait, measured from its top (0) to its bottom (1), looks warm or cold on average. */
const bandOf = (page: Page) => (from: number, to: number) =>
  page.locator('#hero canvas').evaluate(
    (c: HTMLCanvasElement, [from, to]) => {
      const { data, width } = c.getContext('2d')!.getImageData(0, 0, c.width, c.height);
      const rows: number[] = [];
      for (let i = 3; i < data.length; i += 4) if (data[i] > 60) rows.push(Math.floor(i / 4 / width));
      if (rows.length < 2000) return null;
      const [top, bottom] = [rows[0], rows[rows.length - 1]];
      const sum = [0, 0, 0];
      for (let i = 0; i < data.length; i += 4) {
        const y = (Math.floor(i / 4 / width) - top) / (bottom - top);
        if (data[i + 3] > 60 && y >= from && y < to) sum.forEach((_, k) => (sum[k] += data[i + k]));
      }
      return { warm: sum[0] > sum[2] * 2, cold: sum[2] > sum[0] };
    },
    [from, to],
  );

test('the portrait stays in colour once it lands: amber on the face, indigo at the bottom edge', async ({ page }, info) => {
  const band = bandOf(page);
  await page.goto('/');
  await expect.poll(() => band(0.15, 0.35), { timeout: 10000 }).toEqual({ warm: true, cold: false });
  // On phones the picture fades out above the shirt hem, so it ends in purple instead of indigo.
  const cold = info.project.name !== 'mobile';
  await expect.poll(() => band(0.95, 1.01), { timeout: 10000 }).toEqual({ warm: false, cold });
});

const left = (page: Page, selector: string) => page.locator(selector).first().evaluate((el) => Math.round(el.getBoundingClientRect().left));

test('the project cards start in line with their heading', async ({ page }) => {
  await page.goto('/');
  expect(await left(page, '#work article')).toBe(await left(page, '#work-title'));
});

test('case studies share one left edge with the menu, from title to footer', async ({ page }) => {
  await page.goto('/work/etaflow');
  const edge = await left(page, 'header nav a, header a');
  for (const part of ['main h1', '#hiring-title', 'main a[aria-label^="Next project"]']) expect(await left(page, part), part).toBe(edge);
});

test('the side index starts level with the first section, clear of the numbers above it', async ({ page }, info) => {
  test.skip(info.project.name === 'mobile', 'wide screens only');
  await page.goto('/work/lost-and-found');
  const [index, title] = await Promise.all(['nav[aria-label="On this page"] a', '#problem-title'].map((s) => page.locator(s).first().boundingBox()));
  expect(Math.abs(index!.y - title!.y)).toBeLessThanOrEqual(20);
});

test('the patent section says it is about a patent', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#patent h2')).toContainText(/patent/i);
});

test('every quiet button stands out from what is behind it', async ({ page }) => {
  await page.goto('/work/lost-and-found');
  const [button, behind] = await page.getByRole('region', { name: /hiring/i }).evaluate((region) => {
    const el = [...region.querySelectorAll('a')].find((a) => a.textContent!.includes('Résumé'))!;
    const solid = (n: Element | null): string => {
      const c = n ? getComputedStyle(n).backgroundColor : 'rgb(0, 0, 0)';
      return n && /^rgba\(.*, 0\)$/.test(c) ? solid(n.parentElement) : c;
    };
    return [solid(el), solid(el.parentElement!.closest('div'))];
  });
  expect(button).not.toBe(behind);
});

test('the heat on the portrait follows the pointer or a tap, then goes back to the face', async ({ page }, info) => {
  test.skip(info.project.name === 'reduced', 'the picture stands still with motion off');
  const band = bandOf(page);
  const face = () => band(0.15, 0.35);
  await page.goto('/');
  await expect.poll(face, { timeout: 10000 }).toEqual({ warm: true, cold: false });

  const hero = (await page.locator('#hero canvas').boundingBox())!;
  if (info.project.name === 'mobile') {
    await page.touchscreen.tap(hero.x + hero.width * 0.5, hero.y + 330);
  } else {
    await page.mouse.move(hero.x + hero.width * 0.7, hero.y + hero.height * 0.9, { steps: 5 });
    await expect.poll(() => band(0.8, 0.95)).toEqual({ warm: true, cold: false });
  }
  await expect.poll(face, { intervals: [100] }).toMatchObject({ warm: false });

  if (info.project.name !== 'mobile') await page.mouse.move(hero.x + 200, 20);
  await expect.poll(face, { timeout: 6000 }).toEqual({ warm: true, cold: false });
});

/** Pretend the screen can show Display P3 colours. */
async function richScreen(page: Page) {
  const session = await page.context().newCDPSession(page);
  await session.send('Emulation.setEmulatedMedia', { features: [{ name: 'color-gamut', value: 'p3' }] });
}
const canvasSpace = (page: Page) => page.locator('#hero canvas').evaluate((c: HTMLCanvasElement) => c.getContext('2d')!.getContextAttributes().colorSpace);

test('screens with more colour get the stronger shades, others the usual ones', async ({ page }) => {
  await page.goto('/');
  expect(await canvasSpace(page)).toBe('srgb');
  await richScreen(page);
  await page.reload();
  const button = page.locator('#hero').getByRole('link', { name: 'See my projects' });
  await expect(button).toHaveCSS('background-color', RICH.stops[3]);
  await expect(page.locator('#contact')).toHaveCSS('background-color', RICH.stops[3]);
  for (const slug of CASES) expect(await accentOf(page, `#work article[data-project="${slug}"]`)).toBe(RICH.projects[slug]);
  expect(await canvasSpace(page)).toBe('display-p3');
  await expect.poll(() => bandOf(page)(0.15, 0.35), { timeout: 10000 }).toEqual({ warm: true, cold: false });
});

test('the phone browser bar takes the colour of the page', async ({ page }) => {
  await page.goto('/');
  const bar = page.locator('meta[name="theme-color"]');
  await expect(bar).toHaveAttribute('content', COLORS.bg);
  for (const slug of CASES) {
    await page.goto(`/work/${slug}`);
    await expect(bar).toHaveAttribute('content', PROJECT_SHADES[slug].surface);
  }
});

test('in Windows high contrast mode buttons keep their shape and the colour marks stay', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' });
  await page.goto('/');
  for (const name of ['See my projects', 'Download résumé'])
    await expect(page.locator('#hero').getByRole('link', { name }), name).toHaveCSS('border-top-width', '1px');
  const key = page.getByTestId('tool-colours');
  await expect(key.locator('[data-project="etaflow"] [aria-hidden]')).toHaveCSS('background-color', rgb(PROJECT_COLORS.etaflow));
  const [on, off] = [key.getByRole('button', { name: 'MLOps' }), key.getByRole('button', { name: 'Languages' })];
  await on.click();
  const fill = (b: typeof on) => b.evaluate((el) => getComputedStyle(el).backgroundColor);
  await expect.poll(async () => (await fill(on)) !== (await fill(off)), 'the chosen button stands out').toBe(true);
  const ink = (name: string) => page.locator('#tech-stack li', { hasText: name }).evaluate((el) => getComputedStyle(el).color + getComputedStyle(el).borderTopStyle);
  await expect.poll(async () => (await ink('Docker')) !== (await ink('Python')), 'chosen tools stand out').toBe(true);
  // The browser may put a plain box behind text, which would hide a chosen button's name. Its fill must reach the letters.
  await expect(on).toHaveCSS('forced-color-adjust', 'none');

  await page.goto('/work/lost-and-found');
  const items = page.getByRole('list', { name: 'Ranked matches' }).getByRole('button');
  const edge = (i: number) => items.nth(i).evaluate((el) => getComputedStyle(el).borderTopColor);
  const chosen = await items.evaluateAll((els) => els.findIndex((el) => el.getAttribute('aria-pressed') === 'true'));
  await expect.poll(async () => (await edge(chosen)) !== (await edge(chosen === 0 ? 1 : 0)), 'the chosen item stands out').toBe(true);
});
