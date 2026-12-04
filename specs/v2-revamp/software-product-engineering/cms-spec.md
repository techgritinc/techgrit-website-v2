# CMS Spec — What We Do · Software Product Engineering (TMS-99)

## 0. Header

- **Page**: Software Product Engineering · **Route**: `/what-we-do/software-product-engineering/` · **Strapi slug**: `software-product-engineering`
- **Branches**: site `feat/tms-99-100-software-product-data-and-ai-engineering` (already on top of tms-98) · Strapi `feat/tms-99-100-software-product-data-and-ai-engineering` (**not yet** on top of Strapi tms-98, see §4 row 0)
- **Status**: Schema: **done in files** (§4; tms-98 merged into the Strapi branch locally, types regenerated; not yet loaded into a running Strapi) · Content: **not entered** · Website mapping: **done** (mapper + fallbacks read every field below)
- **Deploy order**: Strapi schema (tms-98 fields + §4 rows 1–2) → content entry → site. Additive changes only (shared database).
- **Verification server**: local `http://localhost:1337` on the Strapi branch above — **not run yet** (§7).

## 1. At a glance

| # | Section (as on the page) | Strapi block (admin display name) | New field? | Content to enter | Website reads it? |
|---|---|---|---|---|---|
| 1 | Hero | **Hero** | tms-98: `proofStats`, `visual` | secondary CTA, 3 proof points, 2 visual files | ✅ |
| 2 | Lifecycle explorer — header | **PD-ModernizationChallenges** | — | none (already wired) | ✅ |
| 2 | Lifecycle explorer — stages | **PD-ModernizationCapabilities** → capabilityCard | **`shortLabel`, `frameworks`** | 7th "Quality" card, 7 icons, 7 short labels, frameworks | ✅ |
| 3 | Frameworks span chart | **ServiceDetail** (variant `PD-modernizationLifecycle`) | — | lede, link | ✅ |
| 4 | Why TechGrit | **ServiceDetail** ("Why Choose TechGrit?") | tms-98: variant `PD-whyTechGrit` | statement sub-line, variant | ✅ |
| 5 | FAQ | **PD-FAQ** | tms-98: `ctaLabel`, `ctaLink` | link; replace AI-Mod Q&A | ✅ |
| 6 | Closing CTA | **CtaBanner** | — | fix links, secondary link; replace AI-Mod copy | ✅ |
| — | Not rendered | ServiceDetail `PD-strategiesWeSupport`, ServiceDetail "Why Software Product Engineering?" | — | none (may be deleted later) | ignored |

**Total: 2 new schema fields on this branch (both optional) + 4 fields/values that arrive with the Strapi tms-98 merge · 16 content items · 2 media uploads (+7 icons).**

## 2. Where everything lives in Strapi admin (the map)

1. Open `http://localhost:1337/admin` (or the dev CMS admin once deployed) → **Content Manager** → **Collection Types** → **Page**.
2. Open the entry whose **slug** is `software-product-engineering`.
3. Scroll to **Sections**. Blocks in order: **Hero** · **PD-ModernizationChallenges** · **PD-ModernizationCapabilities** · **ServiceDetail** ×4 · **PD-FAQ** · **CtaBanner**.
   The four ServiceDetail blocks are told apart by **title** / **variant**:
   - "Every product engineering engagement leverages…" — variant `PD-modernizationLifecycle` → **span chart**
   - "Our Product Engineering Lifecycle" — `PD-strategiesWeSupport` → *not rendered*
   - "The gain isn't just speed…" (serviceLabel "Why Software Product Engineering?") — `PD-whyAI-assistedModernization` → *not rendered*
   - "Why Choose TechGrit?" — `PD-whyAI-assistedModernization` today (→ `PD-whyTechGrit`) → **Why TechGrit**

## 3. Section-by-section detail

### 3.1 Hero — `page-reusable-sections.hero` (admin: **Hero**)

- **Today**: pill, long headline, lede, one button, webp image card.
- **New design**: pill, headline with gradient second line, lede, two buttons, 3-item proof rail, animated product-evolution visual (≥ 960).

| Item on the page | Kind | Schema file → field | Admin path to find/verify it | Value to enter | Falls back to (website) |
|---|---|---|---|---|---|
| Pill | Already wired | hero.json → `badgeLabel` | … → Sections → Hero → badgeLabel | (keep) "From Product Vision to Continuous Innovation" | — |
| Headline + gradient part | Already wired | `title` / `highlightTitle` | … → Hero → title / highlightTitle | (keep; optional Figma copy in §9) | — |
| Lede | Already wired | `subtitle` | … → Hero → subtitle | (keep) | — |
| Primary button | Already wired | `primaryBtnLabel` / `primaryBtnLink` | … → Hero → primaryBtn* | (keep) | — |
| Secondary button | Content only (field exists, empty) | `secondaryBtnLabel` / `secondaryBtnLink` | … → Hero → secondaryBtnLabel / secondaryBtnLink | "See the lifecycle" / `#lifecycle` | `HERO_SECONDARY` in `_data/fallbacks.ts` |
| Proof rail (3 items) | New field (schema, tms-98) | hero.json → `proofStats` (repeatable `metrics.metrics`: value, label) | … → Hero → proofStats → item → value / label | see §6 | `HERO_PROOF` |
| Product-evolution visual | Media upload (field from tms-98) | hero.json → `visual` (component Hero Visuals) → `desktopLight` / `desktopDark` | … → Hero → visual → desktopLight / desktopDark | GIF/video files (§3.M) | none — box stays empty |
| Background image | Already wired, **not rendered** | `backgroundImage` | — | leave | — |

**Where it appears**: top of the page. **Before content**: design proof points and "See the lifecycle" show; no visual on the right.

### 3.2 Lifecycle explorer — header: `page-reusable-sections.modernization-challenges` (admin: **PD-ModernizationChallenges**)

| Item | Kind | Field | Admin path | Value | Fallback |
|---|---|---|---|---|---|
| Eyebrow | Already wired | `eyebrow` | … → PD-ModernizationChallenges → eyebrow | (keep) "End-to-End Product Engineering" | `title` |
| Heading | Already wired | `title` | … → title | (keep) | — |
| Lede | Already wired | `subtitle` | … → subtitle | (keep) | — |

**Before content**: unchanged.

### 3.3 Lifecycle explorer — stages: `page-reusable-sections.pd-modernization-capabilities` (admin: **PD-ModernizationCapabilities**)

- **Today**: 6 cards in a grid.
- **New design**: 7-stage stepper. Stage 1 = block header (`badgeLabel` / `title` / `subtitle`) + card 1's chips and outcome; stages 2–7 = one card each.

| Item | Kind | Field | Admin path | Value | Fallback |
|---|---|---|---|---|---|
| Stage 1 kicker / headline / lede | Already wired | block `badgeLabel` / `title` / `subtitle` | … → PD-ModernizationCapabilities → badgeLabel / title / subtitle | (keep) | — |
| Stage kicker (2–7) | Already wired | capability-card → `categoryLabel` | … → capabilityCard → item → categoryLabel | (keep) | — |
| Headline / body / chips | Already wired | `title` / `subtitle` / `features[].title` | … → capabilityCard → item → title / subtitle / features | (keep) | — |
| Outcome | Already wired | `structureInfo.description` | … → capabilityCard → item → structureInfo → description | (keep) | — |
| Stage 5 "Quality engineering" | Content only (add a card) | capabilityCard (new item) | … → capabilityCard → **Add an entry**, drag to position 5 | see §6 | `QUALITY_STAGE` (used while only 6 cards exist) |
| Stage icon | Content only (field exists, empty) | capability-card → `image` | … → capabilityCard → item → image | 1 icon per card (SVG, white-on-transparent like other CMS icons) | none — no icon |
| Stepper short label | **New field (schema)** | capability-card.json → `shortLabel` (string) | … → capabilityCard → item → **shortLabel** | see §6 | `STAGE_SHORT_LABELS[i]` |
| "Frameworks used" chips | **New field (schema)** | capability-card.json → `frameworks` (repeatable `features.features`, `title` used) | … → capabilityCard → item → **frameworks** → item → title | see §6 | `STAGE_FRAMEWORKS[i]` |

**Where it appears**: section `#lifecycle`. **Before content**: design labels/frameworks and the hardcoded Quality stage; circles have no icons.
**Note**: `shortLabel` and `frameworks` are on the shared capabilityCard component — other pages (AI-Modernization, Data & AI, Startups…) see the empty fields but don't render them (Data & AI uses `shortLabel` as its layer kicker).

### 3.4 Frameworks span chart — `page-reusable-sections.service-detail` variant `PD-modernizationLifecycle` (admin: **ServiceDetail**)

| Item | Kind | Field | Admin path | Value | Fallback |
|---|---|---|---|---|---|
| Eyebrow / title | Already wired | `serviceLabel` / `title` | … → ServiceDetail ("Every product engineering engagement…") → serviceLabel / title | (keep) | — |
| Rows (name + description) | Already wired | `approachSteps[].title` / `.subtitle` | … → approachSteps → item | (keep; the leading "for"/"to" is stripped on display) | — |
| Lede | Content only (empty) | `subtitle` | … → subtitle | see §6 | `CHART_LEDE` |
| Link | Content only (empty) | `ctaLabel` / `ctaLink` | … → ctaLabel / ctaLink | "How OrbitAI™ connects them" / `#lifecycle` | `CHART_LINK` |
| Stage columns + spans | Stays in code (diagram structure) | — | — | — | `CHART_STAGES`, `CHART_SPANS` |

### 3.5 Why TechGrit — `page-reusable-sections.service-detail` "Why Choose TechGrit?" (admin: **ServiceDetail**)

| Item | Kind | Field | Admin path | Value | Fallback |
|---|---|---|---|---|---|
| Eyebrow | Already wired | `title` | … → ServiceDetail ("Why Choose TechGrit?") → title | (keep) | — |
| Reasons 1–6 + icons | Already wired | `approachSteps[0..5].title` / `.icon` | … → approachSteps → item | (keep — icons already uploaded) | — |
| Statement | Already wired | `approachSteps[6].title` | … → approachSteps → 7th item → title | (keep) | — |
| Statement sub-line | Content only (empty) | `approachSteps[6].subtitle` | … → approachSteps → 7th item → subtitle | see §6 | `WHY_STATEMENT_FALLBACK` |
| Block marker | New enum value (schema, tms-98) | service-detail.json → `variant` = `PD-whyTechGrit` | … → variant | `PD-whyTechGrit` | site picks the block with ≥ 6 steps |
| Paragraph `subtitle` | Already wired, **not rendered** | `subtitle` | — | leave | — |

### 3.6 FAQ — `page-reusable-sections.pd-faq` (admin: **PD-FAQ**)

| Item | Kind | Field | Admin path | Value | Fallback |
|---|---|---|---|---|---|
| Eyebrow / heading / Q&A | Already wired | `title` / `subtitle` / `questions` | … → PD-FAQ | **Replace** the 4 AI-Modernization questions with product-engineering ones (Decision §9.2) | — |
| Left link | New field (schema, tms-98) | pd-faq.json → `ctaLabel` / `ctaLink` | … → PD-FAQ → ctaLabel / ctaLink | "Talk to a product engineer" / `/contact-us/` | `FAQ_LINK` |

### 3.7 Closing CTA — `page-reusable-sections.cta-banner` (admin: **CtaBanner**)

| Item | Kind | Field | Admin path | Value | Fallback |
|---|---|---|---|---|---|
| Eyebrow / headline / lede / primary label | Already wired | `badgeLabel` / `title` / `subtitle` / `primaryCtaLabel` | … → CtaBanner | **Replace** the AI-Modernization copy (Decision §9.2) | lede: repeated headline stripped in code |
| Primary link | Content only (mis-filed) | `primaryCtaLink` | … → CtaBanner → primaryCtaLink | `/contact-us/` (today empty; the link sits in secondaryCtaLink) | mapper uses `secondaryCtaLink` when primary is empty |
| Secondary text link | Content only (empty) | `secondaryCtaLabel` / `secondaryCtaLink` | … → secondaryCtaLabel / secondaryCtaLink | "See product case studies" / `/insights/case-studies/` | `CTA_SECONDARY` |

**Order matters**: set `primaryCtaLink` **before** changing `secondaryCtaLink`, or the primary button briefly loses its link.

### 3.M Media matrix — light and dark, every device

**Responsive walk-through** — *static*, derived from the component classes (the running-site walk was not possible: the dev server was stopped for low memory; re-check with Playwright before sign-off).

| Slot | 375 (mobile) | 768 (tablet) | 1280 (laptop) | 1440 (desktop) | Band the code picks | Files needed |
|---|---|---|---|---|---|---|
| Hero visual | hidden | hidden | visible, 580×520 box at 80% scale (≈464×416) | visible 580×520 | `desktop` (pinned) | **2** (desktopLight, desktopDark) |
| Stage icons (×7) | 44px circle (cards) | 44px circle | 64px stepper node | 64px | n/a (single image, recoloured per theme by `.tg-cms-icon`) | **7** (one per card, both themes) |

Unused cells: mobile/tablet visual files — the visual is hidden below 960.

| Asset (where on page) | Theme | Device | Strapi field | Admin path | File type / size | Status |
|---|---|---|---|---|---|---|
| Hero product-evolution visual | Light | Desktop (≥ 960) | hero.json → `visual.desktopLight` | … → Hero → visual → desktopLight | GIF/WebM/MP4, 580×520 (export 2× = 1160×1040), transparent or page-bg | **Have it** (per developer) |
| Hero product-evolution visual | Dark | Desktop (≥ 960) | hero.json → `visual.desktopDark` | … → Hero → visual → desktopDark | same | **Have it** |
| Stage icons ×7 | Both | All | capability-card → `image` | … → capabilityCard → item → image | SVG, white on transparent | Needs design |

**Fallback rule**: a missing theme uses the other theme's file; a missing size uses the nearest size (`cms/shared/hero-visual.ts`). With no visual at all, the box renders empty.
**Total files for the page: 2 visual + 7 icons = 9.**
**Fallback files to delete after deploy**: none — the site ships no placeholder images for this page.

## 4. Schema change register

| # | File (Strapi repo) | Change | Additive? | Optional? | Mirrored in `types/generated/components.d.ts` |
|---|---|---|---|---|---|
| 0 | (git) | ✔ **Done locally**: Strapi `feat/tms-98-ai-accelerated-modernization-revamp` merged into this branch — brings `hero-visuals.json`, hero `visual` + `proofStats`, pd-faq `ctaLabel`/`ctaLink`, approach-steps `link`, service-detail `PD-whyTechGrit` (also carries the homepage-revamp fields `delivery-engine`, `future-industry`, `newsletter`) | Yes | Yes | ✔ |
| 1 | `src/components/capability-card/capability-card.json` | `"shortLabel": { "type": "string" }` | Yes | Yes | to add |
| 2 | `src/components/capability-card/capability-card.json` | `"frameworks": { "type": "component", "component": "features.features", "repeatable": true }` | Yes | Yes | ✔ added |
| 3 | `src/components/page-reusable-sections/service-detail.json` | `"highlightTitle": { "type": "string" }` — gradient phrase of the Why statement (was hardcoded `from strategy to scale`); the same edit adds `tableLabel` + `comparisonRows` for Data & AI | Yes | Yes | ✔ added |

Never rename or remove a field (shared database). Other pages using capabilityCard are unaffected until they render the new fields. Rows 1–2 are shared with the Data & AI spec (row 1 is the same field).

## 5. How to verify the schema in the admin UI

1. In the Strapi repo on this branch (after §4 row 0): `npm run develop`; wait for "Server started".
2. **Content-Type Builder → Components → capability-card → capabilityCard**: `shortLabel` (Text) and `frameworks` (Component, repeatable, features) are listed.
3. **Content-Type Builder → Components → page-reusable-sections → Hero**: `visual` (Component, Hero Visuals) and `proofStats` (Component, repeatable, metrics); **PD-FAQ**: `ctaLabel`, `ctaLink`; **ServiceDetail → variant**: includes `PD-whyTechGrit`.
4. **Content Manager** (§2) → PD-ModernizationCapabilities → any capabilityCard: a **shortLabel** text input and a **frameworks** block with "Add an entry".
5. Missing field → Strapi is on the wrong branch or didn't restart. It never means "the field isn't needed".

API check: `curl -s "http://localhost:1337/api/pages/by-slug/software-product-engineering"` → look for `sections[0].proofStats` (`[]`), `sections[0].visual` (`null`), `sections[2].capabilityCard[0].shortLabel` (`null`), `.frameworks` (`[]`), `sections[7].ctaLabel` (`null`). Filled after §6.

## 6. Content entry sheet

| ☐ | Path (§3) | Enter |
|---|---|---|
| ☐ | Hero → secondaryBtnLabel / secondaryBtnLink | `See the lifecycle` / `#lifecycle` |
| ☐ | Hero → proofStats (3 items) | `7` · `Lifecycle stages, one team`; `5` · `AI-first frameworks behind every engagement`; `Human-led` · `AI-assisted, engineer-owned code` |
| ☐ | Hero → visual → desktopLight / desktopDark | the two product-evolution files |
| ☐ | PD-ModernizationCapabilities → capabilityCard → add item, drag to position 5 | categoryLabel `Quality Engineering`; title `Ship with confidence, not hope.`; subtitle `Ensure reliability, security, and performance through Shift-Left testing and continuous validation.`; features: `Shift-left testing`, `Test automation`, `Performance testing`, `Security testing`, `Continuous validation`; structureInfo label `Outcome`, description `Reliable, secure and performant releases validated at every step.` |
| ☐ | capabilityCard ×7 → shortLabel | `Discovery & strategy` · `CX strategy & design` · `Solution architecture` · `AI-assisted development` · `Quality engineering` · `Release & DevOps` · `Continuous enhancement` |
| ☐ | capabilityCard ×7 → frameworks (titles) | 1 `Discovery Sprint`, `AI IMPACT™` · 2 `AI IMPACT™`, `4D™` · 3 `PRISM™`, `4D™` · 4 `4D™`, `OrbitAI™` · 5 `4D™`, `OrbitAI™` · 6 `4D™`, `OrbitAI™` · 7 `OrbitAI™` |
| ☐ | capabilityCard ×7 → image | stage icons (Decision §9.3) |
| ☐ | ServiceDetail (lifecycle) → subtitle | `Every product engineering engagement draws on the same methodologies — so quality doesn't depend on which team you get.` |
| ☐ | ServiceDetail (lifecycle) → ctaLabel / ctaLink | `How OrbitAI™ connects them` / `#lifecycle` |
| ☐ | ServiceDetail (Why Choose TechGrit?) → 7th approachStep → subtitle | `One product-centric team that owns the outcome — not a vendor that hands off at each phase.` |
| ☐ | ServiceDetail (Why Choose TechGrit?) → variant | `PD-whyTechGrit` |
| ☐ | ServiceDetail (Why Choose TechGrit?) → highlightTitle | `from strategy to scale` (must appear in the 7th step's title) |
| ☐ | PD-FAQ → ctaLabel / ctaLink | `Talk to a product engineer` / `/contact-us/` |
| ☐ | PD-FAQ → questions | **Decision** §9.2 (product-engineering Q&A) |
| ☐ | CtaBanner → primaryCtaLink (first) | `/contact-us/` |
| ☐ | CtaBanner → secondaryCtaLabel / secondaryCtaLink | `See product case studies` / `/insights/case-studies/` |
| ☐ | CtaBanner → badgeLabel / title / subtitle / primaryCtaLabel | **Decision** §9.2 (product-engineering copy) |

Save → **Publish** after each block.

## 7. Verification log

| Check | Server | Result |
|---|---|---|
| New fields exist in the schema | local `http://localhost:1337` (this branch) | **not run** — schema not applied yet; Strapi branch lacks tms-98 |
| Schema files edited + types regenerated | Strapi repo, this branch | ✔ `npm run types:generate`: 0 errors / 0 warnings (2026-12-02) |
| Field keys appear in `/api/pages/by-slug/software-product-engineering` | local | **not run** — local Strapi's `.env` points at the shared dev DB (`techgrit_cms_dev` on RDS); starting it would sync the schema into that shared database, so it needs an explicit go-ahead |
| Website renders CMS value over the fallback | local site + `CMS_API_URL=http://localhost:1337` | not run |
| Website renders fallbacks when fields are absent | site against the deployed dev CMS (no new fields) | not run in this pass (dev server stopped for low memory) |
| Deployed dev CMS state (informational) | dev `http://3.89.49.171` | has none of: `visual`, `proofStats`, FAQ `ctaLabel`, `shortLabel`, `frameworks` (checked 2026-12-02) |

## 8. Website wiring

| Field | Strapi → view type | Mapper (`cms/api/what-we-do/software-product-engineering.ts`) | Component | Fallback | Remove fallback when |
|---|---|---|---|---|---|
| Hero `secondaryBtn*` | string → `secondaryCta*` | `toHeroSection` | `software-product-engineering-hero.tsx` | `HERO_SECONDARY` | content entered |
| Hero `proofStats` | metrics[] → `{value,label}[]` (blank items dropped) | `toHeroSection` | hero | `HERO_PROOF` | content entered |
| Hero `visual` | Hero Visuals → `HeroVisualSources` | `toHeroVisual` (`cms/shared/hero-visual.ts`) | hero → `HeroVisual` (band `desktop`) | none | — |
| Card `image` | media[] → `SectionImage` | `toCapabilitiesSection` | `software-product-engineering-explorer.tsx` | none | — |
| Card `shortLabel` | string → `shortLabel?` (trimmed) | same | explorer | `STAGE_SHORT_LABELS` | all 7 entered |
| Card `frameworks` | features[] → `string[]` | same | explorer | `STAGE_FRAMEWORKS` | all 7 entered |
| 7th card | capabilityCard | same | explorer (1:1 when 7 cards) | `QUALITY_STAGE` | card added |
| Lifecycle `subtitle`, `ctaLabel/ctaLink` | string → `lede`, `ctaLabel/ctaLink` | `toLifecycleSection` | `software-product-engineering-lifecycle.tsx` | `CHART_LEDE`, `CHART_LINK` | content entered |
| Why `highlightTitle` | string → `highlight?` | `toWhySection` | `software-product-engineering-why.tsx` | `WHY_HIGHLIGHT` | content entered |
| Why step 7 `subtitle` | text → tile `description` | `toWhySection` | `software-product-engineering-why.tsx` | `WHY_STATEMENT_FALLBACK` | content entered |
| `variant` `PD-whyTechGrit` | enum → `why` with `variant` | `toServiceDetailSection` | `page.tsx` picks it (else ≥ 6 steps) | — | — |
| FAQ `ctaLabel/ctaLink` | string | `toFaqSection` | `components/ui/ServiceFaq.tsx` | `FAQ_LINK` | content entered |
| CTA `secondaryCta*` | string (link-swap fix kept) | `toCtaSection` | `components/ui/ServiceCtaCard.tsx` | `CTA_SECONDARY` | content entered |

Verified in code: every field is read and trimmed in the mapper; components choose the fallback only when the mapped value is empty; `_data/fallbacks.ts` starts with "FALLBACKS ONLY". (Fallback *selection* happens in the components, not the mapper — acceptable, the CMS value always wins.)

## 9. Decisions needed

1. **Merge Strapi tms-98 into this Strapi branch?** Recommended: yes (same as the site branch). Without it, proof rail, visual, FAQ link and `PD-whyTechGrit` stay on fallbacks.
2. **Product-engineering FAQ and CTA copy** — the CMS still holds AI-Modernization copy. Who supplies it (Figma has it)? Until replaced the page shows the wrong FAQ/CTA text.
3. **Stage icons** — 7 SVGs needed (design uses Phosphor stand-ins: compass, paint brush, tree structure, code, test tube, rocket, arrows-clockwise). Who exports them?
4. *(optional)* Figma headline "Software products engineered for long-term success" and chart title "Five proven methods, working across the lifecycle" — update Strapi to match Figma?

## 10. Rollout order and risks

1. Merge Strapi tms-98 + apply §4 rows 1–2 → `npm run build` → deploy Strapi (dev).
2. Upload the 2 visual files and 7 icons.
3. Enter §6 text (CTA primary link before secondary).
4. Deploy the site; check the page on dev in light and dark at 375/768/1280/1440.
5. Delete each `_data/fallbacks.ts` entry once its content is live on dev **and** prod.

Risks: `shortLabel`/`frameworks` land on the shared capabilityCard (harmless, unused elsewhere); setting `PD-whyTechGrit` before the site deploy is safe (the old mapper ignores unknown variants → the old why grid disappears from the live dev page until the new site deploys — enter it together with the site deploy); a large part of this branch's diff is line-ending churn (30 files: 4,475/4,109 lines vs 1,015/649 ignoring EOL) — restore line endings before the PR.
