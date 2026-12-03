// FALLBACKS ONLY — every value here has a planned CMS home (specs/v2-revamp/software-product-engineering/spec.md,
// "CMS data" A/B). The mapper and components read the CMS value first; these apply only while that field is missing
// or blank (e.g. before the Strapi schema/content is deployed). Delete an entry once its content is live everywhere.
import { ROUTES } from "@/lib/routes";

/** Hero proof rail — Strapi: Hero → proofStats (value + label). */
export const HERO_PROOF = [
  { value: "7", label: "Lifecycle stages, one team" },
  { value: "5", label: "AI-first frameworks behind every engagement" },
  { value: "Human-led", label: "AI-assisted, engineer-owned code" },
];

/** Hero secondary CTA — Strapi: Hero → secondaryBtnLabel / secondaryBtnLink (empty today). */
export const HERO_SECONDARY = { label: "See the lifecycle", href: "#lifecycle" };

/** Stepper short labels by stage position — Strapi: capabilityCard → shortLabel (planned field). */
export const STAGE_SHORT_LABELS = [
  "Discovery & strategy",
  "CX strategy & design",
  "Solution architecture",
  "AI-assisted development",
  "Quality engineering",
  "Release & DevOps",
  "Continuous enhancement",
];

/** "Frameworks used" by stage position — Strapi: capabilityCard → frameworks (planned field). */
export const STAGE_FRAMEWORKS: string[][] = [
  ["Discovery Sprint", "AI IMPACT™"],
  ["AI IMPACT™", "4D™"],
  ["PRISM™", "4D™"],
  ["4D™", "OrbitAI™"],
  ["4D™", "OrbitAI™"],
  ["4D™", "OrbitAI™"],
  ["OrbitAI™"],
];

/** Stage 5 while Strapi has only 6 capability cards — Strapi: add a 7th capabilityCard in position 5 (content B4). */
export const QUALITY_STAGE = {
  kicker: "Quality Engineering",
  headline: "Ship with confidence, not hope.",
  body: "Ensure reliability, security, and performance through Shift-Left testing and continuous validation.",
  chips: ["Shift-left testing", "Test automation", "Performance testing", "Security testing", "Continuous validation"],
  outcome: "Reliable, secure and performant releases validated at every step.",
};

/** Span chart — diagram structure kept in code (stage columns and which stages each framework spans). */
export const CHART_STAGES = ["Discover", "Design", "Architect", "Develop", "Quality", "Release", "Enhance"];
export const CHART_SPANS: [number, number][] = [
  [1, 1], // Discovery Sprint
  [1, 2], // AI IMPACT™
  [1, 3], // PRISM™
  [1, 6], // 4D™
  [4, 7], // OrbitAI™
];
/** Chart lede — Strapi: ServiceDetail (lifecycle) → subtitle. */
export const CHART_LEDE =
  "Every product engineering engagement draws on the same methodologies — so quality doesn’t depend on which team you get.";
/** Chart link — Strapi: ServiceDetail (lifecycle) → ctaLabel / ctaLink. */
export const CHART_LINK = { label: "How OrbitAI™ connects them", href: "#lifecycle" };

/** Why statement sub-line — Strapi: ServiceDetail (Why Choose TechGrit?) → 7th approachStep subtitle. */
export const WHY_STATEMENT_FALLBACK = "One product-centric team that owns the outcome — not a vendor that hands off at each phase.";

/** Why statement gradient phrase — Strapi: ServiceDetail (Why Choose TechGrit?) → highlightTitle. */
export const WHY_HIGHLIGHT = "from strategy to scale";

/** FAQ link — Strapi: PD-FAQ → ctaLabel / ctaLink. */
export const FAQ_LINK = { label: "Talk to a product engineer", href: ROUTES.contactUs };

/** Closing CTA secondary text link — Strapi: CtaBanner → secondaryCtaLabel / secondaryCtaLink. */
export const CTA_SECONDARY = { label: "See product case studies", href: ROUTES.caseStudies };
