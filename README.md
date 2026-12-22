# Vidal Deo: Portfolio

My personal portfolio: a dark, animated one-page site plus four case studies, built to help me land an ML / MLOps /
full-stack internship.

- **Home:** dot-portrait hero, counting stats, sideways-scrolling project cards, patent spotlight, "What I do" tabs,
  a physics tech-stack, more experiments, a timeline and contact.
- **Case studies:** `/work/research-connect-ai`, `/work/etaflow`, `/work/smart-agriculture`, `/work/lost-and-found`.

**Stack:** Next.js 16 (App Router, static), TypeScript, Tailwind CSS 4, GSAP + ScrollTrigger, Lenis, Canvas 2D,
Matter.js, MDX. Tests use Vitest and Playwright (+ axe). Hosted on Vercel.

## Run it

```powershell
npm install
npm run dev        # http://localhost:3000
```

## Check it

```powershell
npm run typecheck
npm run lint
npm test             # unit tests (Vitest)
npx playwright test  # browser tests: desktop, phone (375px) and reduced-motion
npm run build
npm run lighthouse   # Lighthouse, mobile settings; needs a build first. Compare only runs with a similar computer speed
npm run check:launch # fails while any TODO(vidal) is left in the content
```

## Change the content

All copy lives in `src/content/`. Components only render it.

| What | Where |
|---|---|
| Hero text, stats, tabs, tech stack, experiments, timeline, contact | `src/content/site.ts` |
| Project cards and case-study headers (title, numbers, links, role) | `src/content/projects.ts` |
| Case-study body (problem, how it works, highlights, results) | `src/content/case-studies/<slug>.mdx` |
| Architecture diagrams | `src/content/architecture/<slug>.ts` |
| Availability line ("Open to ML and MLOps internships, summer 2027") | `availability` in `src/content/site.ts` |
| Colours, including one per project | `src/lib/palette.ts` and the same values in `src/app/globals.css` (a test compares them) |
| Sample data for the in-page demos | `src/content/demos.ts` (scoring: `src/lib/match-score.ts`, `src/lib/rrf.ts`) |

### Add screenshots

1. Save desktop screenshots (about 1440px wide) in `assets/<slug>/`, e.g. `assets/etaflow/grafana.png`.
2. Convert them: `node scripts/screenshots.mjs import <slug>` → `public/work/<slug>/*.webp`.
3. In `src/content/projects.ts`, replace that image's `artwork(...)` with
   `{ src: '/work/<slug>/<name>.webp', alt: 'What the screenshot shows', urlBar: '…' }`. Until then the image shows
   its artwork: a dot picture, a flow, bars or a figure.

### Add a project

1. Add an entry to `src/content/projects.ts` (and its slug to the `Slug` type in `src/content/types.ts`).
2. Write `src/content/case-studies/<slug>.mdx` using `<Section>`, `<PainFix>`, `<Architecture>`, `<Highlight>` and
   `<Results>` (copy an existing one).
3. Add a diagram in `src/content/architecture/<slug>.ts` and register it in `index.ts`.

### Replace the photo

`python scripts/make-portrait.py assets/photo.webp public/portrait/cutout.png`
(needs `pip install "rembg[cpu]"`; the output must stay under 60 KB).

## Motion

Animations follow the visitor's "reduce motion" setting, and the **Motion** button (in the nav, or the menu on phones) overrides it. The
choice is saved in `localStorage` (`vd-motion`).

## Deploy

On Vercel, set `NEXT_PUBLIC_SITE_URL` to the site's address (e.g. `https://<name>.vercel.app`) so link previews,
the sitemap and canonical URLs point at the real domain.
