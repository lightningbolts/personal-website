# Personal Website Upgrade Spec

**Status:** Draft v3 · **Date:** 2026-12-06 · **Owner:** Kairui Cheng
**Reference studied:** https://andreww-coder.github.io/ (used for inspiration only; nothing here copies its copy, layout, code, or visual identity)
**Content source:** résumé dated 2026-11-17 (`Kairui_Cheng_CS_Resume_v2026-11-17.pdf`) and the Click repos (`click`, `click-ios`, `click-web`)

### Decisions log (v3)
| # | Question | Decision |
|---|---|---|
| 1 | Theme | **Tech + nature** → "Field Station" (§1) |
| 2 | Click as one or two entries | **One entry** with three platform builds: Android (KMP), iOS (Swift), Web (Next.js) (§5.4) |
| 3 | Deep-dive topic | **Three explainers: Click, Kestrel, Where's That Baseball** (§5.5). "Off trail" moves to `/about` |
| 4 | Metrics for Results tabs | **Use résumé figures only** (§6.4) |
| 5 | Live "Now" strip | **Static** for now (`config/now.ts`) |
| 6 | Phone number | **Never published**: not on the site, in metadata, or in any hosted file (§10) |
| 7 | Kestrel status | **Feature it now** as a live product (`status: 'live'`), with no "in pilot" label |

---

## 1. Summary and identity

The current site is clean and works, but it reads like a template: centered hero, a grid of same-sized cards, an emoji interest grid, and a generic CTA band. The reference site is memorable for reasons that have nothing to do with its terminal look:

1. **One idea runs through every detail.** Nav, headings, labels, and footer all follow one metaphor.
2. **Projects are shown as engineering.** Each has a date, a one-line pitch, a stack line, and an **architecture tab**.
3. **Skills come with evidence.** Each skill links to the projects that use it.
4. **One deep-dive section** shows depth beyond a list of repos.
5. **Motion is intentional and can be turned off.**
6. **Curation.** 7 projects, not 22.

### Theme: "Field Station"

A **remote research station in the Pacific Northwest**: instruments and telemetry (tech) reading a living landscape (nature). Think a ranger's survey map crossed with a sensor dashboard.

- **Nature side:** topographic contour lines, elevation profiles, waypoints, trail logs, a moss/glacier/granite palette, the Newsreader serif for headings.
- **Tech side:** monospace telemetry readouts, coordinates, signal meters, system diagrams, scan-line reveals, numbered instruments.
- It builds on what you already have: the warm paper palette (`#e8e4dc`), the grid background (now read as a survey grid), and the serif font.

| Reference principle | Reference execution (do NOT copy) | Field Station execution |
|---|---|---|
| Single metaphor | Shell prompt, `whoami`, `cat about.md` | Survey expedition: Basecamp → Readings → Trail log → Waypoints → Deep survey → Logbook → Signal |
| Live location in nav | `andrew@uw:~/projects$` | `WPT 04 · Waypoints` readout plus a scroll-progress **elevation profile** line |
| Section labels | `$ ls -la ./projects` | `WPT 04 — WAYPOINTS · 6 LOGGED · 47.65°N 122.31°W` |
| Footer flourish | `$ exit` | "Station KC-01 · signing off" plus a tiny sparkline of commit activity (static) |

---

## 2. Goals and non-goals

### Goals
- **G1:** A first-time visitor understands who you are, what you build, and your best work within **10 seconds / one scroll**.
- **G2:** Each featured project shows *how* it was built (architecture, decisions, outcome).
- **G3:** Skills and experience are backed by evidence (links to projects and roles).
- **G4:** A distinctive, cohesive tech + nature identity, applied consistently.
- **G5:** Motion respects `prefers-reduced-motion` and has a visible toggle.
- **G6:** Lighthouse ≥ 95 on Performance, Accessibility, Best Practices, and SEO; LCP < 2.0s on 4G.

### Non-goals
- No rewrite away from Next.js / Tailwind / Framer Motion.
- No CMS. Content stays in `data/*.ts` and `content/**/*.md(x)`.
- No live third-party data in this version (decision 5).
- Keep the blog, Konami code, SpaceShooter 404, and dark mode. Dark mode becomes "night survey" (§7.2).

---

## 3. Current state audit

| Area | Current | Problem |
|---|---|---|
| Home (`app/page.tsx`) | `HeroSimple` → `FeaturedProjects` → `CTASection` | No about, experience, skills, or contact on home |
| Hero (`components/HeroSimple.tsx`) | Centered name + paragraph listing 7 interests + 3 equal buttons | Lists interests without hierarchy; résumé is a Google Drive link |
| **Experience** | **Not on the site at all** | Synthia Research, UbiComp Lab, Click tech lead, and SMI are your strongest signals and they're missing |
| **Education** (`AboutContent.tsx`) | "B.S. in Computer Science, D.A. to Paul G. Allen School · 2025 – 2029" | **Doesn't match résumé:** "B.S. in Computer Science & AMATH · Interdisciplinary Honors · Sep 2025 – Jun 2028" |
| Projects data (`data/projects.ts`) | 22 projects, 5 featured; Click split into `click-platforms` and `click-web`; no iOS | Click is split up and incomplete; no dates, roles, outcomes, or architecture |
| `ProjectCard` | Image, title, description, 4 tags, links | The flagship looks the same as Snake Game |
| `/projects` | Filter pills for about 40 technologies over 22 cards | Noisy |
| About | Education cards, 8 emoji interest cards, goals list | Looks like a template; no skills |
| Contact | `mailto:` hard-coded in `CTASection.tsx` | Should come from `siteConfig`; no copy button |
| Motion | Framer entrance fades everywhere | No reduced-motion handling, no toggle |
| Dead code | `components/Hero.tsx`, `components/HeroAnimated.tsx`, `test-page.html` | Clutter |
| SEO | Static `/og.jpg`; `twitter.creator: '@kairuicheng'` | No sitemap, robots, JSON-LD, or generated OG images |

---

## 4. Information architecture

### 4.1 Home becomes a single narrative scroll

```
/                         (single scroll)
  #basecamp   WPT 01  Hero
  #readings   WPT 02  About + evidence-based skills
  #trail-log  WPT 03  Experience (NEW)
  #waypoints  WPT 04  Selected work, 5 entries
  #survey     WPT 05  Deep dive (Click Tri-Factor)
  #logbook    WPT 06  Latest 3 blog posts
  #signal     WPT 07  Contact
/projects                 full archive (featured + table of everything else)
/projects/[id]            NEW: case-study pages for featured projects
/about                    long-form about (education, goals, interests)
/blog, /blog/[slug]       unchanged structure, restyled
/resume                   NEW: web résumé page (see §10, phone-number note)
```

### 4.2 Navigation
- Desktop: station mark `KC-01` on the left; links with mono numerals `02 Readings · 03 Trail log · 04 Waypoints · 06 Logbook · 07 Signal`; theme toggle; **motion toggle**.
- **Live waypoint readout:** next to the mark, `WPT 04 · Waypoints`, updated with `IntersectionObserver`, with a 200ms vertical roll. On other routes it shows the route, e.g. `LOGBOOK · "Some musings"`.
- **Elevation-profile progress bar:** a 14px-tall SVG strip along the bottom of the nav. It draws a fixed, hand-tuned mountain silhouette, and the part you've scrolled past fills in accent color. A small marker dot rides the line. Under reduced motion it still updates, but without easing.
- Mobile: full-width sheet with numbered links, focus-trapped, closes on Esc or link click, current section highlighted.

---

## 5. Section specs

### 5.1 WPT 01 · Basecamp (hero)

**Layout (≥ 1024px):** two columns, 7/5 split, left-aligned.

**Left column**
- Mono eyebrow: `CS + APPLIED MATH · UNIVERSITY OF WASHINGTON · SEATTLE`
- Display name (Newsreader, clamp 4rem → 8rem), two lines: `Kairui` / `Cheng.` with the period in accent color.
- **Rotating build line** (inspired by the reference's swapping word; ours is a **signal-lock** effect, where characters scramble like a tuning radio, then settle):
  `I build ⟦ cross-platform apps · RL environments · 3D slicing tools · data pipelines ⟧`
  Every 2.8s; pauses on hover. Visually hidden full sentence for screen readers; `aria-live="off"`.
- Pitch, 2–3 sentences in first person. Draft, based on the résumé:
  > "I build software where the real world meets the screen — phones that know you're in the same room, toolpaths for 3D printers, and environments that test frontier AI agents. Off the keyboard I'm usually on a PNW trail."
- CTAs: **primary** `Explore the work ↓` (to `#waypoints`); secondary text links `Résumé ↗` · `GitHub ↗`.

**Right column: hero instrument (`<canvas>`)**
- **Topographic survey field.** Contour lines generated from simplex noise with marching squares, drawn as thin ink lines. A slow **scan line** sweeps across, briefly brightening the contours it passes, and labels 2–3 peaks with mono readouts (`▲ 1,284 m`).
- The cursor acts as a **survey marker**: a crosshair with a live readout `47.6553°N 122.3035°W · ELEV 412 m`, mapped from cursor position to a fake bounding box around Seattle and the Cascades.
- Constraints: client-only and lazy (`next/dynamic`, `ssr: false`); pause when off-screen; pause on the motion toggle; **one static frame** under reduced motion; ≤ 30KB gzipped; ≤ 30fps; `devicePixelRatio` capped at 2; `aria-hidden="true"`.

**Telemetry strip (bottom of hero, static from `config/now.ts`):**
```
NOW ▸ shipping Click iOS (Swift 6)  │  RESEARCH ▸ multi-axis printing @ UbiComp  │  BASE ▸ Seattle 47.65°N  │  LAST TRAIL ▸ <you fill in>
```

**Mobile:** single column; the contour canvas sits behind the name at 20% opacity with no scan line; hidden below 380px wide.

### 5.2 WPT 02 · Readings (about + skills)

- Label: `WPT 02 — FIELD READINGS`
- Heading with a scroll-drawn underline: `Built on` / *`curiosity.`* is the reference's line, so we don't use it. Ours: `Follow the` / *`signal.`*
- 2 short paragraphs (story, not a list) plus a pull quote in large italic serif with a hanging quotation mark in the margin.
- **Skills instrument panel** (the main idea taken from the reference, styled as sensor readouts). Rows come from the résumé's Technical Skills; the "Seen in" column is computed from project and role data:

  | Skill | Signal | Seen in |
  |---|---|---|
  | TypeScript / React / Next.js | ▮▮▮▮▯ | Click (Web), Kestrel, StatePulse, Where's That Baseball |
  | Kotlin Multiplatform / Compose | ▮▮▮▮▯ | Click (Android) |
  | Swift / SwiftUI | ▮▮▮▯▯ | Click (iOS) |
  | Python | ▮▮▮▮▯ | Synthia RL environments, Kestrel ingest + StatePulse, UbiComp research |
  | Supabase / Postgres | ▮▮▮▮▯ | Click, Kestrel, Where's That Baseball |
  | Three.js / 3D geometry | ▮▮▮▯▯ | 3D Slicer, Where's That Baseball |
  | LLM tooling (Gemini, Ollama, Claude) | ▮▮▮▯▯ | StatePulse pipelines, Synthia orchestration harness |
  | MongoDB / Azure / GCP / AWS / Cloudflare | ▮▮▮▯▯ | Kestrel (Cloudflare Workers), StatePulse, Anor |
  | Go | ▮▮▯▯▯ | Where's That Baseball pipelines |
  | Java / C / C++ / C# / Racket | ▮▮▯▯▯ | Coursework, CPU Benchmark |

  - "Seen in" cells link to the matching project or role on the page, or to `/projects/[id]`.
  - Hovering a row highlights the matching entries in Trail log and Waypoints, the way a sensor ping lights up points on a map.
  - Signal bars fill from left to right the first time the table enters view (static under reduced motion).
  - A real `<table>` with `<caption>`; bars have `aria-label="level 4 of 5"`.
  - Levels live in `data/skills.ts`; "Seen in" comes from a `skills: string[]` field on projects and roles. Nothing is maintained twice.
- `Full story →` goes to `/about`.

### 5.3 WPT 03 · Trail log (experience, NEW)

A vertical **trail**. A thin line runs down the left like a trail on a map, and each role is a **waypoint marker** with an elevation-style date label. The line draws itself as you scroll.

Content (from the résumé):

| Dates | Role | Org | Highlights |
|---|---|---|---|
| Sep 2026 – Dec 2026 | RLVR Fellow (part-time) | Synthia Research | Built **40** deterministic RL environments and long-horizon coding tasks for evaluating frontier AI agents (verifiable, exploit-resistant, calibrated difficulty). Built a Claude-based self-loop orchestration harness that scaled production to **up to 10 environments/week**. Shipped platform UI/UX to all contributors; onboarded and managed **4 interns**; worked directly with the cofounders. |
| Jun 2026 – present | Undergraduate Research Assistant | UbiComp Lab, UW | Research on 3D-printing software and **multi-axis printing algorithms** (EasyFEA, polyscope, trimesh). Built **3D Slicer**, the browser-based slicing tool → links to its waypoint. |
| Oct 2025 – present | Co-founder & Tech Lead | Click Platforms | 7-person team; cross-platform features in Swift + Kotlin Multiplatform + TypeScript serverless APIs; Bluetooth/QR pairing, automated batch pairing → links to the Click waypoint. |
| Aug 2024 – Jun 2025 | Executive Director | Student Music Initiatives | Led **100 volunteers**; raised **$10,000+** for the American Cancer Society, Feeding America, and Listen and Talk. |

- Each marker: org (serif), role (mono caps), dates, 2–3 bullets, and tech chips derived from `skills`.
- Markers for current roles pulse slowly (static under reduced motion), like a live beacon.
- Data lives in `data/experience.ts` (§6.2).

### 5.4 WPT 04 · Waypoints (selected work)

**Curation: 5 featured.** Order by importance, not date:
1. **Click**, the flagship (one entry covering three platforms)
2. **Kestrel**, with StatePulse shown as its v1 lineage: a `v1 StatePulse → v2 Kestrel` line on the card, StatePulse's résumé figures in Results labeled "v1", and the StatePulse repo/demo links kept
3. **Where's That Baseball** (update `demo` to `https://www.wtbb.org/`)
4. **3D Slicer**
5. **Anor**, or swap in another project you prefer

All three deep-survey subjects (§5.5) are featured, and each card's Architecture tab links to its explainer (`Deep survey ↓`).

Everything else goes to the archive. Header: big display word `WAY` / `POINTS.` with a mono count `05 LOGGED`.

**Entry layout ("survey card"):**
```
┌──────────────────────────────────────────────────────────────────┐
│ WPT 04.1                         ◆ FLAGSHIP          OCT 2025 →  │
│ Click                                                             │
│ stop scrolling, start living                     (tagline, mono) │
│ Swift · Kotlin MP · Next.js · Supabase           (stack line)    │
│ [ Overview ] [ Architecture ] [ Builds ] [ Results ]   links ↗   │
│ ──────────────────────────────────────────────────────────────── │
│ panel content                          │  media (video / image)  │
└──────────────────────────────────────────────────────────────────┘
```
- Faint contour-line texture in the card background (an SVG pattern, 4% opacity) and a 3px top rule in the project's accent color.
- **Tabs** (WAI-ARIA tablist with arrow-key navigation):
  1. **Overview:** 60–90 words plus tech chips.
  2. **Architecture:** a data-driven SVG diagram (§6.3) with a one-line caption.
  3. **Builds:** *only for multi-platform projects* (Click). See below.
  4. **Results:** box-style readouts from résumé figures (§6.4). Hidden if there are none.
- **Media:** muted, looping, 6–10s `<video>` (WebM + MP4, poster, `preload="none"`, plays only when in view), with a `next/image` fallback. For Click, show a phone frame (iOS) beside a browser frame (Web).
- **Sticky deck (desktop only):** cards stack with `position: sticky`, like layered map sheets; the covered card scales to 0.96 and dims. Off below 768px and under reduced motion.
- Footer link: `Full archive → →` to `/projects`.

#### Click: one entry, three builds

Click is one product with three separate client codebases sharing one backend. The **Builds** tab shows a segmented control `[ Android · iOS · Web ]`; each panel has its own stack line, repo link, and highlights:

| Build | Repo | Stack | Highlights (from READMEs) |
|---|---|---|---|
| **Android** | `lightningbolts/click` | Kotlin Multiplatform, Compose Multiplatform, Ktor, Supabase KMP, FCM | Shared `commonMain` business logic with `expect`/`actual` only for BLE, audio, and GPS; Supabase Realtime chat and presence; maps |
| **iOS** | `lightningbolts/click-ios` | Swift 6, SwiftUI, structured concurrency (`async`/`await`, actors), Observation, Keychain | Native rewrite replacing the earlier KMP iOS target while preserving sessions (Keychain migration), E2EE compatibility, App Clip, and Notification Service Extension |
| **Web** | `lightningbolts/click-web` | Next.js App Router, React, Tailwind v4, Supabase (Auth, Postgres, Edge Functions), LiveKit | Dashboard and chat, public events microsites, Click for Business insights (heatmaps, Vibe Radar) |

**Architecture diagram for Click:**
```
 [Android · KMP]   [iOS · Swift]   [Web · Next.js]
        \               |               /
         \──── Tri-Factor payloads ────/
                        ▼
      [Supabase Edge Functions] ── proximity clustering
                        ▼
  [Postgres + RLS] ── GIN-indexed clique validation (<@)
                        ▼
  [Realtime: chat · presence]    [Push: FCM / APNs]
```
Caption: *Three native clients, one Supabase backend. Group cliques are validated with a single indexed array-containment lookup instead of a graph crawl.*

**Overview copy direction:** "A people-first social app that turns brief in-person encounters into lasting connections. Phones confirm they shared the same room using BLE, an 18.5 kHz ultrasonic chirp, and progressive GPS, then open a chat and a 'memory capsule' of that moment."
> Wording note: the `click` README itself warns that product copy must not overstate the chat crypto threat model. Say "corroborating signals", not "mathematically proven", and don't make security claims beyond what `CRYPTO_README.md` supports.

**Results (résumé only):** `TEAM 7` · `ROLE Co-founder + Tech Lead` · `PLATFORMS 3` · `SINCE Oct 2025`.

**Data change:** merge `click-platforms` and `click-web` into a single `click` project with a `builds` array (§6.1).

### 5.5 WPT 05 · Deep survey (three explainers)

**Inspired by:** the reference's homelab section, which shows depth beyond a project list and includes an on-demand interactive 3D view.

**Decision:** three explainers, **Click**, **Kestrel**, and **Where's That Baseball**. Each answers one technical question in 4 steps.

#### Shared format
- **Section header:** `WPT 05 — DEEP SURVEY · 3 EXPEDITIONS`.
- **Expedition switcher:** a tablist of three "survey sheets": `[ 05.1 Click · same-room proof ] [ 05.2 Kestrel · 50 legislatures → 1 alert ] [ 05.3 WTBB · pitch → probability ]`. The active tab gets its project's accent color. The selection is in the URL hash (`#survey-kestrel`), so each explainer can be linked directly.
- **Layout per explainer (≥ 1024px):** scrollytelling. A **sticky diagram panel** (left, 55%) changes as **4 text steps** scroll by on the right. Each step highlights part of the diagram (nodes light up, edges animate a "packet" dot along the path).
- **Mobile / reduced motion / no JS:** the steps stack vertically, each with a static diagram snapshot above it. Nothing is lost.
- **On-demand interactive:** each explainer has one `Try it ↗` button that opens a native `<dialog>`; the interactive code loads with a dynamic import only on click.
- **Close each explainer with:** "What I learned" (3 bullets, you write these) and `Read the case study →` (links to `/projects/[id]`, §9.2).
- **One shared component:** `<Explainer steps={…} diagram={…} interactive={…} />` with step data in `content/explainers/{click,kestrel,wtbb}.ts`. The diagram reuses `ArchitectureDiagram` (§6.3), with a `highlight: string[]` prop that names the nodes and edges active in each step.

#### 05.1 Click: "How do two phones prove they're in the same room?"
| Step | Diagram highlight | Text |
|---|---|---|
| 1. Bluetooth | BLE meter | BLE advertising shows the phones are *near*, but it passes through walls, so "near" could mean the next room. |
| 2. Ultrasonic | Ultrasonic meter | An 18.5 kHz chirp most people can't hear. Sound mostly stops at walls, and that's exactly why it's useful here. |
| 3. Progressive GPS | GPS meter | High-accuracy GPS, refined over the handshake window, rules out look-alike rooms in other buildings. |
| 4. Agreement + cliques | All three meters → Edge Functions → Postgres | Confidence rises only when all three agree. With 3+ phones (Multi-Tap), the backend confirms everyone verified everyone with one GIN-indexed array-containment lookup, not a graph crawl. |

- **Try it:** two draggable phones on a floor plan with a wall you can toggle; each meter reacts to distance and to the wall.
- **Wording:** "corroborating signals", not "mathematically proven"; no security claims beyond `CRYPTO_README.md`.

#### 05.2 Kestrel: "How do 50 legislatures and Congress turn into one trustworthy alert?"
Kestrel is the ground-up successor to StatePulse, so this explainer is also a **"v1 → v2" story**: what broke in StatePulse and how Kestrel's design rules out each failure.

| Step | Diagram highlight | Text |
|---|---|---|
| 1. Free, public sources | Source nodes (Open States scrapers, WA Legislature feed, govinfo BILLSTATUS, unitedstates/congress) | Every source is a bulk file, a public feed, or an open-source scraper we run ourselves. StatePulse depended on keyed APIs; Kestrel never pays for or depends on one. Washington, the demo state, is polled every 2 minutes during session; other states every 6 hours. |
| 2. Keep the raw payload | Sources → object storage | Every raw response is stored with its fetch time and a hash, so a parser bug means *re-parsing*, never re-crawling. |
| 3. One writer | Normalizer → `core` + event log | Exactly one code path, the normalizer, writes bills and the event log. Every alert and dashboard traces back to it. This is the fix for StatePulse's timestamp bug, which sent false alerts. |
| 4. Fast, cheap reads | Event log → alerts dispatcher; `core` → Next.js on Cloudflare Workers | Alerts fan out from the event log; dashboards read precomputed tables; public bill pages are cached at the edge. No mock data on live pages, ever. |

- **Try it: "Replay a bill."** Pick a sample bill; watch its action move through the pipeline as an animated packet. A `v1 / v2` toggle replays the same input through a StatePulse-style pipeline (duplicate timestamp → false "new action" alert) and through Kestrel (deduplicated at the normalizer → one correct alert). Use made-up sample data and label it as such.
- **Kestrel is private, commercial software** (Click Platforms LLC):
  - No source link. Link the public site (`kestrel.joinclick.co`) instead.
  - Keep it to the architecture level shown above. Don't publish server sizes, hosting costs, schema details, internal decision records, or customer and pricing information.
  - Get sign-off from the Click team before publishing, since it's a company product.

#### 05.3 Where's That Baseball: "How does a pitch become a probability in seconds?"
| Step | Diagram highlight | Text |
|---|---|---|
| 1. Poll | Go ingestor ↔ MLB Stats API | A Go worker finds today's live games from the schedule and polls each feed every few seconds. |
| 2. Predict | Ingestor → Python ml-engine (`/predict`, `/predict_steal`) | The game state goes to scikit-learn models that output probabilities for 11 at-bat outcomes (strikeout, walk, HBP, single … sac bunt), plus a separate steal-attempt/success model. |
| 3. Store | ml-engine → Supabase Postgres | Predictions are written to Postgres; a Supabase Edge Function on cron keeps the schedule in sync. |
| 4. Stream + draw | Supabase Realtime → Next.js | The web app gets updates over Realtime and draws probability bars, ballpark spray charts, and 3D hit paths. |

- **Try it: "Call the next pitch."** A count selector (balls 0–3 × strikes 0–2) plus a base-state toggle. Probability bars for the 11 outcomes animate as you change the count. **Data:** a small, precomputed JSON file exported once from the trained model (`scripts/export-wtbb-sample.py` in the WTBB repo → `public/explainers/wtbb-probabilities.json`, < 20KB). Label it "sample output from the model, not live" and include the README's "not betting advice / not affiliated with MLB" line.
- **Engineering footnote:** the free-tier ML host can cold-start slower than Vercel's proxy timeout, so the browser calls the ML engine directly. Season spray data is capped in size, because uncapped JSON broke Vercel deploys. Small, honest details like these read as real engineering.

#### "Off trail" (moved to `/about`)
The personal section (PNW trail map with elevation profiles, plus a music note about SMI and alto sax) moves to `/about` (§9.3), so the home deep dive stays technical.

### 5.6 WPT 06 · Logbook (writing)
- The 3 latest posts from `getAllPosts()` as log entries: `LOG 2026-04-29 ·` mono date, serif title, reading time, and an arrow that shifts on hover.
- `All entries →` links to `/blog`.

### 5.7 WPT 07 · Signal (contact)
- Large italic serif heading: *Open a channel.* with a signal icon whose bars animate once when the section enters view.
- Rows, each a full-width link with a dotted leader line:
  - `email ··········· <address> [copy]`: copy with `navigator.clipboard`, a polite `aria-live` "copied ✓" message, and a `mailto:` fallback.
  - `github`, `linkedin`, `résumé`.
- Availability line from `siteConfig.availability` (you write it, e.g. "Open to summer 2027 SWE / ML internships").
- All values come from `siteConfig`.

### 5.8 Footer
- `Station KC-01 · 47.65°N 122.31°W · signing off`
- A 12-week static activity sparkline (data in `config/now.ts`, updated by hand).
- `© 2026 Kairui Cheng · Built with Next.js · Source ↗` · "last updated" from build time.

---

## 6. Data model changes

### 6.1 `data/projects.ts`
```ts
export type Accent = 'moss' | 'glacier' | 'granite' | 'ember' | 'dusk'
export type ProjectCategory = 'web' | 'mobile' | 'ml-data' | 'systems' | 'games' | 'tools'

export interface ArchitectureNode {
  id: string
  label: string
  sublabel?: string            // "Supabase Edge Functions"
  col: number
  row: number
}
export interface ArchitectureEdge { from: string; to: string; label?: string }
export interface Readout { label: string; value: string }   // "USERS" / "200+"

export interface ProjectBuild {
  platform: 'android' | 'ios' | 'web' | 'backend'
  label: string                // "iOS"
  repo?: string
  techStack: string[]
  highlights: string[]         // 2–4 bullets
}

export interface Project {
  id: string
  title: string
  tagline: string              // ≤ 6 words
  description: string
  longDescription: string
  startDate: string            // "2025-10"
  endDate?: string             // omit = ongoing
  role?: string                // "Co-founder & Tech Lead · team of 7"
  status?: 'live' | 'in-progress' | 'archived'
  category: ProjectCategory
  techStack: string[]
  skills: string[]             // keys in data/skills.ts
  image: string
  video?: { webm: string; mp4: string; poster: string }
  github?: string
  demo?: string
  builds?: ProjectBuild[]      // multi-platform products (Click)
  featured: boolean
  flagship?: boolean           // at most one
  accent?: Accent
  architecture?: { nodes: ArchitectureNode[]; edges: ArchitectureEdge[]; caption?: string }
  results?: Readout[]          // résumé-sourced only
  relatedRole?: string         // id in data/experience.ts (e.g. 3D Slicer → ubicomp)
  lineage?: string             // id of the predecessor project (kestrel → statepulse)
  explainer?: 'click' | 'kestrel' | 'wtbb'  // links the card to its §5.5 explainer
  caseStudy?: boolean
}
```
- Merge `click-platforms` + `click-web` → `click` (with `builds` for android, ios, web).
- Sort the archive by `startDate` descending; remove the manual-order comment.
- Change `github: ''` / `demo: ''` to `undefined`.

### 6.2 `data/experience.ts` (new)
```ts
export interface Role {
  id: string                   // 'synthia' | 'ubicomp' | 'click' | 'smi'
  org: string
  title: string
  location: string
  startDate: string
  endDate?: string
  bullets: string[]
  skills: string[]
  relatedProjects?: string[]   // project ids
}
```

### 6.3 `components/ArchitectureDiagram.tsx` (new)
- Pure SVG, server component; grid auto-layout (`x = col * colW`, `y = row * rowH`); curved or orthogonal edges with arrow markers.
- Themed by CSS variables, so it works in light and dark mode. Node boxes use the "instrument panel" style: 1px border, mono labels, accent dot.
- `<svg role="img">` with `<title>` and `<desc>`, plus a visually hidden `<ol>` describing the data flow.
- Under 640px: vertical stacked layout.

### 6.4 Results figures (résumé only)
| Project / role | Readouts |
|---|---|
| Click | TEAM 7 · ROLE Co-founder + Tech Lead · PLATFORMS 3 · SINCE Oct 2025 |
| Kestrel (v1 StatePulse figures, labeled "v1") | ACTIVE USERS 200+ · MONTHLY VISITORS 5,000+ · IMPRESSIONS 100,000+ · BILLS INDEXED 250,000+ · COVERAGE 50 states + Congress · HACKATHON 30th of 5,000+ (Summer of Making) |
| Where's That Baseball | No numbers on the résumé, so hide the Results tab and use Overview + Architecture |
| 3D Slicer | CONTEXT UbiComp Lab research · OUTPUT Prusa MK4 G-code |
| Synthia (Trail log) | ENVIRONMENTS 40 · THROUGHPUT up to 10/week · INTERNS ONBOARDED 4 |
| SMI (Trail log) | VOLUNTEERS 100 · RAISED $10,000+ |

### 6.5 Config
- `data/skills.ts`: `{ key, label, level: 1|2|3|4|5 }[]`, from the résumé's Technical Skills.
- `config/now.ts`: telemetry strip and footer sparkline (static).
- `siteConfig` additions: `availability`, `location`, `coordinates: '47.65°N 122.31°W'`, `resumeUrl`. Remove `twitter.creator` unless that handle exists.
- **Education fix:** update `/about` to match the résumé: *B.S. in Computer Science & Applied Mathematics · UW Interdisciplinary Honors Program · Sep 2025 – Jun 2028.* (GPA is optional; your call.)

---

## 7. Visual system

### 7.1 Typography
| Role | Font | Notes |
|---|---|---|
| Display / headings | **Newsreader** (keep) | The "nature journal" voice; italic for emphasis words |
| Body | **Libre Franklin** (keep) | 17–18px, 1.65 line height, max 68ch |
| Telemetry, labels, numbers, tables, nav | **JetBrains Mono** (new, via `next/font`) | The "instrument" voice. Uppercase labels with 0.08em tracking, 11–12px; tabular numerals |

Leaning more toward tech? Swap the display font to a technical grotesque (e.g. Space Grotesk) and keep Newsreader for the pull quote and italic emphasis only.

### 7.2 Color
**Light: "Day survey"** (keeps your paper base)
| Token | Value | Use |
|---|---|---|
| `--background` | `#e8e4dc` (keep) | Paper |
| `--foreground` | `#1e1f1a` | Ink |
| `--accent` | `#3f5f3a` moss (replaces brown) | Primary accent |
| `--accent-moss` | `#3f5f3a` | Click, nature |
| `--accent-glacier` | `#2f6f7e` | Data projects (StatePulse) |
| `--accent-granite` | `#5b5850` | Tools (3D Slicer) |
| `--accent-ember` | `#a24a26` | Highlights, live beacons |
| `--accent-dusk` | `#46507a` | Research / ML |
| `--contour` | `rgb(30 31 26 / 0.08)` | Contour textures |

**Dark: "Night survey"**: base `#0f1411` (deep forest), surface `#161c18`, ink `#e4e6dc`, accents shifted lighter (`moss #9cc48a`, `glacier #7cc3d1`, `ember #e9875c`, `dusk #9aa6e0`). The hero contours glow faintly, like a night-vision display.

All accents must reach **4.5:1** contrast for text on their surface; check with the dataviz/contrast validator before shipping.

**Section tone shifts** (inspired by the reference): the background moves between tones as you scroll: paper → slightly cooler "glacier mist" for Waypoints → paper → deep forest for Signal (contact). One `IntersectionObserver` sets `--section-bg` on `<html>`, with `transition: background-color 600ms`.

### 7.3 Texture and details
- The grid background is now a **survey grid**, with every 5th line slightly darker (major and minor gridlines).
- Contour-line SVG pattern on cards and the deep-dive background (4% opacity).
- Margin waypoint numbers in a left gutter at ≥ 1280px.
- Corner tick marks (like map crop marks) on media frames instead of rounded borders.

---

## 8. Motion and interaction

| Interaction | Spec |
|---|---|
| **Motion toggle** | Nav button `Pause motion` / `Resume motion`, stored in `localStorage`, defaulting to the OS `prefers-reduced-motion` value. Provided via `MotionPreferenceContext` plus `data-motion` on `<html>`; app wrapped in Framer's `<MotionConfig reducedMotion>`. |
| Signal-lock text | Hero build line: characters scramble through `░▒▓01` for 300ms, then settle. Fixed `min-width` in `ch` so layout doesn't shift. |
| Scan-line reveal | Section headings: a 1px accent line sweeps across, revealing the text behind it (clip-path), once at 30% visibility. |
| Trail draw | Trail log line drawn with `pathLength` tied to scroll. |
| Signal bars | Skills panel bars fill once on entry. |
| Elevation progress | Nav profile line fill tied to `scrollYProgress`. |
| Sticky map-sheet deck | Waypoints, desktop only. |
| Copy email | `copy` → `copied ✓`, polite live region. |
| Easing | Shared tokens in `lib/motion.ts`: `ease = [0.22, 1, 0.36, 1]`, `fast 0.18`, `base 0.4`, `slow 0.7`. |

Rule: every animation has a correct static end state with JavaScript disabled or motion off. No custom cursor outside the hero canvas.

---

## 9. Pages beyond home

### 9.1 `/projects` archive
- Top: the 5 featured survey cards, condensed (no tabs).
- Below: a **field-log table**: `Year · Project · Category · Stack · Links`, sortable, filtered by 6 category chips (`Web · Mobile · ML/Data · Systems · Games · Tools`) instead of about 40 technology pills.
- Row hover shows a small floating thumbnail (desktop only).

### 9.2 `/projects/[id]` case studies
- Start with **Click**, **Kestrel** (the StatePulse → Kestrel rebuild), and **Where's That Baseball**: the full versions of the three explainers. Kestrel's case study follows the privacy limits in §5.5.
- Structure: Problem → Constraints → Architecture (full-size diagram) → Key decisions (2–3, each with "why") → Results → What I'd do differently → Links.
- MDX in `content/projects/[id].mdx`, reusing the blog's `next-mdx-remote` + `rehype-pretty-code` pipeline. Per-page OG image.
- Click's case study gets a section per build (Android / iOS / Web), including why iOS moved from KMP to native Swift. That's a strong engineering-decision story.

### 9.3 `/about`
- Corrected education (§6.5) as a timeline.
- Replace the emoji grid with a **"Field guide"**: 4 blocks with real photos (trail, sax, ballpark, desk), one sentence each.
- Goals as a checklist styled like a summit log ("summits reached" / "routes planned").
- **"Off trail"** section: an interactive trail map with elevation profiles for 3–5 favorite PNW routes, plus a short music note (SMI, alto sax).

### 9.4 Blog
- Logbook styling; reading-progress bar using the same elevation-profile component; sticky table of contents on desktop; prev/next links.

---

## 10. Technical, SEO, performance, accessibility

### SEO and metadata
- `app/sitemap.ts`, `app/robots.ts`.
- JSON-LD `Person`: name, url, `sameAs` (GitHub, LinkedIn), `alumniOf` UW, `worksFor` Click Platforms.
- Generated OG images with `next/og` in Field Station style (contour background, mono readout, serif name): root, per project, per post. These replace the static `/og.jpg`.

### Phone number: never published
Your phone number must not appear anywhere public. That includes:
- page content, footer, contact rows, `siteConfig`, JSON-LD, OG images, `site.webmanifest`;
- the hosted résumé. The current PDF has the number in its header, so **do not upload it as-is**.

**Résumé approach:**
- Export a copy **without the phone number** to `public/resume.pdf`, and add a `/resume` redirect in `next.config.js`.
- Better long-term: build `/resume` as an HTML page from `data/experience.ts` + `data/projects.ts`, so it stays in sync, and link "Download PDF" to the phone-free copy.

**Guardrail (CI / pre-build):** add `scripts/check-pii.mjs`, run in `npm run build` via `prebuild`:
- Scan `app/`, `components/`, `config/`, `data/`, `content/`, and `public/` (including text extracted from PDFs with `pdf-parse`) for anything matching a phone-number pattern (e.g. `/\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}/`).
- Fail the build on a match.
- Don't put your real number in the script; the pattern is enough.

Also decide which email the site shows: the résumé uses your UW address, and the site uses your personal Gmail.

### Performance budget
- Home first-load JS ≤ 120KB gzipped excluding framework; the hero canvas is loaded after LCP.
- LCP element = the `<h1>` name (text), never the canvas.
- Videos `preload="none"`, ≤ 1.5MB each; the handshake demo is dynamically imported when its dialog opens.
- Fonts: Newsreader 400/600 + italic 400; Franklin 400/500; Mono 400/500.

### Accessibility
- Skip link; visible 2px focus rings; WAI-ARIA tabs and segmented control; native `<dialog>` with focus return.
- Canvas `aria-hidden` with a nearby text equivalent; diagrams with text alternatives.
- Contrast ≥ 4.5:1 for body text, ≥ 3:1 for large text and UI borders, in both themes.
- All motion respects the toggle and the OS setting.

### Code hygiene (Phase 0)
- Delete `components/Hero.tsx`, `components/HeroAnimated.tsx`, `test-page.html`.
- Move the hard-coded email out of `CTASection.tsx`; remove `CTASection` once Signal (contact) replaces it.
- Add `lib/motion.ts` and a `<Reveal>` wrapper to replace the repeated `initial={{ opacity: 0, y: 16 }}`.

---

## 11. Implementation plan

### Phase 0: Hygiene and foundations (½ day)
- [ ] Delete dead files; move contact info into `siteConfig`; fix education text.
- [ ] Add `scripts/check-pii.mjs` (phone-number guardrail) as `prebuild`.
- [ ] Add the mono font, Field Station color tokens (light and dark), survey-grid background, skip link.
- [ ] `lib/motion.ts`, `<Reveal>`, `MotionPreferenceContext`, motion toggle.

### Phase 1: Data and core components (1–2 days)
- [ ] Extend the `Project` type; merge Click into one entry with `builds` (Android / iOS / Web).
- [ ] Add a `kestrel` project (no `github`; `demo: 'https://kestrel.joinclick.co/'`; `lineage: 'statepulse'`); update the WTBB `demo` to `https://www.wtbb.org/`.
- [ ] `data/experience.ts`, `data/skills.ts`, `config/now.ts` from the résumé.
- [ ] Add `tagline`, dates, `category`, `accent`, `skills` to every project; add `architecture` and `results` for the 5 featured ones.
- [ ] `ArchitectureDiagram` (SVG); `SurveyCard` with tabs and the Builds segmented control.

### Phase 2: Home narrative (2–3 days)
- [ ] Basecamp hero (static contour frame first), signal-lock line, telemetry strip.
- [ ] Readings + skills instrument panel with cross-highlighting.
- [ ] Trail log (experience).
- [ ] Waypoints with sticky deck.
- [ ] Logbook and Signal (contact) sections; footer.
- [ ] Nav: anchors, waypoint readout, elevation-profile progress, mobile sheet; section tone shifts.

### Phase 3: Depth (2–4 days)
- [ ] Animated contour canvas with scan line and survey-marker cursor.
- [ ] `<Explainer>` component + expedition switcher.
- [ ] Deep survey 05.1 Click (handshake demo), 05.2 Kestrel (replay-a-bill, v1/v2 toggle), 05.3 WTBB (count selector with exported sample JSON).
- [ ] Click-team sign-off on the Kestrel explainer copy.
- [ ] `/projects` field-log archive.
- [ ] Case studies: Click, Kestrel, Where's That Baseball.

### Phase 4: Polish (1 day)
- [ ] OG images, sitemap, robots, JSON-LD, phone-free résumé + `/resume`.
- [ ] Blog table of contents, progress bar, prev/next.
- [ ] Lighthouse and axe pass; test with motion off, JS off, and at 320px wide, in both themes.

---

## 12. Acceptance criteria

1. Name, identity line, and primary CTA are above the fold at 1440×900 and 390×844.
2. Every featured project has: dates, tagline, stack line, overview, architecture diagram, and at least one link. Projects with résumé figures show a Results tab.
3. Click appears **once** on home and in the archive, with Android, iOS, and Web builds each linking to the correct repo.
4. Every Trail log role matches the 2026-11-17 résumé (titles, orgs, dates, numbers).
5. Every skill row links to at least one project or role, and every link resolves.
6. The motion toggle immediately stops all non-essential animation (canvas, scan lines, signal-lock, beacons, sticky-deck transforms) and persists across reloads. OS reduced-motion sets the default.
7. The nav waypoint readout matches the section in view within 200ms.
8. Lighthouse (mobile) ≥ 95 in all four categories on `/`, `/projects`, and one case study; axe reports 0 serious or critical violations.
9. No personal links or contact details outside `config/site.ts`; no phone number anywhere on the site, in metadata, or in hosted files, and `check-pii` passes in CI.
12. Each of the three explainers works at three levels: full scrollytelling (desktop), stacked static steps (mobile / reduced motion), and plain server-rendered content (no JS). Each one can be linked by URL hash.
13. The Kestrel explainer has no source link and no internal infrastructure, cost, schema, or customer details.
10. Both themes render every new component, including diagrams and the canvas, with sufficient contrast.
11. The site is fully readable with JavaScript disabled.

---

## 13. Remaining open questions

1. 5th featured project: Anor, or something else?
2. Which email should the site show: UW or personal Gmail?
3. Show GPA on the site?
4. Display font: keep Newsreader (more nature) or swap to a technical grotesque (more tech)?
