# Vidal Deo Portfolio Website: Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and ship-ready a dark, animated portfolio site that gets Vidal an internship: a 9-section home page
and four case-study pages.

**Architecture:** This is a statically generated Next.js App Router site.
- All copy and project facts live in typed content modules (`src/content/`) and MDX files. Components only render
  that content.
- Motion has one switch (`MotionProvider`) that every animated component reads. GSAP/ScrollTrigger and Lenis run only
  when motion is on.
- The signature effects (dot portrait, dot wave, architecture flow) are plain Canvas 2D or SVG driven by small pure
  functions in `src/lib/`. That makes them unit-testable.

**Tech Stack:** Next.js 16.x (App Router, TypeScript strict), Tailwind CSS 4, GSAP 3.15 + ScrollTrigger + SplitText
(`@gsap/react`), Lenis 1.3, Matter.js 0.20, `@next/mdx`, `next/font`, `next/og`, Vitest, Playwright +
`@axe-core/playwright`, `@lhci/cli`, `@vercel/analytics`. The portrait cut-out uses Python 3.13 + `rembg` + Pillow.

**Spec:** `docs/superpowers/specs/2026-12-13-portfolio-design.md`. Read it alongside this plan. Section numbers below
(§N) refer to it. Visual reference for every section: `.superpowers/brainstorm/417-1797147510/content/outline.html`
and `case-study.html`.

## Global Constraints

- **Colour tokens (§6):** `--bg #07060b`, `--surface #0d0b14`, `--text #eceaf5`, `--muted rgba(236,234,245,.58)`,
  `--line rgba(236,234,245,.12)`, `--accent #a07bff`, `--accent-ink #0c0618`, `--ok #35d07f`. Dark-only.
- **Fonts:** Space Grotesk 400/500/700 for headings and body; JetBrains Mono 400/600 for labels. Both via
  `next/font/google`.
- **Motion:** easing `power3.out` / `expo.out`, durations 0.6–1.0s, heading line stagger ≈0.08s. Counters ≈1.4s,
  ease-out. Role roller ≈2s per role.
- **Motion off** (OS reduce-motion, or the toggle set to off) means: no Lenis, no pinning, no scatter or loops,
  counters at final values, roller static on the first role, all content visible.
- **Motion toggle:** stored in `localStorage` key `vd-motion` (`"on"`/`"off"`). When absent, follow the OS setting.
- **Wordmark:** "Vidal Deo". The string `vidal.dev` must not appear anywhere in the site.
- **No phone number** anywhere in the site's HTML. (The résumé PDF is published as is; that's Vidal's decision.)
- **No code, assets or copy** from `MoncyDev/Portfolio-Website` or Sarthak Sharma's site.
- **Every claim** must trace to the résumé or the project README. Unknown facts are written `TODO(vidal)`, never
  invented.
- **Routes:** `/`, `/work/research-connect-ai`, `/work/etaflow`, `/work/smart-agriculture`, `/work/lost-and-found`,
  `/resume.pdf`, plus a 404 page. Home anchors: `#work`, `#about`, `#contact`.
- **Dot-portrait source** file ≤ 60 KB. Canvases are `aria-hidden`.
- **Lighthouse mobile targets:** Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95. WCAG AA
  contrast.
- **Git:** local commits after each task. **Never** create a remote, push, or deploy without Vidal's explicit
  go-ahead.

## Review Focus

1. **A project with no screenshot yet** (3 of 4 today). It must show the striped placeholder with the project name,
   never a broken image or an image 404. Pinned by tests in Task 8 (cards) and Task 12 (case-study pages).
2. **Phone width (375px).** No route may scroll sideways, and the work section must swipe, not pin. Pinned in
   Task 8 (no pin on mobile) and Task 16 (overflow check on every route).
3. **Motion off.** Every section's text must be visible, nothing pinned, and counters must show final values.
   Pinned in Task 3 (toggle) and Task 16 (reduced-motion sweep).
4. **JavaScript slow or off.** The hero name, the pitch and the résumé link must be in the server-rendered HTML.
   Pinned in Task 6.
5. **Clipboard API missing or denied** (insecure context, permission refused). "Copy email" must fall back without
   an uncaught error and leave the user a usable state. Pinned in Task 11.

---

## File Structure

```
D:\Portfilo
├─ assets/                         raw inputs (photo.webp; <slug>/ screenshots Vidal adds), not served
├─ scripts/
│  ├─ make-portrait.py             photo → public/portrait/cutout.png (background removed)
│  ├─ screenshots.mjs              fetch ResearchConnect PNGs / import assets/<slug> → public/work/<slug>/*.webp
│  └─ check-todos.mjs              fail if TODO(vidal) remains in src/content
├─ public/  resume.pdf · portrait/cutout.png · work/<slug>/*.webp
├─ mdx-components.tsx              maps MDX tags → case-study components
├─ src/app/
│  ├─ layout.tsx                   fonts, MotionProvider, SmoothScroll, Nav, ScrollProgress, Footer, JSON-LD, Analytics
│  ├─ globals.css                  tokens, base type, focus rings, [data-motion="off"] rules
│  ├─ page.tsx                     home: the 9 sections in order
│  ├─ work/[slug]/page.tsx         case-study page (generateStaticParams, generateMetadata)
│  ├─ work/[slug]/opengraph-image.tsx · opengraph-image.tsx · icon.tsx
│  ├─ sitemap.ts · robots.ts · not-found.tsx
├─ src/content/
│  ├─ types.ts                     Project, ProjectImage, Metric, Diagram types
│  ├─ site.ts                      all home-page copy (§8)
│  ├─ projects.ts                  the 4 projects + getProjects/getProject/getNextProject
│  ├─ architecture/<slug>.ts       one Diagram per project
│  └─ case-studies/<slug>.mdx      problem / highlights / results bodies
├─ src/lib/  motion.ts · dots.ts · count.ts · wave.ts · clipboard.ts · diagram.ts
├─ src/components/
│  ├─ layout/   Nav · ScrollProgress · Footer · MotionProvider · MotionToggle · SmoothScroll · MagneticButton · RevealHeading
│  ├─ home/     Hero · DotPortrait · RoleRoller · ProofStrip · CountUp · WorkSection · ProjectCard · PatentSpotlight
│  │            WhatIDo · DotWave · TechStack · MoreExperiments · Journey · Contact · CopyEmail
│  ├─ shared/   BrowserFrame · Screenshot (image or striped placeholder)
│  └─ case-study/ CaseHeader · CaseNumbers · SectionIndex · PainFix · ArchitectureDiagram · Highlight · NextProject
└─ tests/  unit/*.test.ts · e2e/*.spec.ts
```

---

### Task 1: Scaffold, tokens, fonts and test harness

**Files:**
- Create: the Next.js app in `D:\Portfilo`, `src/app/globals.css`, `src/app/layout.tsx`, `src/app/page.tsx`,
  `vitest.config.ts`, `playwright.config.ts`, `tests/unit/smoke.test.ts`, `tests/e2e/smoke.spec.ts`, `.gitignore`

**Interfaces:**
- Produces: CSS variables from Global Constraints; Tailwind theme colours `bg, surface, text, muted, line, accent,
  accent-ink, ok`; font CSS variables `--font-sans` (Space Grotesk) and `--font-mono` (JetBrains Mono).
- npm scripts: `dev`, `build`, `start`, `lint` (`eslint .`), `typecheck` (`tsc --noEmit`), `test` (`vitest run`),
  `test:e2e` (`playwright test`).
- Playwright projects:
  - `desktop`: Chromium, 1440×900
  - `mobile`: Chromium, 375×812, `isMobile`, `hasTouch`
  - `reduced`: desktop + `reducedMotion: 'reduce'`
- Playwright's `webServer`: `npm run build && npm run start -- -p 3100`, with `baseURL` `http://localhost:3100`.

- [ ] **Step 1:** Run `git init`. Scaffold into the existing folder with
  `npx create-next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm`, keeping
  `assets/`, `docs/` and `.superpowers/`. Add `.superpowers/`, `.next/`, `node_modules/`, `test-results/`,
  `playwright-report/` and `.lighthouseci/` to `.gitignore`.
- [ ] **Step 2:** Install the test tooling: `npm i -D vitest @playwright/test @axe-core/playwright`, then
  `npx playwright install chromium`.
- [ ] **Step 3: Write the failing e2e test** in `tests/e2e/smoke.spec.ts`:

```ts
test('home renders wordmark on dark background', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Vidal Deo').first()).toBeVisible();
  const bg = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  expect(bg).toBe('rgb(7, 6, 11)');
});
```

- [ ] **Step 4:** Run `npx playwright test smoke --project=desktop`. Expected: FAIL (default starter page).
- [ ] **Step 5:** Write `globals.css` (tokens, `body` bg/text, a violet `:focus-visible` ring) and `layout.tsx`
  (load both fonts via `next/font/google`, `lang="en"`). Replace `page.tsx` with a placeholder that renders
  "Vidal Deo".
- [ ] **Step 6:** Run `npx playwright test smoke --project=desktop`, `npm run typecheck` and `npm run lint`.
  Expected: all PASS.
- [ ] **Step 7:** Commit: `git add -A && git commit -m "scaffold Next.js site with tokens, fonts and test harness"`

### Task 2: Content layer

**Files:**
- Create: `src/content/types.ts`, `src/content/site.ts`, `src/content/projects.ts`,
  `tests/unit/projects.test.ts`, `tests/unit/site.test.ts`

**Interfaces:**
- Produces (`types.ts`):

```ts
export type Slug = 'research-connect-ai' | 'etaflow' | 'smart-agriculture' | 'lost-and-found';
export type ProjectImage = { src: string | null; alt: string; urlBar: string }; // src null → placeholder
export type Metric = { value: string; label: string };              // display form, e.g. "58K+"
export type CountStat = { end: number; decimals: number; suffix: string; label: string };
export type Project = {
  slug: Slug; index: 1 | 2 | 3 | 4; title: string; pitch: string; cardDescription: string;
  metricChip: string; stackChips: string[]; liveUrl: string | null; codeUrl: string;
  role: string; timeline: string; stackLine: string; hostedOrTeam: string; myPart: string | null;
  numbers: Metric[]; heroImage: ProjectImage; highlightImages: ProjectImage[]; // 3 per project
};
```

- Produces (`projects.ts`): `getProjects(): Project[]` (in §9 order), `getProject(slug: string): Project | undefined`,
  `getNextProject(slug: Slug): Project` (4 → 1 wraps).
- Produces (`site.ts`): `hero`, `proofStats: CountStat[]`, `patent`, `whatIDo` (3 tabs `{ id: 'ml'|'mlops'|'fullstack',
  label, heading, body }`), `techStack: string[]`, `experiments` (`{ tag, title, repoUrl }[]`), `journey`
  (`{ year, title, sub }[]`), `contact` (`{ email, githubUrl, linkedinUrl }`), and `sections` (each section's mono
  label and title, e.g. `work: { label: '02 / selected_work', title: "Things I've built" }`). All copy goes in
  verbatim from §8.
- Values come from §9's table: slugs, pitches, chips, URLs, roles, numbers. ETAFlow `liveUrl: null` and
  `myPart` = the deployment description. The other three get `myPart: null` and `role: "Solo, end to end"`.
  ResearchConnect `timeline: "2026"`; the other timelines are `TODO(vidal)`.
- Image `src` values point at `/work/<slug>/<name>.webp` only for files that exist. Everything else is `null`.
  ResearchConnect: hero `search.webp`; highlights `dashboard.webp`, `workspace.webp`, `applicants.webp`.

- [ ] **Step 1: Write the failing tests:**

```ts
test('four projects in spec order', () =>
  expect(getProjects().map(p => p.slug)).toEqual(['research-connect-ai','etaflow','smart-agriculture','lost-and-found']));
test('next project wraps', () => expect(getNextProject('lost-and-found').slug).toBe('research-connect-ai'));
test('only ETAFlow is a team project', () =>
  expect(getProjects().filter(p => p.myPart !== null).map(p => p.slug)).toEqual(['etaflow']));
test('ETAFlow has no live link', () => expect(getProject('etaflow')!.liveUrl).toBeNull());
test('every project has 3–4 numbers and 3 highlight images', () =>
  getProjects().forEach(p => { expect(p.numbers.length).toBeGreaterThanOrEqual(3);
    expect(p.numbers.length).toBeLessThanOrEqual(4); expect(p.highlightImages).toHaveLength(3); }));
test('proof stats match the résumé', () =>
  expect(proofStats.map(s => `${s.end}${s.suffix}`)).toEqual(['58K+','115K+','94.59%','111','1']));
test('no phone number or vidal.dev in site copy', () => {
  const all = JSON.stringify({ ...siteModule, projects: getProjects() });
  expect(all).not.toMatch(/<any Indian mobile number>|vidal\.dev/);
});
```

- [ ] **Step 2:** Run `npm test`. Expected: FAIL (modules missing).
- [ ] **Step 3:** Implement the three modules with the values above.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit: `"add typed content layer for site copy and projects"`

### Task 3: Motion system

**Files:**
- Create: `src/lib/motion.ts`, `src/components/layout/MotionProvider.tsx`, `MotionToggle.tsx`, `SmoothScroll.tsx`,
  `RevealHeading.tsx`, `tests/unit/motion.test.ts`, `tests/e2e/motion.spec.ts`
- Modify: `src/app/layout.tsx`, `globals.css`

**Interfaces:**
- `resolveMotion(osPrefersReduced: boolean, stored: 'on' | 'off' | null): boolean`. The stored value wins;
  otherwise the result is `!osPrefersReduced`. `MOTION_STORAGE_KEY = 'vd-motion'`.
- `MotionProvider` (client) exposes `useMotion(): { enabled: boolean; setEnabled(v: boolean): void }`. It mirrors
  the value to `<html data-motion="on|off">`, and `localStorage` access is wrapped in try/catch.
- `SmoothScroll`: when `enabled`, it creates Lenis, drives `ScrollTrigger.update` from Lenis's scroll event and
  `lenis.raf` from `gsap.ticker`. When `enabled` turns false it destroys Lenis and kills all ScrollTriggers.
- `RevealHeading({ as, children })` uses SplitText lines that slide up from a mask (0.8s, `power3.out`, stagger
  0.08) once in view. With motion off it renders plain text.
- `MotionToggle`: a pill button whose `aria-pressed` equals `enabled`, labelled "Motion on" / "Motion off".
- Every section title in Tasks 7–13 renders through `RevealHeading`, with its label from `sections`.

- [ ] **Step 1: Write failing unit tests:**
  `resolveMotion(true, null) === false`, `resolveMotion(false, null) === true`,
  `resolveMotion(true, 'on') === true`, `resolveMotion(false, 'off') === false`.
- [ ] **Step 2: Write the failing e2e test** (`desktop` project): click "Motion off", reload, and expect
  `html[data-motion="off"]` plus a toggle with `aria-pressed="false"`. On the `reduced` project, a first visit
  expects `data-motion="off"`.
- [ ] **Step 3:** Run `npm test` and `npx playwright test motion`. Expected: FAIL.
- [ ] **Step 4:** Implement. Install `gsap @gsap/react lenis`. The toggle sits bottom-right (fixed); Task 4 also
  places it in the footer.
- [ ] **Step 5:** Run the same commands. Expected: PASS.
- [ ] **Step 6:** Commit: `"add motion provider, toggle, smooth scroll and heading reveals"`

### Task 4: Site shell (nav, progress bar, footer, résumé)

**Files:**
- Create: `src/components/layout/Nav.tsx`, `ScrollProgress.tsx`, `Footer.tsx`, `MagneticButton.tsx`,
  `public/resume.pdf`, `tests/e2e/shell.spec.ts`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- `Nav`: sticky. Wordmark "Vidal Deo" (links `/`). Links: Work → `/#work`, About → `/#about`, Contact → `/#contact`.
  A **Résumé ↓** pill → `/resume.pdf` with `target="_blank"`. On mobile (< 768px) the three links collapse into a
  menu button while the Résumé pill stays visible.
- `ScrollProgress`: a 3px `--accent` bar fixed at the top, scaled by scroll progress.
- `MagneticButton({ href, variant: 'solid' | 'outline', children })`: pointer-follow translate of up to ~6px on
  desktop with a fine pointer. A plain link otherwise.

- [ ] **Step 1:** Copy `D:\Resume\Vidal_Deo_Resume(2).pdf` to `public/resume.pdf`.
- [ ] **Step 2: Write the failing e2e tests:**
  - Résumé pill `href` is `/resume.pdf`, and `request.get('/resume.pdf')` returns 200 with content-type
    `application/pdf`.
  - On `mobile`, the Résumé pill is visible and the Work link is hidden until the menu opens.
  - The progress bar's transform changes after `window.scrollTo(0, 2000)`.
- [ ] **Step 3:** Run `npx playwright test shell`. Expected: FAIL.
- [ ] **Step 4:** Implement and mount the components in `layout.tsx`. The footer holds "© 2026 · Designed & built
  by Vidal Deo", the GitHub/LinkedIn links and the `MotionToggle`.
- [ ] **Step 5:** Run `npx playwright test shell`. Expected: PASS.
- [ ] **Step 6:** Commit: `"add nav, scroll progress, footer and résumé file"`

### Task 5: Portrait cut-out and dot engine

**Files:**
- Create: `scripts/make-portrait.py`, `public/portrait/cutout.png`, `src/lib/dots.ts`, `tests/unit/dots.test.ts`

**Interfaces:**
- `make-portrait.py <in> <out>`: uses `rembg` with model `u2net_human_seg` to remove the background, then crops to
  a square on the head and shoulders and resizes to 240×240 RGBA PNG. It fails if the output is > 60 KB.
- `dots.ts`:

```ts
export type Dot = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; r: number; a: number; accent: boolean };
export function sampleDots(rgba: Uint8ClampedArray, size: number,
  o: { step: number; originX: number; originY: number; accentRatio: number; rng: () => number }): Dot[];
export function stepDots(dots: Dot[], pointer: { x: number; y: number } | null, radius: number): void;
export function scatter(dots: Dot[], w: number, h: number, rng: () => number): void; // for the fly-in
```

- `sampleDots` maths, fixed by the approved mockup:
  - Lum = (0.299R + 0.587G + 0.114B) / 255.
  - L = min(0.78, Lum^0.85 × 1.15) × (alpha / 255).
  - Skip the pixel if L < 0.05.
  - r = 0.25 + L × step × 0.55, a = 0.35 + L × 0.65, `accent = rng() < accentRatio`.
  - Home position = origin + (i, j) × step + step / 2.
- `stepDots` per dot:
  - If the pointer is within `radius`, add the push (1 − d² / R²) × 2.4 along the unit vector away from it.
  - Then v = (v + (home − pos) × 0.06) × 0.84, and pos += v.

- [ ] **Step 1: Write failing unit tests:**
  - A fully transparent 4×4 input returns `[]`.
  - Of two opaque pixels, the brighter gets the bigger `r`.
  - With `rng = () => 0.01` and `accentRatio 0.05`, every dot has `accent: true`.
  - After 200 `stepDots` calls with a `null` pointer, a displaced dot is within 0.5px of home.
  - With the pointer at the dot's home, one step moves it away.
- [ ] **Step 2:** Run `npm test -- dots`. Expected: FAIL.
- [ ] **Step 3:** Implement `dots.ts`.
- [ ] **Step 4:** Run `pip install "rembg[cpu]"` (it downloads a model on first run; if it won't install on Python
  3.13, use `@imgly/background-removal-node` in a `.mjs` script with the same arguments and output), then
  `python scripts/make-portrait.py assets/photo.webp public/portrait/cutout.png`. Check the file is ≤ 60 KB and
  open it to confirm the background is gone and no hair or shoulder is clipped.
- [ ] **Step 5:** Run `npm test -- dots`. Expected: PASS.
- [ ] **Step 6:** Commit: `"add portrait cut-out and dot sampling/physics"`

### Task 6: Hero

**Files:**
- Create: `src/components/home/Hero.tsx`, `DotPortrait.tsx`, `RoleRoller.tsx`, `tests/e2e/hero.spec.ts`
- Modify: `src/app/page.tsx`

**Interfaces:**
- Consumes: `hero` (`site.ts`), `useMotion`, `sampleDots` / `stepDots` / `scatter`, `MagneticButton`.
- `Hero` is a **server component**: label, name, roller, pitch, buttons and badge are in the HTML.
  "See my projects" → `#work`; "Download résumé" → `/resume.pdf`.
- `DotPortrait` is a client component, `aria-hidden`. It:
  - loads `/portrait/cutout.png` after first paint (`requestIdleCallback`, falling back to `setTimeout`),
  - uses step = max(3.2, S / 120) on desktop and max(5, S / 70) at < 768px,
  - uses accentRatio 0.05, accent colour `--accent`, other dots `rgba(226,220,248,a)`,
  - repels within radius = max(50, 0.09 × hero width), and on touch uses the `pointermove` position,
  - flies in for 1.2s from `scatter` on first load,
  - pauses when off-screen or the tab is hidden,
  - when motion is off, draws the dots once at home positions and adds no listeners.
- `RoleRoller`: cycles `ML ENGINEER` → `MLOPS BUILDER` → `FULL-STACK DEV` about every 2s. Its visible lines are
  `aria-hidden`, plus a visually-hidden static "ML engineer, MLOps builder, full-stack developer". With motion off
  it shows only the first role.
- Layout per §8.01 (desktop: text left at about 52%, portrait right, violet radial glows in the bottom-left and
  top-right corners; mobile: portrait behind or above at lower opacity).

- [ ] **Step 1: Write the failing e2e tests:**
  - `request.get('/')` HTML matches `/<h1[^>]*>[\s\S]*?vidal deo[\s\S]*?<\/h1>/i`, contains "I train models and
    ship them", and contains `href="/resume.pdf"` (Review Focus 4).
  - The hero canvas exists with `aria-hidden="true"`.
  - In the `reduced` project, the roller shows "ML ENGINEER" and still shows it 3s later.
  - At `mobile`, the hero name's bounding box sits within the viewport width.
- [ ] **Step 2:** Run `npx playwright test hero`. Expected: FAIL.
- [ ] **Step 3:** Implement the three components and place `Hero` first in `page.tsx`.
- [ ] **Step 4:** Run `npx playwright test hero`. Expected: PASS. Then check by hand with `npm run dev`: the dots
  scatter around the cursor and settle back.
- [ ] **Step 5:** Commit: `"add hero with dot portrait and role roller"`

### Task 7: Proof strip

**Files:**
- Create: `src/lib/count.ts`, `src/components/home/ProofStrip.tsx`, `CountUp.tsx`, `tests/unit/count.test.ts`,
  `tests/e2e/proof.spec.ts`

**Interfaces:**
- `easeOutCubic(t: number): number` = 1 − (1 − t)³
- `formatCount(value: number, decimals: number): string` (`toFixed`)
- `parseMetric(value: string): { end: number; decimals: number; suffix: string } | null` returns a parse only when
  the string *starts* with a number (`/^(\d+(?:\.\d+)?)(.*)$/`); otherwise `null`. The case-study numbers in Task 12
  count up when this parses and fade in when it doesn't.
- `CountUp({ stat: CountStat })` counts once in view over 1400ms. With motion off it renders the final value. The
  server HTML always contains the final value inside a visually-hidden span, for screen readers and no-JS readers.
- `ProofStrip`: 5 columns on desktop, 3 + 2 on tablet, 2 columns on mobile. Values in `--accent`.

- [ ] **Step 1: Write the failing tests:**
  - Unit: `easeOutCubic(0) === 0`, `easeOutCubic(1) === 1`, `formatCount(94.59, 2) === '94.59'`.
  - Unit: `parseMetric('58K+')` → `{ end: 58, decimals: 0, suffix: 'K+' }`,
    `parseMetric('94.59%')` → `{ end: 94.59, decimals: 2, suffix: '%' }`, and `parseMetric('MAE 6.14 min') === null`.
  - E2E (`reduced`): the strip shows exactly `58K+`, `115K+`, `94.59%`, `111`, `1`.
  - E2E (`desktop`): after scrolling the strip into view and waiting 2s, it shows the same values.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement and place the strip after the Hero.
- [ ] **Step 4:** Run the tests. Expected: PASS.
- [ ] **Step 5:** Commit: `"add counting proof strip"`

### Task 8: Work section and screenshots

**Files:**
- Create: `scripts/screenshots.mjs`, `public/work/research-connect-ai/*.webp`,
  `src/components/shared/BrowserFrame.tsx`, `Screenshot.tsx`, `src/components/home/WorkSection.tsx`,
  `ProjectCard.tsx`, `tests/e2e/work.spec.ts`

**Interfaces:**
- `node scripts/screenshots.mjs fetch-rc` downloads these files from
  `https://raw.githubusercontent.com/FuricBond/Research-Connect-AI/HEAD/frontend/e2e/visual.spec.ts-snapshots/`:

  | Source file | Saved as |
  |---|---|
  | `search-results-light-1440-win32.png` | `search.webp` |
  | `dashboard-light-1440-win32.png` | `dashboard.webp` |
  | `workspace-item-light-1440-win32.png` | `workspace.webp` |
  | `applicants-light-1440-win32.png` | `applicants.webp` |
  | `administration-light-1440-win32.png` | `admin.webp` |

  Each is converted with `sharp` to WebP at width 1440, quality 80.
- `node scripts/screenshots.mjs import <slug>` converts `assets/<slug>/*.{png,jpg}` the same way into
  `public/work/<slug>/`.
- `BrowserFrame({ urlBar, children })`: three dots and a mono URL bar.
- `Screenshot({ image: ProjectImage, title, sizes })`:
  - `src` set → `next/image`, with `object-position: top left`
  - `src` null → a striped violet placeholder `div` with `data-placeholder` and the project title. It must make no
    image request.
- `ProjectCard({ project })`: frame, screenshot, title, description, accent metric chip, stack chips, and links
  **Live ↗** (only if `liveUrl`), **Code ↗**, **Case study →** (`/work/<slug>`). Hover zooms the screenshot 4%.
- `WorkSection` (`id="work"`):
  - heading from `sections.work`, plus a mono hint "scroll → moves sideways" (desktop with motion on only)
  - desktop with motion on: GSAP ScrollTrigger pins the section and maps vertical scroll to `x` on the track
    (`end: () => '+=' + (track.scrollWidth - innerWidth)`, `scrub: 1`, `invalidateOnRefresh`)
  - < 768px: CSS `overflow-x: auto` with `scroll-snap-type: x mandatory`, no ScrollTrigger
  - motion off: a vertical stack

- [ ] **Step 1:** Run `node scripts/screenshots.mjs fetch-rc` (the script uses `sharp` from Next's dependencies).
  Check that 5 WebP files exist.
- [ ] **Step 2: Write the failing e2e tests:**
  - `#work` has 4 cards, and the case-study links point to the 4 `/work/<slug>` paths.
  - Only ResearchConnect has a "Live" link.
  - The ETAFlow, Smart Agriculture and Lost & Found cards each contain `[data-placeholder]`.
  - No page response has status ≥ 400 (`page.on('response')`) (Review Focus 1).
  - At `mobile`, `#work` has no `.pin-spacer` ancestor and its track has `scroll-snap-type` containing `x`
    (Review Focus 2).
  - In `reduced`, the cards stack: the second card's top is greater than the first card's bottom.
- [ ] **Step 3:** Run `npx playwright test work`. Expected: FAIL.
- [ ] **Step 4:** Implement and place the section after ProofStrip.
- [ ] **Step 5:** Run `npx playwright test work`. Expected: PASS.
- [ ] **Step 6:** Commit: `"add work section with screenshots and placeholders"`

### Task 9: Patent spotlight and What I do

**Files:**
- Create: `src/components/home/PatentSpotlight.tsx`, `WhatIDo.tsx`, `DotWave.tsx`, `src/lib/wave.ts`,
  `tests/unit/wave.test.ts`, `tests/e2e/whatido.spec.ts`

**Interfaces:**
- `PatentSpotlight`: copy verbatim from §8.04, with the `● PUBLISHED` pill in `--ok`.
- `wave.ts`:
  - `WAVES: Record<'ml'|'mlops'|'fullstack', [number, number, number]>` =
    `{ ml: [1.2, 0.9, 1], mlops: [3.2, 0.4, 2.2], fullstack: [0.6, 2.4, 0.5] }`
  - `waveZ(u: number, v: number, s: number, f: [number, number, number]): number` =
    sin(u·6·f0 + s) · cos(v·5·f1 − 0.8s) · f2
  - `approach(cur: number[], tgt: number[], k = 0.05): number[]`
- `DotWave({ tab })`: a 30×22 dot grid, `aria-hidden`. Dot y offset = z · gy · 1.2, alpha 0.25 + (z + 1.5) / 4,
  r = max(0.6, 1.3 + 0.8z). It pauses when off-screen and draws a static frame with motion off.
- `WhatIDo` (`id="about"`): an ARIA tablist with 3 tabs (ArrowLeft/Right move between them, `aria-selected`), and a
  tabpanel showing the `whatIDo` heading and body.

- [ ] **Step 1: Write the failing tests:**
  - Unit: `waveZ(0, 0, 0, [1, 1, 1]) === 0`.
  - Unit: 200 calls of `approach([0,0,0], [1,1,1])` land within 0.001 of the target.
  - E2E: focus the "ML" tab, press ArrowRight, and expect the "MLOps" tab with `aria-selected="true"` and a panel
    heading of "Pipelines that ship."
  - E2E: the patent text "202621012931" is visible.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement and place both sections after Work.
- [ ] **Step 4:** Run the tests. Expected: PASS.
- [ ] **Step 5:** Commit: `"add patent spotlight and what-I-do tabs with dot wave"`

### Task 10: Tech stack

**Files:**
- Create: `src/components/home/TechStack.tsx`, `tests/e2e/techstack.spec.ts`

**Interfaces:**
- Consumes `techStack` (17 tools, §8.06) and `useMotion`.
- With motion on and width ≥ 768px: lazy-import `matter-js` when the section enters view. Create a world with walls
  sized to the box and one circle body per tool (radius 38–56px, restitution 0.6). Add a mouse constraint, or a
  pointer "push" body that follows the cursor. Render with DOM nodes positioned from the bodies each frame (keeps
  labels crisp and accessible). Stop the runner when out of view.
- Otherwise: a static wrapped list (`<ul>`) of the same tools as pills.
- The DOM always contains all 17 tool names, so the section is readable without physics.
- The section root carries `data-physics="on"` only after Matter.js has loaded and the world is running.

- [ ] **Step 1: Write the failing e2e tests:**
  - In `reduced` and at `mobile`, a `ul` with 17 `li` is visible, and there's no `[data-physics="on"]`.
  - On `desktop`, all 17 names are present. Before scrolling, `[data-physics="on"]` is absent; after scrolling the
    section into view it appears within 3s (this proves the lazy load).
- [ ] **Step 2:** Run `npx playwright test techstack`. Expected: FAIL.
- [ ] **Step 3:** `npm i matter-js @types/matter-js`. Implement and place the section after WhatIDo.
- [ ] **Step 4:** Run `npx playwright test techstack`. Expected: PASS.
- [ ] **Step 5:** Commit: `"add physics tech stack with static fallback"`

### Task 11: More experiments, Journey and Contact

**Files:**
- Create: `src/components/home/MoreExperiments.tsx`, `Journey.tsx`, `Contact.tsx`, `CopyEmail.tsx`,
  `src/lib/clipboard.ts`, `tests/unit/clipboard.test.ts`, `tests/e2e/sections.spec.ts`

**Interfaces:**
- `MoreExperiments`: 6 rows from `experiments` (§8.07), each an `<a>` to `repoUrl`, plus **All repositories ↗**
  → `https://github.com/FuricBond`.
- `Journey`: 4 steps from `journey`. A violet line `scaleY` is scrubbed by ScrollTrigger, and each dot gets
  `data-reached` as the line passes it. With motion off the line is full and every dot is reached.
- `copyText(text: string, nav?: Navigator, doc?: Document): Promise<'copied' | 'failed'>`:
  1. Try `nav.clipboard.writeText`.
  2. On a missing API or a rejection, fall back to a hidden `textarea` with `doc.execCommand('copy')`.
  3. Return `'failed'` if both fail. Never throw.
- `CopyEmail`: a `mailto:` pill plus a **[ copy ]** button. On `'copied'` it shows "Copied ✓" for 2s. On
  `'failed'` it selects the email text and shows "Press Ctrl+C".
- `Contact` (`id="contact"`): copy from §8.09, with the GitHub, LinkedIn and Résumé links.

- [ ] **Step 1: Write the failing tests:**
  - Unit: `copyText('a', { clipboard: { writeText: () => Promise.reject() } }, fakeDocWithExec(true))` →
    `'copied'`.
  - Unit: no clipboard and `execCommand` returning false → `'failed'`.
  - Unit: neither call path throws.
  - E2E (Review Focus 5): an init script runs
    `Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true })`. Clicking copy then
    shows either "Copied ✓" or "Press Ctrl+C", and there's no `pageerror`.
  - E2E: 6 experiment links have `github.com/FuricBond/` hrefs.
  - E2E: `#contact` has `mailto:vidaldeo2006@gmail.com`.
- [ ] **Step 2:** Run the tests. Expected: FAIL.
- [ ] **Step 3:** Implement and place the three sections, in order, after TechStack.
- [ ] **Step 4:** Run the tests. Expected: PASS.
- [ ] **Step 5:** Commit: `"add experiments list, journey timeline and contact with copy"`

### Task 12: Case-study pages

**Files:**
- Create: `src/app/work/[slug]/page.tsx`, `mdx-components.tsx`, `src/content/case-studies/{research-connect-ai,etaflow,smart-agriculture,lost-and-found}.mdx`,
  `src/components/case-study/{CaseHeader,CaseNumbers,SectionIndex,PainFix,Highlight,NextProject}.tsx`,
  `tests/e2e/case-study.spec.ts`
- Modify: `next.config.ts` (MDX via `@next/mdx`, `pageExtensions` includes `mdx`)

**Interfaces:**
- Consumes `getProject`, `getNextProject`, `Screenshot`, `BrowserFrame`, `CountUp` and `parseMetric` (Task 7).
- `CaseNumbers({ numbers })` uses `CountUp` for values `parseMetric` can read; the rest (e.g. "2 → 1") fade in.
- `Highlight` alternates image/text sides (even index: image left) and stacks image-then-text at < 768px.
- `page.tsx`:
  - `generateStaticParams()` returns the 4 slugs, and `dynamicParams = false` (unknown slug → 404).
  - It imports `@/content/case-studies/${slug}.mdx` and renders: `CaseHeader` → `CaseNumbers` → MDX body →
    `NextProject`.
- `CaseHeader({ project })`: `← All work` (`/#work`), label `case_study / 0N`, title, pitch, the meta row
  (Role · Timeline · Stack · Hosted on / Team), a **My part** callout when `myPart`, Live/GitHub buttons, and the hero
  `Screenshot` in a `BrowserFrame`.
- MDX components available in the bodies:
  - `<Section n="01" id="problem" title="…">`
  - `<PainFix pain="…" fix="…" />`
  - `<Architecture slug="…" />` (Task 13; render `null` until then)
  - `<Highlight kicker="…" title="…" image={0|1|2}>body</Highlight>`
  - `<Results>` (a list)
- `SectionIndex`: sticky at ≥ 1280px, linking `#problem`, `#how-it-works`, `#highlights`, `#results`.
- **MDX drafts:** write all four from the §9 sources (ResearchConnect README for problems, highlights and results;
  ETAFlow README §1, §8–10 and §13, framed as Vidal's deployment work; Smart Agriculture and Lost & Found READMEs).
  - Section structure as in §9's template.
  - First person, short sentences, no buzzwords.
  - Use `TODO(vidal)` for anything not in a source, such as the "what's next" line if the README's future scope
    doesn't fit.

- [ ] **Step 1: Write the failing e2e tests:**
  - For each of the 4 slugs: status 200; the `h1` equals the project title; headings `#problem`, `#highlights` and
    `#results` exist; "Next project" links to `getNextProject(slug)`; no response ≥ 400 (Review Focus 1).
  - `/work/etaflow` shows "My part" and has no "Live demo" link.
  - `/work/nope` returns 404.
- [ ] **Step 2:** Run `npx playwright test case-study`. Expected: FAIL.
- [ ] **Step 3:** `npm i @next/mdx @mdx-js/loader @mdx-js/react @types/mdx`. Implement the route, the components
  and the 4 MDX drafts.
- [ ] **Step 4:** Run `npx playwright test case-study`. Expected: PASS.
- [ ] **Step 5:** Commit: `"add case-study template and four MDX drafts"`

### Task 13: Architecture diagrams

**Files:**
- Create: `src/lib/diagram.ts`, `src/content/architecture/{research-connect-ai,etaflow,smart-agriculture,lost-and-found}.ts`,
  `src/components/case-study/ArchitectureDiagram.tsx`, `tests/unit/diagram.test.ts`
- Modify: `mdx-components.tsx` (wire `<Architecture>`)

**Interfaces:**
- `types.ts` gains:
  - `DiagramNode = { id: string; label: string; sub?: string; x: number; y: number; w: number; h: number; accent?: boolean }`
  - `Diagram = { viewBox: [number, number]; nodes: DiagramNode[]; edges: { from: string; to: string }[]; zones?: { label: string; x: number; y: number; w: number; h: number }[] }`
- `edgePath(a: DiagramNode, b: DiagramNode): string` picks the route:
  - If `b` is fully right of `a`: a cubic from a's right-middle to b's left-middle, control points at the
    x-midpoint.
  - Else if `b` is below or above: a straight line from a's bottom or top middle to b's top or bottom middle.
  - Else: a straight line between centres.
- `validateDiagram(d: Diagram): string[]` returns error messages for edges whose `from` / `to` aren't node ids, and
  for nodes outside `viewBox`.
- Diagram contents:
  - **ResearchConnect:** the nodes, edges and zone from `case-study.html`.
  - **ETAFlow:** checkout → validate → preprocessor → RandomForest → ETA. Below it, git push → GitHub Actions CI →
    OIDC → ECR / S3 / SSM → EC2 (etaflow, Prometheus, Grafana) (README §2).
  - **Smart Agriculture:** React dashboard → FastAPI → three engines (EfficientNet, voting ensemble, XGBoost) +
    Gemini → response.
  - **Lost & Found:** photo → YOLOv8 crop → metadata filter → CLIP top-50 → re-rank (CLIP 40 / pHash 25 / ORB 20 /
    GPS 15) → top-10 matches.
- `ArchitectureDiagram({ slug })`:
  - an inline SVG styled per the mockup (`.bx`, `.ac` accent boxes, dashed zones), with `role="img"` and an
    `aria-label` summarising the flow
  - nodes fade in in order when in view; edges animate `stroke-dashoffset` in a loop
  - static with motion off
  - at < 768px, wrapped in a horizontally scrollable container (`overflow-x: auto`) so the page itself never
    overflows

- [ ] **Step 1: Write failing unit tests:**
  - `validateDiagram` returns `[]` for all four diagrams.
  - `edgePath` of a left box to a right box starts with `M{a.x+a.w},{a.y+a.h/2} C`.
  - A diagram with an edge to `"missing"` returns 1 error.
- [ ] **Step 2:** Run `npm test -- diagram`. Expected: FAIL.
- [ ] **Step 3:** Implement and add `<Architecture slug="…" />` to each MDX "How it works" section.
- [ ] **Step 4:** Run `npm test -- diagram && npx playwright test case-study`. Expected: PASS, and each case-study
  page contains `svg[role="img"]`. Add that assertion to `case-study.spec.ts`.
- [ ] **Step 5:** Commit: `"add animated architecture diagrams"`

### Task 14: Card → case-study transition

**Files:**
- Modify: `ProjectCard.tsx`, `CaseHeader.tsx`, `next.config.ts`
- Test: `tests/e2e/transition.spec.ts`

**Interfaces:**
- The card's screenshot and the case-study hero screenshot share `view-transition-name: shot-<slug>`.
- Use the installed Next.js version's view-transition support if it exists (`experimental.viewTransition` with
  React's ViewTransition); otherwise wrap navigation in `document.startViewTransition` when available.
- Browsers without support (and motion off) navigate normally, with a 200ms fade-in on the case-study page.

- [ ] **Step 1: Write the failing e2e test:**
  - ResearchConnect's card screenshot has computed `view-transition-name` `shot-research-connect-ai`.
  - Clicking its "Case study →" makes the URL `/work/research-connect-ai`, the `h1` is visible, the hero screenshot
    has the same `view-transition-name`, and there's no `pageerror`.
  - Repeat the navigation part in the `reduced` project.
- [ ] **Step 2:** Run `npx playwright test transition`. Expected: FAIL on the `view-transition-name` assertions.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run `npx playwright test transition`. Expected: PASS. Then check by hand that the screenshot
  morphs in Chrome.
- [ ] **Step 5:** Commit: `"add shared-element transition from cards to case studies"`

### Task 15: SEO, sharing, favicon and 404

**Files:**
- Create: `src/app/sitemap.ts`, `robots.ts`, `opengraph-image.tsx`, `work/[slug]/opengraph-image.tsx`, `icon.tsx`,
  `not-found.tsx`, `tests/e2e/seo.spec.ts`
- Modify: `layout.tsx` (metadata, JSON-LD), `work/[slug]/page.tsx` (`generateMetadata`)

**Interfaces:**
- Titles:
  - Home: "Vidal Deo · AI & Data Science · ML, MLOps & Full-stack"
  - Case study: "{title} · Case study · Vidal Deo"
- `metadataBase` comes from `process.env.NEXT_PUBLIC_SITE_URL`, falling back to `http://localhost:3100`. It gets
  set to the Vercel URL at deploy time.
- OG images are 1200×630: violet background, Space Grotesk, the name or project title plus the metric chip.
- JSON-LD `Person`: name "Vidal Deo", `alumniOf` "Vishwakarma Institute of Technology, Pune", `sameAs` [GitHub,
  LinkedIn], `url`.
- `icon.tsx`: "VD" monogram, `--accent` on `--bg`.
- `not-found.tsx`: "Model returned 404" plus a link home, in the site's style.

- [ ] **Step 1: Write the failing e2e tests:**
  - `/sitemap.xml` lists 5 URLs.
  - `/robots.txt` allows everything and references the sitemap.
  - Home has `og:image` and a JSON-LD script with `"@type":"Person"`.
  - Each case study's `<title>` ends with "· Vidal Deo".
  - `/nope` shows "Model returned 404" with status 404.
- [ ] **Step 2:** Run `npx playwright test seo`. Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** Run `npx playwright test seo`. Expected: PASS.
- [ ] **Step 5:** Commit: `"add metadata, OG images, sitemap, robots, icon and 404"`

### Task 16: Quality gate (accessibility, phones, motion off, performance)

**Files:**
- Create: `tests/e2e/quality.spec.ts`, `lighthouserc.json`
- Modify: `src/app/layout.tsx` (add `<Analytics />` from `@vercel/analytics/next`), any component the checks fail on

**Interfaces:**
- `lighthouserc.json`:
  - collect `/` and `/work/research-connect-ai` from `npm run start -- -p 3100`, mobile preset
  - assert `categories:performance ≥ 0.9`, `accessibility ≥ 0.95`, `best-practices ≥ 0.95`, `seo ≥ 0.95`

- [ ] **Step 1: Write the checks** in `quality.spec.ts`, for all 5 routes:
  - `AxeBuilder` finds no `serious` or `critical` violations.
  - At `mobile`: `document.documentElement.scrollWidth <= innerWidth` (Review Focus 2).
  - In `reduced`: no element has a non-`none` `animation-name` with infinite iterations; no `.pin-spacer` exists;
    every `h2` is visible after scrolling it into view (Review Focus 3).
  - The page HTML contains no phone number and no `vidal.dev`.
- [ ] **Step 2:** Run `npx playwright test quality`. Fix every failure in the owning component, for example by
  lightening `--muted` if contrast fails, per §6.
- [ ] **Step 3:** `npm i -D @lhci/cli @vercel/analytics`; add `<Analytics />`. Run
  `npm run build && npx lhci autorun`. Expected: all assertions pass. If performance < 0.9, the usual causes are
  the portrait loading too early, an unlazy Matter.js, or oversized screenshots. Fix them, then re-run.
- [ ] **Step 4:** Run the full suite: `npm run typecheck && npm run lint && npm test && npx playwright test`.
  Expected: all PASS.
- [ ] **Step 5:** Commit: `"add quality gate: axe, mobile overflow, reduced motion, lighthouse"`

### Task 17: Launch checklist (stops for Vidal's go-ahead)

**Files:**
- Create: `scripts/check-todos.mjs`, `README.md` (what the site is, how to run it, how to add a project or a
  screenshot)
- Modify: `package.json` (add a `check:launch` script running `check-todos` and the full test suite)

**Interfaces:**
- `check-todos.mjs` lists every `TODO(vidal)` under `src/content` with file:line and exits 1 if any exist.

- [ ] **Step 1:** Implement `check-todos.mjs` and run it. Expected: it lists the remaining TODOs and exits 1.
- [ ] **Step 2:** Show Vidal:
  - the TODO list
  - the case-study drafts for review
  - the screenshots still missing (import any that arrived in `assets/<slug>/` with
    `node scripts/screenshots.mjs import <slug>`)
  - the §17 "before launch" items (Smart Agriculture README team table, the résumé's Lost & Found label, the
    GitHub bio)
- [ ] **Step 3:** Apply Vidal's answers and edits until `npm run check:launch` passes, or until Vidal explicitly
  accepts launching with placeholders (§10).
- [ ] **Step 4:** Commit: `"launch prep: README and TODO check"`
- [ ] **Step 5: STOP.** Ask Vidal for a go-ahead to (a) create a GitHub repo and push, and (b) deploy to Vercel on
  the free `*.vercel.app` address with `NEXT_PUBLIC_SITE_URL` set. Do neither without a clear yes.
