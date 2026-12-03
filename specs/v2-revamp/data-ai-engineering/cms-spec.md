# CMS Spec — What We Do · Data & AI Engineering (TMS-100)

## 0. Header

- **Page**: Data & AI Engineering · **Route**: `/what-we-do/data-ai-engineering/` · **Strapi slug**: `data-and-ai-engineering`
- **Branches**: site `feat/tms-99-100-software-product-data-and-ai-engineering` (on top of tms-98) · Strapi same name (**not yet** on top of Strapi tms-98 — §4 row 0)
- **Status**: Schema: **done in files** (§4; tms-98 merged into the Strapi branch locally, types regenerated; not yet loaded into a running Strapi) · Content: **not entered** · Website mapping: **done**
- **Deploy order**: hero re-file (content, safe on the old site) → Strapi schema → remaining content → site. Additive only.
- **Verification server**: local `http://localhost:1337` — **not run yet** (§7).

## 1. At a glance

| # | Section (as on the page) | Strapi block (admin display name) | New field? | Content to enter | Website reads it? |
|---|---|---|---|---|---|
| 1 | Hero | **Hero** | **`chips`**; tms-98 `visual` | re-file 4 fields, secondary CTA, 5 chips, 4 visual files | ✅ |
| 2 | Principle | **PD-ModernizationChallenges** | — | 4 requirement columns (+ icons) in `blockers` | ✅ |
| 3 | Layer stack | **PD-ModernizationCapabilities** | **`footnote`**; capabilityCard **`shortLabel`** | header (3 fields), 5 kickers, loop text, 5 icons | ✅ |
| 4 | Bento | **ServiceDetail** ("Why AI-First Data Engineering?") | — | header (3 fields), featured label | ✅ |
| 5 | Frameworks | **ServiceDetail** ("Powered by…", `PD-strategiesWeSupport`) | tms-98 step `link` | header, link, 4 icons, 4 links | ✅ |
| 6 | Coverage matrix | **ServiceDetail** ("Why Choose TechGrit ?") | tms-98 variant `PD-whyTechGrit` | lede, link, variant + 6 columns | ✅ |
| 7 | FAQ | **PD-FAQ** | tms-98 `ctaLabel`/`ctaLink` | link | ✅ |
| 8 | Closing CTA | **CtaBanner** | — | fix primary link, secondary link | ✅ |
| — | Not rendered | ServiceDetail "Our Data & AI Engineering Journey" (`PD-modernizationLifecycle`) | — | none | ignored |

**Total: 3 new schema fields on this branch (all optional; `shortLabel` shared with SPE) + 4 fields/values from the Strapi tms-98 merge · 22 content items · 4 media uploads (+19 icons).**

## 2. Where everything lives in Strapi admin (the map)

1. `http://localhost:1337/admin` → **Content Manager** → **Collection Types** → **Page** → entry slug `data-and-ai-engineering`.
2. **Sections** in order: **Hero** · **PD-ModernizationChallenges** · **PD-ModernizationCapabilities** · **ServiceDetail** ×4 · **PD-FAQ** · **CtaBanner**. The ServiceDetail blocks by title:
   - "Why AI-First Data Engineering?" (`PD-whyAI-assistedModernization`, 5 steps) → **bento**
   - "Powered by TechGrit's AI-First Frameworks" (`PD-strategiesWeSupport`) → **frameworks**
   - "This section can be designed as a horizontal timeline." (`PD-modernizationLifecycle`) → *not rendered*
   - "Why Choose TechGrit ?" (`PD-whyAI-assistedModernization`, 0 steps → `PD-whyTechGrit`) → **coverage matrix**

## 3. Section-by-section detail

### 3.1 Hero — `page-reusable-sections.hero` (admin: **Hero**)

- **Today**: `badgeLabel` holds the headline, `title` a long sentence, `subtitle` a long paragraph; image card.
- **New design**: pill "Data & AI engineering", two-sentence headline (2nd in gradient), short lede, 2 buttons, 5 chips, animated pipeline visual (all widths).

| Item | Kind | Field | Admin path | Value | Fallback |
|---|---|---|---|---|---|
| Pill | Content only (re-file) | `badgeLabel` | … → Hero → badgeLabel | `Data & AI engineering` | — (shows whatever is there) |
| Headline | Content only (re-file) | `title` | … → Hero → title | `Transform data into intelligence. Build AI that delivers business value.` | — |
| Gradient part | Content only (re-file) | `highlightTitle` | … → Hero → highlightTitle | `Build AI that delivers business value.` | no highlight if not found in title |
| Lede | Content only (re-file) | `subtitle` | … → Hero → subtitle | see §6 | — |
| Primary button | Already wired | `primaryBtn*` | … → Hero → primaryBtnLabel / Link | (keep) | — |
| Secondary button | Content only (empty) | `secondaryBtn*` | … → Hero → secondaryBtnLabel / Link | `See the lifecycle` / `#lifecycle` | `HERO_SECONDARY` |
| Capability chips | **New field (schema)** | hero.json → `chips` (repeatable `features.features`, `title` used, other fields left empty) | … → Hero → **chips** → item → title | 5 chips (§6) | `HERO_CHIPS` |
| Pipeline visual | Media upload (field from tms-98) | hero.json → `visual` → desktopLight/Dark, mobileLight/Dark | … → Hero → visual → … | 4 files (§3.M) | none — box empty |
| Background image | **Not rendered** | `backgroundImage` | — | leave | — |

**Re-file first**: today's live hero reads `badgeLabel` as its pill and `title` as its H1, so the re-filed values look right on the old site too.

### 3.2 Principle — `page-reusable-sections.modernization-challenges` (admin: **PD-ModernizationChallenges**)

| Item | Kind | Field | Admin path | Value | Fallback |
|---|---|---|---|---|---|
| Eyebrow | Already wired | `eyebrow` (empty → `title`) | … → eyebrow / title | (keep) | `title` |
| Statement / lede | Already wired | `subtitle` (paragraph 1 / last paragraph) | … → subtitle | (keep; gradient on "quality of the data behind it") | — |
| Requirement columns ×4 | Content only (component exists, empty) | `blockers` → `features[]` → `title`, `subtitle`, `icon` | … → blockers → (name: any, e.g. `Requirements`) → features → item → title / subtitle / icon | §6 | `PRINCIPLE_REQUIREMENTS` (no icons) |

Note: a feature item renders only when **both** title and subtitle are filled.

### 3.3 Layer stack — `page-reusable-sections.pd-modernization-capabilities` (admin: **PD-ModernizationCapabilities**)

| Item | Kind | Field | Admin path | Value | Fallback |
|---|---|---|---|---|---|
| Eyebrow | Content only (empty) | `badgeLabel` | … → badgeLabel | `Our End-to-End Data & AI Engineering Lifecycle` | today: `title` shown as eyebrow |
| Heading | Content only (repurpose) | `title` | … → title | `Five layers, each building on the last` | `LAYERS_TITLE` |
| Lede | Content only (empty) | `subtitle` | … → subtitle | §6 | `LAYERS_LEDE` |
| Layer name / title / lede / chips / outcome | Already wired | card `categoryLabel` / `title` / `subtitle` / `features` / `structureInfo.description` | … → capabilityCard → item | (keep) | — |
| Kicker | **New field (schema)** | capability-card.json → `shortLabel` (same field as SPE) | … → capabilityCard → item → **shortLabel** | §6 | `LAYER_KICKERS[i]` |
| Layer icon | Content only (empty) | card `image` | … → capabilityCard → item → image | 5 SVG icons | none |
| Loop pill | **New field (schema)** | pd-modernization-capabilities.json → `footnote` (string) | … → **footnote** | §6 | `LAYERS_LOOP` |

**Guard**: the site switches the header (eyebrow = `badgeLabel`, heading = `title`, lede = `subtitle`) only once `badgeLabel` is filled — enter all three in one save.

### 3.4 Bento — ServiceDetail "Why AI-First Data Engineering?" (admin: **ServiceDetail**)

| Item | Kind | Field | Admin path | Value | Fallback |
|---|---|---|---|---|---|
| Eyebrow | Content only (empty) | `serviceLabel` | … → ServiceDetail ("Why AI-First…") → serviceLabel | `Why AI-First Data Engineering?` | today: `title` as eyebrow |
| Heading | Content only (repurpose) | `title` | … → title | `From isolated pilots to AI the whole business can rely on` | `BENTO_TITLE` |
| Lede | Content only (replace) | `subtitle` | … → subtitle | `Five outcomes — and they compound. Quality data is the foundation the other four are built on.` | `BENTO_LEDE` |
| Tiles ×5 + icons | Already wired | `approachSteps` (title, subtitle, icon) | … → approachSteps | (keep) | — |
| Featured label | Content only (empty) | `approachSteps[0].stepLabel` | … → approachSteps → 1st → stepLabel | `01 · The foundation` | `BENTO_FOUNDATION` |
| Quality bars | Stays in code (illustration) | — | — | — | `BENTO_CHECKS` |

**Guard**: header switches once `serviceLabel` is filled — enter `serviceLabel`, `title`, `subtitle` together.

### 3.5 Frameworks — ServiceDetail "Powered by TechGrit's AI-First Frameworks" (admin: **ServiceDetail**)

| Item | Kind | Field | Admin path | Value | Fallback |
|---|---|---|---|---|---|
| Eyebrow | Content only (empty) | `serviceLabel` | … → ServiceDetail ("Powered by…") → serviceLabel | `Powered by TechGrit's AI-First Frameworks` | today: `title` as eyebrow |
| Heading | Content only (repurpose) | `title` | … → title | `The same proven methods, applied to data & AI` | `FRAMEWORKS_TITLE` |
| Header link | Content only (empty) | `ctaLabel` / `ctaLink` | … → ctaLabel / ctaLink | `How OrbitAI™ connects them` / `/how-we-work/orbit-ai-ecosystem/` | `FRAMEWORKS_LINK` |
| Cells ×4 | Already wired | `approachSteps` title / subtitle | … → approachSteps | (keep) | — |
| Cell icon | Content only (empty) | step `icon` | … → approachSteps → item → icon | 4 SVG icons | none |
| Cell link | New field (schema, tms-98) | approach-steps.json → `link` | … → approachSteps → item → link | each framework's page, or `/how-we-work/orbit-ai-ecosystem/` (Decision §9.4) | `FRAMEWORKS_LINK.href` |
| `subtitle` | **Not rendered** | — | — | leave | — |

### 3.6 Coverage matrix — ServiceDetail "Why Choose TechGrit ?" (admin: **ServiceDetail**)

| Item | Kind | Field | Admin path | Value | Fallback |
|---|---|---|---|---|---|
| Eyebrow | Already wired | `title` (space before "?" removed on display) | … → title | optional: fix to `Why Choose TechGrit?` | — |
| Statement | Already wired | `subtitle` paragraph 1 | … → subtitle | (keep; gradient on "strong engineering and trusted data") | — |
| Lede | Content only (empty) | `extraTitle` | … → extraTitle | `Most teams stop at the model. Production AI needs the whole stack around it.` | `MATRIX_LEDE` |
| Bottom link | Content only (empty) | `ctaLabel` / `ctaLink` | … → ctaLabel / ctaLink | `Move beyond isolated pilots — talk to a data & AI engineer` / `/contact-us/` | `MATRIX_LINK` |
| Block marker | New enum value (schema, tms-98) | `variant` = `PD-whyTechGrit` | … → variant | `PD-whyTechGrit` | — |
| Columns ×6 (label, tooltip, icon) | Content only (after the variant is set) | `approachSteps` title / subtitle / icon | … → approachSteps → Add an entry ×6 | §6 | `MATRIX_COLUMNS` (no icons) |
| Row labels, coverage rule | Stays in code (diagram structure) | — | — | — | in component |

**Set the variant before adding steps**: with the old variant, a block that has steps is mapped as a tile grid, not the matrix.

### 3.7 FAQ — `pd-faq` (admin: **PD-FAQ**)

| Item | Kind | Field | Admin path | Value | Fallback |
|---|---|---|---|---|---|
| Eyebrow / heading / Q&A | Already wired | `title` / `subtitle` / `questions` | … → PD-FAQ | (keep — correct copy) | — |
| Left link | New field (schema, tms-98) | `ctaLabel` / `ctaLink` | … → PD-FAQ → ctaLabel / ctaLink | `Talk to a data & AI engineer` / `/contact-us/` | `FAQ_LINK` |

### 3.8 Closing CTA — `cta-banner` (admin: **CtaBanner**)

| Item | Kind | Field | Admin path | Value | Fallback |
|---|---|---|---|---|---|
| Eyebrow / headline / lede / primary label | Already wired | `badgeLabel` / `title` / `subtitle` / `primaryCtaLabel` | … → CtaBanner | (keep; optional Figma headline §9.5) | — |
| Primary link | Content only (mis-filed) | `primaryCtaLink` | … → primaryCtaLink | `/contact-us/` (site appends `?source=data-ai`) | mapper uses `secondaryCtaLink` |
| Secondary text link | Content only (empty) | `secondaryCtaLabel` / `secondaryCtaLink` | … → secondaryCta* | `See data & AI case studies` / `/insights/case-studies/` | `CTA_SECONDARY` |

Set `primaryCtaLink` **before** changing `secondaryCtaLink`.

### 3.M Media matrix — light and dark, every device

**Responsive walk-through** — *static*, from the component classes (running-site walk not possible: dev server stopped for low memory; re-check with Playwright).

| Slot | 375 (mobile) | 768 (tablet) | 1280 (laptop) | 1440 (desktop) | Band the code picks | Files needed |
|---|---|---|---|---|---|---|
| Hero pipeline visual | visible, 329×458 box (cropped composition) | visible 588×520 | visible 588×520 at 80% (≈470×416) | visible 588×520 | `mobile` < 768, `desktop` ≥ 768 (`splitAt={768}`) | **4** (mobileLight, mobileDark, desktopLight, desktopDark) |
| Requirement icons ×4 | visible (stacked) | 2-up | 4-up | 4-up | single image | 4 |
| Layer icons ×5 | stacked cards | stacked cards | stepper cards | stepper cards | single image | 5 |
| Framework icons ×4 | visible | visible | visible | visible | single image | 4 |
| Matrix column icons ×6 | score-card lists | score-card lists | table header (≥ 960) | table header | single image | 6 |

Unused cells: `tabletLight` / `tabletDark` — the code uses only one edge (768), so tablet widths show the desktop file.

| Asset | Theme | Device | Strapi field | Admin path | File type / size | Status |
|---|---|---|---|---|---|---|
| Hero pipeline visual | Light | Desktop/tablet (≥ 768) | `visual.desktopLight` | … → Hero → visual → desktopLight | GIF/WebM/MP4, 588×520 (export 2×) | **Have it** |
| Hero pipeline visual | Dark | Desktop/tablet (≥ 768) | `visual.desktopDark` | … → desktopDark | same | **Have it** |
| Hero pipeline visual (cropped: platform + intelligence) | Light | Phone (< 768) | `visual.mobileLight` | … → mobileLight | GIF/WebM/MP4, 329×458 (export 2×) | **Have it** |
| Hero pipeline visual (cropped) | Dark | Phone (< 768) | `visual.mobileDark` | … → mobileDark | same | **Have it** |
| Icons (19 total) | Both | All | blockers features `icon`, card `image`, step `icon` ×2 blocks | per §3 | SVG, white on transparent | Needs design |

**Fallback rule**: missing theme → other theme; missing size → nearest size (mobile ↔ desktop). No files → empty box.
**Total files for the page: 4 visual + 19 icons = 23.**
**Fallback files to delete after deploy**: none (no placeholder images shipped).

## 4. Schema change register

| # | File (Strapi repo) | Change | Additive? | Optional? | Mirrored in `components.d.ts` |
|---|---|---|---|---|---|
| 0 | (git) | ✔ **Done locally**: Strapi `feat/tms-98-ai-accelerated-modernization-revamp` merged (hero `visual`, `hero-visuals.json`, approach-steps `link`, pd-faq `ctaLabel/ctaLink`, service-detail `PD-whyTechGrit`) | Yes | Yes | ✔ |
| 1 | `src/components/page-reusable-sections/hero.json` | `"chips": { "type": "component", "component": "features.features", "repeatable": true }` | Yes | Yes | ✔ added |
| 2 | `src/components/capability-card/capability-card.json` | `"shortLabel": { "type": "string" }` (shared with SPE row 1) + `"frameworks"` (SPE) | Yes | Yes | ✔ added |
| 3 | `src/components/page-reusable-sections/pd-modernization-capabilities.json` | `"footnote": { "type": "string" }` | Yes | Yes | ✔ added |
| 4 | `src/components/page-reusable-sections/modernization-challenges.json` | `"highlightTitle": { "type": "string" }` — gradient phrase of the Principle statement (was hardcoded `quality of the data behind it`) | Yes | Yes | ✔ added |
| 5 | `src/components/page-reusable-sections/service-detail.json` | `"highlightTitle"` (string; matrix statement phrase, was hardcoded `strong engineering and trusted data`), `"tableLabel"` (string; matrix corner label), `"comparisonRows": { "type": "component", "component": "page-reusable-sections.comparison-row", "repeatable": true }` (row 1 = model-only, row 2 = TechGrit) | Yes | Yes | ✔ added |
| 6 | `src/components/page-reusable-sections/comparison-row.json` (**new component**, admin: **ComparisonRow**) | `kicker` (string), `label` (string) | Yes | Yes | ✔ added |

Never rename/remove (shared DB). `hero.json` is used by most pages; `chips` stays empty and unrendered elsewhere.

## 5. How to verify the schema in the admin UI

1. Strapi repo on this branch (after row 0): `npm run develop`.
2. **Content-Type Builder → Components → page-reusable-sections → Hero**: `chips` (Component, repeatable, features) and `visual`.
3. **… → PD-ModernizationCapabilities**: `footnote` (Text). **capability-card → capabilityCard**: `shortLabel`. **approach-steps → approachSteps**: `link`. **ServiceDetail → variant**: `PD-whyTechGrit`. **PD-FAQ**: `ctaLabel`, `ctaLink`.
4. **Content Manager** (§2): Hero shows a **chips** block with "Add an entry"; PD-ModernizationCapabilities shows **footnote**.
5. Missing → wrong branch or not restarted.

API check: `curl -s "http://localhost:1337/api/pages/by-slug/data-and-ai-engineering"` → `sections[0].chips` (`[]`), `sections[0].visual` (`null`), `sections[2].footnote` (`null`), `sections[2].capabilityCard[0].shortLabel` (`null`), `sections[4].approachSteps[0].link` (`null`), `sections[7].ctaLabel` (`null`).

## 6. Content entry sheet

| ☐ | Path | Enter |
|---|---|---|
| ☐ | **1st** Hero → badgeLabel / title / highlightTitle / subtitle | `Data & AI engineering` / `Transform data into intelligence. Build AI that delivers business value.` / `Build AI that delivers business value.` / `Modern data foundations, intelligent applications and AI-powered experiences — engineered to be scalable, secure and business-focused, so you move from experimentation to enterprise-scale adoption.` |
| ☐ | Hero → secondaryBtnLabel / Link | `See the lifecycle` / `#lifecycle` |
| ☐ | Hero → chips (title only) | `Data platforms` · `AI & ML` · `Agentic AI` · `RAG & MCP` · `Responsible AI` |
| ☐ | Hero → visual | desktopLight, desktopDark, mobileLight, mobileDark |
| ☐ | PD-ModernizationChallenges → highlightTitle | `quality of the data behind it` (must appear in the first description paragraph) |
| ☐ | PD-ModernizationChallenges → blockers → name / features | name `Requirements`; features: `Reliable pipelines` · `Data arrives complete, on time and validated.`; `Governed information` · `Clear ownership, access and lineage.`; `Scalable infrastructure` · `Platforms that grow with data and demand.`; `Secure & explainable AI` · `Systems you can audit, trust and maintain.` (+ icon each) |
| ☐ | PD-ModernizationCapabilities → badgeLabel / title / subtitle (one save) | `Our End-to-End Data & AI Engineering Lifecycle` / `Five layers, each building on the last` / `Each layer builds on the one before it — AI on trusted data, agents on reliable AI, all of it governed. Select a layer to see what's included.` |
| ☐ | … → footnote | `Continuous intelligence — monitor, refine and evolve, then loop back to 01` |
| ☐ | … → capabilityCard ×5 → shortLabel | `Foundation` · `Trusted data` · `Intelligence` · `Automation` · `Applies across every layer` |
| ☐ | … → capabilityCard ×5 → image | layer icons (Decision §9.3) |
| ☐ | ServiceDetail (Why AI-First…) → serviceLabel / title / subtitle (one save) | `Why AI-First Data Engineering?` / `From isolated pilots to AI the whole business can rely on` / `Five outcomes — and they compound. Quality data is the foundation the other four are built on.` |
| ☐ | … → 1st approachStep → stepLabel | `01 · The foundation` |
| ☐ | ServiceDetail (Powered by…) → serviceLabel / title (one save) | `Powered by TechGrit's AI-First Frameworks` / `The same proven methods, applied to data & AI` |
| ☐ | … → ctaLabel / ctaLink | `How OrbitAI™ connects them` / `/how-we-work/orbit-ai-ecosystem/` |
| ☐ | … → approachSteps ×4 → icon / link | icons; links per §9.4 |
| ☐ | ServiceDetail (Why Choose TechGrit ?) → extraTitle | `Most teams stop at the model. Production AI needs the whole stack around it.` |
| ☐ | … → ctaLabel / ctaLink | `Move beyond isolated pilots — talk to a data & AI engineer` / `/contact-us/` |
| ☐ | … → highlightTitle / tableLabel | `strong engineering and trusted data` (must appear in the first paragraph of subtitle) / `What it takes to ship AI` |
| ☐ | … → comparisonRows (2 entries) | 1: kicker `Common starting point`, label `Model-only approach` · 2: kicker `End-to-end, production-ready`, label `TechGrit` |
| ☐ | … → variant **then** approachSteps ×6 (title / subtitle / icon) | `PD-whyTechGrit`; `Model development` · `Models are where most AI projects start — but they're one piece of a working system.`; `Data engineering` · `A model is only as reliable as the pipelines and data that feed it.`; `AI integration` · `Value only shows up once models are wired into real products and workflows.`; `Agentic automation` · `Agents need governed data and dependable tooling to act safely.`; `Software engineering` · `Production AI is production software — tested, deployed and maintained.`; `Governance & scale` · `Security, monitoring and explainability keep AI trustworthy as usage grows.` |
| ☐ | PD-FAQ → ctaLabel / ctaLink | `Talk to a data & AI engineer` / `/contact-us/` |
| ☐ | CtaBanner → primaryCtaLink (first) | `/contact-us/` |
| ☐ | CtaBanner → secondaryCtaLabel / Link | `See data & AI case studies` / `/insights/case-studies/` |

Save → **Publish** after each block.

## 7. Verification log

| Check | Server | Result |
|---|---|---|
| Schema files edited + types regenerated | Strapi repo, this branch (tms-98 merged) | ✔ `npm run types:generate`: 0 errors / 0 warnings (2026-12-02) |
| Field keys in `/api/pages/by-slug/data-and-ai-engineering` | local | **not run** — local Strapi's `.env` points at the shared dev DB (`techgrit_cms_dev` on RDS); starting it would sync the schema into that shared database, so it needs an explicit go-ahead |
| Website renders CMS values over fallbacks | local site + local CMS | not run |
| Website renders fallbacks when fields are absent | site against deployed dev CMS | not run in this pass (dev server stopped for low memory) |
| Deployed dev CMS (informational) | dev `http://3.89.49.171` | none of the new fields; hero still in the old field roles (checked 2026-12-02) |

## 8. Website wiring

| Field | Strapi → view type | Mapper (`cms/api/what-we-do/data-ai-engineering.ts`) | Component | Fallback | Remove fallback when |
|---|---|---|---|---|---|
| Hero roles (`badgeLabel`, `title`, `highlightTitle`, `subtitle`) | string | `toHeroSection` (standard roles) | `data-ai-engineering-hero.tsx` | — | — |
| Hero `secondaryBtn*` | string | `toHeroSection` | hero | `HERO_SECONDARY` | entered |
| Hero `chips` | features[] → `string[]` (titles, trimmed, blanks dropped) | `toHeroSection` | hero | `HERO_CHIPS` | entered |
| Hero `visual` | → `HeroVisualSources` | `toHeroVisual` | hero → `HeroVisual splitAt={768}` | none | — |
| `blockers.features` | → `requirements[]` (title + subtitle required, icon) | `toIntroSection` | `data-ai-engineering-principle.tsx` | `PRINCIPLE_REQUIREMENTS` | entered |
| Capabilities `badgeLabel` | → `hasEyebrowField` + eyebrow | `toCapabilitiesSection` | `data-ai-engineering-capabilities.tsx` | `LAYERS_TITLE`, `LAYERS_LEDE` | entered |
| Card `shortLabel`, `image` | string, media | same | same | `LAYER_KICKERS` / none | entered |
| Block `footnote` | string | same | same | `LAYERS_LOOP` | entered |
| Why `serviceLabel` / `subtitle`, step 1 `stepLabel` | string | `toWhySection` | `data-ai-engineering-why.tsx` | `BENTO_TITLE`, `BENTO_LEDE`, `BENTO_FOUNDATION` | entered |
| Strategies `serviceLabel`, `ctaLabel/ctaLink`, step `icon`/`link` | string, media | `toStrategiesSection` | `data-ai-engineering-strategies.tsx` | `FRAMEWORKS_TITLE`, `FRAMEWORKS_LINK` | entered |
| Outcome `extraTitle`, `ctaLabel/ctaLink`, steps (variant `PD-whyTechGrit`) | → `lede`, link, `columns[]` | `toOutcomeSection` | `data-ai-engineering-matrix.tsx` | `MATRIX_LEDE`, `MATRIX_LINK`, `MATRIX_COLUMNS` | entered |
| FAQ `ctaLabel/ctaLink` | string | `toFaqSection` | `components/ui/ServiceFaq.tsx` | `FAQ_LINK` | entered |
| CTA `secondaryCta*` | string (link-swap fix kept) | `toCtaSection` | `components/ui/ServiceCtaCard.tsx` | `CTA_SECONDARY` | entered |

Verified in code: every field read + trimmed in the mapper; fallbacks chosen in components only when the mapped value is empty; header switches are guarded by one flag per block; `_data/fallbacks.ts` is marked "FALLBACKS ONLY".

## 9. Decisions needed

1. **Merge Strapi tms-98 into this Strapi branch** — recommended yes.
2. **`chips` uses `features.features`** (title only) — decided: tms-101-102 (Platform Engineering / Managed Services) added the same `hero.json` → `chips` field as `features.features`, and a field can have only one type. Managed Services needs `features`; this page reads `title`.
3. **Icons** — 19 SVGs (4 requirements, 5 layers, 4 frameworks, 6 matrix columns). Who exports them?
4. **Framework cell links** — all to `/how-we-work/orbit-ai-ecosystem/` (as the design) or per-framework pages (none exist yet)?
5. *(optional)* Figma CTA headline "Data platform, embedded AI or agentic workflows — we've shipped it." and fixing "Why Choose TechGrit ?".

## 10. Rollout order and risks

1. Re-file the hero (§6 row 1) — safe on the current live site.
2. Merge Strapi tms-98 + apply §4 rows 1–3 → `npm run build` → deploy Strapi.
3. Upload 4 visual files + icons; enter text (header blocks in one save each; CTA primary link before secondary).
4. Set `PD-whyTechGrit` + matrix columns **together with the site deploy** — the old mapper drops a block with an unknown variant, so the live "Why Choose TechGrit" section would vanish on dev until the new site is out.
5. Deploy the site; check light/dark at 375/768/1280/1440 (and 767/769 for the visual crop).
6. Remove fallback entries once content is live on dev and prod.

Risks: `hero.json` and `capabilityCard` are shared by many pages (new fields are unrendered elsewhere); header switches change eyebrow + heading together (enter all fields of a block in one save); line-ending churn in this branch's diff must be fixed before the PR.
