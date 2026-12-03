# CMS spec — Startups (v2 revamp, Phase 5)

## 0. Header

- **Page:** Startups · **Route:** `/what-we-do/startups/` · **Strapi slug:** `startups` (Page id 669)
- **Branches:** site `feat/tms-103-104-ai-strategy-roadmap-startup-revamp` · Strapi `feat/tms-103-104-ai-strategy-roadmap-startup-revamp` (HEAD `fd0fbab`, clean)
- **Status:** Schema: **committed** in Strapi `37fe6d3` (2 changes, §4. S1 is shared with AI Strategy & Roadmap and specified there; S3 is this page's own) ·
  Content: **not entered** · Website mapping: **done** (every field below is already read by the mapper; design copy shows while blank) plus the
  shared wiring fixes W1/D5 from `specs/v2-revamp/ai-strategy-roadmap/cms-spec.md` §8–9.
- **Deploy order:** Strapi schema → media → text → verify on dev → site cleanup PR. Additive only.
- **Prerequisite Strapi fields (on this branch, not on the running dev CMS):** `Hero → chips` (`37b5de9`), `PD-FAQ → ctaLabel/ctaLink` (`ff9b39b`).
- **Verification server:** local Strapi on this branch (§7). **Not run yet** (shared RDS database, see AI Strategy D2).

## 1. At a glance

| # | Section (as on the page) | Strapi block (admin display name) | New field? | Content to enter | Website reads it? |
|---|---|---|---|---|---|
| 1 | Hero + growth staircase | **Hero** | **Yes, `visualCaption`** (S3) | pill, headline, highlight, lede, primary label, secondary CTA, 5 staircase steps (+5 icons), caption | Yes |
| 2 | Challenge checklist | **PD-ModernizationChallenges** | **Yes, `ctaLabel` + `ctaLink`** (S1, shared) | eyebrow, H2, lede, delete stray chip, button label/URL | Yes |
| 3 | Stages ("We grow with you") | **PD-ModernizationCapabilities** (badge "We grow with you") | No | H2, lede, 3 card titles + ledes, 3 icons | Yes |
| 4 | Capabilities ("What we build for startups") | **PD-ModernizationCapabilities** (badge "What we build for startups") | No | none (already right) | Yes |
| 5 | Why TechGrit for startups | **ServiceDetail** (variant `PD-whyAI-assistedModernization`) | No | 6 titles/texts (2 changed) | Yes |
| 6 | Who we work with | **ServiceDetail** (variant `PD-IndustriesWeModernize`) | No | H2, clear subtitle | Yes |
| 7 | FAQ | **PD-FAQ** | No (prerequisite) | link label/URL | Yes |
| 8 | Closing CTA | **CtaBanner** | No | eyebrow, title, lede, primary label/link, secondary label/link | Yes |

**Totals:** 2 schema changes (S1 shared, S3 own; all optional) · 31 content items · 8 media files (icons only; this page has no GIF/video/image visual).

## 2. Where everything lives in Strapi admin (the map)

1. `http://localhost:1337/admin` (or dev admin) → **Content Manager** → **Collection Types** → **Page** → entry slug **`startups`** → **Sections**.
2. Blocks in order: `Hero` · `PD-ModernizationChallenges` · `PD-ModernizationCapabilities` (badgeLabel **"We grow with you"**) ·
   `PD-ModernizationCapabilities` (badgeLabel **"What we build for startups"**) · `ServiceDetail` (variant `PD-whyAI-assistedModernization`) ·
   `ServiceDetail` (variant `PD-IndustriesWeModernize`) · `PD-FAQ` · `CtaBanner`.
3. **Do not change the two PD-ModernizationCapabilities `badgeLabel`s.** The website tells the blocks apart by that exact text
   ("We grow with you" → stages; anything else → capabilities). Never change a ServiceDetail `variant` either.
4. Save, then **Publish**.

`… →` below = `Content Manager → Page → startups → Sections`.

## 3. Section-by-section detail

### 3.1 Hero + staircase — `page-reusable-sections.hero` (admin: **Hero**)

- **Today (Strapi):** title "Software Product Engineering Services for Startups", subtitle about AI solutions, primary "Contact Us" → `/contact-us/`,
  secondary **label empty** with link `/what-we-do/startup-resources/`, no pill, no chips, old `backgroundImage`. The site shows the design copy because `badgeLabel` is empty.
- **Design needs:** pill, headline with gradient part, lede, two CTAs, a 5-step growth staircase (code-built; text and icons from `chips`), a caption chip.

| Item on the page | Kind | Schema file → field | Admin path to find/verify it | Value to enter | Falls back to (website) |
|---|---|---|---|---|---|
| Pill (**the guard**) | Content only (field exists, empty) | `hero.json → badgeLabel` | `… → Hero → badgeLabel` | `For founders who move fast` | `HERO_BADGE` |
| Headline | Content only | `hero.json → title` | `… → Hero → title` | `Senior engineers for startups. From first idea to institutional scale.` | `HERO_HEADLINE` |
| Gradient part | Content only | `hero.json → highlightTitle` | `… → Hero → highlightTitle` | `From first idea to institutional scale` (exact substring of the title) | `HERO_HEADLINE` |
| Lede | Content only | `hero.json → subtitle` | `… → Hero → subtitle` | `Validate, build, launch and scale with AI-native product engineering — senior people from day one, delivery that protects your runway.` | `HERO_LEDE` |
| Primary label | Content only | `hero.json → primaryBtnLabel` | `… → Hero → primaryBtnLabel` | `Talk to a startup advisor` | `HERO_PRIMARY_LABEL` |
| Primary link | Already wired (no action) | `hero.json → primaryBtnLink` | — | keep `/contact-us/` (site adds `?source=startups`) | — |
| Secondary button | Content only | `hero.json → secondaryBtnLabel` / `secondaryBtnLink` | `… → Hero → secondaryBtnLabel`, `secondaryBtnLink` | `See how we grow with you` / `#stages` (replaces the label-less Startup Resources link, D5) | `HERO_SECONDARY` |
| Staircase steps ×5 | Content only (prerequisite field) | `hero.json → chips` (`features.features`) | `… → Hero → chips → Add an entry` ×5; per entry: `title`, `subtitle`, `description`, `ctaLink`, `icon` | see table below | `HERO_STEPS` (used only while **no** chip exists; no icons) |
| Caption chip | **New field (schema)** S3 | `hero.json → visualCaption` | `… → Hero → visualCaption` | `Demo-day & investor-ready build` | `HERO_CAPTION` |

Staircase entries (in order; `description` is a rich-text field, so type the stage name as one plain paragraph):

| # | title | subtitle | description (stage) | ctaLink | icon |
|---|---|---|---|---|---|
| 1 | `Discover` | `Validated vision` | `Idea` | `#cap-discover` | step icon 1 |
| 2 | `Build` | `MVP in users’ hands` | `Pre-seed` | `#cap-build` | step icon 2 |
| 3 | `Launch` | `AI-native product live` | `Seed` | `#cap-launch` | step icon 3 |
| 4 | `Scale` | `Team & platform scaled` | `Series A` | `#cap-scale` | step icon 4 |
| 5 | `Sustain` | `Healthy, monitored product` | `Series B` | `#cap-sustain` | step icon 5 |

The anchors are generated from the capability rows' `categoryLabel` verb ("01 · Discover" → `#cap-discover`). If someone renames a row's verb, update the matching `ctaLink`.
A chip without `ctaLink` links to `#capabilities`. **Enter all 5 chips before publishing.** As soon as one chip exists the design steps disappear,
and a chip without an icon shows no glyph.

**One save:** pill + title + highlight + lede + primary label (the guard flips them together).
**Before content is entered:** design copy, design steps (without icons) and the design caption.

### 3.2 Challenge checklist — `modernization-challenges` (admin: **PD-ModernizationChallenges**)

- **Today (Strapi):** `eyebrow` "Built for founders who move fast" (nearly repeats the hero pill), `extraTitle` empty (design H2 shows), `subtitle` is the
  leftover **CTO paragraph** ("Companies hire Chief Technology Officers…"), `blockers.name` "Challenges we solve for founders", 7 chips. The first chip is the stray
  " Trusted by 40+ Happy Clients.".
- **Design needs:** eyebrow, H2 "Tick the ones that sound like you.", short lede, 6 tickable cards, a result strip with a button.

| Item on the page | Kind | Schema file → field | Admin path to find/verify it | Value to enter | Falls back to (website) |
|---|---|---|---|---|---|
| Eyebrow | Content only | `modernization-challenges.json → eyebrow` | `… → PD-ModernizationChallenges → eyebrow` | `Challenges we solve for founders` (D4) | — (shows today's text) |
| H2 (**the guard**) | Content only (field exists, empty) | `modernization-challenges.json → extraTitle` | `… → PD-ModernizationChallenges → extraTitle` | `Tick the ones that sound like you.` | `CHECK_TITLE` |
| Lede | Content only (rewrite) | `modernization-challenges.json → subtitle` | `… → PD-ModernizationChallenges → subtitle` | `Most founders we meet are dealing with two or three of these at once. We’ve built for all six.` | `CHECK_LEDE` (only while `extraTitle` is empty) |
| Stray chip | Content only (delete) | `blockers → features` | `… → blockers → features → item 1 (" Trusted by 40+ Happy Clients.") → delete` | delete | **none**: renders as a 7th card, and the auto-demo ticks it (it ticks positions 1, 2 and 6) |
| Button label | **New field (schema)** S1 | `modernization-challenges.json → ctaLabel` | `… → PD-ModernizationChallenges → ctaLabel` | `Talk to a startup advisor` | `CHECK_CTA_LABEL` |
| Button URL | **New field (schema)** S1 | `modernization-challenges.json → ctaLink` | `… → PD-ModernizationChallenges → ctaLink` | `/contact-us/` (the site adds `?source=startups&challenges=…`) | hero `primaryBtnLink` |
| Card text | Already wired (no action) | `blockers → features → title` | — | the 6 remaining titles already match | — |

**Same save:** `extraTitle` **and** `subtitle`. Filling `extraTitle` makes the site read `subtitle`, so if the CTO paragraph is still there, it shows as the lede.
**Before content is entered:** wrong-ish eyebrow, the stray 7th card, design H2/lede/button.

### 3.3 Stages — `pd-modernization-capabilities`, badge "We grow with you" (admin: **PD-ModernizationCapabilities**)

- **Today (Strapi):** eyebrow "We grow with you", H2 "From first idea to institutional scale." (repeats the hero), `subtitle` empty, 3 cards whose
  `categoryLabel` (Pre-Seed & Seed / Series A / Series B) and bullets are right, but whose **titles and ledes are leftover CTO copy** ("Tech Strategy",
  " Software Architecture", "Team Management and Leadership" + long paragraphs). `image` empty.
- **Design needs:** H2 + lede, card titles "Prove it / Grow it / Scale it" with short ledes, an icon per card.

| Item on the page | Kind | Schema file → field | Admin path to find/verify it | Value to enter | Falls back to (website) |
|---|---|---|---|---|---|
| H2 | Content only (rewrite) | `pd-modernization-capabilities.json → title` | `… → PD-ModernizationCapabilities (We grow with you) → title` | `The right help for the round you’re in.` | `STAGES_TITLE` |
| Lede (**the guard**) | Content only (field exists, empty) | `→ subtitle` | `… → (We grow with you) → subtitle` | `Pick your stage — the engagement changes as your company does.` | `STAGES_LEDE` |
| Card 1 title / lede | Content only (rewrite) | `capability-card.json → title` / `subtitle` | `… → (We grow with you) → capabilityCard → item 1 → title`, `subtitle` | `Prove it` / `Turn an idea into something users and investors can touch.` | `STAGES_COPY[0]` |
| Card 2 title / lede | Content only | item 2 | `… → capabilityCard → item 2 → title`, `subtitle` | `Grow it` / `Re-engineer for scale and build the team that will own it.` | `STAGES_COPY[1]` |
| Card 3 title / lede | Content only | item 3 | `… → capabilityCard → item 3 → title`, `subtitle` | `Scale it` / `Ship more, across more platforms, with enterprise discipline.` | `STAGES_COPY[2]` |
| 3 stage icons | Media upload | `capability-card.json → image` (first file used) | `… → capabilityCard → item N → image` | 3 SVGs (§3.9) | none: the card shows without an icon |
| Eyebrow, stage pills, bullets | Already wired (no action) | `badgeLabel` (**don't edit**), `categoryLabel`, `features` | — | — | — |

**One save:** subtitle + title + all 3 card titles/ledes. Filling `subtitle` switches the H2 and every card's title/lede to the CMS together.
The last card is highlighted by position (a code rule, not content).

### 3.4 Capabilities — `pd-modernization-capabilities`, badge "What we build for startups"

**No action.** Header, 5 rows ("01 · Discover" … "05 · Sustain"), ledes and chips already match. The row verbs drive the staircase anchors (§3.1).

### 3.5 Why TechGrit for startups — `service-detail`, variant `PD-whyAI-assistedModernization` (admin: **ServiceDetail**)

- **Today:** header and 6 icons right. Titles/texts are the older wording. While the block has exactly 6 tiles, the site shows the design wording by position and ignores the CMS text (§8).

| Item | Kind | Field | Admin path | Value to enter | Falls back to |
|---|---|---|---|---|---|
| Tile 1 | Content only | `approachSteps → title` / `subtitle` | `… → ServiceDetail (PD-whyAI-assistedModernization) → approachSteps → item 1` | title unchanged / `No juniors on your core product — engineers who’ve built and scaled startup products.` | `REASONS[0]` |
| Tile 2 | Content only | same | item 2 | unchanged / `LLMs, agents and smart workflows integrated from day one.` | `REASONS[1]` |
| Tile 3 | Content only | same | item 3 | unchanged / `Fixed-scope MVPs, retainers or embedded pods that flex with your funding.` | `REASONS[2]` |
| Tile 4 | Content only | same | item 4 | `A track record of launches` (was "Track record of 40+ launches", D6) / `Products that raised rounds, acquired users and scaled — not MVPs that got shelved.` | `REASONS[3]` |
| Tile 5 | Content only | same | item 5 | unchanged / `Lean delivery that avoids rework. No over-engineering. No padded estimates.` | `REASONS[4]` |
| Tile 6 | Content only | same | item 6 | unchanged / `Introductions to advisors, design partners and investors where there’s a fit.` | `REASONS[5]` |

### 3.6 Who we work with — `service-detail`, variant `PD-IndustriesWeModernize` (admin: **ServiceDetail**)

- **Today:** `title` "Who we work with" equals the eyebrow, so the site substitutes the design H2. `subtitle` "Founders, venture teams, and builders at every stage." is not rendered. Cards and icons are right.

| Item | Kind | Field | Admin path | Value to enter | Falls back to |
|---|---|---|---|---|---|
| H2 | Content only (rewrite) | `service-detail.json → title` | `… → ServiceDetail (PD-IndustriesWeModernize) → title` | `From solo founders to corporate innovation labs` | `AUDIENCES_TITLE` (while title = eyebrow) |
| Subtitle | Content only (clear, optional) | `→ subtitle` | `… → subtitle` | clear (not rendered) | — |

### 3.7 FAQ — `pd-faq` (admin: **PD-FAQ**)

| Item | Kind | Field | Admin path | Value to enter | Falls back to |
|---|---|---|---|---|---|
| Link label | Content only (prerequisite field) | `pd-faq.json → ctaLabel` | `… → PD-FAQ → ctaLabel` | `Talk to a startup advisor` | `FAQ_LINK.label` |
| Link URL | Content only (prerequisite field) | `pd-faq.json → ctaLink` | `… → PD-FAQ → ctaLink` | `/contact-us/` | `FAQ_LINK.href` |

### 3.8 Closing CTA — `cta-banner` (admin: **CtaBanner**)

- **Today:** generic site-wide banner, primary "Talk to a Startup Advisor" with `primaryCtaLink` **empty** (real link mis-filed in `secondaryCtaLink`). The design copy shows while the title is the generic one.

| Item | Kind | Field | Admin path | Value to enter | Falls back to |
|---|---|---|---|---|---|
| Eyebrow | Content only | `badgeLabel` | `… → CtaBanner → badgeLabel` | `Built for founders` | `CTA_COPY.eyebrow` |
| Title (**the guard**) | Content only | `title` | `… → CtaBanner → title` | `Have an idea, a deadline or a demo day? Let’s build.` | `CTA_COPY.title` |
| Highlight | Content only (clear) | `highlightTitle` | `… → CtaBanner → highlightTitle` | clear | — |
| Lede | Content only | `subtitle` | `… → CtaBanner → subtitle` | `Tell us where you are — idea, MVP or post-PMF — and we’ll show you the fastest responsible path to the next milestone, with senior engineers from day one.` | `CTA_COPY.description` |
| Primary label | Content only | `primaryCtaLabel` | `… → CtaBanner → primaryCtaLabel` | `Talk to a startup advisor` | `CTA_PRIMARY_LABEL` |
| Primary link | Content only (fix) | `primaryCtaLink` | `… → CtaBanner → primaryCtaLink` | `/contact-us/` | mis-filed `secondaryCtaLink` |
| Secondary | Content only | `secondaryCtaLabel` / `secondaryCtaLink` | `… → CtaBanner → secondaryCtaLabel`, `secondaryCtaLink` | `See startup case studies` / `/insights/case-studies/` (overwrite the mis-filed `/contact-us/`) | `CTA_SECONDARY` |

### 3.9 Media matrix — light and dark, every device (required)

This page has **no GIF/video/image visual**. The staircase is built in code. Only content icons, which render at every width and use one file for
both themes (the `.tg-cms-icon` CSS filter recolours them). Static derivation; the Playwright walk was not run (§7).

| Slot | 375 | 768 | 1280 | 1440 | Band | Files needed |
|---|---|---|---|---|---|---|
| Staircase step icons ×5 | visible | visible | visible | visible | n/a | **5** |
| Stage card icons ×3 | visible | visible | visible | visible | n/a | **3** |

| Asset | Theme | Device | Strapi field | Admin path | File type | Status |
|---|---|---|---|---|---|---|
| Step icons 1–5 | both (one file) | all | `hero.json → chips → item → icon` | §3.1 | SVG, single colour | **ask (D3)**; no placeholder in the code |
| Stage icons 1–3 | both | all | `capability-card.json → image` | §3.3 | SVG, single colour | **ask (D3)**; no placeholder in the code |

**Total files for the page: 8** (5 step icons + 3 stage icons).

**Fallback files to delete after deploy:** none. The page has no placeholder media; icons render only when the CMS has them.

## 4. Schema change register (committed: Strapi `37fe6d3`)

| # | File (Strapi repo) | Change (exact attribute JSON) | Additive? | Optional? | Mirror in `types/generated/components.d.ts` |
|---|---|---|---|---|---|
| S1 | `src/components/page-reusable-sections/modernization-challenges.json` | `"ctaLabel": { "type": "string" }, "ctaLink": { "type": "string" }`. **Same change as AI Strategy S1; apply once** | Yes | Yes | `ctaLabel: Schema.Attribute.String; ctaLink: Schema.Attribute.String;` |
| S3 | `src/components/page-reusable-sections/hero.json` | add `"visualCaption": { "type": "string" }` | Yes | Yes | `PageReusableSectionsHero.attributes`: `visualCaption: Schema.Attribute.String;` |

`hero` is used by every page. The new key comes back `null` elsewhere, and only this page reads it. Nothing renamed or removed.

## 5. How to verify the schema in the admin UI

1. Local Strapi on this branch (`npm run develop`, "Server started"). See AI Strategy D2 for the database.
2. **S1:** Content-Type Builder → Components → page-reusable-sections → **PD-ModernizationChallenges** → `ctaLabel`, `ctaLink` (Text). Content Manager → `… → PD-ModernizationChallenges` → two single-line inputs.
3. **S3:** Content-Type Builder → Components → page-reusable-sections → **Hero** → `visualCaption` (Text). Content Manager → `… → Hero` → single-line input "visualCaption".
4. **Prerequisite:** Content Manager → `… → Hero → chips` shows an "Add an entry" button (repeatable `features`).
5. Missing field: wrong branch or not restarted.
6. API: `curl -s "http://localhost:1337/api/pages/by-slug/startups"` → `sections[0].visualCaption` (`null` before content), `sections[0].chips` (`[]` before content),
   `modernization-challenges` section `ctaLabel`/`ctaLink`, `pd-faq` `ctaLabel`/`ctaLink`.

## 6. Content entry sheet

| ☐ | Path (`Content Manager → Page → startups → Sections → …`) | Value |
|---|---|---|
| ☐ | Hero → badgeLabel · title · highlightTitle · subtitle · primaryBtnLabel (**one save**) | §3.1 |
| ☐ | Hero → secondaryBtnLabel / secondaryBtnLink | `See how we grow with you` / `#stages` (D5) |
| ☐ | Hero → chips ×5 (title, subtitle, description, ctaLink, icon; **all five before publishing**) | §3.1 staircase table |
| ☐ | Hero → visualCaption (after S3 deploy) | `Demo-day & investor-ready build` |
| ☐ | PD-ModernizationChallenges → eyebrow | `Challenges we solve for founders` (D4) |
| ☐ | PD-ModernizationChallenges → extraTitle + subtitle (**one save**) | `Tick the ones that sound like you.` / `Most founders we meet are dealing with two or three of these at once. We’ve built for all six.` |
| ☐ | PD-ModernizationChallenges → blockers → features → item 1 | **delete** " Trusted by 40+ Happy Clients." |
| ☐ | PD-ModernizationChallenges → ctaLabel / ctaLink (after S1 deploy) | `Talk to a startup advisor` / `/contact-us/` |
| ☐ | PD-ModernizationCapabilities (We grow with you) → title, subtitle, capabilityCard 1–3 title/subtitle (**one save**) | §3.3 |
| ☐ | PD-ModernizationCapabilities (We grow with you) → capabilityCard 1–3 → image | 3 stage icons |
| ☐ | ServiceDetail (PD-whyAI-assistedModernization) → approachSteps 1–6 → subtitle; item 4 → title | §3.5 |
| ☐ | ServiceDetail (PD-IndustriesWeModernize) → title; clear subtitle | `From solo founders to corporate innovation labs` |
| ☐ | PD-FAQ → ctaLabel / ctaLink | `Talk to a startup advisor` / `/contact-us/` |
| ☐ | CtaBanner → badgeLabel · title · subtitle · primaryCtaLabel (**one save**); clear highlightTitle | §3.8 |
| ☐ | CtaBanner → primaryCtaLink; secondaryCtaLabel / secondaryCtaLink | `/contact-us/`; `See startup case studies` / `/insights/case-studies/` |
| ☐ | **Publish** | — |

## 7. Verification log — which Strapi, what was checked

| Check | Server | Result |
|---|---|---|
| S1/S3 present in the schema files | Strapi repo, commit `37fe6d3` | ✔ `modernization-challenges.json` has `ctaLabel`/`ctaLink`; `hero.json` has `visualCaption`; mirrored in `components.d.ts` |
| Prerequisite fields in the schema files | same | ✔ `hero.json → chips`; `pd-faq.json → ctaLabel/ctaLink`; `capability-card.json → image` |
| New field exists in the running schema | **local** `http://localhost:1337` | **not run**: local DB is the shared RDS dev DB (AI Strategy D1/D2) |
| Field key in `/api/pages/by-slug/startups` | **local** | not run |
| Site renders CMS over fallback | local site + local CMS | not run |
| Site renders fallback when empty | site build | ✔ statically (every read is `cms || fallback`; tsc/lint/build green); no browser run |
| Deployed dev CMS (informational) | dev `http://3.89.49.171`, read 2026-12-03 | Page 669 exists. Response has **no** `Hero.chips`, **no** `PD-FAQ.ctaLabel/ctaLink`; has `capabilityCard.note/image`. TMS-96…101-102 Strapi work not deployed there yet. |

## 8. Website wiring (what the code does with each field)

Mapper `cms/api/what-we-do/startups.ts`, types `cms/types/startups-types.ts`, fallbacks `app/what-we-do/startups/_data/fallbacks.ts`.

| Field | Strapi type → view type | Mapper | Component | Fallback constant | Remove fallback when |
|---|---|---|---|---|---|
| Hero `badgeLabel` (guard) + `title`/`highlightTitle`/`subtitle`/`primaryBtnLabel` | → `HeroSection` | `toHeroSection` | `startups-hero.tsx` | `HERO_BADGE`, `HERO_HEADLINE`, `HERO_LEDE`, `HERO_PRIMARY_LABEL` | content live |
| Hero `secondaryBtn*` | → `secondaryCta*` | `toHeroSection` | hero | `HERO_SECONDARY` | content live |
| Hero `chips` | `features[]` → `HeroStep[]` (`description` rich text → plain text; empty titles dropped) | `toHeroSteps` | hero staircase | `HERO_STEPS` (only while no chips) | 5 chips live |
| Hero `visualCaption` (S3) | string → `visualCaption` | `toHeroSection` (already reads it) | hero | `HERO_CAPTION` | S3 + content live |
| Challenges `eyebrow` | → `eyebrow` (`?? title`) | `toIntroSection` | `startups-checklist.tsx` | block `title` (D5 in AI Strategy spec) | — |
| Challenges `extraTitle` (guard) + `subtitle` | → `title`, `description` | `toIntroSection` | checklist | `CHECK_TITLE`, `CHECK_LEDE` | content live |
| Challenges `ctaLabel`/`ctaLink` (S1) | → `ctaLabel`/`ctaLink` | `toIntroSection` (already reads them) | checklist result strip | `CHECK_CTA_LABEL`, hero link | S1 + content live |
| Stages `subtitle` (guard) + `title` + card `title`/`subtitle` | → `GrowthJourneySection` | `toGrowthJourneySection` | `startups-growth-journey.tsx` | `STAGES_TITLE`, `STAGES_LEDE`, `STAGES_COPY` | content live |
| Stage card `image` | media[] → `icon` | `toGrowthJourneySection` | stages | none (icon hidden while empty) | — |
| Reasons `title`/`subtitle` | → tiles | `toWhySection` | `startups-why.tsx` | `REASONS` (**position rule: overrides the CMS at exactly 6 tiles**) | texts rewritten. **Delete the rule then** |
| Audiences `title` | → `title` | `toWhoWeHelpSection` | `startups-who-we-help.tsx` | `AUDIENCES_TITLE` (while title = eyebrow) | content live |
| PD-FAQ `ctaLabel`/`ctaLink` | → link | `toFaqSection` | `ServiceFaq` (`variant="band"`) | `FAQ_LINK` | content live |
| CtaBanner (guard `title`) + fields | → `FinalCtaSection` | `toCtaSection` | `startups-closing-cta.tsx` | `CTA_GENERIC_TITLE`, `CTA_COPY`, `CTA_PRIMARY_LABEL`, `CTA_SECONDARY` | content live |

The shared W1 fix (closing-CTA secondary when both links match) doesn't affect this page's values, because the two links differ. It is still applied to
`toCtaSection` here for consistency. The D5 eyebrow fallback (`eyebrow → blockers.name → title`) applies here too.

## 9. Decisions needed

1. **D1/D2:** schema resolved (Strapi `37fe6d3`); where to verify is still open. Shared with AI Strategy, see `../ai-strategy-roadmap/cms-spec.md` §9.
2. **D3. Icons on hand?** 5 step icons + 3 stage icons: who supplies them? (Placeholders were removed; until uploaded, those slots show no icon.)
3. **D4 (spec Q2). Checklist eyebrow.** Today it reads "Built for founders who move fast", nearly the hero pill. Recommendation: `Challenges we solve for founders`.
4. **D5. Startup Resources link.** The hero's only link to `/what-we-do/startup-resources/` is replaced by "See how we grow with you" → `#stages`, matching the design.
   Recommendation: accept, as long as the nav/footer still links Startup Resources. Alternatively, keep it as the secondary CTA (label "Startup resources") and lose the design's in-page link.
5. **D6. Softened claim.** "Track record of 40+ launches" → "A track record of launches" (design). Recommendation: follow the design unless product
   confirms the 40+ number.
6. **D7 (spec Q3). Checklist copy.** Ship the design H2/lede/button copy above. Recommendation: yes.

## 10. Rollout order and risks

1. Same Strapi PR as AI Strategy (S1 + S3, + prerequisites if earlier revamp PRs haven't merged) → dev.
2. Upload 8 icons. 3. Enter text per §6, guards one save each. 4. Verify on dev. 5. Site cleanup PR (fallback files, `fallbacks.ts` entries, `REASONS` rule, guards).

Risks:
- **Renaming a PD-ModernizationCapabilities `badgeLabel`** silently turns the stages block into a second capabilities list.
- **Partial chips.** One chip entered hides all five design steps. Enter all five before publishing.
- **`extraTitle` without `subtitle`.** Surfaces the CTO paragraph as the checklist lede.
- **Stray chip.** Until deleted, the checklist has 7 cards, and the auto-demo ticks the stray one.
- **Uploads.** These need the dev admin; the local `.env` has placeholder storage settings.
