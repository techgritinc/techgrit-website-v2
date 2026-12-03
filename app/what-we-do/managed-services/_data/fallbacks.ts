// FALLBACKS ONLY — every value here has (or will have) a CMS field (specs/v2-revamp/managed-services/spec.md, "CMS
// data") and the mapper/components read the CMS value first; these apply only while that field is missing or blank
// (e.g. before the Strapi schema/content is deployed). Delete an entry once its content is live on every environment.
import type { HeroVisualSources } from "@/cms/shared/hero-visual";
import { ROUTES } from "@/lib/routes";

// ---- Placeholder media (REMOVE once the CMS files are uploaded and deployed) -------------------------------
// Screenshots of the design's own mock visuals in public/fallbacks/managed-services — ONE file per size, shared by
// light and dark (temporary placeholders). Each is used only while the matching CMS field is empty:
//   hero visual        -> Hero → visual
//   timelines          -> first PD-ModernizationChallenges block → visual
// Icons have no fallback: they render only once the CMS image is uploaded.
// To retire: delete the folder public/fallbacks/managed-services, the *_FALLBACK exports below and the
// `?? …` uses in the section components.
const MEDIA = "/fallbacks/managed-services";
const pair = (name: string) => ({ light: `${MEDIA}/${name}.png`, dark: `${MEDIA}/${name}.png` });

/** The hero visual uses two files (phone < 768px, desktop >= 768px); the tablet slot mirrors desktop so every band resolves. */
export const HERO_VISUAL_FALLBACK: HeroVisualSources = {
  mobile: pair("hero/visual-mobile"),
  tablet: pair("hero/visual-desktop"),
  desktop: pair("hero/visual-desktop"),
};

export const TIMELINES_FALLBACK: HeroVisualSources = {
  mobile: pair("reactive/timelines-mobile"),
  tablet: pair("reactive/timelines-tablet"),
  desktop: pair("reactive/timelines-desktop"),
};


// ---- Hero -----------------------------------------------------------------------------------------------
/** Short lede (Hero → subtitle). Shown while the CMS subtitle is the long multi-paragraph text (spec Q2a). */
export const HERO_LEDE =
  "AI-assisted operations, proactive monitoring and an experienced engineering team — an extension of yours, whether we built your software or inherited it.";
/** Hero secondary CTA — Hero → secondaryBtnLabel / secondaryBtnLink are empty today. */
export const HERO_SECONDARY = { label: "See what’s included", href: "#services" };
/** Promise rail — Hero → chips (schema change A1); the CMS rail wins once it has items. */
export const HERO_PROMISES = ["SLA-backed", "AI-augmented", "Engineering-led"];

// ---- Reactive vs proactive (first PD-ModernizationChallenges block) ------------------------------------------
/** Section H2 — block `title`, null in Strapi today. */
export const REACTIVE_TITLE = "Prevent problems instead of reacting to them.";
/** Chip-row label — `blockers.name`; only swapped for the CMS value together with `title`. */
export const REACTIVE_FAMILIAR = "Sound familiar?";
/** Screen-reader sentence for the (decorative) timelines asset. */
export const TIMELINES_SR =
  "With traditional support, users are affected from the moment an issue occurs until the fix is released. With TechGrit managed services, AI detects the early signal and an engineer resolves it before users are affected.";

// ---- AI handles / engineers own (second PD-ModernizationChallenges block) ---------------------------------
export const SPLIT_TITLE = "AI handles the volume. Engineers own the decisions."; // block `title`
export const SPLIT_TOGETHER = "Together:"; // `blockers.name`, swapped together with `title`
/** The two lists — block → columns (schema change A2). */
export const SPLIT_COLUMNS = [
  {
    id: "ai",
    name: "AI handles",
    items: ["Continuous monitoring signals", "Anomaly detection & intelligent alerting", "Log analysis at scale", "Repetitive operational tasks"],
  },
  {
    id: "own",
    name: "Engineers own",
    items: ["Architecture decisions", "Troubleshooting & root cause", "Governance & compliance", "Business-critical calls"],
  },
];

// ---- Lifecycle loop -----------------------------------------------------------------------------------------
export const LOOP_TITLE = "A loop, not a ticket queue."; // ServiceDetail (Lifecycle) → extraTitle
export const LOOP_LEDE =
  "Every cycle leaves your software healthier than before — issues are caught earlier, fixes become improvements, and improvements become new capabilities."; // → subtitle
/** Loop core label — part of the diagram itself, stays hardcoded. */
export const LOOP_CORE = ["Always-on", "engineering team"];

// ---- Why TechGrit -----------------------------------------------------------------------------------------
/** Statement — ServiceDetail (Why Choose TechGrit?) → extraTitle. */
export const WHY_STATEMENT = "Managed services shouldn’t simply maintain your software. They should help it evolve.";
export const WHY_HIGHLIGHT = "help it evolve";
/**
 * The four reasons (spec Q2b). Strapi's "Why Choose TechGrit?" tiles were copied from Platform Engineering; they are
 * ignored while any tile title matches `LEGACY_WHY_TITLES`, so the CMS tiles take over as soon as they are replaced.
 */
export const WHY_REASONS = [
  { title: "We built it, or we inherit it", description: "Support for applications TechGrit delivered and for systems built by other teams." },
  { title: "Engineering-led, not ticket-led", description: "Experienced engineers own root causes, not just tickets." },
  { title: "AI-augmented operations", description: "AIOps catches issues earlier and automates the repetitive work." },
  { title: "Evolution included", description: "Enhancements and modernization are part of the plan, not a separate project." },
];
export const LEGACY_WHY_TITLES = /developer productivity|accelerate software delivery|platform reliability|standardize engineering|scale with confidence/i;

// ---- FAQ / closing CTA ------------------------------------------------------------------------------------
/** FAQ link under the heading — PD-FAQ → ctaLabel / ctaLink. */
export const FAQ_LINK = { label: "Talk to a managed services engineer", href: ROUTES.contactUs };
/** Closing CTA eyebrow when the CMS one is empty or repeats the headline (CtaBanner → badgeLabel). */
export const CTA_EYEBROW = "Start with an assessment";
/** Closing CTA secondary button — CtaBanner → secondaryCtaLabel / secondaryCtaLink. */
export const CTA_SECONDARY = { label: "See managed services case studies", href: ROUTES.caseStudies };
