# CMS spec — Platform Engineering (v2 revamp, Phase 5)

## 0. Header

- **Page:** Platform Engineering · **Route:** `/what-we-do/platform-engineering/` · **Strapi slug:** `platform-engineering` (Page id 745)
- **Branches:** site `feat/tms-101-102-platform-engineering-managed-services` (worktree `techgrit-website-v2-tms-101-102`) ·
  Strapi `feat/tms-101-102-platform-engineering-managed-services` (worktree `techgrit-website-cms-v2-tms-101-102`)
- **Status:** Schema: **proposed, not applied** (2 additive changes, §4) · Content: **not entered** · Website mapping: **done**
  (the mapper already reads every field below; everything falls back to `_data/fallbacks.ts` while blank). One wiring change is proposed (§8, D1).
- **Deploy order:** Strapi schema → content entry → site. Additive changes only (the local Strapi `.env` points at the
  shared `techgrit_cms_dev` database on RDS, so a local `npm run develop` alters the same tables the dev CMS uses).
- **Prerequisite Strapi commits (already on this Strapi branch, not on the running dev CMS):**
  `eff8331` (homepage revamp → `Hero → visual`) and `ff9b39b` (TMS-98 AI-Modernization → `pd-faq ctaLabel/ctaLink`,
  `approach-steps link`, `service-detail` enum `PD-whyTechGrit`). This page uses all of them. If the TMS-98 Strapi PR
  merges first they ship with it; otherwise they ship with this branch.
- **Verification server:** local Strapi on this branch (§7). Not the deployed dev CMS.

## 1. At a glance

| # | Section (as on the page) | Strapi block (admin display name) | New field? | Content to enter | Website reads it? |
|---|---|---|---|---|---|
| 1 | Hero | **Hero** | **Yes — `chips`** (S1) | pill, headline, lede, secondary CTA, 6 chips, 4 visual files | Yes (D1 for field roles) |
| 2 | Shared platform (before/after diagram) | **PD-ModernizationChallenges** | **Yes — `visual`** (S2) | H2 (`extraTitle`), 6 diagram files | Yes |
| 3 | Capabilities (tabs) | **PD-ModernizationCapabilities** (+ the Lifecycle **ServiceDetail** for journey tags) | No | eyebrow/H2/lede, 6 short tab labels, 6 icons | Yes |
| 4 | Why platform engineering matters | **ServiceDetail** (variant `PD-whyAI-assistedModernization`, 5 steps) | No | H2 (`extraTitle`) + short lede | Yes |
| 5 | Frameworks | **ServiceDetail** (variant `PD-strategiesWeSupport`) | No | H2, link label/URL, 4 icons, (optional) 4 step links | Yes |
| 6 | Why TechGrit statement | **ServiceDetail** "Why Choose TechGrit?" | No (enum value from `ff9b39b`) | variant → `PD-whyTechGrit`, 4 chip steps | Yes |
| 7 | FAQ | **PD-FAQ** | No (fields from `ff9b39b`) | link label/URL | Yes |
| 8 | Closing CTA | **CtaBanner** | No | primary link, secondary label/link | Yes |
| — | Lifecycle (not rendered; feeds §3 journey tags) | **ServiceDetail** (variant `PD-modernizationLifecycle`) | No | optional: replace placeholder title | Only step titles |

**Totals:** 2 schema changes (both optional fields) · 27 content items · 20 media files (10 visual files + 10 icons).

## 2. Where everything lives in Strapi admin (the map)

1. Open `http://localhost:1337/admin` → **Content Manager** → **Collection Types** → **Page**.
2. Open the entry whose **slug** is `platform-engineering`.
3. Scroll to **Sections** (dynamic zone). Blocks in order:
   `Hero` · `PD-ModernizationChallenges` · `PD-ModernizationCapabilities` · `ServiceDetail` (title "Why Platform Engineering Matters") ·
   `ServiceDetail` (title "Powered by TechGrit's AI-First Frameworks") · `ServiceDetail` (title "This section is ideal as a horizontal timeline.") ·
   `ServiceDetail` (title "Why Choose TechGrit?") · `PD-FAQ` · `CtaBanner`.
   The five **ServiceDetail** blocks are told apart by their **title** (first field) and **variant** dropdown — two of them share the variant
   `PD-whyAI-assistedModernization`; the one with 5 approach steps is "Why it matters", the one with 0 steps is "Why Choose TechGrit?".

## 3. Section-by-section detail

### 3.1 Hero — `page-reusable-sections.hero` (admin: **Hero**)

- **Today (Strapi):** roles are swapped — `badgeLabel` holds the headline ("Build Intelligent Platforms That Accelerate Software Delivery"),
  `title` holds the one-sentence lede, `subtitle` is a long 2-paragraph text the page does not show; no secondary CTA; old `backgroundImage` webp.
- **Design needs:** pill "Platform engineering", 2-part headline (second sentence in the gradient), short lede, primary + secondary CTA,
  6 tech chips, portal-card visual (mobile + desktop, light + dark).

| Item on the page | Kind | Schema file → field | Admin path to find/verify it | Value to enter | Falls back to (website) |
|---|---|---|---|---|---|
| Pill | Content only (role change, see D1) | `hero.json → badgeLabel` | `Content Manager → Page → platform-engineering → Sections → Hero → badgeLabel` | `Platform engineering` | `HERO_BADGE` (always shown today) |
| Headline | Content only (role change, D1) | `hero.json → title` | `… → Hero → title` | `Build intelligent platforms. Accelerate software delivery.` *(Decision D2 — exact wording)* | today read from `badgeLabel` |
| Headline gradient part | Content only | `hero.json → highlightTitle` | `… → Hero → highlightTitle` | `Accelerate software delivery.` | today: second sentence of `badgeLabel` |
| Lede | Content only (role change, D1) | `hero.json → subtitle` | `… → Hero → subtitle` | current `title` text: "Create scalable, secure, and developer-friendly platforms that empower … operate software faster." | today read from `title` |
| Secondary CTA | Content only (field exists, empty) | `hero.json → secondaryBtnLabel` / `secondaryBtnLink` | `… → Hero → secondaryBtnLabel`, `secondaryBtnLink` | `Explore capabilities` / `#capabilities` | `HERO_SECONDARY` |
| Tech chips ×6 | **New field (schema)** S1 | `hero.json → chips` (repeatable `features.features`) | `… → Hero → chips → item → title` | `Kubernetes`, `IaC`, `GitOps`, `CI/CD`, `SRE`, `DevSecOps` (title only; no icon) | `HERO_CHIPS` |
| Portal-card visual | Media upload (field exists) | `hero.json → visual` (`hero-visuals` group) | `… → Hero → visual → mobileLight / mobileDark / desktopLight / desktopDark` | 4 files, §3.M | `HERO_VISUAL_FALLBACK` |
| Old background image | Already wired (no action) | `hero.json → backgroundImage` | — | leave; the v2 hero no longer reads it | — |

**Where it appears:** top of the page. **Before content entry:** the design copy and the screenshot placeholders render (identical layout).

### 3.2 Shared platform — `page-reusable-sections.modernization-challenges` (admin: **PD-ModernizationChallenges**)

- **Today:** `title` "Engineering Platforms Built for Continuous Innovation", `subtitle` paragraph, `eyebrow`/`extraTitle`/`blockers` null.
- **Design needs:** eyebrow (= current `title`), H2 "Stop solving the same infrastructure problem in every team.", lede (= `subtitle`),
  and a full-width before/after diagram (mobile / tablet / desktop × light / dark). The design has no chip row here.

| Item on the page | Kind | Schema file → field | Admin path | Value to enter | Falls back to |
|---|---|---|---|---|---|
| Eyebrow | Already wired | `title` (used when `eyebrow` is empty) | `… → PD-ModernizationChallenges → title` | keep | — |
| H2 | Content only | `extraTitle` | `… → PD-ModernizationChallenges → extraTitle` | `Stop solving the same infrastructure problem in every team.` | `INTRO_TITLE` |
| Lede | Already wired | `subtitle` | — | keep | — |
| Diagram | **New field (schema)** S2 + Media upload | `modernization-challenges.json → visual` (`hero-visuals` group) | `… → PD-ModernizationChallenges → visual → mobileLight … desktopDark` | 6 files, §3.M | `SHARED_PLATFORM_FALLBACK` |
| Diagram text alternative | Already wired (code) | — | — | the diagram is decorative; an sr-only sentence (`INTRO_DIAGRAM_SR`) carries the meaning and stays in code | — |

**Where:** directly under the hero. **Before content:** design H2 + screenshot diagram.

### 3.3 Capabilities — `page-reusable-sections.pd-modernization-capabilities` (admin: **PD-ModernizationCapabilities**)

- **Today:** `title` "Our Platform Engineering Lifecycle", `subtitle`/`badgeLabel` null; 6 cards with long `categoryLabel`s, no icons.
- **Design needs:** eyebrow, H2, lede, tab strip with short labels + icons, each card tagged with its lifecycle step ("01 Assess"…).

| Item | Kind | Schema → field | Admin path | Value | Falls back to |
|---|---|---|---|---|---|
| Eyebrow | Content only | `badgeLabel` | `… → PD-ModernizationCapabilities → badgeLabel` | `Our platform engineering lifecycle` | current `title` → `CAPABILITIES_EYEBROW` |
| H2 | Content only (change) | `title` | `… → PD-ModernizationCapabilities → title` | `Six capabilities, one engineering foundation` | `CAPABILITIES_TITLE` |
| Lede | Content only | `subtitle` | `… → subtitle` | `From strategy to day-2 operations. Each capability maps to a step in the platform journey. Pick one to see what's included.` | `CAPABILITIES_LEDE` |
| Tab labels ×6 | Content only (change) | `capabilityCard → categoryLabel` | `… → capabilityCard → item N → categoryLabel` | `Strategy & architecture` · `Cloud-native` · `DevOps & CI/CD` · `Infrastructure as Code` · `Reliability & ops` · `Security & governance` | `CAPABILITY_SHORT_LABELS` (only used when the label is blank — the current long labels render as-is) |
| Tab/card icons ×6 | Media upload (field exists) | `capabilityCard → image` (multiple; first file used) | `… → capabilityCard → item N → image` | 6 SVGs, §3.M | `CAPABILITY_ICON_FALLBACKS` |
| Journey tags | Already wired | Lifecycle ServiceDetail `approachSteps[].title` | — | none | design map `CAPABILITY_STEP_OF` |

**Important — change all three header fields together:** the header switches to CMS values as soon as `badgeLabel` is non-empty
(`headerFromCms`), so filling `badgeLabel` without rewriting `title`/`subtitle` would show "Our Platform Engineering Lifecycle" as the H2.

**Where:** section `#capabilities`. **Before content:** design header, the current long tab labels, placeholder icons.

### 3.4 Why platform engineering matters — `service-detail` (admin: **ServiceDetail**, title "Why Platform Engineering Matters")

- **Today:** `title` + a long 2-paragraph `subtitle`, 5 steps with icons. `extraTitle` empty.
- **Design needs:** eyebrow (= `title`), H2, one-sentence lede, 5 outcome rows.

| Item | Kind | Schema → field | Admin path | Value | Falls back to |
|---|---|---|---|---|---|
| H2 | Content only | `extraTitle` | `… → ServiceDetail (Why Platform Engineering Matters) → extraTitle` | `Less operational drag. More time building product.` | `WHY_TITLE` |
| Lede | Content only (rewrite) | `subtitle` | `… → subtitle` | `Five outcomes engineering leaders feel within the first quarters of a well-run platform.` | `WHY_LEDE` |
| 5 rows + icons | Already wired | `approachSteps` | — | none | — |

**Change `extraTitle` and `subtitle` together** — the CMS lede is only used once `extraTitle` is filled, at which point the long paragraph would show.

### 3.5 Frameworks — `service-detail` (admin: **ServiceDetail**, title "Powered by TechGrit's AI-First Frameworks", variant `PD-strategiesWeSupport`)

| Item | Kind | Schema → field | Admin path | Value | Falls back to |
|---|---|---|---|---|---|
| Eyebrow | Already wired | `title` | — | keep | — |
| H2 | Content only | `extraTitle` | `… → ServiceDetail (Powered by …) → extraTitle` | `Proven methods behind every platform` | `FRAMEWORKS_TITLE` |
| Link under heading | Content only (fields from `ff9b39b`) | `ctaLabel` / `ctaLink` | `… → ctaLabel`, `ctaLink` | `How OrbitAI™ connects them` / `/how-we-work/orbit-ai-ecosystem/` | `FRAMEWORKS_LINK` |
| Framework icons ×4 | Media upload (field exists) | `approachSteps → icon` | `… → approachSteps → item N → icon` | 4 SVGs (PRISM, AI IMPACT, 4D, OrbitAI), §3.M | `FRAMEWORK_ICON_FALLBACKS` |
| Cell links ×4 | Content only (optional; field from `ff9b39b`) | `approachSteps → link` | `… → approachSteps → item N → link` | leave empty (every cell links to the section link, as in the design) — fill only if each framework gets its own page | `FRAMEWORKS_LINK.href` |

### 3.6 Why TechGrit statement — `service-detail` (admin: **ServiceDetail**, title "Why Choose TechGrit?")

- **Today:** variant `PD-whyAI-assistedModernization`, 0 steps, `subtitle` = 2 paragraphs (first contains "remove friction").
- **Design needs:** eyebrow, big statement (first paragraph, "remove friction" swept), sub-copy (last paragraph), 4 chips.

| Item | Kind | Schema → field | Admin path | Value | Falls back to |
|---|---|---|---|---|---|
| Variant | Content only (enum from `ff9b39b`) | `variant` | `… → ServiceDetail (Why Choose TechGrit?) → variant` | `PD-whyTechGrit` | — (renders identically while it has no steps) |
| Chips ×4 | Content only | `approachSteps → title` | `… → approachSteps → Add an entry → title` | `Cloud-native engineering` · `Intelligent automation` · `Infrastructure as Code` · `AI-first delivery` | `STATEMENT_CHIPS` |
| Statement / sub-copy | Already wired | `subtitle` | — | keep (must keep the words "remove friction" in paragraph 1) | — |

### 3.7 FAQ — `page-reusable-sections.pd-faq` (admin: **PD-FAQ**)

| Item | Kind | Schema → field | Admin path | Value | Falls back to |
|---|---|---|---|---|---|
| Link under heading | Content only (fields from `ff9b39b`) | `ctaLabel` / `ctaLink` | `… → PD-FAQ → ctaLabel`, `ctaLink` | `Talk to a platform engineer` / `/contact-us/` | `FAQ_LINK` |
| Questions ×4 | Already wired | `questions` | — | none (all answers filled) | — |

### 3.8 Closing CTA — `page-reusable-sections.cta-banner` (admin: **CtaBanner**)

| Item | Kind | Schema → field | Admin path | Value | Falls back to |
|---|---|---|---|---|---|
| Primary link | Content only (empty) | `primaryCtaLink` | `… → CtaBanner → primaryCtaLink` | `/contact-us/` (the site appends `?source=platform-engineering`) | `secondaryCtaLink` (the mapper borrows it while `primaryCtaLink` is null) |
| Secondary button | Content only (label empty; link holds `/contact-us/`) | `secondaryCtaLabel` / `secondaryCtaLink` | `… → secondaryCtaLabel`, `secondaryCtaLink` | `See platform case studies` / `/case-studies/` | `CTA_SECONDARY` (used until **both** are set) |

**Same save:** fill `primaryCtaLink` *before or with* the new `secondaryCtaLink` — while `primaryCtaLink` is null the mapper uses `secondaryCtaLink` as the primary link, so changing only the secondary would point the primary button at case studies.

### 3.9 Lifecycle (not rendered) — `service-detail` (variant `PD-modernizationLifecycle`)

Only its 5 step titles are read (journey tags on the capability cards). Optional cleanup: its `title` is the placeholder
"This section is ideal as a horizontal timeline." — invisible on the site; rename to "Our Platform Engineering Journey" for editors.

### 3.M Media matrix — light and dark, every device

**Responsive walk-through** (running site `http://localhost:3012` against Strapi `:1337`, light and dark, all fields empty so the
fallback files render; band = the file the code picks):

| Slot | 375 (mobile) | 768 (tablet) | 1280 (laptop) | 1440 (desktop) | Band the code picks | Files needed |
|---|---|---|---|---|---|---|
| Hero portal card | visible, mobile file *(static)* | **visible 568×520, desktop file** ✔ | visible 568×520, desktop file *(static)* | visible 568×520, desktop file *(static)* | `<768` mobile · `≥768` desktop (`HERO_BANDS`) | **4** (mobile + desktop × light/dark; tablet unused) |
| Shared-platform diagram | visible, full width, mobile file *(static)* | **visible 625×668, tablet file** ✔ | visible, full width, desktop file *(static)* | visible, full width, desktop file *(static)* | `<768` mobile · `768–1139` tablet · `≥1140` desktop (`DIAGRAM_BANDS`) | **6** |
| Capability icons ×6 | **28×28** ✔ | **28×28** ✔ | **18×18** ✔ | **18×18** ✔ | — (one file) | **6** |
| Framework icons ×4 | **32×32** ✔ | **32×32** ✔ | **32×32** ✔ | **32×32** ✔ | — | **4** |

✔ = measured in the browser in light **and** dark (the light/dark file swapped as expected). *(static)* = the browser run timed out at that
width (the dev server hydrated unreliably), so the value comes from the component's breakpoint code — re-check on the deployed site.

**Total files for the page: 20** — hero visual 4 · shared-platform diagram 6 · capability icons 6 · framework icons 4.

| Asset (where on page) | Theme | Device | Strapi field | Admin path | File type / size | Status |
|---|---|---|---|---|---|---|
| Hero portal card | light | mobile (<768) | `Hero → visual → mobileLight` | `… → Hero → visual → mobileLight` | GIF/WebP/MP4, transparent or page bg, ~2× of the measured box | needs design (placeholder: `hero/visual-mobile-light.png`) |
| Hero portal card | dark | mobile | `… → mobileDark` | `… → visual → mobileDark` | same | needs design |
| Hero portal card | light | desktop (≥768) | `… → desktopLight` | `… → visual → desktopLight` | box 568×520 → export 1136×1040 | needs design |
| Hero portal card | dark | desktop | `… → desktopDark` | `… → visual → desktopDark` | same | needs design |
| Hero portal card | — | tablet | `tabletLight/Dark` | — | **unused**: the code has no tablet band for this card (≥768 uses desktop) | leave empty |
| Shared-platform diagram | light / dark | mobile (<768) | `PD-ModernizationChallenges → visual → mobileLight / mobileDark` | `… → PD-ModernizationChallenges → visual → …` | full-width, tall layout | needs design |
| Shared-platform diagram | light / dark | tablet (768–1139) | `… → tabletLight / tabletDark` | same | full-width | needs design |
| Shared-platform diagram | light / dark | desktop (≥1140) | `… → desktopLight / desktopDark` | same | full-width, 3:2 reserved until loaded | needs design |
| Capability icons ×6 | one file (both themes) | all | `capabilityCard → image` | `… → capabilityCard → item N → image` | SVG, square, renders 28px (tabs ≤1139) / 18px (≥1140) | needs export (placeholder SVGs in `capabilities/`) |
| Framework icons ×4 | one file | all | `approachSteps → icon` | `… → Frameworks ServiceDetail → approachSteps → item N → icon` | SVG, square, renders 32px | needs export |

Icons are single files: the page renders them as `<img>`, so they cannot recolour per theme — export them in a colour that reads on
both surfaces (the brand gradient/orange used by the placeholders does). **Fallback rule** when a cell is empty: same size's other
theme, then the nearest size (desktop ↔ tablet ↔ mobile) — `cms/shared/hero-visual.ts`. Empty whole group → the placeholder screenshot.

**Fallback files to delete after deploy** (folder `public/fallbacks/platform-engineering/`, plus the matching exports in
`app/what-we-do/platform-engineering/_data/fallbacks.ts` and their `?? …` uses):

| Files | Replaced by CMS field | `fallbacks.ts` entry |
|---|---|---|
| `hero/visual-{mobile,desktop}-{light,dark}.png` (4) | `Hero → visual` | `HERO_VISUAL_FALLBACK` |
| `shared-platform/diagram-{mobile,tablet,desktop}-{light,dark}.png` (6) | `PD-ModernizationChallenges → visual` | `SHARED_PLATFORM_FALLBACK` |
| `capabilities/1-strategy.svg … 6-security.svg` (6) | `capabilityCard → image` | `CAPABILITY_ICON_FALLBACKS` |
| `frameworks/1-prism.svg … 4-orbitai.svg` (4) | Frameworks `approachSteps → icon` | `FRAMEWORK_ICON_FALLBACKS` |

## 4. Schema change register

| # | File (Strapi repo) | Change (exact attribute JSON) | Additive? | Optional? | Mirrored in `types/generated/components.d.ts` |
|---|---|---|---|---|---|
| S1 | `src/components/page-reusable-sections/hero.json` | `"chips": { "type": "component", "component": "features.features", "repeatable": true }` | Yes | Yes | `chips: Schema.Attribute.Component<'features.features', true>;` in `PageReusableSectionsHero` |
| S2 | `src/components/page-reusable-sections/modernization-challenges.json` | `"visual": { "type": "component", "component": "page-reusable-sections.hero-visuals", "repeatable": false }` | Yes | Yes | `visual: Schema.Attribute.Component<'page-reusable-sections.hero-visuals', false>;` in `PageReusableSectionsModernizationChallenges` |

S1 and S2 are shared with Managed Services (same edits — apply once). Nothing is renamed or removed. Other pages using `Hero` /
`PD-ModernizationChallenges` get an empty field and are unaffected until their code reads it. No new DB columns: component and media
fields live in Strapi's join tables, so the dev CMS (older schema) ignores the new rows rather than breaking.

## 5. How to verify the schema in the admin UI

1. Stop the Strapi on port 1337 (it runs from the main checkout, another branch) and start this branch:
   `cd D:\project\techgrit-strapi\techgrit-website-cms-v2-tms-101-102 && npm run develop` — wait for "Server started".
2. **S1** — `Content-Type Builder → Components → page-reusable-sections → Hero → chips`: listed as *Component (repeatable) — features*.
   Content Manager: `Page → platform-engineering → Sections → Hero → chips` shows an **Add an entry** button; an entry has *title, subtitle, description, icon, …*.
3. **S2** — `Content-Type Builder → Components → page-reusable-sections → PD-ModernizationChallenges → visual`: *Component (single) — hero-visuals*.
   Content Manager: `… → PD-ModernizationChallenges → visual` shows six media pickers (mobileLight … desktopDark).
4. **Prerequisites** (from `ff9b39b`/`eff8331`): `Hero → visual`, `PD-FAQ → ctaLabel/ctaLink`, `approachSteps → link`, `ServiceDetail → variant`
   offers `PD-whyTechGrit`.
5. A field is **missing** → Strapi is on the wrong branch or did not restart. Never "the field isn't needed".

API check:
`curl -s "http://localhost:1337/api/pages/by-slug/platform-engineering"` → `sections[0].chips` (`[]` before content), `sections[0].visual`,
`sections[1].visual` (`null` before upload), `sections[7].ctaLabel`, `sections[4].approachSteps[0].link`.

## 6. Content entry sheet

Media first, then text (path prefix: `Content Manager → Page → platform-engineering → Sections`).

- [ ] Hero → visual: upload mobileLight, mobileDark, desktopLight, desktopDark (§3.M)
- [ ] PD-ModernizationChallenges → visual: upload all six (§3.M)
- [ ] PD-ModernizationCapabilities → capabilityCard 1–6 → image: one SVG each
- [ ] Frameworks ServiceDetail → approachSteps 1–4 → icon: PRISM, AI IMPACT, 4D, OrbitAI SVGs
- [ ] Hero → badgeLabel `Platform engineering`, title / highlightTitle / subtitle per §3.1 — **only together with the D1 wiring change**
- [ ] Hero → secondaryBtnLabel `Explore capabilities`, secondaryBtnLink `#capabilities`
- [ ] Hero → chips: 6 entries, title only: Kubernetes · IaC · GitOps · CI/CD · SRE · DevSecOps
- [ ] PD-ModernizationChallenges → extraTitle `Stop solving the same infrastructure problem in every team.`
- [ ] PD-ModernizationCapabilities → badgeLabel + title + subtitle (§3.3, all three in one save)
- [ ] PD-ModernizationCapabilities → capabilityCard 1–6 → categoryLabel (short labels, §3.3)
- [ ] Why ServiceDetail → extraTitle + subtitle (§3.4, one save)
- [ ] Frameworks ServiceDetail → extraTitle, ctaLabel, ctaLink (§3.5)
- [ ] Why Choose TechGrit? ServiceDetail → variant `PD-whyTechGrit`, add 4 approachSteps (title only)
- [ ] PD-FAQ → ctaLabel `Talk to a platform engineer`, ctaLink `/contact-us/`
- [ ] CtaBanner → primaryCtaLink `/contact-us/` **in the same save as** secondaryCtaLabel `See platform case studies`, secondaryCtaLink `/case-studies/`
- [ ] (optional) Lifecycle ServiceDetail → title `Our Platform Engineering Journey`
- [ ] Publish the Page entry

## 7. Verification log

| Check | Server | Result |
|---|---|---|
| S1/S2 exist in the schema | local Strapi on **this** branch | **✘ not yet — not applied** (awaiting approval, §9). Schema files read directly: `hero.json` has no `chips`, `modernization-challenges.json` has no `visual`. |
| Prerequisite fields exist in the schema files | this branch's files | ✔ `hero.visual`, `hero.proofStats`, `pd-faq.ctaLabel/ctaLink`, `approach-steps.link`, `PD-whyTechGrit` |
| Prerequisite field keys appear in `/api/pages/by-slug/platform-engineering` | `:1337` — **main-checkout Strapi (other branch)** | ✘ `visual`, `ctaLabel` (FAQ), `link` absent: that instance runs an older schema. Not a valid existence check for this branch — re-run after step 5.1. |
| Website renders the fallback when fields are absent/empty | site `:3012` + `CMS_API_URL=http://localhost:1337` | partly ✔ — placeholders rendered and swapped light/dark at every width measured; some visual cells timed out (dev-server hydration) and are marked *(static)* in §3.M |
| Website renders CMS value over the fallback | — | not run (no content entered) |
| Deployed dev CMS (informational) | dev | content identical to local (shared DB); schema = pre-`ff9b39b` |

## 8. Website wiring

| Field | Strapi type → view type | Mapper (`cms/api/what-we-do/platform-engineering.ts`) | Component | Fallback constant | Remove fallback when |
|---|---|---|---|---|---|
| Hero `chips[].title` | features[] → `string[]` | `toHeroSection` | `platform-engineering-hero.tsx` | `HERO_CHIPS` | chips entered on all envs |
| Hero `visual` | hero-visuals → `HeroVisualSources` | `toHeroSection` (`toHeroVisual`) | hero → `PlatformEngineeringVisual` | `HERO_VISUAL_FALLBACK` | 4 files uploaded |
| Hero `secondaryBtn*` | string → string | `toHeroSection` | hero | `HERO_SECONDARY` | entered |
| Hero `badgeLabel` (pill) / `title` / `highlightTitle` / `subtitle` | — | `toHeroSection` | hero — **reads `badgeLabel` as headline, `title` as lede, pill hardcoded** | `HERO_BADGE` | **D1 wiring change** |
| Challenges `extraTitle` / `visual` | text / hero-visuals | `toIntroSection` | `platform-engineering-shared-platform.tsx` | `INTRO_TITLE` / `SHARED_PLATFORM_FALLBACK` | entered / uploaded |
| Capabilities `badgeLabel`/`title`/`subtitle` | — | `toCapabilitiesSection` | `platform-engineering-capabilities.tsx` | `CAPABILITIES_*` | entered |
| Card `categoryLabel` / `image` | string / media[] → `stepLabel` / `icon` | `toCapabilitiesSection` | capabilities | `CAPABILITY_SHORT_LABELS` / `CAPABILITY_ICON_FALLBACKS` | entered |
| Why `extraTitle`/`subtitle` | — → `headline`/`lede` | `toWhySection` | `platform-engineering-why.tsx` | `WHY_TITLE`/`WHY_LEDE` | entered |
| Frameworks `extraTitle`/`ctaLabel`/`ctaLink`, step `icon`/`link` | — | `toStrategiesSection` | `platform-engineering-strategies.tsx` | `FRAMEWORKS_*` | entered |
| Statement steps (variant `PD-whyTechGrit`) | approachSteps → `chips` | `toWhyTechGritSection` | `platform-engineering-statement.tsx` | `STATEMENT_CHIPS` | entered |
| FAQ `ctaLabel`/`ctaLink` | — | `toFaqSection` | `platform-engineering-faq.tsx` | `FAQ_LINK` | entered |
| CTA `secondaryCta*` | — | `toCtaSection` | `platform-engineering-closing-cta.tsx` | `CTA_SECONDARY` | entered |

Rules checked in the code: every field is read in the mapper and trimmed; components use the CMS value first and the constant only when
blank; header fields switch as a group (no mixed CMS/design header). `fallbacks.ts` carries the "FALLBACKS ONLY" header.
**Gap:** the hero pill (`HERO_BADGE`) is not CMS-first — see D1.

## 9. Decisions needed

1. **D1 — Hero field roles.** Strapi has the headline in `badgeLabel` and the lede in `title`; the hero component reads them that way and
   hardcodes the pill. *Recommended:* move content to the standard roles (pill = `badgeLabel`, headline = `title` + `highlightTitle`,
   lede = `subtitle`) **and** change the hero to read them, tolerating both shapes during rollout (treat `badgeLabel` as the pill when it
   is short — e.g. ≤ 40 chars — otherwise keep today's swapped read). That makes content and code deployable in either order.
   *Alternative:* keep today's roles and leave the pill hardcoded (no content edit, but the pill can't be edited in Strapi).
2. **D2 — Hero headline wording** once it moves to `title`: today's text is "Build Intelligent Platforms That Accelerate Software Delivery"
   (title case, one sentence); the design renders it as two sentences with the second in the gradient. Confirm the wording/casing.
3. **D3 — Approve schema changes S1 + S2** in the Strapi worktree (I have not edited the Strapi repo).
4. **D4 — Media files you have.** The placeholders are screenshots; which of the 10 visual files (hero 4, diagram 6) and 10 SVG icons does
   design already have? Missing cells fall back as in §3.M.

## 10. Rollout order and risks

1. Merge/deploy the Strapi branch (S1, S2 + prerequisites `eff8331`, `ff9b39b`) → dev CMS restarts with the new schema.
2. Upload media (§6), then enter text; publish.
3. Deploy the site (no code change needed except D1); verify on dev at 375/768/1280/1440, light + dark.
4. Delete `public/fallbacks/platform-engineering/` and the media/fallback exports once dev and prod both have the content.

Risks:
- `Hero` and `PD-ModernizationChallenges` are shared by other pages — the new fields are optional and unused elsewhere.
- Header groups (capabilities, why) must be saved as a group — a half-filled group shows the old long text under the new heading.
- Hero role change (D1) needs code and content together unless the tolerant read is shipped first.
- `hero-visuals` fields accept images and videos; `capabilityCard → image` and `approachSteps → icon` accept images only (SVG ok).
- Local Strapi writes to the shared dev database — never remove or rename a field while testing.
