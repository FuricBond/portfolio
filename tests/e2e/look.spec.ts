import { expect, test, type Page } from '@playwright/test';
import { COLORS, HEAT_STOPS, PROJECT_COLORS, PROJECT_SHADES } from '../../src/lib/palette';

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

test('the portrait stays in colour once it lands: amber on the face, indigo at the bottom edge', async ({ page }, info) => {
  await page.goto('/');
  // Average colour of the drawn pixels in a band of the picture, measured from its top.
  const band = (from: number, to: number) =>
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
