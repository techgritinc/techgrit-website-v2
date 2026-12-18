# CMS plan — What We Do · AI-Accelerated Modernization (v2)

Page entry: Content Manager → Collection Types → **Page** → slug `ai-accelerated-modernization` → **Sections**.
Website UI is done and ships with hardcoded fallbacks (`app/what-we-do/ai-modernization/_data/fallbacks.ts`).
Every item below removes one fallback or fills one empty visual. **Strapi repo:** `techgrit-website-cms-v2`.

Legend — **Schema** = new field (code change in Strapi) · **Content** = field exists, just empty · **Code** = website change after the CMS is ready.

## At a glance

| # | Section | New section? | Schema change | Content to enter | Website code after |
|---|---|---|---|---|---|
| 1 | Hero | No | **1 new** (proof stats) | visual files, secondary CTA, 3 proof items | map `proofStats`; drop 2 fallbacks |
| 2 | Challenge → Approach | No | none | 3 titles/eyebrows | read titles from blocks |
| 3 | Services explorer | No | none | 6 notes, 6 icons | none (already mapped) |
| 4 | Lifecycle | No | none | none | none |
| 5 | Strategies | No | none | optional lede rewrite | none |
| 6 | Why AI-assisted (bento) | No | none | scan GIF | none (dark file = small code add) |
| 7 | Industries | No | **1 optional** (row link) | lede, optional links | map `link` |
| 8 | "Why TechGrit?" | **Removed as a section** | **1 optional** (variant) | optional chips | read chips from fields |
| 9 | FAQ | No | **1 new** (link) | link label + URL | map `ctaLabel/ctaLink` |
| 10 | Closing CTA | No | none | secondary link | drop fallback |

No new section types or new components are needed: every section reuses an existing component. Total schema changes: **2 required, 2 optional**; all additive.

## 1 · Hero — `page-reusable-sections.hero` (admin label: **Hero**)

| Item | Kind | What to do |
|---|---|---|
| Pill, headline, gradient part, lede, primary button | — | Already wired (`badgeLabel`, `title`, `highlightTitle`, `subtitle`, `primaryBtn*`). |
| **Proof stats** (3 items under the buttons) | **Schema** | Add `proofStats` to `src/components/page-reusable-sections/hero.json`: component `metrics.metrics`, repeatable (`value` + `label`; already exists, reuse). Admin: Hero → **proofStats**. |
| Enter the 3 items | Content | `PRISM™` / AI-assisted modernization framework · `6` / Modernization strategies, one engine · `AWS · Azure · GCP` / Cloud platforms we migrate to. |
| Secondary button | Content | `secondaryBtnLabel` = "See how it works", `secondaryBtnLink` = `#services`. |
| **"Before → After · Cloud-native" visual** (GIF/video) | Content | Hero → **visual** → `desktopLight` / `desktopDark` (only the desktop files are used, shown from 960px). |
| Hero background image | — | No longer shown (leave as is). |

**Blocker:** the `visual` group exists in the Strapi repo (commit `eff8331`) but is **not on the deployed dev CMS yet**. Deploy it first.
**Code after:** map `proofStats` into the hero (replaces `HERO_PROOF`); drop `HERO_SECONDARY` once filled.

## 2 · Challenge → Approach — `modernization-challenges` (×2)

No schema change. The component already has `eyebrow`, `title`, `extraTitle`, `subtitle`, `blockers`.

| Block | Set |
|---|---|
| 1st | `eyebrow` = "Modernization Is More Than Migration"; `title` = "The legacy reality" |
| 2nd | `title` = "The TechGrit approach" |

Today the section header eyebrow comes from `title` (the `eyebrow` field is empty). Once block 1's `eyebrow` is filled, the code must read the column titles from each block's `title`.
**Code after:** small mapper change; remove `CHALLENGE_COLUMN_TITLES`. **Order matters** — enter content and ship the code together, otherwise the header eyebrow changes before the column titles do.

## 3 · Services explorer — `pd-modernization-capabilities` → `capability-card` ×6

No schema change; `note` and `image` already exist on the card.

| Item | Kind | What to do |
|---|---|---|
| Insight callout (6) | Content | `note` on each card (today the page shows one generic PRISM™ sentence for all six). |
| Icon on the gradient circle (6) | Content | `image` on each card (SVG/PNG; rendered in solid ink on the circle, so the colour of the file doesn't matter). Until entered, the circles are empty. |

**Code after:** none (both fields are already mapped).

## 4 · Lifecycle — `service-detail`, variant `PD-modernizationLifecycle`

Nothing to add. Step numbers, titles, descriptions are wired. The "AI-assisted" tag is derived from the description text (steps mentioning "AI"), so it is not editable content.

## 5 · Strategies — `service-detail`, variant `PD-strategiesWeSupport`

Nothing required. The lede already comes from `subtitle` (current CMS text shows). Optional: replace it with the design copy "From a lift-and-shift to a full rebuild, each path trades speed for depth of change. Our assessment tells you which one each application actually needs." Axis labels and "Or step off the path" are fixed diagram labels (stay in code).

## 6 · Why AI-assisted — `service-detail`, variant `PD-whyAI-assistedModernization` (the one with steps)

| Item | Kind | What to do |
|---|---|---|
| **Codebase-scan visual** (GitHub-activity style GIF, first tile) | **Schema (done)** + Media upload | New optional `visual` on `service-detail.json` reusing the existing `Hero Visuals` group: **6 files** — `mobileLight`, `mobileDark`, `tabletLight`, `tabletDark`, `desktopLight`, `desktopDark`. Admin: Page → slug → Sections → **ServiceDetail** (variant `PD-whyAI-assistedModernization`, the one with steps) → **visual**. Images or video. |
| Old single `image` field | — | Stays as a fallback: used only when `visual` is empty. |
| Tile icons (5), titles, text | — | Already populated and wired. |

Light/dark and device: every cell is supplied by the team (light + dark, mobile + tablet + desktop). The site picks the file by theme and by viewport width (phone <480, desktop 480–819, tablet 820–1139, desktop ≥1140); an empty cell falls back to the other theme of the same size, then the nearest size.

## 7 · Industries — `service-detail`, variant `PD-IndustriesWeModernize`

| Item | Kind | What to do |
|---|---|---|
| Lede under the heading | Content | `subtitle` = "We modernize where regulation, uptime and interoperability are non-negotiable." (empty today; mapped in code). |
| **Clickable rows** *(decision)* | Schema (optional) | Add `link` (string) to `src/components/approach-steps/approach-steps.json`. This component is shared by many pages, so it is additive and unused elsewhere. Then set HealthTech → `/industries/healthcare`, FinTech → `/industries/fintech`, Construction Technology → `/industries/construction`. **Alternative:** ship rows non-clickable (current behaviour, hover look is kept). |

**Code after:** drop `INDUSTRIES_LEDE`; map `link` → `href` if the field is added.

## 8 · "Why TechGrit?" — `service-detail`, variant `PD-whyAI-assistedModernization` (no steps)

Removed as a standalone section; its text now feeds the closing CTA chips.

| Option | Work | Trade-off |
|---|---|---|
| **A (recommended) — CMS fields** | Schema: add `PD-whyTechGrit` to the `variant` enum in `service-detail.json`. Content: set that variant on the block; `serviceLabel` = "Delivered by senior engineers across"; `approachSteps` titles = the 5 chips; `extraTitle` = "AI-first: faster, smarter, aligned to your business objectives." | Editable, robust. Needs 1 enum value. |
| B — keep as is | None. Code keeps parsing the paragraph ("…expertise in X, Y, Z…") and falls back to the default 5 chips. | Rewording the paragraph silently breaks the chips. |

**Code after (A):** read label/chips/note from those fields; drop `CTA_CHIPS_LABEL`, `CTA_DEFAULT_CHIPS`, `CTA_NOTE`.

## 9 · FAQ — `page-reusable-sections.pd-faq`

| Item | Kind | What to do |
|---|---|---|
| **Link under the heading** | **Schema** | Add `ctaLabel` (string) and `ctaLink` (string) to `src/components/page-reusable-sections/pd-faq.json`. |
| Enter | Content | `ctaLabel` = "Still deciding? Talk to an architect", `ctaLink` = `/contact-us`. |
| Eyebrow, heading, 4 questions | — | Already wired (`title`, `subtitle`, `questions`). |

**Code after:** map `ctaLabel/ctaLink`; drop `FAQ_LINK`. Note `pd-faq` is shared by other What We Do pages — the new fields are optional, and those pages are unaffected until they render the link.

## 10 · Closing CTA — `page-reusable-sections.cta-banner`

No schema change. Set `secondaryCtaLabel` = "Talk to Us", `secondaryCtaLink` = `/contact-us`. Optionally trim the `subtitle` so it no longer repeats the headline as its first sentence (the code strips the repeat today). Note the mapper currently treats a mis-filed primary/secondary link specially; once `secondaryCta*` is filled and the primary link is a real value, the quirk handling can be revisited.
**Code after:** drop `CTA_SECONDARY`.

## What is reused vs new

| Reused as-is | Extended | New |
|---|---|---|
| `hero`, `modernization-challenges`, `pd-modernization-capabilities` (+ `capability-card` note/image), `service-detail` ×5, `pd-faq`, `cta-banner`, `metrics.metrics`, `hero-visuals` | `hero` (+`proofStats`), `pd-faq` (+`ctaLabel/ctaLink`), optional `approach-steps` (+`link`), optional `service-detail.variant` (+`PD-whyTechGrit`) | **None** — no new components or section types |

## Order of work

1. **Strapi:** deploy the pending `hero.visual` group together with the new fields (§1, §9, and §7/§8 if approved). Additive only, never rename or remove fields on the shared database. Check field names against the running CMS API (case-sensitive; an unknown populate key answers 400).
2. **Content entry** (§1–§10 tables), starting with media (hero visual, scan GIF, 6 icons).
3. **Website code** (small, one PR): map the new fields, then delete the matching entries from `fallbacks.ts` until the file is empty and removed.
   **Placeholder media:** until the CMS files are uploaded, the page shows design screenshots (hero visual, scan visual in 6 variants) and the design's 6 service icons from `public/fallbacks/ai-modernization/`, via `HERO_VISUAL_FALLBACK`, `SCAN_VISUAL_FALLBACK` and `SERVICE_ICON_FALLBACKS` in `fallbacks.ts`. After the files are uploaded and deployed: delete those three exports, the `?? …FALLBACK` uses in the hero / why / capabilities components, and the whole `public/fallbacks/ai-modernization/` folder.
4. Verify against the design at 375 / 768 / 1280 / 1440, light and dark.

Deploy order for the PR: **Strapi schema before the site.** The website keeps working at every step because each fallback is only replaced once its CMS value exists.

## Decisions needed

1. Industry rows clickable? (§7)
2. "Why TechGrit?" chips from CMS fields or keep parsing? (§8)
3. ~~Does the scan GIF need a dark-theme file?~~ **Decided:** yes — light + dark for mobile, tablet and desktop (6 files, §6). Hero visual: desktop light + dark only (§1).
4. Who supplies the hero GIF/video, scan GIF and the 6 service icons, and in which format?
