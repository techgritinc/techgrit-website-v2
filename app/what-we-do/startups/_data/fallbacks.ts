// FALLBACKS ONLY — every value here is design copy for content the CMS does not carry yet (specs/v2-revamp/startups/spec.md,
// "CMS data"). The mapper/components read the CMS value first and use these only while that field is missing, blank, or
// (for the guarded blocks) while the guard field is still empty. Delete an entry together with its `??`/guard use once the
// Strapi content (Phase 5) is live on every environment.
import { ROUTES } from "@/lib/routes";

// Icons have no fallback: staircase (Hero → chips → icon) and stage (capabilityCard → image) icons render only when the CMS has one.

// ---- Hero (guard: Hero → badgeLabel filled switches the whole block to CMS copy) -----------------------------
export const HERO_BADGE = "For founders who move fast"; // Hero → badgeLabel
export const HERO_HEADLINE = [
  { text: "Senior engineers for startups. " },
  { text: "From first idea to institutional scale", highlight: true },
  { text: "." },
]; // Hero → title + highlightTitle
export const HERO_LEDE =
  "Validate, build, launch and scale with AI-native product engineering — senior people from day one, delivery that protects your runway."; // Hero → subtitle
export const HERO_PRIMARY_LABEL = "Talk to a startup advisor"; // Hero → primaryBtnLabel
export const HERO_SECONDARY = { label: "See how we grow with you", href: "#stages" }; // Hero → secondaryBtnLabel / Link
/** Growth staircase — Hero → chips (title / subtitle / description = stage / ctaLink / icon). */
export const HERO_STEPS = [
  { name: "Discover", sub: "Validated vision", stage: "Idea" },
  { name: "Build", sub: "MVP in users’ hands", stage: "Pre-seed" },
  { name: "Launch", sub: "AI-native product live", stage: "Seed" },
  { name: "Scale", sub: "Team & platform scaled", stage: "Series A" },
  { name: "Sustain", sub: "Healthy, monitored product", stage: "Series B" },
];
export const HERO_CAPTION = "Demo-day & investor-ready build"; // Hero → visualCaption (schema change A2)

// ---- Checklist (guard: challenge block → extraTitle filled) ---------------------------------------------------
export const CHECK_TITLE = "Tick the ones that sound like you."; // challenge block → extraTitle
export const CHECK_LEDE = "Most founders we meet are dealing with two or three of these at once. We’ve built for all six."; // → subtitle
export const CHECK_CTA_LABEL = "Talk to a startup advisor"; // → ctaLabel (schema change A1)
/** Indices (by chip position, as in the design) that tick themselves once as the section enters; any user click cancels it. */
export const CHECK_DEMO = [0, 1, 5];

// ---- Stages (guard: growth-journey block → subtitle filled) ---------------------------------------------------
export const STAGES_TITLE = "The right help for the round you’re in."; // block title
export const STAGES_LEDE = "Pick your stage — the engagement changes as your company does."; // block subtitle
/** Card titles + ledes by position — capabilityCard → title / subtitle (Strapi still holds leftover CTO copy). */
export const STAGES_COPY = [
  { title: "Prove it", lede: "Turn an idea into something users and investors can touch." },
  { title: "Grow it", lede: "Re-engineer for scale and build the team that will own it." },
  { title: "Scale it", lede: "Ship more, across more platforms, with enterprise discipline." },
];

// ---- Reasons (design rule: design text by position when the CMS has exactly six tiles) -----------------------
export const REASONS = [
  { title: "Senior developers from the start", text: "No juniors on your core product — engineers who’ve built and scaled startup products." },
  { title: "AI-native by default", text: "LLMs, agents and smart workflows integrated from day one." },
  { title: "Flexible pricing for every stage", text: "Fixed-scope MVPs, retainers or embedded pods that flex with your funding." },
  { title: "A track record of launches", text: "Products that raised rounds, acquired users and scaled — not MVPs that got shelved." },
  { title: "We protect your runway", text: "Lean delivery that avoids rework. No over-engineering. No padded estimates." },
  { title: "Network & ecosystem access", text: "Introductions to advisors, design partners and investors where there’s a fit." },
];

// ---- Audiences (guard: CMS title repeats the eyebrow) ----------------------------------------------------------
export const AUDIENCES_TITLE = "From solo founders to corporate innovation labs"; // ServiceDetail (Who we work with) → title

// ---- FAQ / closing CTA --------------------------------------------------------------------------------------
/** FAQ link under the heading — PD-FAQ → ctaLabel / ctaLink. */
export const FAQ_LINK = { label: "Talk to a startup advisor", href: ROUTES.contactUs };
/** The site-wide generic closing-banner title; while the CTA still carries it the design copy below applies. */
export const CTA_GENERIC_TITLE = /step into an ai-first future/i;
/** Closing CTA copy — CtaBanner → badgeLabel / title / subtitle. */
export const CTA_COPY = {
  eyebrow: "Built for founders",
  title: "Have an idea, a deadline or a demo day? Let’s build.",
  description:
    "Tell us where you are — idea, MVP or post-PMF — and we’ll show you the fastest responsible path to the next milestone, with senior engineers from day one.",
};
export const CTA_PRIMARY_LABEL = "Talk to a startup advisor"; // CtaBanner → primaryCtaLabel
/** Closing CTA secondary button — CtaBanner → secondaryCtaLabel / secondaryCtaLink. */
export const CTA_SECONDARY = { label: "See startup case studies", href: ROUTES.caseStudies };
