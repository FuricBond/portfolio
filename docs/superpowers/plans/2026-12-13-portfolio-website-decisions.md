# Build decisions and open items

Every judgement call made while building the portfolio (from the build ledger), in order, with what it costs if wrong. Then the minor review findings left for later.

## Decisions

- Setup: Ruling: no commits and no pushes (Vidal's instruction in chat, 2026-12-13) — every plan "Commit" step is skipped, and task-start/task-done can't run because they need a commit — cost if wrong: none, history can be committed later in one go.
- Setup: Ruling: completion lines are written by hand in the same format (BASE..HEAD = "uncommitted"); test logs live in this workspace — cost if wrong: weaker audit trail.
- Setup: Ruling: "initialize a git hub repo" read as a local `git init -b main`; creating the GitHub repo waits for Task 17's go-ahead — cost if wrong: Vidal creates it, or asks me to.
- Setup: Ruling: working on unborn `main` is fine because nothing is ever committed — cost if wrong: none.
- Task 1: Ruling: create-next-app won't scaffold into a non-empty folder — scaffolded in the scratchpad and copied in — cost if wrong: none
- Task 1: Ruling: @types/node bumped ^20→^24 to satisfy vitest 5 peers (runtime is Node 24) — cost if wrong: none
- Task 1: Ruling: cacheComponents/partialPrefetching set false; Next 16 docs say dynamicParams is unavailable with them, and the site is fully static — cost if wrong: lose Activity state preservation (unused)
- Task 1: Ruling: added a unit smoke test asserting every §6 colour token is in globals.css (the plan named the file, not its content) — cost if wrong: none
- Task 1: Ruling: removed the scaffold's unused public/*.svg — cost if wrong: none
- Task 2: Ruling: added tests for solo roles, unknown slug and screenshot srcs (spec §9/§10 facts the plan's list didn't pin) — cost if wrong: none
- Task 2: Ruling: hero.name stored as 'Vidal Deo' (shown uppercase via CSS) so screen readers say the name, not letters — cost if wrong: none
- Task 2: Ruling: Lost & Found numbers = 4 signals, 50 CLIP candidates, 17 tests, 1 patent (from README); Smart Agri/L&F hostedOrTeam = 'Runs locally (demo)' — cost if wrong: copy tweak
- Task 3: Ruling: the build type-checks test files, so e2e RED was taken after the pure motion.ts went green (the toggle missing = the right failure) — cost if wrong: none
- Task 3: Ruling: MotionToggle keeps a constant accessible name 'Motion' and carries state in aria-pressed (visible text shows on/off); a changing name plus aria-pressed is an a11y anti-pattern — cost if wrong: none
- Task 3: Ruling: a <head> init script sets html[data-motion] before paint (useSyncExternalStore; server snapshot = on) so reduced-motion users never see a flash; <html> gets suppressHydrationWarning — cost if wrong: none
- Task 3: Ruling: globals.css stops all CSS animations and transitions under html[data-motion=off] — cost if wrong: none
- Task 4: Ruling: a single Motion toggle (fixed bottom-right, reachable from the footer too), not a second copy in the footer; two identical toggles would double-announce and make 'Motion' ambiguous — cost if wrong: add a footer copy
- Task 4: Ruling: added tests for the wordmark/anchor hrefs and the footer links (spec §6 global elements) — cost if wrong: none
- Task 4: Ruling: the progress-bar test injects a 5000px spacer, since the home page is still short — cost if wrong: none
- Task 5: Ruling: added tests for grid-cell centring and for scatter keeping homes (they pin the plan's formulas) — cost if wrong: none
- Task 6: Ruling: added tests for the hero CTAs/badge, the static spoken roles and that the roller actually cycles with motion on — cost if wrong: none
- Task 6: Ruling: dots drawn in 16 batches (colour × 8 alpha levels) and the loop sleeps once settled with no pointer, for performance — cost if wrong: slightly coarser alpha
- Task 6: Ruling: on mobile the portrait sits top-centre at 50% opacity with the text below (pt 58vw) — cost if wrong: layout tweak
- Task 6: Ruling: added .claude/launch.json (dev on :3000) to eyeball the hero; verified the dots fly in, scatter near the cursor and settle into a readable face
- Task 7: Ruling: parseMetric also returns null when the suffix contains a digit ('2 → 1'), so arrows and ranges fade in instead of counting oddly — cost if wrong: none
- Task 7: Ruling: added a server-HTML test for the sr-only final values (§12 + Review Focus 4) — cost if wrong: none
- Task 8: Ruling: the failed-request check ignores resourceType 'fetch' (Next prefetches /work/* routes that land in Task 12); images, scripts and documents are still checked — cost if wrong: a failing fetch slips through until Task 16's sweep
- Task 8: Ruling: replaced the networkidle wait with 'first screenshot loaded + 1.5s', since prefetch keeps the network busy — cost if wrong: none
- Task 8: Ruling: added a desktop test that the section pins and the track moves left on scroll — cost if wrong: none
- Task 9: Ruling: 'fades up' is a CSS scroll-driven animation (.fade-up, animation-timeline: view()) instead of JS; browsers without support just show the card, and motion off disables it — cost if wrong: no fade in Firefox
- Task 9: Ruling: the what-I-do h2 is the mono label (the spec gives no title); tabs also take Home/End — cost if wrong: none
- Task 10: Ruling: the pointer 'push' is a static circle moved with setPosition and setVelocity (no MouseConstraint, which would hijack page scrolling); the box keeps touch-action pan-y — cost if wrong: balls can't be grabbed, only pushed
- Task 11: Ruling: added clipboard tests for the happy path and the textarea clean-up, and e2e tests for the journey (reduced = all reached; desktop = lights up on scroll) — cost if wrong: none
- Task 11: Ruling: journey steps render data-reached=true in the server HTML (no-JS and reduced users see the full line); motion-on resets them on hydrate — cost if wrong: none
- Task 11: Ruling: the copy feedback lives in a role=status live region next to the button, which keeps its '[ copy ]' name — cost if wrong: none
- Task 12: Ruling: mdx-components.tsx lives in src/ (Next docs: inside src when a src dir is used), not the repo root the plan named — cost if wrong: none
- Task 12: Ruling: Highlight/Architecture are passed per page via <Body components>, so they can bind the project; the global map has Section, PainFix, Results — cost if wrong: none
- Task 12: Ruling: the meta cell reads 'Team' when myPart is set (ETAFlow), otherwise 'Hosted on' — cost if wrong: copy tweak
- Task 12: Ruling: the ResearchConnect results note the live showcase runs on a 20,000-paper subset of the 58K+ corpus (README), to avoid overclaiming — cost if wrong: none
- Task 12: Ruling: MDX drafts leave TODO(vidal) for the lessons (ETAFlow, Smart Agri, L&F) and L&F's 'Next'; 'Next' for the others comes from README roadmap/future-scope sections — cost if wrong: Task 17 lists them for Vidal
- Task 12: Ruling: added tests for the RC live link + 4 real images, the Smart Agri placeholders, and the All-work link — cost if wrong: none
- Task 13: Ruling: Diagram gained a 'summary' field (used as the svg aria-label), since the plan required an aria-label but gave it no data source — cost if wrong: none
- Task 13: Ruling: <Architecture> is wired globally in src/mdx-components.tsx; the per-page null stub was removed — cost if wrong: none
- Task 13: Ruling: diagrams live in src/content/architecture/*.ts plus an index.ts map; node fade-in hides only under html[data-motion=on] so no-JS readers still see them — cost if wrong: none
- Task 13: Ruling: extra unit tests for the vertical edge cases and nodes outside the view box — cost if wrong: none
- Task 14: Ruling: used React 19.3's <ViewTransition name share='morph' default='none'> (built into Next 16, per its docs; no config). React only sets view-transition-name while a transition runs, so the plan's 'computed name at rest' assertion was replaced by counting document.startViewTransition calls on card → case-study navigation — cost if wrong: the test proves a transition ran, not the morph's look
- Task 14: Ruling: motion off sets view-transition animation durations to 0; case-study <main> gets a 200ms page-in fade — cost if wrong: none
- Task 15: Ruling: OG images and the favicon use Space Grotesk WOFF from @fontsource/space-grotesk (devDependency, read from node_modules at build); Satori can't read WOFF2 and next/font files aren't readable at build — cost if wrong: none
- Task 15: Ruling: icon is 64×64 (sharper on high-DPI tabs); the scaffold favicon.ico was removed so it doesn't shadow it — cost if wrong: none
- Task 15: Ruling: extra tests check that the OG image URLs return 200 image/png and that a favicon link exists — cost if wrong: none
- Task 16: Ruling: axe flagged text caught mid-fade on a phone; text blocks (PainFix, CaseNumbers values, the patent card) now use .rise (translate only), and fade-up is kept for images — cost if wrong: slightly less fade on text
- Task 16: Ruling: lhci's chrome-launcher can't spawn Chrome in this sandbox (spawn UNKNOWN); added scripts/lighthouse.mjs (npm run lighthouse), which runs Lighthouse over CDP on Playwright's headless Chromium with the same thresholds; lighthouserc.json is kept for normal environments — cost if wrong: two ways to run the same gate
- Task 16: Ruling: <Analytics /> renders only when VERCEL is set, since /_vercel/insights/script.js 404s anywhere else (it broke the request checks and best-practices) — cost if wrong: no analytics on non-Vercel hosts
- Task 16: Ruling: @vercel/analytics is a runtime dependency, not a dev one — cost if wrong: none
- Task 17: Ruling: added check:todos and check:launch npm scripts; README rewritten for maintaining the site — cost if wrong: none
- Final: Ruling: #19 ETAFlow 'Teammates owned model training and pipeline automation' stands — README §12: Member 1 model training, Member 2 automation, Member 3 deployment — cost if wrong: none
- Final: Ruling: #9 the fetch exemption in work.spec was my own Task 8 ruling and has expired now that all routes exist; removing it as part of C2's test changes — cost if wrong: none
- Final: Ruling: card width = min(46vw, 620px, (100svh − 430px)·1.6); pin only at min-height 640px, with a 2-column grid below that; section and card padding tightened; description line-clamped to 2 lines — cost if wrong: smaller cards on short screens
- Final: Ruling: removed the expired fetch exemption from work.spec (all routes exist) — 'no image, script or document request fails' still GREEN
- Final: Ruling: added src/lib/lenis.ts (a shared Lenis handle plus scrollToY) so components can jump the page without Lenis animating back — cost if wrong: none
- Final: Ruling: I4 (nav from a case study to #contact/#about missing by the pin distance) does not reproduce on next start at 1440×900 or 1366×657, even at 6× CPU throttle (8/8 pass, repeat-each 2); it's dev-only (StrictMode re-runs effects and rebuilds the pin after the hash scroll). No code change; tests/e2e/navigation.spec.ts stays as a throttled regression guard — cost if wrong: on some real device the jump lands off by the pin distance

## Minor findings deferred (not fixed yet)

- #7 turning Motion back on mid-page loses the reader's place (pin spacer re-inserted above)
- #8 TODO(vidal) renders as visible text until filled; no prebuild guard (check:launch is manual)
- #10 DotPortrait cleanup race — onload/setTimeout fallback not cancelled (Safari)
- #11 touch-drag scatter barely works on phones (pointercancel)
- #12 mobile hero label sits on bright shoulder dots
- #13 'Press Ctrl+C' shown on macOS and phones too
- #14 diagram boxes hidden until JS runs when motion is on
- #15 the physics loop never sleeps while visible
- #16 assets/photo.webp not gitignored; partial phone digits in two test files
- #17 scripts import lighthouse and sharp without declaring them; @types/* in dependencies
- #20 view-transition morph not checked by eye; Safari/Firefox not tested
- #21 MotionToggle visible text vs accessible name (label-in-name nit)

## Final test results

- suite after fix pass — typecheck + lint clean, vitest 48/48, playwright 173 passed 76 skipped, lighthouse / 100·100·100·100, /work/research-connect-ai 99·100·100·100 (logs: final-suite.log, final-lh.log)

## Improvement round (2026-12-22)

Audited the live site as a recruiter would see it, on desktop and phone. Vidal chose: they will send the missing
screenshots, two in-page demos, and "ML & MLOps, summer 2027" as the availability line.

- "Screenshot coming soon" boxes replaced by labelled artwork (`ProjectArt`), in a plain frame so it never passes for a screenshot.
- `MatchDemo` ports the weights (40/25/20/15), 50 km radius and 0.70 cut-off from Lost-And-Found `app/services/matching.py`
  and `app/config.py`; `FusionDemo` ports `backend/app/search/rrf.py` (k = 60) from Research-Connect-AI. Data is made up and says so.
- Bug: every case study was 760px wide on a 375px phone (the diagram stretched the grid). The old test missed it because
  it compared the page with `innerWidth`, which grows with an overflowing page. It now compares with the real screen, at 375 and 320px.
- Bug: heading masks cut off g, y and p; the Motion button covered text on phones and the footer's résumé link; the email was
  cut off on phones; the first card's address bar showed `/search`, which is a 404.
- Case studies now end with a contact block. Section spacing is tighter. Fixes deferred finding #12 (phone hero label).
- Bug: the case-study fade-in held back the title, so phones counted the main content at 3.2 s although the page painted at
  0.9 s. It now fades only when moving inside the site (`NavigationMark` sets `html[data-navigated]`). Lighthouse on
  ResearchConnect AI (phone, median of 3): 87 before the fix, 94 after. The 95 measured on the old version came from the
  760px-wide layout, where the largest element was the screenshot, so don't compare against it.
- Home page speed: a run scored 79 and later the same build scored 100, because Lighthouse slows the computer by a fixed 4× and
  the laptop itself was running at a different speed. Compare only runs with a similar `benchmarkIndex` (`npm run lighthouse`
  prints it), or raise `cpuSlowdownMultiplier` to imitate cheaper phones.
- The one real cost on slow phones was the portrait's fly-in: smoothing the edges of about 3,000 round dots in every frame. On
  phones the dots now fly as squares and turn round when they land. At a 12× slowdown the home page went from 87 to 99.
  A smaller canvas was tried in a test page and made almost no difference.

## New look (2026-12-22)

Two requests on the same day. First, the frontend-design skill plus the colour grading of https://expokit.in/, which
gave a neutral charcoal page (only the colours come from there: no code, assets or copy). Vidal then asked for more colour
with the color-expert skill. Together they replace the violet palette in the spec (§6).

### Colour

- The page itself stays neutral charcoal (`#141414`). Colour has three jobs:
  1. **Heat scale**, cold indigo to pink to orange to amber, like the Grad-CAM heatmaps in Smart Agriculture. Used where
     something runs from start to end or from less to more attention: portrait, journey timeline, progress bar, link preview.
  2. **Amber** marks where to act: main buttons and the contact blocks.
  3. **One shade family per project**: accent, panel, raised, line, edge, muted and tint, set by `data-project`. A skill
     wears the colour of the project that proves it: ML green, MLOps orange, full-stack indigo. Languages stay white.
- All shades are worked out in OKLCH (`src/lib/oklch.ts`, `src/lib/palette.ts`), so the four projects have the same
  lightness and equal weight. `src/app/globals.css` repeats the values and a test compares them.
- ETAFlow's dark shades lean towards red (hue 39), because dark orange looks brown.
- The coldest heat colour was lightened to `#737afc` so the 2024 date on the timeline passes 4.5:1.
- Colour-blindness check on the four accents: worst neighbouring pair ΔE 10.5, or 22.9 with normal sight. `MatchDemo` uses
  the same four for its signals and names each one next to its colour, so nothing depends on colour alone.
- On phones the portrait fades out before the bottom of the picture, so it ends in purple there instead of indigo.

### Layout and text

- The numbers section keeps its first look at Vidal's request: violet numbers (`#a07bff`) over grey labels on near-black
  (`#07060b`), in a ruled grid. Its colours are the `data-tone='violet'` block in `globals.css`. It matches the version that
  was live before this round pixel for pixel. Don't restyle it with the rest of the site.
- Removed as template habits: the code-style label above every section, glows, the single coloured word in a headline,
  arrows on every link, dot-separated strings, and fade-ups on every block. What I do,
  tools, experiments and journey had only that tiny label as their heading; they now have real ones.
- Kept: Space Grotesk and JetBrains Mono (chosen by Vidal on 2026-12-13), the page order, the pinned work section, both demos.
- With motion off, the project cards are a two-column grid on desktop instead of one narrow centred column.

### Checks

- Lighthouse: 100 in all four categories on the home page and the ResearchConnect case study.
- Home page on a slowed-down phone: 100 at 4× and at 12×, blocked time 87 ms at 12× (61 to 84 ms after the additions below).
- Chromium only. Safari and Firefox have not been checked.

### Added after the first look

- **The heat follows the visitor.** It rests on the face, glides to the cursor or a tap, and goes back when they leave
  (after 1.8 s for a tap). `attention()` in `src/lib/dots.ts` takes the spot to look at. The drawing loop still stops by
  itself, and with motion off the picture stands still.
- **The skill key is a filter.** Choosing a skill drains the colour from the other tools and makes the chosen balls hop. ML
  green and MLOps orange look nearly the same with red-green colour blindness, so colour can't be the only clue.
- **Richer colours on Display P3 screens.** Same lightness and hue, up to 1.35× the chroma, capped at 0.25 so pink doesn't take
  over. Text contrast stays the same because lightness does. `RICH` in `palette.ts`, repeated in the `color-gamut: p3` block of
  `globals.css` and compared by a test. The canvases pick theirs through `src/lib/canvas.ts`. The dark panel shades and the
  numbers section stay as they are.
- **Phone browser bar** (`theme-color`): charcoal on the home page, the project's panel shade on each case study.
- **Amber blocks:** quiet buttons and the email box have a dark outline (`--outline`), because their fill alone was 1.3:1.
- **Windows high contrast mode:** buttons and tools get borders, choices use the system highlight colour, colour marks keep their
  colour. A highlighted button needs `forced-color-adjust: none`, or the browser puts a plain box behind its text and hides it.
- Checked by simulating these screens and settings in Chromium, not on real P3 or high contrast devices.
