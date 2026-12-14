# CMS spec — Managed Services (v2 revamp, Phase 5)

## 0. Header

- **Page:** Managed Services · **Route:** `/what-we-do/managed-services/` · **Strapi slug:** `managed-services` (Page id 667)
- **Branches:** site `feat/tms-101-102-platform-engineering-managed-services` (worktree `techgrit-website-v2-tms-101-102`) ·
  Strapi `feat/tms-101-102-platform-engineering-managed-services` (worktree `techgrit-website-cms-v2-tms-101-102`)
- **Status:** Schema: **proposed, not applied** (3 additive changes, §4 — two shared with Platform Engineering) · Content: **not entered** ·
  Website mapping: **done** (every field below is read by the mapper; blanks fall back to `_data/fallbacks.ts`).
- **Deploy order:** Strapi schema → content entry → site. Additive only (local Strapi uses the shared `techgrit_cms_dev` database).
- **Prerequisite Strapi commits (on this Strapi branch, not on the running dev CMS):** `eff8331` (`Hero → visual`) and `ff9b39b`
  (`pd-faq ctaLabel/ctaLink`). Ship with TMS-98's Strapi PR or with this branch, whichever merges first.
- **Verification server:** local Strapi on this branch (§7). Not the deployed dev CMS.

## 1. At a glance

| # | Section (as on the page) | Strapi block (admin display name) | New field? | Content to enter | Website reads it? |
|---|---|---|---|---|---|
| 1 | Hero | **Hero** | **Yes — `chips`** (S1) | short lede, secondary CTA, 3 promise chips + icons, 4 visual files | Yes |
| 2 | Reactive vs proactive | **PD-ModernizationChallenges** (1st) | **Yes — `visual`** (S2) | H2 (`title`), chip label, 6 timeline files | Yes |
| 3 | AI handles / Engineers own | **PD-ModernizationChallenges** (2nd) | **Yes — `columns`** (S3) | H2 (`title`), chip label, 2 lists | Yes |
| 4 | Services (accordion) | **PD-ModernizationCapabilities** | No | 5 card icons | Yes |
| 5 | Lifecycle loop | **ServiceDetail** (variant `PD-modernizationLifecycle`) | No | H2 (`extraTitle`), lede, 5 node icons | Yes |
| 6 | Why TechGrit | **ServiceDetail** "Why Choose TechGrit?" | No | replace the 5 copied PE tiles with 4 reasons + icons; (optional) statement | Yes |
| 7 | FAQ | **PD-FAQ** | No (fields from `ff9b39b`) | link label/URL | Yes |
| 8 | Closing CTA | **CtaBanner** | No | eyebrow, primary link, secondary label/link | Yes |

**Totals:** 3 schema changes (all optional fields; S1/S2 shared with Platform Engineering) · 24 content items · 27 media files
(10 visual files + 17 icons).

## 2. Where everything lives in Strapi admin (the map)

1. `http://localhost:1337/admin` → **Content Manager** → **Collection Types** → **Page**.
2. Open the entry whose **slug** is `managed-services`.
3. **Sections** (dynamic zone), in order: `Hero` · `PD-ModernizationChallenges` (eyebrow "Move Beyond Traditional Support") ·
   `PD-ModernizationChallenges` (eyebrow "Our AI-Assisted Managed Services Approach") · `PD-ModernizationCapabilities` ·
   `ServiceDetail` (title "Our Managed Services Lifecycle") · `ServiceDetail` (title "Why Choose TechGrit?") · `PD-FAQ` · `CtaBanner`.
   The two **PD-ModernizationChallenges** blocks are told apart by their **eyebrow** (their `title` is empty today); the page renders the
   first as "Reactive vs proactive" and the second as "AI handles / Engineers own" — **order matters**, don't reorder them.

## 3. Section-by-section detail

### 3.1 Hero — `page-reusable-sections.hero` (admin: **Hero**)

- **Today:** badge "Managed Services", title "Keep Your Software Reliable, Secure, and Continuously Improving" (highlight "Continuously
  Improving"), a 709-character multi-paragraph `subtitle`, no secondary CTA, old `backgroundImage` webp.
- **Design needs:** pill, headline with gradient, one-sentence lede, 2 CTAs, a 3-item promise rail with icons, the "Service health · AIOps" visual.

| Item on the page | Kind | Schema file → field | Admin path | Value to enter | Falls back to |
|---|---|---|---|---|---|
| Pill / headline / highlight | Already wired | `badgeLabel` / `title` / `highlightTitle` | — | keep | — |
| Lede | Content only (rewrite) | `hero.json → subtitle` | `Content Manager → Page → managed-services → Sections → Hero → subtitle` | `AI-assisted operations, proactive monitoring and an experienced engineering team — an extension of yours, whether we built your software or inherited it.` | `HERO_LEDE` (used while the CMS text is > 240 chars or has a blank line) |
| Secondary CTA | Content only (empty) | `secondaryBtnLabel` / `secondaryBtnLink` | `… → Hero → secondaryBtnLabel`, `secondaryBtnLink` | `See what’s included` / `#services` | `HERO_SECONDARY` |
| Promise rail ×3 | **New field (schema)** S1 | `hero.json → chips` (repeatable `features.features`: `title` + `icon`) | `… → Hero → chips → item → title`, `icon` | `SLA-backed`, `AI-augmented`, `Engineering-led` + one icon each | `HERO_PROMISES` + `PROMISE_ICON_FALLBACKS` (per-item icon fallback by position) |
| Hero visual | Media upload (field exists) | `hero.json → visual` | `… → Hero → visual → mobileLight / mobileDark / desktopLight / desktopDark` | 4 files, §3.M | `HERO_VISUAL_FALLBACK` |

**Where:** top. **Before content:** design lede, design rail with placeholder icons, screenshot visual.

### 3.2 Reactive vs proactive — `modernization-challenges` #1 (admin: **PD-ModernizationChallenges**, eyebrow "Move Beyond Traditional Support")

- **Today:** `title` null; `subtitle` + `extraTitle` (both shown as the lede); `blockers.name` "Common challenges include:" + 7 chips.
- **Design needs:** eyebrow, H2, lede, "Sound familiar?" chip row, the reactive-vs-proactive timelines visual.

| Item | Kind | Schema → field | Admin path | Value | Falls back to |
|---|---|---|---|---|---|
| H2 | Content only | `title` | `… → PD-ModernizationChallenges (Move Beyond…) → title` | `Prevent problems instead of reacting to them.` | `REACTIVE_TITLE` |
| Chip-row label | Content only (change) | `blockers → name` | `… → blockers → name` | `Sound familiar?` | `REACTIVE_FAMILIAR` (only switches to the CMS label once `title` is filled) |
| Chips ×7, eyebrow, lede | Already wired | `blockers.features`, `eyebrow`, `subtitle` + `extraTitle` | — | keep | — |
| Timelines visual | **New field (schema)** S2 + Media upload | `modernization-challenges.json → visual` | `… → visual → mobileLight … desktopDark` | 6 files, §3.M | `TIMELINES_FALLBACK` |
| Visual text alternative | Already wired (code) | — | — | stays in code (`TIMELINES_SR`, sr-only) | — |

**Save `title` and `blockers → name` together.**

### 3.3 AI handles / Engineers own — `modernization-challenges` #2 (admin: **PD-ModernizationChallenges**, eyebrow "Our AI-Assisted Managed Services Approach")

- **Today:** `title` null; `extraTitle` = lede; `blockers.name` "Our teams use intelligent monitoring…" + 6 chips.
- **Design needs:** eyebrow, H2, lede, two side-by-side lists, a "Together:" chip row.

| Item | Kind | Schema → field | Admin path | Value | Falls back to |
|---|---|---|---|---|---|
| H2 | Content only | `title` | `… → PD-ModernizationChallenges (Our AI-Assisted…) → title` | `AI handles the volume. Engineers own the decisions.` | `SPLIT_TITLE` |
| Chip-row label | Content only (change) | `blockers → name` | `… → blockers → name` | `Together:` | `SPLIT_TOGETHER` (switches with `title`) |
| Two lists | **New field (schema)** S3 | `modernization-challenges.json → columns` (repeatable `blockers.blockers`: `name` + `features[].title`) | `… → columns → Add an entry → name`, `features → Add an entry → title` | Entry 1 `AI handles`: Continuous monitoring signals · Anomaly detection & intelligent alerting · Log analysis at scale · Repetitive operational tasks. Entry 2 `Engineers own`: Architecture decisions · Troubleshooting & root cause · Governance & compliance · Business-critical calls | `SPLIT_COLUMNS` (used until **2** columns exist) |
| Chips ×6, eyebrow, lede | Already wired | `blockers.features`, `eyebrow`, `extraTitle` | — | keep | — |

The two list headings carry fixed robot/people glyphs in code (UI framing, not content icons) — no icon field needed.

### 3.4 Services — `pd-modernization-capabilities` (admin: **PD-ModernizationCapabilities**)

| Item | Kind | Schema → field | Admin path | Value | Falls back to |
|---|---|---|---|---|---|
| Eyebrow / H2 / lede | Already wired | `badgeLabel` / `title` / `subtitle` | — | keep | — |
| Card heading, description, bullets ×5 | Already wired | `capabilityCard → title / subtitle / features` | — | keep (optional: trim the trailing space in "Security & Compliance Management ") | — |
| Card icons ×5 | Media upload (field exists) | `capabilityCard → image` (first file used) | `… → capabilityCard → item N → image` | 5 SVGs, §3.M | `SERVICE_ICON_FALLBACKS` |

### 3.5 Lifecycle loop — `service-detail` (admin: **ServiceDetail**, title "Our Managed Services Lifecycle")

| Item | Kind | Schema → field | Admin path | Value | Falls back to |
|---|---|---|---|---|---|
| Eyebrow | Already wired | `title` | — | keep | — |
| H2 | Content only | `extraTitle` | `… → ServiceDetail (Our Managed Services Lifecycle) → extraTitle` | `A loop, not a ticket queue.` | `LOOP_TITLE` |
| Lede | Content only | `subtitle` | `… → subtitle` | `Every cycle leaves your software healthier than before — issues are caught earlier, fixes become improvements, and improvements become new capabilities.` | `LOOP_LEDE` |
| 5 steps (Monitor, Detect, Resolve, Optimize, Evolve) | Already wired | `approachSteps → title / subtitle` | — | keep | — |
| Node icons ×5 | Media upload (field exists) | `approachSteps → icon` | `… → approachSteps → item N → icon` | 5 SVGs, §3.M | `LOOP_ICON_FALLBACKS` |
| Loop core "Always-on engineering team" | Already wired (code) | — | — | part of the diagram, stays in code | — |

The loop needs exactly 5 steps — with fewer the section is not rendered.

### 3.6 Why TechGrit — `service-detail` (admin: **ServiceDetail**, title "Why Choose TechGrit?")

- **Today:** `extraTitle` "We believe managed services should not simply maintain your software. They should help it evolve.";
  5 tiles **copied from Platform Engineering** (Improve Developer Productivity …) with PE icons.
- **Design needs:** eyebrow, statement with "help it evolve" swept, 4 managed-services reasons with icons.

| Item | Kind | Schema → field | Admin path | Value | Falls back to |
|---|---|---|---|---|---|
| Statement | Already wired (optional edit) | `extraTitle` | `… → ServiceDetail (Why Choose TechGrit?) → extraTitle` | keep, or `Managed services shouldn’t simply maintain your software. They should help it evolve.` (the site already drops a leading "We believe"; must keep the words "help it evolve") | `WHY_STATEMENT` |
| Reasons ×4 | Content only (replace) | `approachSteps → title / subtitle` | `… → approachSteps` — delete the 5 PE entries, add 4 | 1 `We built it, or we inherit it` — Support for applications TechGrit delivered and for systems built by other teams. · 2 `Engineering-led, not ticket-led` — Experienced engineers own root causes, not just tickets. · 3 `AI-augmented operations` — AIOps catches issues earlier and automates the repetitive work. · 4 `Evolution included` — Enhancements and modernization are part of the plan, not a separate project. | `WHY_REASONS` (used while any tile title matches the PE titles, `LEGACY_WHY_TITLES`) |
| Reason icons ×4 | Media upload | `approachSteps → icon` | `… → approachSteps → item N → icon` | 4 SVGs, §3.M | `REASON_ICON_FALLBACKS` |

Replace **all** five PE tiles in one save — one PE title left behind keeps the whole grid on the fallback.

### 3.7 FAQ — `pd-faq` (admin: **PD-FAQ**)

| Item | Kind | Schema → field | Admin path | Value | Falls back to |
|---|---|---|---|---|---|
| Link under heading | Content only (fields from `ff9b39b`) | `ctaLabel` / `ctaLink` | `… → PD-FAQ → ctaLabel`, `ctaLink` | `Talk to a managed services engineer` / `/contact-us/` | `FAQ_LINK` |

### 3.8 Closing CTA — `cta-banner` (admin: **CtaBanner**)

| Item | Kind | Schema → field | Admin path | Value | Falls back to |
|---|---|---|---|---|---|
| Eyebrow | Content only (change) | `badgeLabel` | `… → CtaBanner → badgeLabel` | `Start with an assessment` | `CTA_EYEBROW` (used while it is empty or repeats the headline, as today) |
| Primary link | Content only (empty) | `primaryCtaLink` | `… → primaryCtaLink` | `/contact-us/` | `secondaryCtaLink` (mapper borrows it while null) |
| Secondary button | Content only | `secondaryCtaLabel` / `secondaryCtaLink` | `… → secondaryCtaLabel`, `secondaryCtaLink` | `See managed services case studies` / `/case-studies/` | `CTA_SECONDARY` |

**Same save:** fill `primaryCtaLink` with or before the new `secondaryCtaLink`, or the primary button points at case studies.

### 3.M Media matrix — light and dark, every device

**Responsive walk-through** (running site `http://localhost:3012` against Strapi `:1337`, light and dark, all media fields empty so the
placeholders render):

| Slot | 375 (mobile) | 768 (tablet) | 1280 (laptop) | 1440 (desktop) | Band the code picks | Files needed |
|---|---|---|---|---|---|---|
| Hero "Service health" visual | **visible 297×281, mobile file** ✔ | visible 568×520, desktop file *(static)* | **visible 568×520, desktop file** ✔ | **visible 568×520, desktop file** ✔ | `<768` mobile · `≥768` desktop | **4** (tablet unused) |
| Timelines | **visible 297×589, mobile file** ✔ | visible, full width, tablet file *(static)* | **visible 1051×327, desktop file** ✔ | **visible 1185×367, desktop file** ✔ | `<768` mobile · `768–1139` tablet · `≥1140` desktop | **6** |
| Promise icons ×3 | **24×24** ✔ | **24×24** ✔ | **24×24** ✔ | **24×24** ✔ | — | **3** |
| Service icons ×5 | **24×24** ✔ | **24×24** ✔ | **24×24** ✔ | **24×24** ✔ | — | **5** |
| Loop node icons ×5 | **hidden** (loop hidden on phones) ✔ | **19×19** ✔ | **28×28** ✔ | **28×28** ✔ | — | **5** |
| Reason icons ×4 | **32×32** ✔ | **32×32** ✔ | **32×32** ✔ | **32×32** ✔ | — | **4** |

✔ = measured in the browser in light **and** dark. *(static)* = the browser run timed out at that width (dev-server hydration was
unreliable), so the value comes from the component's breakpoint code — re-check on the deployed site.

**Total files for the page: 27** — hero visual 4 · timelines 6 · promise icons 3 · service icons 5 · loop icons 5 · reason icons 4.

| Asset (where on page) | Theme | Device | Strapi field | Admin path | File type / size | Status |
|---|---|---|---|---|---|---|
| Hero "Service health" visual | light / dark | mobile (<768) | `Hero → visual → mobileLight / mobileDark` | `… → Hero → visual → …` | GIF/WebP/MP4, box ~297×281 at 375 → export ≥2× | needs design (placeholder `hero/visual-mobile-*.png`) |
| Hero visual | light / dark | desktop (≥768) | `… → desktopLight / desktopDark` | same | box 568×520 → export 1136×1040 | needs design |
| Hero visual | — | tablet | `tabletLight/Dark` | — | **unused** (≥768 uses the desktop file) | leave empty |
| Timelines | light / dark | mobile (<768) | `PD-ModernizationChallenges #1 → visual → mobileLight / mobileDark` | `… → visual → …` | full-width, tall (~297×589 at 375) | needs design |
| Timelines | light / dark | tablet (768–1139) | `… → tabletLight / tabletDark` | same | full-width | needs design |
| Timelines | light / dark | desktop (≥1140) | `… → desktopLight / desktopDark` | same | full-width, wide (1051×327 at 1280, 1185×367 at 1440) | needs design |
| Promise icons ×3 | one file | all | `Hero → chips → item → icon` | `… → Hero → chips → item N → icon` | SVG, renders 24px | needs export (placeholders in `hero/`) |
| Service icons ×5 | one file | all | `capabilityCard → image` | `… → capabilityCard → item N → image` | SVG, 24px | needs export |
| Loop node icons ×5 | one file | ≥768 only (loop hidden on phones) | `approachSteps → icon` | `… → Lifecycle ServiceDetail → approachSteps → item N → icon` | SVG, 19px (768–1279) / 28px (≥1280) | needs export |
| Reason icons ×4 | one file | all | `approachSteps → icon` | `… → Why ServiceDetail → approachSteps → item N → icon` | SVG, 32px | needs export |

Icons render as `<img>`, so one file serves both themes — export in a colour that reads on light and dark. **Fallback rule** for empty
visual cells: same size's other theme, then nearest size (`cms/shared/hero-visual.ts`); an empty group → the placeholder screenshot.

**Fallback files to delete after deploy** (folder `public/fallbacks/managed-services/` + matching exports in
`app/what-we-do/managed-services/_data/fallbacks.ts` and their `?? …` uses):

| Files | Replaced by CMS field | `fallbacks.ts` entry |
|---|---|---|
| `hero/visual-{mobile,desktop}-{light,dark}.png` (4) | `Hero → visual` | `HERO_VISUAL_FALLBACK` |
| `reactive/timelines-{mobile,tablet,desktop}-{light,dark}.png` (6) | `PD-ModernizationChallenges #1 → visual` | `TIMELINES_FALLBACK` |
| `hero/icon-1-sla-backed.svg … icon-3-engineering-led.svg` (3) | `Hero → chips → icon` | `PROMISE_ICON_FALLBACKS` |
| `services/icon-1.svg … icon-5.svg` (5) | `capabilityCard → image` | `SERVICE_ICON_FALLBACKS` |
| `lifecycle/icon-1-monitor.svg … icon-5-evolve.svg` (5) | Lifecycle `approachSteps → icon` | `LOOP_ICON_FALLBACKS` |
| `why/icon-1-built-or-inherit.svg … icon-4-evolution.svg` (4) | Why `approachSteps → icon` | `REASON_ICON_FALLBACKS` |

## 4. Schema change register

| # | File (Strapi repo) | Change (exact attribute JSON) | Additive? | Optional? | Mirrored in `types/generated/components.d.ts` |
|---|---|---|---|---|---|
| S1 | `src/components/page-reusable-sections/hero.json` | `"chips": { "type": "component", "component": "features.features", "repeatable": true }` | Yes | Yes | `chips: Schema.Attribute.Component<'features.features', true>;` (`PageReusableSectionsHero`) — shared with PE |
| S2 | `src/components/page-reusable-sections/modernization-challenges.json` | `"visual": { "type": "component", "component": "page-reusable-sections.hero-visuals", "repeatable": false }` | Yes | Yes | `visual: Schema.Attribute.Component<'page-reusable-sections.hero-visuals', false>;` — shared with PE |
| S3 | `src/components/page-reusable-sections/modernization-challenges.json` | `"columns": { "type": "component", "component": "blockers.blockers", "repeatable": true }` | Yes | Yes | `columns: Schema.Attribute.Component<'blockers.blockers', true>;` (`PageReusableSectionsModernizationChallenges`) |

Nothing renamed or removed; other pages using these components see empty optional fields. Component/media fields live in join tables, so
no column is added to the shared database.

## 5. How to verify the schema in the admin UI

1. Stop the Strapi on 1337 (main checkout, other branch); start this branch:
   `cd D:\project\techgrit-strapi\techgrit-website-cms-v2-tms-101-102 && npm run develop` → wait for "Server started".
2. **S1** — `Content-Type Builder → Components → page-reusable-sections → Hero → chips` (*Component, repeatable — features*). Content Manager:
   `Page → managed-services → Sections → Hero → chips` → **Add an entry** shows *title, …, icon*.
3. **S2** — `… → PD-ModernizationChallenges → visual` (*Component, single — hero-visuals*): six media pickers.
4. **S3** — `… → PD-ModernizationChallenges → columns` (*Component, repeatable — blockers*): an entry has *name* + a repeatable *features*.
5. **Prerequisites:** `Hero → visual`, `PD-FAQ → ctaLabel / ctaLink`.
6. Missing field → wrong branch or not restarted.

API check: `curl -s "http://localhost:1337/api/pages/by-slug/managed-services"` → `sections[0].chips` (`[]`), `sections[0].visual`,
`sections[1].visual` (`null`), `sections[2].columns` (`[]`), `sections[6].ctaLabel` (`null`).

## 6. Content entry sheet

Prefix: `Content Manager → Page → managed-services → Sections`.

- [ ] Hero → visual: mobileLight, mobileDark, desktopLight, desktopDark
- [ ] PD-ModernizationChallenges #1 → visual: all six
- [ ] PD-ModernizationCapabilities → capabilityCard 1–5 → image
- [ ] Lifecycle ServiceDetail → approachSteps 1–5 → icon
- [ ] Hero → subtitle (short lede, §3.1)
- [ ] Hero → secondaryBtnLabel `See what’s included`, secondaryBtnLink `#services`
- [ ] Hero → chips: SLA-backed · AI-augmented · Engineering-led (title + icon each)
- [ ] PD-ModernizationChallenges #1 → title `Prevent problems instead of reacting to them.` + blockers → name `Sound familiar?` (one save)
- [ ] PD-ModernizationChallenges #2 → title `AI handles the volume. Engineers own the decisions.` + blockers → name `Together:` (one save)
- [ ] PD-ModernizationChallenges #2 → columns: `AI handles` (4 items), `Engineers own` (4 items) — §3.3
- [ ] Lifecycle ServiceDetail → extraTitle + subtitle (§3.5)
- [ ] Why ServiceDetail → replace the 5 PE tiles with the 4 reasons, each with its icon (one save)
- [ ] PD-FAQ → ctaLabel `Talk to a managed services engineer`, ctaLink `/contact-us/`
- [ ] CtaBanner → badgeLabel `Start with an assessment`; primaryCtaLink `/contact-us/` **with** secondaryCtaLabel `See managed services case studies` + secondaryCtaLink `/case-studies/`
- [ ] Publish the Page entry

## 7. Verification log

| Check | Server | Result |
|---|---|---|
| S1/S2/S3 exist in the schema | local Strapi on **this** branch | **✘ not yet — not applied** (awaiting approval, §9). Files read: `hero.json` has no `chips`; `modernization-challenges.json` has no `visual`/`columns`. |
| Prerequisite fields in this branch's files | files | ✔ `hero.visual`, `pd-faq.ctaLabel/ctaLink`, `capability-card.image`, `approach-steps.icon` |
| Prerequisite keys in `/api/pages/by-slug/managed-services` | `:1337` — main-checkout Strapi (other branch) | ✘ `visual`, FAQ `ctaLabel` absent — older schema on that instance; not a valid check for this branch |
| Fallbacks render while fields are empty | site `:3012` + `:1337` | partly ✔ — placeholders rendered and swapped light/dark at every width measured; some visual cells timed out (dev-server hydration) and are marked *(static)* in §3.M |
| CMS value renders over the fallback | — | not run (no content entered) |
| Deployed dev CMS (informational) | dev | content identical (shared DB); schema pre-`ff9b39b` |

## 8. Website wiring

| Field | Strapi → view type | Mapper (`cms/api/what-we-do/managed-services.ts`) | Component | Fallback constant | Remove fallback when |
|---|---|---|---|---|---|
| Hero `subtitle` | text → string | `toHeroSection` | `managed-services-hero.tsx` (`isShortLede`) | `HERO_LEDE` | short lede entered |
| Hero `secondaryBtn*` | — | `toHeroSection` | hero | `HERO_SECONDARY` | entered |
| Hero `chips` (title + icon) | features[] → `HeroChip[]` | `toChips` | hero | `HERO_PROMISES` / `PROMISE_ICON_FALLBACKS` | entered with icons |
| Hero `visual` | hero-visuals → `HeroVisualSources` | `toHeroVisual` | `ManagedServicesHeroVisual` | `HERO_VISUAL_FALLBACK` | uploaded |
| Challenges #1 `title` / `blockers.name` / `visual` | — → `heading` / `chipsLabel` / `visual` | `toIntroSection` | `managed-services-reactive.tsx` | `REACTIVE_TITLE` / `REACTIVE_FAMILIAR` / `TIMELINES_FALLBACK` | entered / uploaded |
| Challenges #2 `title` / `blockers.name` / `columns` | — → `heading` / `chipsLabel` / `SplitColumn[]` | `toIntroSection` | `managed-services-ai-split.tsx` | `SPLIT_TITLE` / `SPLIT_TOGETHER` / `SPLIT_COLUMNS` | entered |
| Card `image` | media[] → `icon` | `toCapabilitiesSection` | `managed-services-capabilities.tsx` | `SERVICE_ICON_FALLBACKS` | uploaded |
| Lifecycle `extraTitle` / `subtitle` / step `icon` | — → `heading` / `lede` / `icon` | `toLifecycleSection` | `managed-services-lifecycle.tsx` | `LOOP_TITLE` / `LOOP_LEDE` / `LOOP_ICON_FALLBACKS` | entered |
| Why `extraTitle` / steps | — → `statement` / `tiles` | `toWhySection` | `managed-services-why.tsx` | `WHY_STATEMENT` / `WHY_REASONS` (+ `LEGACY_WHY_TITLES`) / `REASON_ICON_FALLBACKS` | 4 reasons entered |
| FAQ `ctaLabel` / `ctaLink` | — | `toFaqSection` | `managed-services-faq.tsx` | `FAQ_LINK` | entered |
| CTA `badgeLabel` / `secondaryCta*` | — | `toCtaSection` | `managed-services-closing-cta.tsx` | `CTA_EYEBROW` / `CTA_SECONDARY` | entered |

Checked in code: CMS first, constants only when blank/legacy; grouped fields (H2 + chip label; whole reason grid) switch together;
`fallbacks.ts` carries the "FALLBACKS ONLY" header. After content is live, `isShortLede`, `LEGACY_WHY_TITLES` and the CTA-eyebrow
duplicate check can be removed together with the constants.

## 9. Decisions needed

1. **D1 — Approve schema changes S1, S2, S3** in the Strapi worktree (not edited yet).
2. **D2 — Media files you have.** Which of the 10 visual files (hero 4, timelines 6) and 17 SVG icons does design already have? Empty
   cells fall back as in §3.M.
3. **D3 — Lifecycle step 2 name.** Strapi says "Detect"; the placeholder icon was exported from the design's "Respond" node. Keep
   "Detect" (recommended — the copy says "Identify issues early") or rename the step to match the design.
4. **D4 — Hero lede wording.** The sheet uses the design's sentence; product may want a shorter rewrite of the current 709-char text instead.

## 10. Rollout order and risks

1. Deploy the Strapi branch (S1–S3 + prerequisites `eff8331`, `ff9b39b`).
2. Upload media, then enter text (§6); publish.
3. Site needs no code change for this page; verify on dev at 375/768/1280/1440, light + dark.
4. Delete `public/fallbacks/managed-services/` and the fallback exports/guards once dev and prod both have the content.

Risks:
- The two `PD-ModernizationChallenges` blocks are routed by **position** (first = reactive, second = split) — reordering swaps the sections.
- Grouped edits (H2 + chip label; all reason tiles; CTA primary + secondary link) must be saved together.
- `Hero`/`PD-ModernizationChallenges` are shared components; new fields are optional and unused elsewhere.
- Local Strapi writes to the shared dev database — never remove or rename a field while testing.
