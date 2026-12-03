// FALLBACKS ONLY — every value here has a CMS home (specs/v2-revamp/ai-strategy-roadmap/spec.md, section "CMS data")
// and the mapper/components read the CMS value first; these apply only while that field is missing or blank
// (e.g. before the Strapi schema/content is deployed). Delete an entry once its content is live on every environment.
import type { HeroVisualSources } from "@/cms/shared/hero-visual";
import { ROUTES } from "@/lib/routes";

// ---- Placeholder media (REMOVE once the CMS files are uploaded and deployed) -------------------------------
// Design screenshots in public/fallbacks/ai-strategy-roadmap/hero, used only while Hero → visual
// (mobileLight/mobileDark/desktopLight/desktopDark) is empty. Icons have no fallback: trigger and pillar icons render only
// when the CMS has one. To retire: delete these exports, the folder public/fallbacks/ai-strategy-roadmap, and the `?? …FALLBACK` use.
const MEDIA = "/fallbacks/ai-strategy-roadmap";
const pair = (name: string) => ({ light: `${MEDIA}/hero/${name}-light.png`, dark: `${MEDIA}/hero/${name}-dark.png` });

export const HERO_VISUAL_FALLBACK: HeroVisualSources = {
  mobile: pair("visual-mobile"),
  tablet: pair("visual-desktop"),
  desktop: pair("visual-desktop"),
};
/** Mobile card box (design: 297x385 at 375px). */
export const HERO_VISUAL_MOBILE_ASPECT = "297 / 385";


// ---- Hero (guard: Hero → badgeLabel filled; then pill / title + highlightTitle / subtitle / primaryBtnLabel are the CMS's) ----
export const HERO_BADGE = "CTO-as-a-Service · AI strategy & roadmap";
export const HERO_HEADLINE = { before: "Executive technology leadership that turns business goals into a ", highlight: "funded roadmap", after: "." };
export const HERO_LEDE =
  "Experienced tech executives who lead your software and AI initiatives — strategy, architecture, team and quality — backed by a delivery organization that can execute the plan.";
export const HERO_PRIMARY_LABEL = "Book a strategy session";
export const HERO_SECONDARY = { label: "How an engagement works", href: "#engagement" }; // Hero → secondaryBtn*
export const HERO_PROOF = [
  { value: "4–20 hrs", label: "per week, fractional" },
  { value: "2 weeks", label: "diagnose deep dive" },
  { value: "Board-ready", label: "funded, sequenced plan" },
]; // Hero → proofStats

// ---- Triggers (PD-ModernizationChallenges → extraTitle / ctaLabel / ctaLink) -------------------------------
export const TRIGGERS_TITLE = "Leaders usually call us when one of these is true.";
export const TRIGGERS_LINK_LABEL = "Sound like you? Book a strategy session";

// ---- Pillars (capabilityCard → note; used by position only when the block has exactly four cards) -----------
export const PILLAR_DESC = [
  "A scalable technology strategy with budget allocation, KPIs and ROI tracking — plus IT assessment and technology selection that reduce bloat and risk.",
  "Architecture that covers today’s requirements and future needs, including cloud selection and a low-risk migration blueprint for single- or multi-tenant infrastructure.",
  "Hands-on leadership of development teams: project management, mentoring and aligned cross-functional workflows.",
  "Architecture and team practices that minimize bugs and vulnerabilities, so software is reliable and the user experience holds.",
];

// ---- Flow (approachSteps → tag) ---------------------------------------------------------------------------
export const FLOW_TAG = { index: 0, label: "2 weeks" };

// ---- Reasons (ServiceDetail "Why leaders choose TechGrit" → approachSteps title / subtitle) -----------------
// Used by position when the CMS has exactly six tiles (the design softens two claims); other counts render the CMS tiles.
export const REASONS = [
  { title: "Board-grade thinking", text: "Advisors who’ve operated across large software programs and scale-ups." },
  { title: "Delivery on the same team", text: "Strategy backed by a delivery organization that can execute the plan, not just write it." },
  { title: "AI-native leadership", text: "Modern CTO thinking on GenAI, agents and workflow automation — not slideware." },
  { title: "Fractional flexibility", text: "4–20 hours per week. Scale up for heavy programs, down when steady." },
  { title: "Independent & honest", text: "No product to sell you. Just the right answer for the business you’re running." },
  { title: "Cost-conscious", text: "Senior CTO judgment at a fraction of a full-time CTO’s cost." },
];

// ---- FAQ (PD-FAQ → ctaLabel / ctaLink) ----------------------------------------------------------------------
export const FAQ_LINK = { label: "Book a strategy session", href: ROUTES.contactUs };

// ---- Closing CTA (CtaBanner → badgeLabel / title / subtitle / secondaryCtaLabel / secondaryCtaLink) ----------
// The design copy replaces the site-wide generic banner title; guard: CMS `title` is still that generic text.
export const CTA_SOURCE = "cto-as-a-service";
export const CTA_GENERIC_TITLE = "Step into an AI-first Future";
export const CTA_COPY = {
  eyebrow: "Lead with confidence",
  title: "Get CTO judgment on your next big technology decision.",
  description:
    "AI strategy, architecture debt, slipping delivery or a board asking hard questions — start with a strategy session and leave with a clear next step.",
  primaryLabel: "Book a strategy session",
};
export const CTA_SECONDARY = { label: "Talk to an expert", href: ROUTES.contactUs };
