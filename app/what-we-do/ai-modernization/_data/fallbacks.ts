// FALLBACKS ONLY — every value here has a CMS field (specs/v2-revamp/ai-accelerated-modernization/cms-plan.md) and the
// mapper/components read the CMS value first; these apply only while that field is missing or empty (e.g. before the
// Strapi schema/content is deployed). Delete an entry once its content is live on every environment.
import type { HeroVisualSources } from "@/cms/shared/hero-visual";
import { ROUTES } from "@/lib/routes";

// ---- Placeholder media (REMOVE once the CMS files are uploaded and deployed) -------------------------------
// Screenshots of the design's own mock animations plus the design's service icons, in public/fallbacks/ai-modernization.
// Each is used only while the matching CMS field is empty:
//   hero visual      -> Hero → visual (desktop light/dark)
//   scan visual      -> ServiceDetail (Why AI-assisted) → visual (mobile/tablet/desktop × light/dark), then its legacy `image`
//   service icons    -> each capability card's `image`
// To retire: delete these three exports, the folder public/fallbacks/ai-modernization, and the `?? …FALLBACK` uses in the
// hero / why / capabilities components.
const MEDIA = "/fallbacks/ai-modernization";
const heroPair = { light: `${MEDIA}/hero-visual-light.png`, dark: `${MEDIA}/hero-visual-dark.png` };
/** Hero is shown from 960px with the desktop files only; the other sizes mirror it so every band resolves. */
export const HERO_VISUAL_FALLBACK: HeroVisualSources = { desktop: heroPair, tablet: heroPair, mobile: heroPair };

export const SCAN_VISUAL_FALLBACK: HeroVisualSources = {
  mobile: { light: `${MEDIA}/scan-visual-mobile-light.png`, dark: `${MEDIA}/scan-visual-mobile-dark.png` },
  tablet: { light: `${MEDIA}/scan-visual-tablet-light.png`, dark: `${MEDIA}/scan-visual-tablet-dark.png` },
  desktop: { light: `${MEDIA}/scan-visual-desktop-light.png`, dark: `${MEDIA}/scan-visual-desktop-dark.png` },
};

/** Services explorer icons by card position (Assess, Refactor, Migrate, Transform, Platform, Data). */
export const SERVICE_ICON_FALLBACKS = [
  `${MEDIA}/service-icon-1-assess.svg`,
  `${MEDIA}/service-icon-2-refactor.svg`,
  `${MEDIA}/service-icon-3-migrate.svg`,
  `${MEDIA}/service-icon-4-transform.svg`,
  `${MEDIA}/service-icon-5-platform.svg`,
  `${MEDIA}/service-icon-6-data.svg`,
];

/** Hero proof rail — no CMS field yet (Hero → proofStats, schema change A1). `grow` widens the long third item. */
export const HERO_PROOF = [
  { value: "PRISM™", label: "AI-assisted modernization framework" },
  { value: "6", label: "Modernization strategies, one engine" },
  { value: "AWS · Azure · GCP", label: "Cloud platforms we migrate to", grow: true },
];

/** Hero secondary CTA — the CMS `secondaryBtn*` fields are empty today. */
export const HERO_SECONDARY = { label: "See how it works", href: "#services" };

/** Comparison column titles — the CMS has no home for them yet (Challenge blocks → eyebrow/title, content B4). */
export const CHALLENGE_COLUMN_TITLES = { legacy: "The legacy reality", approach: "The TechGrit approach" };

/** Services explorer insight callout when a card has no `note` yet (content B5). */
export const SERVICE_INSIGHT_FALLBACK =
  "PRISM™ delivers AI-assisted insights to prioritize initiatives. Our architects validate every recommendation before it becomes a plan.";

/** Strategies lede when the CMS block has no subtitle. */
export const STRATEGIES_LEDE =
  "From a lift-and-shift to a full rebuild, each path trades speed for depth of change. Our assessment tells you which one each application actually needs.";

/** Industries lede — the block's `subtitle` is empty today (content B7). */
export const INDUSTRIES_LEDE = "We modernize where regulation, uptime and interoperability are non-negotiable.";

/** FAQ link under the heading — no CMS field yet (PD-FAQ → ctaLabel/ctaLink, schema change A2). */
export const FAQ_LINK = { label: "Still deciding? Talk to an architect", href: ROUTES.contactUs };

/** Closing CTA: secondary text link while the CMS `secondaryCta*` fields are empty (content B10). */
export const CTA_SECONDARY = { label: "Talk to Us", href: ROUTES.contactUs };
/** Closing CTA expertise chips — parsed from the "Why TechGrit?" prose, falling back to this list (CMS fields: A4/B12). */
export const CTA_CHIPS_LABEL = "Delivered by senior engineers across";
export const CTA_DEFAULT_CHIPS = ["Product engineering", "Cloud platforms", "Platform engineering", "Data engineering", "Quality engineering"];
export const CTA_NOTE = "AI-first: faster, smarter, aligned to your business objectives.";
