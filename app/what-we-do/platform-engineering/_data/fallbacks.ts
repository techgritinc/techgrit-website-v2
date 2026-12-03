// FALLBACKS ONLY — every value here has a CMS home (specs/v2-revamp/platform-engineering/spec.md, section "CMS data")
// and the mapper/components read the CMS value first; these apply only while that field is missing or blank
// (e.g. before the Strapi schema/content is deployed). Delete an entry once its content is live on every environment.
import type { HeroVisualSources } from "@/cms/shared/hero-visual";
import { ROUTES } from "@/lib/routes";

// ---- Placeholder media (REMOVE once the CMS files are uploaded and deployed) -------------------------------
// Screenshots of the design's own mock visuals in public/fallbacks/platform-engineering — ONE file per size, shared by
// light and dark (temporary placeholders). Each is used only while the matching CMS field is empty:
//   hero portal card   -> Hero → visual
//   shared-platform    -> PD-ModernizationChallenges → visual
// Icons have no fallback: they render only once the CMS image is uploaded.
// To retire: delete these exports, the folder public/fallbacks/platform-engineering, and the `?? …FALLBACK` uses.
const MEDIA = "/fallbacks/platform-engineering";
const one = (name: string) => ({ light: `${MEDIA}/${name}.png`, dark: `${MEDIA}/${name}.png` });

export const HERO_VISUAL_FALLBACK: HeroVisualSources = {
  mobile: one("hero/visual-mobile"),
  tablet: one("hero/visual-desktop"),
  desktop: one("hero/visual-desktop"),
};

export const SHARED_PLATFORM_FALLBACK: HeroVisualSources = {
  mobile: one("shared-platform/diagram-mobile"),
  tablet: one("shared-platform/diagram-tablet"),
  desktop: one("shared-platform/diagram-desktop"),
};

// ---- Hero (CMS: Hero → badgeLabel / chips / secondaryBtn*) -------------------------------------------------
/** Pill text. After the Q2 content fix the CMS `badgeLabel` is the pill and this is no longer used. */
export const HERO_BADGE = "Platform engineering";
export const HERO_CHIPS = ["Kubernetes", "IaC", "GitOps", "CI/CD", "SRE", "DevSecOps"]; // Hero → chips
export const HERO_SECONDARY = { label: "Explore capabilities", href: "#capabilities" }; // Hero → secondaryBtn*

// ---- Intro (PD-ModernizationChallenges → extraTitle) -------------------------------------------------------
export const INTRO_TITLE = "Stop solving the same infrastructure problem in every team.";
export const INTRO_DIAGRAM_SR =
  "Without a platform every team rebuilds CI/CD, infrastructure, security and monitoring. With a shared engineering platform those capabilities are built once and every team builds product on top.";

// ---- Capabilities (PD-ModernizationCapabilities → badgeLabel / title / subtitle; capabilityCard → categoryLabel) ----
export const CAPABILITIES_EYEBROW = "Our platform engineering lifecycle";
export const CAPABILITIES_TITLE = "Six capabilities, one engineering foundation";
export const CAPABILITIES_LEDE =
  "From strategy to day-2 operations. Each capability maps to a step in the platform journey. Pick one to see what's included.";
export const CAPABILITY_SHORT_LABELS = ["Strategy & architecture", "Cloud-native", "DevOps & CI/CD", "Infrastructure as Code", "Reliability & ops", "Security & governance"];
/** Capability index -> lifecycle step index (design rule; applied only when there are exactly six capabilities). */
export const CAPABILITY_STEP_OF = [0, 1, 2, 2, 4, 3];

// ---- Why (ServiceDetail "Why Platform Engineering Matters" → extraTitle / subtitle) ------------------------
export const WHY_TITLE = "Less operational drag. More time building product.";
export const WHY_LEDE = "Five outcomes engineering leaders feel within the first quarters of a well-run platform.";

// ---- Frameworks (ServiceDetail "Frameworks" → extraTitle / ctaLabel / ctaLink; approachStep → link) -----------
export const FRAMEWORKS_TITLE = "Proven methods behind every platform";
export const FRAMEWORKS_LINK = { label: "How OrbitAI™ connects them", href: "/how-we-work/orbit-ai-ecosystem" };

// ---- Statement (ServiceDetail "Why Choose TechGrit?", variant PD-whyTechGrit → approachSteps titles) ---------
export const STATEMENT_CHIPS = ["Cloud-native engineering", "Intelligent automation", "Infrastructure as Code", "AI-first delivery"];
export const STATEMENT_HIGHLIGHT = "remove friction";

// ---- FAQ (PD-FAQ → ctaLabel / ctaLink) ----------------------------------------------------------------------
export const FAQ_LINK = { label: "Talk to a platform engineer", href: ROUTES.contactUs };

// ---- Closing CTA (CtaBanner → secondaryCtaLabel / secondaryCtaLink) ------------------------------------------
export const CTA_SECONDARY = { label: "See platform case studies", href: ROUTES.caseStudies };
export const CTA_SOURCE = "platform-engineering";
