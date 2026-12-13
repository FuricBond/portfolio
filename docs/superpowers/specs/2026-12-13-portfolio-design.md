# Vidal Deo: Portfolio Website, Design (Master Prompt)

- **Date:** 2026-12-13
- **Status:** Ready for Vidal's approval (open questions answered on 2026-12-13; see section 17)
- **Owner:** Vidal Deo (AI & Data Science student, VIT Pune, 2024–2028)
- **Visual references (approved mockups):** `D:\Portfilo\.superpowers\brainstorm\417-1797147510\content\`
  - `looks.html`: hero, colour and font options. **Picked: Hero A + Violet + Technical**
  - `outline.html`: the full home page, section by section
  - `case-study.html`: the case-study page template (ResearchConnect AI as the example)

This document is the single source of truth for building the site. Anything not decided here is listed in
section 16 as left to the builder.

---

## 1. Intent and why

Vidal needs a personal portfolio website that helps them **land an internship** in ML, MLOps or full-stack AI work.
Their résumé is strong, with measured results, a published patent and live deployments, but a PDF doesn't show how
they think or let a recruiter *see* the work. The site should do three things:

1. In about **5 seconds**, show who Vidal is and what they do, and offer the résumé.
2. In about **60 seconds**, prove they build real things: numbers, four flagship projects and the patent.
3. For curious readers, offer **case studies** that show how they think: problem → approach → architecture →
   results.

It should also feel memorable and crafted, inspired by sites Vidal admires, without copying any of them.

## 2. Audience and success

**Primary audience:** internship recruiters and engineering hiring managers. They skim on a laptop or phone, often
arriving from LinkedIn or the résumé link, and many stop after the first three sections.

**Secondary:** professors, peers and hackathon teams.

**Success looks like:**
- A first-time visitor can say who Vidal is, what they build and how to contact them after one screen.
- The résumé is never more than one click away, from any page or scroll position.
- Each flagship project has a case study that a technical reader finds credible.
- It works well on phones, not just desktops.
- Lighthouse (mobile): Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95.

## 3. Goals, non-goals, anti-goals

**Goals**
- A single long home page with 9 sections (section 8), plus 4 case-study pages (section 9).
- Distinctive motion: the dot portrait, the switching role text, the sideways work section, counters, a drawn
  timeline and flowing architecture diagrams.
- Content is easy to update. Adding a project means adding a content file, not touching layout code.

**Non-goals (not in this version)**
- Blog, CMS, contact form or any backend
- Light theme (the site is dark-only, Violet)
- A 3D avatar or real 3D (Three.js / WebGL). The tech-stack balls are 2D physics shaded to look 3D.
- Multiple languages

**Anti-goals (it fails if…)**
- **It copies a reference.** Moncy Yohannan's repo licence forbids cloning the design or reusing the avatar, and
  Sarthak Sharma's video advises against copying that site. We borrow *ideas* only: no code, assets or copy from
  either site.
- **Animation hides or delays content.** The name, pitch and résumé button must be readable before any canvas or
  scroll effect loads.
- **It overclaims.** Every number and every "I built" must match the source (résumé, README or repo). Team
  projects must say clearly which part was Vidal's. Recruiters will open the repos.
- **It breaks or lags on a mid-range phone.**
- **It exposes the phone number.** The site shows email only.

## 4. Constraints

- **Budget:** free tools and hosting, including the free `*.vercel.app` address (no custom domain).
- **Maintainer:** Vidal. They already know Next.js and TypeScript (ResearchConnect's frontend) and deploy to
  Vercel.
- **Code location:** `D:\Portfilo` (currently empty apart from `assets/`).
- **Must respect licences:** nothing from `MoncyDev/Portfolio-Website`.

## 5. Approaches considered

| | Approach | Trade-offs |
|---|---|---|
| **A ✅ picked** | **Next.js (App Router) + TypeScript + Tailwind + GSAP/ScrollTrigger + Lenis, with canvas effects and MDX case studies, on Vercel** | Vidal already knows Next.js and uses Vercel, so they can maintain it. Pages are statically generated, so they load fast. Link previews (Open Graph) work well when shared on LinkedIn. MDX keeps case studies easy to edit. Slightly heavier than Astro. |
| B | Astro + React islands | Ships the least JavaScript and supports Markdown natively. But it's a new framework for Vidal, and some React animation components need extra wiring. |
| C | React + Vite single-page app (what Moncy used) | Simplest setup. But case-study routes need extra work and shared links get weaker previews, which hurts the main use case (recruiters sharing or opening links). |

**Why A:** it fits what Vidal already knows, it's fast for a static site, and it handles multi-page case studies
with good link previews.

---

## 6. Look and feel (decided)

### Colour (Violet, dark-only)
| Token | Value | Use |
|---|---|---|
| `--bg` | `#07060b` | Page background |
| `--surface` | `#0d0b14` | Cards, frames |
| `--text` | `#eceaf5` | Main text |
| `--muted` | `rgba(236,234,245,.58)` | Secondary text |
| `--line` | `rgba(236,234,245,.12)` | Dividers, borders |
| `--accent` | `#a07bff` | Buttons, numbers, labels, progress bar, links |
| `--accent-ink` | `#0c0618` | Text on accent buttons |
| `--ok` | `#35d07f` | "Open to internships" dot, "Published" pill |

Soft violet radial glows sit in the corners of the hero and behind feature cards (see mockups). Text contrast must
meet WCAG AA. `--muted` on `--bg` should be checked, and lightened if it fails.

### Typography (Technical)
- **Space Grotesk** (400/500/700): headings and body. Headings are tight (letter-spacing about −0.03em, line-height
  about 0.95–1.05).
- **JetBrains Mono** (400/600): small labels, section numbers, code-flavoured accents in the style
  `> hello_world, i'm` and `02 / selected_work`, plus URL bars.
- Load both through `next/font/google` (self-hosted, no layout shift).

### Motion principles
- Libraries: GSAP 3 with ScrollTrigger (and SplitText, which is free now) for scroll effects, and Lenis for smooth
  scrolling, synced with ScrollTrigger.
- Feel: smooth and weighted, never bouncy. Typical easing is `power3.out` / `expo.out`, durations 0.6–1.0s, and line
  stagger about 0.08s.
- **Headings** reveal line by line, each line sliding up from behind a mask as it enters the viewport.
- **Reduced motion:** if the OS has "reduce motion" set, or the visitor turns motion off, then Lenis is off,
  nothing is pinned, nothing scatters or loops, counters show their final values, the role roller shows the first
  role, and all content is fully visible.
- A **Motion on/off** toggle (small pill, bottom-right) overrides the OS setting. It is saved in `localStorage`.
  Default: follow the OS.

### Global elements (every page)
- **Scroll progress bar:** 3px violet line at the very top, filling with page progress.
- **Sticky top nav:** "Vidal Deo" wordmark on the left. *(Decided: the mockups' `vidal.dev` text must not be used
  unless Vidal actually owns that domain.)* On the right: Work ·
  About · Contact and a **Résumé ↓** pill (accent outline) that opens the PDF in a new tab. On mobile, a compact
  menu button with the Résumé pill still visible.
- **Magnetic buttons:** primary buttons drift slightly toward the cursor (desktop only).
- **Footer:** small line with ©, "Designed & built by Vidal Deo", the links, and the Motion toggle.

---

## 7. Site map

| Route | Page |
|---|---|
| `/` | Home: the 9 sections in section 8 |
| `/work/research-connect-ai` | Case study 1 |
| `/work/etaflow` | Case study 2 |
| `/work/smart-agriculture` | Case study 3 |
| `/work/lost-and-found` | Case study 4 |
| `/resume.pdf` | The résumé (static file) |
| `404` | Styled not-found page with a link home |

Home-page anchors for the nav: `#work`, `#about` (the "What I do" section), `#contact`.

---

## 8. Home page sections

Reference: `outline.html`. The copy below is the approved draft, and small wording polish is fine.

### 01 · Hero
- **Layout (desktop):** text on the left (about 52% width), dot portrait on the right, bottom-aligned and slightly
  cropped by the fold. Violet corner glows.
- **Content:**
  - Label: `> hello_world, i'm`
  - Name: **VIDAL DEO**
  - Role roller (cycles every ~2s): `ML ENGINEER` → `MLOPS BUILDER` → `FULL-STACK DEV`
  - Pitch: "AI & Data Science student at VIT Pune. I train models and ship them, from PyTorch to production on AWS."
  - Buttons: **See my projects** (accent, scrolls to `#work`) and **Download résumé** (outline)
  - Badge (bottom-left, mono): green dot + "Open to internships"
- **Dot portrait:** Vidal's photo rendered as a grid of dots on a `<canvas>`.
  - Dot size and opacity come from the brightness of a **background-removed** version of `assets/photo.webp`.
  - About 5% of dots are accent violet; the rest are pale lavender (`rgba(226,220,248,a)`).
  - Moving the mouse near the dots pushes them away (radius about 9% of the hero width); they spring back.
  - On load the dots fly in from scattered positions to form the portrait (about 1.2s), *after* the text is visible.
  - The mockup's hand-tuned ellipse mask is a stand-in. The real site **must** use a proper cut-out (section 14).
- **Mobile:** portrait sits behind and above the text at lower opacity, or stacked on top (builder's choice, keep it
  readable). It uses fewer dots (larger grid step). A touch-drag scatters them.
- **Reduced motion:** a static dot portrait, no fly-in, no roller.

### 02 · Proof strip
- Five stats in a row with thin dividers, numbers in the accent colour:
  - **58K+** research papers indexed
  - **115K+** leaf images trained on
  - **94.59%** disease detection accuracy
  - **111** tests on every push
  - **1** published patent
- Each counts up from 0 (about 1.4s, ease-out) the first time it scrolls into view.
- **Mobile:** 2-column grid (the last item can span both columns).

### 03 · Selected work (`#work`)
- Heading: label `02 / selected_work`, title **Things I've built**.
- **Four project cards** in browser-window frames (three dots plus a mono URL bar). Each card has a screenshot,
  title, one-line description, an accent **metric chip**, 3–4 stack chips, and links: **Live ↗** (if one exists) ·
  **Code ↗** · **Case study →**.
- **Desktop behaviour:** the section **pins** and vertical scrolling moves the card track **sideways** (GSAP
  ScrollTrigger horizontal scroll). A hint line reads "scroll → moves sideways". Screenshots zoom about 4% on hover.
- **Mobile:** no pinning. Native horizontal swipe with scroll-snap, or a vertical stack (builder's choice).
- **Reduced motion:** a vertical stack.
- Card order and content: see section 9's project table.

### 04 · Patent spotlight
- Left: label `03 / patent`, title **Not just a project.**
- Right: a "document" card with a violet border and glow, holding:
  - Pill: `● PUBLISHED`
  - Title: *Automated Image-Based System for Identifying Lost and Found Items*
  - Mono line: `Indian Patent Application No. 202621012931 · Co-inventor · Mar 2026 · Awaiting examination`
- Link the card to the public record if Vidal provides the URL (optional).
- Motion: fades up with the glow intensifying.

### 05 · What I do (`#about`)
- Label `04 / what_i_do`. Three tabs: **ML** · **MLOps** · **Full-stack**.
- Left: a canvas **dot-wave field** (about 30×22 violet dots) whose wave shape eases to a new form when the tab
  changes. Right: heading and paragraph.
  - **ML:** "Models that learn." / "Training and fine-tuning: EfficientNet on 115K+ images, ensembles across 22
    crops, Grad-CAM to explain each call."
  - **MLOps:** "Pipelines that ship." / "Docker, GitHub Actions, AWS and CloudFormation, with Prometheus and
    Grafana watching latency and drift."
  - **Full-stack:** "Products people use." / "FastAPI backends with React and Next.js fronts, from hybrid search to
    dashboards."
- Tabs are real buttons (keyboard accessible, `aria-selected`).
- **Reduced motion:** a static dot field.

### 06 · Tech stack
- Label `05 / tech_stack`. A box of round "balls" labelled with tools, run by **Matter.js** (2D physics) and shaded
  with gradients and shadows to look 3D. The mouse or a touch pushes them; they settle with gravity. Physics starts
  only when the section is in view.
- **Tools:** Python, PyTorch, TensorFlow, scikit-learn, XGBoost, OpenCV, Hugging Face, FastAPI, React, Next.js,
  TypeScript, PostgreSQL, Docker, AWS, GitHub Actions, Grafana, C++.
- **Mobile:** fewer, smaller balls, or a static wrapped grid of pills.
- **Reduced motion:** a static grid of pills.
- *This section is the first to cut if the page feels long. It overlaps with section 05.*

### 07 · More experiments
- Label `06 / more_experiments`. A list of rows, each with a mono tag line, a title and a ↗ arrow, linking to the
  GitHub repo:
  - AWS · SageMaker · Lambda: **Breast cancer prediction on SageMaker** (`assignment-9-aws-sagemaker`)
  - MLflow: **Experiment tracking: hotel cancellations** (`MLflow_Hotel_Booking_Cancellation`)
  - Airflow: **Five-stage data pipeline automation** (`Airflow_Workflow_Automation_MLAO`)
  - Prometheus · Grafana: **ML model monitoring** (`mlops-monitoring`)
  - GitHub Actions: **MLOps CI/CD pipeline** (`mlops-cicd`)
  - DVC: **Dataset versioning** (`MLAO-Assignment1-DVC`)
- Hover: the row background lightens and the arrow slides 4px.
- A final link: **All repositories ↗** → `https://github.com/FuricBond`.

### 08 · Journey
- Label `07 / journey`. A vertical timeline whose violet progress line **draws downward** with scroll; each dot
  fills as it's reached.
  - **2024**: Started B.Tech in AI & Data Science, VIT Pune. *CGPA 8.37*
  - **2026**: IBM DevOps & Software Engineering certificate; NVIDIA DLI courses (deep learning, transformer NLP,
    LLaMA prompting, time-series anomaly detection)
  - **MAR 2026**: Patent application published: *Lost & Found image matching*
  - **NEXT**: "An internship where I ship ML to production." / "That's where you come in."
- School results (SSC/HSC) are left out on purpose; they stay on the résumé.

### 09 · Contact (`#contact`)
- Label `08 / contact`. Big title: **Let's build something *real.*** ("real." in accent).
- An email pill, `vidaldeo2006@gmail.com`, with a **[ copy ]** button that copies to the clipboard and shows a
  "Copied ✓" state. The pill also works as a `mailto:` link.
- Links: **GitHub ↗** (`https://github.com/FuricBond`) · **LinkedIn ↗** (`https://www.linkedin.com/in/vidaldeo/`) ·
  **Résumé ↓**
- **No phone number.** Buttons are magnetic on desktop.

---

## 9. Case-study pages

Reference: `case-study.html`. All four pages use one template, rendered from an MDX file per project.

### Template, top to bottom
1. **Top bar:** `← All work` (back to `/#work`), the wordmark, and the Résumé pill, plus the progress bar.
2. **Header:** label `case_study / 0N`, project title, one-line pitch, and a 4-column meta row: **Role** ·
   **Timeline** · **Stack** · **Hosted on / Team**. Then the **Live demo ↗** (if one exists) and **GitHub ↗**
   buttons. Then a large **hero screenshot** in a browser frame.
3. **Numbers:** 3–4 key metrics in accent, counting up.
4. **01 / the_problem:** a big short heading on the left. On the right, 3–4 rows of "pain → fix" (muted text →
   violet arrow → normal text).
5. **02 / how_it_works:** the architecture redrawn as an **inline SVG** in the site's style (boxes, labels, arrows).
   Boxes appear in order; dashed lines animate as if data flows along them. Offline or batch parts sit in a dashed
   "zone".
6. **03 / highlights:** three blocks, alternating screenshot and text sides. Each has a mono kicker, a short bold
   title and a 2–3 sentence explanation. Screenshots slide in from their side.
7. **04 / results_and_lessons:** 2–4 bullets: outcomes, one real lesson, and what's next.
8. **Next project →** a big link card to the next case study (the fourth links back to the first).
- A small sticky **section index** (01 Problem · 02 How it works · 03 Highlights · 04 Results) on wide screens.
- **Arriving from a card:** the clicked card's screenshot **morphs into the header screenshot** using the View
  Transitions API (Next.js / React view-transition support). Browsers without support get a quick fade.
- **Team projects (ETAFlow only):** the Role cell and a short "My part" callout under the header must state exactly
  what Vidal did. The other three are solo builds and say so in the Role cell ("Solo, end to end").

### The four projects
Order on the home page and in the "next project" chain: ResearchConnect → ETAFlow → Smart Agriculture → Lost & Found.

| | ResearchConnect AI | ETAFlow | Smart Agriculture AI | Lost & Found AI |
|---|---|---|---|---|
| Slug | `research-connect-ai` | `etaflow` | `smart-agriculture` | `lost-and-found` |
| Pitch | Find where to publish, what to read and which venues to trust, in one place. | Delivery-time prediction at checkout, with a full MLOps pipeline on AWS. | Crop disease detection, crop advice, yield forecasts and an AI farming assistant. | Matches lost and found items by photo; the patent-published idea. |
| Card metric chip | 58K+ papers | MAE 6.14 min | 94.59% accuracy | Patent published |
| Stack chips | Next.js · FastAPI · pgvector · Docker | AWS · Docker · GitHub Actions · Grafana | PyTorch · XGBoost · React · Gemini | YOLOv8 · CLIP · FastAPI · OpenCV |
| Live | https://research-connect-ai.vercel.app | none (the README's demo is a bare IP over HTTP and often stopped, so don't link it) | none | none |
| Code | https://github.com/FuricBond/Research-Connect-AI | https://github.com/chinmayeechoudhari/ETAFlow-Food-Delivery-Intelligence | https://github.com/FuricBond/smart-agriculture-ai-system | https://github.com/FuricBond/Lost-And-Found |
| Team / role | **Solo**: designed and built end to end. Timeline cell: "2026" | Team of 3. **Vidal = Deployment**: FastAPI service, dashboard serving, Docker, AWS (CloudFormation, EC2, ECR, OIDC), CD pipeline, Prometheus + Grafana. The model was trained by a teammate. | **Solo**: all three models, the FastAPI backend, the React dashboard and the Gemini assistant (confirmed by Vidal) | **Solo build** of the whole system (confirmed by Vidal); co-inventor on the patent |
| Numbers | 58K+ papers · RRF fusion of 2 retrieval channels · 7 deadline types → UTC · 13 risk safety rules | MAE 6.14 min on 7,793 held-out orders (baseline 7.43) · 111 tests per push · 1 CloudFormation template · 0 stored AWS keys (OIDC) | 94.59% val accuracy, 52 diseases · 115K+ images · 99.55% crop rec, 22 crops · R² 0.88 yield | 4 matching signals (CLIP, pHash, ORB, GPS) · 17 tests · contact hidden until a mutual match |
| Highlights | Explainable ranking ("Why this result?") · venue risk with "insufficient evidence" · research workspace + faculty recruiting | One-template AWS infrastructure · CI/CD to EC2 via SSM + OIDC · live latency/error/drift dashboards (and the leakage-safe booking-time API as context) | Disease detection + Grad-CAM heatmaps · soft-voting crop ensemble · Gemini advisory/chat | Detection → CLIP shortlist → weighted multi-signal ranking · privacy-by-design reveal · patent |
| Screenshots | ✅ 5 in the repo: `frontend/e2e/visual.spec.ts-snapshots/*-light-1440-win32.png` (search-results, dashboard, workspace-item, applicants, administration) | ❌ needed: Grafana dashboard, ops dashboard, API docs page | ❌ needed: dashboard, a disease result with Grad-CAM, the chat assistant | ❌ needed: report upload, match results |
| Content source | README (overview, problems table, architecture, how it works) | README §1–3, §8–10, §12–13 | README (overview, features, architecture, team table, future improvements) | README (overview, pipeline, signals, security) + patent |

**Writing the case studies:** the builder drafts each MDX from the sources above in the template's structure, in
plain, confident first person, with short sentences and no buzzwords. Every claim must be traceable to the source.
Vidal reviews each draft before launch. Missing facts are marked `TODO(vidal)` in the MDX, never invented.

---

## 10. Content inventory

| Item | Status | Location / source |
|---|---|---|
| Headshot | ✅ | `D:\Portfilo\assets\photo.webp` (1254×1254, blurred office background) |
| Résumé PDF | ✅ publish as is, phone number included (Vidal's decision) | `D:\Resume\Vidal_Deo_Resume(2).pdf` → publish as `/resume.pdf` |
| Bio / pitch | ✅ drafted | Section 8, hero |
| Proof numbers | ✅ | Résumé |
| ResearchConnect screenshots | ✅ | Repo (above) |
| ETAFlow, Smart Agri, Lost & Found screenshots | ❌ | Vidal to capture at desktop width (~1440px) and save to `D:\Portfilo\assets\<slug>\` |
| Team roles | ✅ | ResearchConnect, Smart Agriculture and Lost & Found are solo; ETAFlow is team (Vidal = deployment) |
| ResearchConnect timeline | ✅ year only | "2026" (no duration given) |
| "What's next" lines per project | ✅ drafted from READMEs' future-scope sections | Vidal reviews |
| Patent public record URL | optional | Vidal |

**Placeholder rule:** until a screenshot exists, the card and case study show a tasteful striped placeholder in the
site's style with the project name, never a broken image. The site can launch with placeholders only if Vidal agrees.

---

## 11. Technical decisions

**Decided (my calls, approved with approach A):**
- Next.js (latest stable, App Router), TypeScript (strict), Tailwind CSS with the tokens from section 6 as CSS
  variables. All routes statically generated.
- GSAP 3 + ScrollTrigger (+ SplitText) through `@gsap/react` (`useGSAP`), and Lenis for smooth scroll.
- Canvas 2D for the dot portrait and the dot wave. No Three.js or WebGL.
- Matter.js for the tech-stack balls.
- MDX for case-study bodies, plus a typed project index (title, slug, pitch, metrics, stack, links, images, role,
  team) that drives both the home cards and the case-study headers.
- `next/image` for screenshots; `next/font` for fonts.
- Vercel hosting on the free tier, with Vercel Web Analytics (cookie-less) to see visits. *(My call; easy to drop.)*

**Animation components:** libraries such as React Bits, Aceternity UI or Magic UI may be used for small pieces
only if they fit the look exactly and don't add heavy dependencies. Custom code is preferred for the signature
effects (dot portrait, dot wave, sideways work, architecture flow).

## 12. Accessibility, performance, SEO

**Accessibility**
- WCAG AA contrast, visible focus rings (violet), and full keyboard use: nav, tabs, cards, the copy button and the
  Motion toggle.
- Canvases are decorative (`aria-hidden`). The hero's text carries the meaning.
- The role roller is announced once with the static text "ML engineer, MLOps builder, full-stack developer", not on
  every cycle.
- All screenshots have descriptive alt text.
- Reduced motion is honoured (section 6).

**Performance**
- The hero text is the LCP element and must render without waiting for JavaScript.
- Canvases and physics start after first paint, and only when in view; they pause off-screen and when the tab is
  hidden.
- The dot-portrait source is a small processed cut-out (≤ 60 KB), not the full photo.
- Lazy-load below-the-fold images. No layout shift from fonts or images.
- Targets: see section 2.

**SEO and sharing**
- Per-page `<title>` and description.
  - Home: "Vidal Deo · AI & Data Science · ML, MLOps & Full-stack".
  - Case studies: "{Project} · Case study · Vidal Deo".
- **Open Graph images** generated per page in the site's style (violet, Space Grotesk, project name and metric),
  for LinkedIn shares.
- `sitemap.xml`, `robots.txt`, canonical URLs, and JSON-LD `Person` (name, alumniOf VIT Pune, sameAs GitHub and
  LinkedIn).
- Favicon: a "VD" monogram in violet.

## 13. Responsive summary

| Section | Desktop (≥ 1024px) | Tablet | Phone (< 768px) |
|---|---|---|---|
| Hero | Text left, portrait right | Same, tighter | Portrait behind or above text, fewer dots, touch scatter |
| Proof | 5 across | 3 + 2 | 2 columns |
| Work | Pinned sideways scroll | Pinned or swipe | Swipe with snap, or vertical stack |
| What I do | Canvas left, text right | Stacked | Stacked, smaller canvas |
| Tech stack | Physics balls | Physics balls | Fewer balls, or a static pill grid |
| Case-study highlights | Alternating 2-column | 2-column | Stacked (image then text) |
| Architecture SVG | Full | Full (scales) | Horizontally scrollable, or a simplified vertical version |

## 14. Assets and file layout

- **Dot-portrait cut-out:** remove the background from `assets/photo.webp` once, offline, to make a transparent PNG
  of the head and shoulders, then downscale it for sampling. The tool is the builder's choice (for example `rembg`).
  Commit only the processed output under `public/`.
- **Screenshots:** go in `public/work/<slug>/`, as WebP at about 1440px wide.
- **Résumé:** `public/resume.pdf`.
- The original photo and raw screenshots stay in `assets/`. `.superpowers/` (mockups) is not part of the site.

## 15. Deployment

- Initialise git in `D:\Portfilo` and add `.gitignore`, including `.superpowers/`, `node_modules/` and `.next/`.
- Deploy to Vercel on the free `*.vercel.app` address (decided; no custom domain).
- **Creating the public GitHub repo, pushing, and the first production deploy happen only with Vidal's go-ahead.**
  A public repo is a plus for recruiters, but it's Vidal's call.

## 16. Left to the builder

- Component and file structure; how MDX is wired; animation timing details within section 6's ranges.
- How the dot portrait is precomputed (at build time to JSON, or sampled at runtime from the cut-out), as long as
  the performance targets hold.
- The exact mobile hero arrangement and the mobile work-section style (swipe vs stack).
- The 404 page's wording (a light ML joke is fine, e.g. "Model returned 404").
- The test setup. Minimum: typecheck, lint, build, and a Playwright smoke test that loads home and all 4 case
  studies, checks the résumé link, and checks that reduced-motion mode shows all content.

## 17. Decisions from the open questions (answered by Vidal, 2026-12-13)

1. **Smart Agriculture:** built entirely by Vidal. The case study says "Solo, end to end", and the 94.59% / 115K+
   numbers stay in the proof strip.
2. **Lost & Found:** built entirely by Vidal. The case study says "Solo build"; the patent lists co-inventors.
3. **ResearchConnect AI:** built solo. The timeline shows "2026".
4. **Résumé PDF:** published as is, phone number included.
5. **Domain:** the free `*.vercel.app` address.

### Before launch (outside the site, Vidal's own repos and résumé)
A recruiter who opens the repos will compare them with the site, so these should match first:
- The **Smart Agriculture README** has a "Team Contributions" table crediting five members who "contributed
  equally". It contradicts "solo" and should be updated or removed.
- The **résumé** labels Lost & Found "(team project)", which contradicts "solo". Align one or the other.
- The **GitHub bio** says "Beginner". Suggested: "AI & Data Science @ VIT Pune · ML + MLOps".
