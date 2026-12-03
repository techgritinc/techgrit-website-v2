# CMS spec — AI Strategy & Roadmap / CTO-as-a-Service (v2 revamp, Phase 5)

## 0. Header

- **Page:** AI Strategy & Roadmap (CTO-as-a-Service) · **Route:** `/what-we-do/ai-strategy-roadmap/` · **Strapi slug:** `ai-strategy-roadmap` (Page id 668)
- **Branches:** site `feat/tms-103-104-ai-strategy-roadmap-startup-revamp` · Strapi `feat/tms-103-104-ai-strategy-roadmap-startup-revamp`
  (Strapi working tree clean, HEAD `fd0fbab`, which already merges the TMS-98 / 99-100 / 101-102 Strapi branches).
- **Status:** Schema: **proposed, not applied** (3 additive fields in 2 files, §4; one of them, `ctaLabel`/`ctaLink` on
  PD-ModernizationChallenges, is shared with the Startups page and owned by this spec) · Content: **not entered** ·
  Website mapping: **done** (the mapper already reads every field below; everything falls back to `_data/fallbacks.ts` while
  blank) plus **one proposed wiring fix** (§8, W1).
- **Deploy order:** Strapi schema → media uploads → text content → verify on dev → site cleanup PR (remove fallbacks). Additive only.
- **Prerequisite Strapi fields (on this Strapi branch, not yet on the running dev CMS):** `Hero → visual` (`eff8331`),
  `Hero → proofStats` and `PD-FAQ → ctaLabel/ctaLink` (`ff9b39b`). The dev CMS response for this page has none of these
  keys today, so B4/B5/B11 below can only be entered after this branch's Strapi deploy (or whichever earlier revamp PR ships them).
- **Verification server:** local Strapi on this branch (§7). **Not run yet**. Its `.env` points at the shared `techgrit_cms_dev`
  database on RDS, so starting it with the new fields alters the tables the dev CMS uses (Decision D2).

## 1. At a glance

| # | Section (as on the page) | Strapi block (admin display name) | New field? | Content to enter | Website reads it? |
|---|---|---|---|---|---|
| 1 | Hero | **Hero** | No (uses `visual`, `proofStats` from prerequisite commits) | pill, headline, highlight, lede, primary label, secondary CTA, 3 proof items, 4 visual files | Yes |
| 2 | Triggers ("Leaders usually call us when…") | **PD-ModernizationChallenges** | **Yes, `ctaLabel` + `ctaLink`** (S1) | eyebrow, H2, delete stray chip, 5 icons, link label/URL | Yes |
| 3 | Four pillars | **PD-ModernizationCapabilities** | No | 4 notes, 4 icons, fix " Software Architecture" | Yes |
| 4 | Engagement flow (chevrons) | **ServiceDetail** (variant `PD-modernizationLifecycle`) | **Yes, `tag`** on approachSteps (S2) | "2 weeks" on step 1 | Yes |
| 5 | Why leaders choose TechGrit | **ServiceDetail** (variant `PD-whyAI-assistedModernization`) | No | 6 rewritten texts | Yes |
| 6 | Who we advise | **ServiceDetail** (variant `PD-IndustriesWeModernize`) | No | optional: Scale-ups icon | Yes |
| 7 | FAQ | **PD-FAQ** | No (prerequisite commit) | link label/URL | Yes |
| 8 | Closing CTA | **CtaBanner** | No | eyebrow, title, lede, primary label/link, secondary label/link | Yes (W1 needed for the secondary) |

**Totals:** 3 schema fields (S1 is two fields; all optional) · 30 content items · 13 media files (4 hero visual files + 9 icons;
+1 optional icon).

## 2. Where everything lives in Strapi admin (the map)

1. Open `http://localhost:1337/admin` (or the dev admin once deployed) → **Content Manager** → **Collection Types** → **Page**.
2. Open the entry whose **slug** is `ai-strategy-roadmap`.
3. Scroll to **Sections** (dynamic zone). Blocks in order:
   `Hero` · `PD-ModernizationChallenges` · `PD-ModernizationCapabilities` · `ServiceDetail` (title "Diagnose. Roadmap. Execute. Measure. Coach.") ·
   `ServiceDetail` (title "The CTO you can afford, and the outcomes you couldn't before.") · `ServiceDetail` (title "Founders. Boards. Scaling technology orgs.") ·
   `PD-FAQ` · `CtaBanner`.
   The three **ServiceDetail** blocks are told apart by their **variant** dropdown (`PD-modernizationLifecycle` / `PD-whyAI-assistedModernization` /
   `PD-IndustriesWeModernize`). The website picks the section by variant, so never change a variant.
4. Every change: **Save**, then **Publish** (the site reads published content only).

Below, `… →` stands for `Content Manager → Page → ai-strategy-roadmap → Sections`.

## 3. Section-by-section detail

### 3.1 Hero — `page-reusable-sections.hero` (admin: **Hero**)

- **Today (Strapi):** title "Get Leadership Guidance to Implement a Technical Roadmap to Reach your Business Goals", highlight "Business Goals",
  two-line subtitle, primary "Talk to an expert" → `/contact-us/`, no pill, no secondary, an old `backgroundImage` webp the v2 hero no longer shows.
  The site shows the design copy because `badgeLabel` is empty.
- **Design needs:** pill, one-sentence headline with "funded roadmap" in the gradient, lede, two CTAs, three proof items, the roadmap card visual.

| Item on the page | Kind | Schema file → field | Admin path to find/verify it | Value to enter | Falls back to (website) |
|---|---|---|---|---|---|
| Pill (**the guard**) | Content only (field exists, empty) | `hero.json → badgeLabel` | `… → Hero → badgeLabel` | `CTO-as-a-Service · AI strategy & roadmap` | `HERO_BADGE` |
| Headline | Content only | `hero.json → title` | `… → Hero → title` | `Executive technology leadership that turns business goals into a funded roadmap.` | `HERO_HEADLINE` |
| Gradient part | Content only | `hero.json → highlightTitle` | `… → Hero → highlightTitle` | `funded roadmap` (must be an exact substring of the title) | `HERO_HEADLINE.highlight` |
| Lede | Content only | `hero.json → subtitle` | `… → Hero → subtitle` | `Experienced tech executives who lead your software and AI initiatives — strategy, architecture, team and quality — backed by a delivery organization that can execute the plan.` | `HERO_LEDE` |
| Primary button label | Content only | `hero.json → primaryBtnLabel` | `… → Hero → primaryBtnLabel` | `Book a strategy session` | `HERO_PRIMARY_LABEL` |
| Primary button link | Already wired (no action) | `hero.json → primaryBtnLink` | `… → Hero → primaryBtnLink` | keep `/contact-us/` (the site appends `?source=cto-as-a-service`) | — |
| Secondary button | Content only (fields exist, empty) | `hero.json → secondaryBtnLabel` / `secondaryBtnLink` | `… → Hero → secondaryBtnLabel`, `secondaryBtnLink` | `How an engagement works` / `#engagement` | `HERO_SECONDARY` |
| Proof rail (3 items) | Content only (prerequisite field) | `hero.json → proofStats` (`metrics.metrics`: `value`, `label`) | `… → Hero → proofStats → Add an entry` ×3 | 1 `4–20 hrs` / `per week, fractional` · 2 `2 weeks` / `diagnose deep dive` · 3 `Board-ready` / `funded, sequenced plan` | `HERO_PROOF` (an item missing either value or label is skipped) |
| Roadmap card | Media upload (prerequisite field) | `hero.json → visual` (`hero-visuals`) | `… → Hero → visual → mobileLight / mobileDark / desktopLight / desktopDark` | see §3.9 | `HERO_VISUAL_FALLBACK` (screenshots) |
| Old photo | Already wired (no action) | `hero.json → backgroundImage` | — | leave as is; not rendered by v2 | — |

**Important:** the hero switches all of its text to the CMS together as soon as `badgeLabel` is filled. Enter pill, title, highlight, lede and primary
label in one save. Otherwise the old CMS headline shows next to the new pill.
**Where it appears:** top of the page. **Before content is entered:** the design copy and the screenshot visual (identical to the design).

### 3.2 Triggers — `page-reusable-sections.modernization-challenges` (admin: **PD-ModernizationChallenges**)

- **Today (Strapi):** `eyebrow` empty, so **the live eyebrow reads the block title "Achieve your Business Goals with our CTO Services"**.
  `extraTitle` is empty (the design H2 shows). `blockers.name` is "When teams need us". There are 6 chips, and the first is a leftover
  " Trusted by 40+ Happy Clients." with a home-security icon. The other 5 chips have no icons. The long `subtitle` paragraph is not rendered.
- **Design needs:** eyebrow "When teams need us", H2, 5 trigger bubbles with icons, and a text link "Sound like you? Book a strategy session".

| Item on the page | Kind | Schema file → field | Admin path to find/verify it | Value to enter | Falls back to (website) |
|---|---|---|---|---|---|
| Eyebrow | Content only (field exists, empty) | `modernization-challenges.json → eyebrow` | `… → PD-ModernizationChallenges → eyebrow` | `When teams need us` (D5) | block `title` (wrong text, see D5) |
| H2 | Content only | `modernization-challenges.json → extraTitle` | `… → PD-ModernizationChallenges → extraTitle` | `Leaders usually call us when one of these is true.` | `TRIGGERS_TITLE` |
| Stray chip | Content only (delete) | `blockers → features` | `… → PD-ModernizationChallenges → blockers → features → item 1 (" Trusted by 40+ Happy Clients.") → delete` | delete the entry | **none**: it renders as a sixth bubble until deleted |
| 5 trigger icons | Media upload | `blockers → features → icon` | `… → blockers → features → item → icon` (items "AI strategy is unclear" … "Due diligence & M&A") | 5 SVGs (§3.9) | none: the bubble shows without its icon badge |
| Link label | **New field (schema)** S1 | `modernization-challenges.json → ctaLabel` | `… → PD-ModernizationChallenges → ctaLabel` | `Sound like you? Book a strategy session` | `TRIGGERS_LINK_LABEL` |
| Link URL | **New field (schema)** S1 | `modernization-challenges.json → ctaLink` | `… → PD-ModernizationChallenges → ctaLink` | `/contact-us/` | hero `primaryBtnLink` |
| Unused | Already wired (no action) | `title`, `subtitle` | — | leave; `title` is only used as the eyebrow fallback | — |

**Where it appears:** second section. **Before content is entered:** the wrong eyebrow (block title), the stray sixth bubble, and bubbles without icons.
Eyebrow and stray chip are the two items to fix first.

### 3.3 Four pillars — `page-reusable-sections.pd-modernization-capabilities` (admin: **PD-ModernizationCapabilities**)

- **Today (Strapi):** eyebrow/H2/lede already match the design; 4 cards with `categoryLabel` "01 · Strategy" … and long multi-paragraph `subtitle`s;
  `note` and `image` empty; card 2 title has a leading space (" Software Architecture").
- **Design needs:** a short description per card and an icon per card.

| Item on the page | Kind | Schema file → field | Admin path to find/verify it | Value to enter | Falls back to (website) |
|---|---|---|---|---|---|
| Card 1 description | Content only (field exists, empty) | `capability-card.json → note` | `… → PD-ModernizationCapabilities → capabilityCard → item 1 → note` | `A scalable technology strategy with budget allocation, KPIs and ROI tracking — plus IT assessment and technology selection that reduce bloat and risk.` | `PILLAR_DESC[0]` |
| Card 2 description | Content only | same → item 2 → `note` | `… → capabilityCard → item 2 → note` | `Architecture that covers today’s requirements and future needs, including cloud selection and a low-risk migration blueprint for single- or multi-tenant infrastructure.` | `PILLAR_DESC[1]` |
| Card 3 description | Content only | item 3 → `note` | `… → capabilityCard → item 3 → note` | `Hands-on leadership of development teams: project management, mentoring and aligned cross-functional workflows.` | `PILLAR_DESC[2]` |
| Card 4 description | Content only | item 4 → `note` | `… → capabilityCard → item 4 → note` | `Architecture and team practices that minimize bugs and vulnerabilities, so software is reliable and the user experience holds.` | `PILLAR_DESC[3]` |
| Card 2 title | Content only (typo) | `capability-card.json → title` | `… → capabilityCard → item 2 → title` | `Software Architecture` (remove the leading space) | — |
| 4 pillar icons | Media upload | `capability-card.json → image` (multiple; the first file is used) | `… → capabilityCard → item N → image` | 4 SVGs (§3.9) | none: the kicker shows without an icon |
| Header, kicker | Already wired (no action) | `badgeLabel`, `title`, `subtitle`, `categoryLabel` | — | — | — |

The design descriptions only show by position while the block has exactly 4 cards. With `note` filled, the CMS text always wins.
**Where it appears:** third section. **Before content is entered:** design text, no icons.

### 3.4 Engagement flow — `page-reusable-sections.service-detail`, variant `PD-modernizationLifecycle` (admin: **ServiceDetail**)

- **Today (Strapi):** eyebrow "Our engagement flow", H2 "Diagnose. Roadmap. Execute. Measure. Coach.", 5 steps with title + description. Already matches.
- **Design needs:** a small duration pill "2 weeks" on the Diagnose step.

| Item on the page | Kind | Schema file → field | Admin path to find/verify it | Value to enter | Falls back to (website) |
|---|---|---|---|---|---|
| Duration pill | **New field (schema)** S2 | `approach-steps.json → tag` | `… → ServiceDetail (variant PD-modernizationLifecycle) → approachSteps → item 1 (Diagnose) → tag` | `2 weeks` | `FLOW_TAG` (step 1, used only while **no** step has a tag) |
| Steps, header | Already wired (no action) | `serviceLabel`, `title`, `approachSteps.title/subtitle` | — | — | — |

**Where it appears:** fourth section (`#engagement`, the hero's secondary button target). **Before content is entered:** "2 weeks" from the fallback, same look.

### 3.5 Why leaders choose TechGrit — `service-detail`, variant `PD-whyAI-assistedModernization` (admin: **ServiceDetail**)

- **Today (Strapi):** header and 6 icons already right. Texts are the older, stronger claims ("multi-hundred-million-dollar programs", "an actual delivery org").
- **Design needs:** the softened texts. While the block has exactly 6 tiles the site shows the design texts by position, so the CMS text is ignored until the code rule is removed (§8).

| Item on the page | Kind | Schema file → field | Admin path to find/verify it | Value to enter | Falls back to (website) |
|---|---|---|---|---|---|
| Tile 1 text | Content only | `approach-steps.json → subtitle` | `… → ServiceDetail (PD-whyAI-assistedModernization) → approachSteps → item 1 → subtitle` | `Advisors who’ve operated across large software programs and scale-ups.` | `REASONS[0]` |
| Tile 2 text | Content only | item 2 → `subtitle` | same path, item 2 | `Strategy backed by a delivery organization that can execute the plan, not just write it.` | `REASONS[1]` |
| Tile 3 text | Content only | item 3 → `subtitle` | item 3 | `Modern CTO thinking on GenAI, agents and workflow automation — not slideware.` | `REASONS[2]` |
| Tile 4 text | Content only | item 4 → `subtitle` | item 4 | `4–20 hours per week. Scale up for heavy programs, down when steady.` | `REASONS[3]` |
| Tile 5 text | Content only | item 5 → `subtitle` | item 5 | `No product to sell you. Just the right answer for the business you’re running.` | `REASONS[4]` |
| Tile 6 text | Content only | item 6 → `subtitle` | item 6 | `Senior CTO judgment at a fraction of a full-time CTO’s cost.` | `REASONS[5]` |
| Titles, icons, header | Already wired (no action) | `title`, `icon`, `serviceLabel`, block `title` | — | titles already equal the design | — |

**Where it appears:** fifth section. **Before content is entered:** design texts (identical); after content + §8 cleanup: the same text, now from the CMS.

### 3.6 Who we advise — `service-detail`, variant `PD-IndustriesWeModernize` (admin: **ServiceDetail**)

- **Today = design.** One cosmetic issue: "Scale-ups" reuses the "Startup Founders" icon file (`career-growth-mentorship.svg`).

| Item on the page | Kind | Schema file → field | Admin path to find/verify it | Value to enter | Falls back to (website) |
|---|---|---|---|---|---|
| Scale-ups icon (optional) | Media upload | `approach-steps.json → icon` | `… → ServiceDetail (PD-IndustriesWeModernize) → approachSteps → item 2 → icon` | a distinct icon (D6) | — |

### 3.7 FAQ — `page-reusable-sections.pd-faq` (admin: **PD-FAQ**)

- **Today:** eyebrow, H2 and 5 answered questions already right. **Design needs:** a link under the heading.

| Item on the page | Kind | Schema file → field | Admin path to find/verify it | Value to enter | Falls back to (website) |
|---|---|---|---|---|---|
| Link label | Content only (prerequisite field) | `pd-faq.json → ctaLabel` | `… → PD-FAQ → ctaLabel` | `Book a strategy session` | `FAQ_LINK.label` |
| Link URL | Content only (prerequisite field) | `pd-faq.json → ctaLink` | `… → PD-FAQ → ctaLink` | `/contact-us/` | `FAQ_LINK.href` |

### 3.8 Closing CTA — `page-reusable-sections.cta-banner` (admin: **CtaBanner**)

- **Today (Strapi):** the site-wide generic banner ("Step into an AI-first Future", badge "Step into an AI-first future", generic lede), primary label
  "Book a Strategy Session" with **`primaryCtaLink` empty** and the real link mis-filed in `secondaryCtaLink`. The site shows the design copy
  because the title is still the generic one.
- **Design needs:** page-specific eyebrow/title/lede, primary "Book a strategy session", secondary "Talk to an expert".

| Item on the page | Kind | Schema file → field | Admin path to find/verify it | Value to enter | Falls back to (website) |
|---|---|---|---|---|---|
| Eyebrow | Content only | `cta-banner.json → badgeLabel` | `… → CtaBanner → badgeLabel` | `Lead with confidence` | `CTA_COPY.eyebrow` |
| Title (**the guard**) | Content only | `cta-banner.json → title` | `… → CtaBanner → title` | `Get CTO judgment on your next big technology decision.` | `CTA_COPY.title` (while title = generic) |
| Highlight | Content only (clear) | `cta-banner.json → highlightTitle` | `… → CtaBanner → highlightTitle` | clear it (not rendered; avoids confusion) | — |
| Lede | Content only | `cta-banner.json → subtitle` | `… → CtaBanner → subtitle` | `AI strategy, architecture debt, slipping delivery or a board asking hard questions — start with a strategy session and leave with a clear next step.` | `CTA_COPY.description` |
| Primary label | Content only | `primaryCtaLabel` | `… → CtaBanner → primaryCtaLabel` | `Book a strategy session` | `CTA_COPY.primaryLabel` |
| Primary link | Content only (fix) | `primaryCtaLink` | `… → CtaBanner → primaryCtaLink` | `/contact-us/` (site adds `?source=cto-as-a-service`) | mis-filed `secondaryCtaLink` |
| Secondary button | Content only | `secondaryCtaLabel` / `secondaryCtaLink` | `… → CtaBanner → secondaryCtaLabel`, `secondaryCtaLink` | `Talk to an expert` / `/contact-us/` | `CTA_SECONDARY`. **Needs W1**: today the mapper drops a secondary whose link equals the primary |

Enter eyebrow, title, lede and primary label in one save. The guard flips all four together.

### 3.9 Media matrix — light and dark, every device (required)

**Responsive walk-through.** This is a static derivation from the component's breakpoint classes and `HeroVisual splitAt={768}`. The Playwright
width × theme walk was **not run**: the local site against local Strapi wasn't started (§7, D2). Re-run it after D2 is decided.

| Slot | 375 (mobile) | 768 (tablet) | 1280 (laptop) | 1440 (desktop) | Band the code picks | Files needed |
|---|---|---|---|---|---|---|
| Hero roadmap card | visible, full-width card ≤480px, aspect 297:385 | visible, fixed 568×520 box centred under the text | same as 768 (side-by-side starts at 1360) | right column, 568×520 | `mobile` below 768, `desktop` from 768 (`splitAt`; the tablet band is never used) | **4**: mobileLight, mobileDark, desktopLight, desktopDark |
| Trigger icons ×5 | visible | visible | visible | visible | n/a (one file, recoloured by the `.tg-cms-icon` CSS filter in both themes) | **5** |
| Pillar icons ×4 | visible | visible | visible | visible | n/a (same) | **4** |
| Scale-ups icon (optional) | visible | visible | visible | visible | n/a | (1) |

| Asset (where on page) | Theme | Device | Strapi field | Admin path | File type / size | Status |
|---|---|---|---|---|---|---|
| Hero roadmap card | light | mobile (<768) | `hero.json → visual.mobileLight` | `… → Hero → visual → mobileLight` | GIF/WebM/MP4 or PNG; 297:385 composition (design mobile card), ≥594×770 for 2× | **ask (D3)**; screenshot fallback in place |
| Hero roadmap card | dark | mobile | `visual.mobileDark` | `… → Hero → visual → mobileDark` | same | **ask (D3)** |
| Hero roadmap card | light | desktop (≥768, also used 768–1359) | `visual.desktopLight` | `… → Hero → visual → desktopLight` | 568×520 box, ≥1136×1040 for 2× | **ask (D3)** |
| Hero roadmap card | dark | desktop | `visual.desktopDark` | `… → Hero → visual → desktopDark` | same | **ask (D3)** |
| — | — | tablet | `visual.tabletLight/tabletDark` | — | **unused**: the page splits at 768 | leave empty |
| Trigger icons 1–5 | both (one file) | all | `blockers → features → item → icon` | §3.2 | SVG, single colour, 24×24 viewBox | **ask (D3)**; no placeholder in the code |
| Pillar icons 1–4 | both (one file) | all | `capabilityCard → item → image` | §3.3 | SVG, single colour | **ask (D3)**; no placeholder in the code |

**Fallback rule** (`cms/shared/hero-visual.ts`): a missing theme uses the same size's other theme. A missing size uses the nearest size that has a file.
So uploading only the two desktop files also covers mobile, but phones would then show the wide card scaled down instead of the compact one.

**Total files for the page: 13** = hero visual 4 + trigger icons 5 + pillar icons 4 (+1 optional Scale-ups icon).

**Fallback files to delete after deploy** (files + their `_data/fallbacks.ts` entries), once the matching CMS field is filled on every environment:

| File(s) | Replaced by | `fallbacks.ts` entry |
|---|---|---|
| `public/fallbacks/ai-strategy-roadmap/hero/visual-{mobile,desktop}-{light,dark}.png` (4) | `Hero → visual` | `HERO_VISUAL_FALLBACK`, `HERO_VISUAL_MOBILE_ASPECT` |

## 4. Schema change register (to apply, Strapi repo)

| # | File (Strapi repo) | Change (exact attribute JSON) | Additive? | Optional? | Mirror in `types/generated/components.d.ts` |
|---|---|---|---|---|---|
| S1 | `src/components/page-reusable-sections/modernization-challenges.json` | add `"ctaLabel": { "type": "string" }, "ctaLink": { "type": "string" }` | Yes | Yes | `PageReusableSectionsModernizationChallenges.attributes`: `ctaLabel: Schema.Attribute.String; ctaLink: Schema.Attribute.String;` |
| S2 | `src/components/approach-steps/approach-steps.json` | add `"tag": { "type": "string" }` | Yes | Yes | `ApproachStepsApproachSteps.attributes`: `tag: Schema.Attribute.String;` |

(The Startups page adds S3 `hero.json → visualCaption`. See `specs/v2-revamp/startups/cms-spec.md`. All three ship in one Strapi PR.)

Never rename or remove a field (shared database). Other pages that use these components (every What We Do page uses
`modernization-challenges` and `approach-steps`) are unaffected: the new keys come back `null` until filled, and no other page reads them.
No controller/route change: `buildDeepPopulate` is schema-driven.

## 5. How to verify the schema in the admin UI

1. Start local Strapi on `feat/tms-103-104-…` (`npm run develop`; wait for "Server started"). See D2 about which database.
2. **S1 Content-Type Builder:** `Content-Type Builder → Components → page-reusable-sections → PD-ModernizationChallenges` → fields **ctaLabel** (Text, short) and **ctaLink** (Text, short) are listed.
   **Content Manager:** `… → PD-ModernizationChallenges` → two single-line inputs "ctaLabel", "ctaLink" below the existing fields.
3. **S2 Content-Type Builder:** `Content-Type Builder → Components → approach-steps → approachSteps` → field **tag** (Text, short).
   **Content Manager:** `… → ServiceDetail (PD-modernizationLifecycle) → approachSteps → item 1` → single-line input "tag".
4. If a field is **missing**, Strapi is on the wrong branch or hasn't restarted. That never means "the field isn't needed".
5. API check (local):
   `curl -s "http://localhost:1337/api/pages/by-slug/ai-strategy-roadmap"` → in the `modernization-challenges` section, keys `ctaLabel` and `ctaLink`;
   in every `service-detail` → `approachSteps[]`, key `tag`. Before content entry they are `null`; after, filled. Also confirm the prerequisite keys
   `sections[0].visual`, `sections[0].proofStats` and `pd-faq.ctaLabel/ctaLink` are present.

## 6. Content entry sheet

Order: media first (so the guards never show a half-switched section), then text, one block per save, publish at the end.

| ☐ | Path (`Content Manager → Page → ai-strategy-roadmap → Sections → …`) | Value |
|---|---|---|
| ☐ | Hero → visual → mobileLight / mobileDark / desktopLight / desktopDark | 4 roadmap-card files (D3) |
| ☐ | Hero → badgeLabel · title · highlightTitle · subtitle · primaryBtnLabel (**one save**) | §3.1 values |
| ☐ | Hero → secondaryBtnLabel / secondaryBtnLink | `How an engagement works` / `#engagement` |
| ☐ | Hero → proofStats (3 entries) | `4–20 hrs`/`per week, fractional` · `2 weeks`/`diagnose deep dive` · `Board-ready`/`funded, sequenced plan` |
| ☐ | PD-ModernizationChallenges → eyebrow | `When teams need us` |
| ☐ | PD-ModernizationChallenges → extraTitle | `Leaders usually call us when one of these is true.` |
| ☐ | PD-ModernizationChallenges → blockers → features → item 1 | **delete** " Trusted by 40+ Happy Clients." |
| ☐ | PD-ModernizationChallenges → blockers → features → items 1–5 → icon | 5 trigger icons |
| ☐ | PD-ModernizationChallenges → ctaLabel / ctaLink (after S1 deploy) | `Sound like you? Book a strategy session` / `/contact-us/` |
| ☐ | PD-ModernizationCapabilities → capabilityCard → items 1–4 → note | §3.3 texts |
| ☐ | PD-ModernizationCapabilities → capabilityCard → item 2 → title | `Software Architecture` |
| ☐ | PD-ModernizationCapabilities → capabilityCard → items 1–4 → image | 4 pillar icons |
| ☐ | ServiceDetail (PD-modernizationLifecycle) → approachSteps → item 1 → tag (after S2 deploy) | `2 weeks` |
| ☐ | ServiceDetail (PD-whyAI-assistedModernization) → approachSteps → items 1–6 → subtitle | §3.5 texts |
| ☐ | ServiceDetail (PD-IndustriesWeModernize) → approachSteps → item 2 → icon (optional) | distinct Scale-ups icon |
| ☐ | PD-FAQ → ctaLabel / ctaLink | `Book a strategy session` / `/contact-us/` |
| ☐ | CtaBanner → badgeLabel · title · subtitle · primaryCtaLabel (**one save**); clear highlightTitle | §3.8 values |
| ☐ | CtaBanner → primaryCtaLink | `/contact-us/` |
| ☐ | CtaBanner → secondaryCtaLabel / secondaryCtaLink (after W1 ships) | `Talk to an expert` / `/contact-us/` |
| ☐ | **Publish** | — |

## 7. Verification log — which Strapi, what was checked

| Check | Server | Result |
|---|---|---|
| S1/S2 fields exist in the schema files | Strapi repo, branch `feat/tms-103-104-…` (files, not a server) | ✘ **not present**: confirmed by reading `modernization-challenges.json` and `approach-steps.json` at `fd0fbab` |
| Prerequisite fields exist in the schema files | same | ✔ `hero.json` has `visual`, `proofStats`, `chips`; `pd-faq.json` has `ctaLabel`, `ctaLink`; `capability-card.json` has `note`, `image` |
| New field exists in the running schema | **local** `http://localhost:1337` | **not run**: schema not applied yet (D1); local `.env` uses the shared RDS dev database (D2) |
| Field key appears in `/api/pages/by-slug/ai-strategy-roadmap` | **local** | not run (as above) |
| Website renders CMS value over the fallback | local site + `CMS_API_URL=http://localhost:1337` | not run |
| Website renders the fallback when the field is absent/empty | site build | ✔ statically: every read is `cms || fallback`, `tsc`/lint/build green on this branch; no browser run |
| Deployed dev CMS state (informational only) | dev `http://3.89.49.171`, read 2026-12-03 | Page 668 exists. Response has **no** `Hero.visual/proofStats`, **no** `PD-FAQ.ctaLabel/ctaLink`, **no** `approachSteps.tag/link`; has `capabilityCard.note/image` and `features.ctaLabel/ctaLink/description`. So the TMS-98…101-102 Strapi work is not deployed there yet. |

## 8. Website wiring (what the code does with each field)

All reads happen in `cms/api/what-we-do/ai-strategy-roadmap.ts` (types: `cms/types/ai-strategy-roadmap-types.ts`); fallbacks in `app/what-we-do/ai-strategy-roadmap/_data/fallbacks.ts`.

| Field | Strapi type → view type | Mapper | Component | Fallback constant | Remove fallback when |
|---|---|---|---|---|---|
| Hero `badgeLabel` (guard) + `title`/`highlightTitle`/`subtitle`/`primaryBtnLabel` | string/text → `eyebrow`, `title`, `titleHighlight`, `subtitle`, `primaryCtaLabel` | `toHeroSection` | `ai-strategy-roadmap-hero.tsx` | `HERO_BADGE`, `HERO_HEADLINE`, `HERO_LEDE`, `HERO_PRIMARY_LABEL` | B-hero content live |
| Hero `secondaryBtn*` | string → `secondaryCta*` | `toHeroSection` | hero | `HERO_SECONDARY` | content live |
| Hero `proofStats` | `metrics[]` → `{value,label}[]` (incomplete rows dropped) | `toHeroSection` | hero | `HERO_PROOF` | content live |
| Hero `visual` | `hero-visuals` → `HeroVisualSources` | `toHeroVisual` | hero → `HeroVisual splitAt=768` | `HERO_VISUAL_FALLBACK` + PNGs | 4 files live |
| Challenges `eyebrow` | string → `eyebrow` (`?? title`) | `toIntroSection` | `ai-strategy-roadmap-triggers.tsx` | block `title` (see D5) | — |
| Challenges `extraTitle` | text → `title` | `toIntroSection` | triggers | `TRIGGERS_TITLE` | content live |
| Challenges `ctaLabel`/`ctaLink` (S1) | string → `ctaLabel`/`ctaLink` | `toIntroSection` (already reads them) | triggers | `TRIGGERS_LINK_LABEL`, hero link | S1 + content live |
| Chip `icon` | media → `icon` | `toChips` | triggers | none (icon hidden while empty) | — |
| Card `note` | text → `note` | `toCapabilitiesSection` | `ai-strategy-roadmap-capabilities.tsx` | `PILLAR_DESC` (position rule, 4 cards) | notes live |
| Card `image` | media[] → `icon` (first) | `toCapabilitiesSection` | capabilities | none (icon hidden while empty) | — |
| Step `tag` (S2) | string → `tag` | `toLifecycleSection` (already reads it) | `ai-strategy-roadmap-lifecycle.tsx` | `FLOW_TAG` (only while no step has a tag) | S2 + content live |
| Reasons `subtitle` | text → `description` | `toWhySection` | `ai-strategy-roadmap-why.tsx` | `REASONS` (**position rule: overrides the CMS while there are exactly 6 tiles**) | texts rewritten. **Delete the rule then**, or CMS edits stay invisible |
| PD-FAQ `ctaLabel`/`ctaLink` | string → `ctaLabel`/`ctaLink` | `toFaqSection` | `components/ui/ServiceFaq.tsx` (`variant="band"`) | `FAQ_LINK` | content live |
| CtaBanner `title` (guard) + `badgeLabel`/`subtitle`/`primaryCtaLabel` | → `FinalCtaSection` | `toCtaSection` | `ai-strategy-roadmap-closing-cta.tsx` | `CTA_GENERIC_TITLE`, `CTA_COPY` | content live |
| CtaBanner `secondaryCta*` | → `secondaryCta*` | `toCtaSection` | closing CTA | `CTA_SECONDARY` | after W1 + content |

**W1 (proposed wiring fix, 1 line, also used by Startups):** `toCtaSection` keeps a secondary button only when
`secondaryCtaLink !== primaryCtaLink`. That clause was meant to hide the mis-filed link, but the mis-filed case already has no
`secondaryCtaLabel`, so the label check alone covers it. With the design's two buttons both going to `/contact-us/`, the clause hides
"Talk to an expert" for good once the fallback is removed. Fix: `hasSecondary = Boolean(section.secondaryCtaLabel?.trim() && section.secondaryCtaLink?.trim())`.

Rules verified in code: CMS first, fallback only when missing/blank (trimmed); every field read in the mapper; the fallback file header says
"FALLBACKS ONLY". **Exceptions to "CMS first"** are the three by-position design rules (`PILLAR_DESC` applies only while `note` is empty, so
it's fine; `REASONS` always wins at 6 tiles; the hero/CTA guards). These must be deleted in the cleanup PR once content is live.

## 9. Decisions needed

1. **D1. Who applies S1/S2 (+ Startups S3)?** Recommendation: I add the 3 additive fields to the 3 JSON files and mirror them in
   `types/generated/components.d.ts` on the Strapi branch. You review and restart. Alternatively, you add them in Content-Type Builder yourself.
2. **D2. Where to verify.** Local `.env` → shared `techgrit_cms_dev` (RDS). Starting local Strapi with S1–S3 adds 4 nullable columns to shared
   tables before the PR is reviewed. Recommendation: verify on a throwaway SQLite DB (`DATABASE_CLIENT=sqlite`, `.tmp/data.db`) for the schema/API-key checks, and
   enter content only after the Strapi PR deploys to dev. Alternative: accept the additive columns on the shared DB now.
3. **D3. Which media files exist?** Hero card: mobile light / mobile dark / desktop light / desktop dark? 5 trigger and 4 pillar icons: who supplies them?
   (The placeholder SVGs were removed from the site; until uploaded, those slots show no icon.)
4. **D4. W1 mapper fix.** Recommendation: ship it with this branch (behaviour-neutral today; needed before the CTA fallback can go).
5. **D5. Triggers eyebrow.** Live today it reads "Achieve your Business Goals with our CTO Services". Recommendation: enter `eyebrow = When teams need us` (content), and also
   make the mapper fall back to `blockers.name` before `title`, so a blank eyebrow can't surface the long title again. That is a 1-line change, and it also covers Startups.
6. **D6. Scale-ups icon.** Optional; recommendation: supply a distinct icon, or accept the duplicate.

## 10. Rollout order and risks

1. Strapi PR (S1, S2, S3 + prerequisite fields from TMS-96/98/101-102 if those PRs haven't merged) → deploy to dev.
2. Upload media (hero 4, icons 9).
3. Enter text per §6, guards in one save each, then publish.
4. Verify on dev: each section shows CMS values, no stray chip, eyebrow correct.
5. Site cleanup PR: delete fallback files and the `fallbacks.ts` entries, plus the position rules and guards (§8).

Risks:
- **Shared components.** `modernization-challenges`, `approach-steps` and `hero` are used by every What We Do page. The changes are additive
  and other pages don't read the new keys.
- **Guards switch several fields at once.** In the hero (`badgeLabel`) and the CTA (`title`), filling one field without the others shows
  a mix of old CMS copy and new copy.
- **REASONS position rule.** Edits to the 6 reason texts stay invisible until the rule is deleted from code.
- **CTA secondary.** Disappears after the fallback cleanup unless W1 ships first.
- **Upload provider.** The local `.env` uses placeholder Azure values, so uploads don't work locally. Media must be uploaded on the dev admin.
