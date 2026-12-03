// FALLBACKS ONLY — every value here has a planned CMS home (specs/v2-revamp/data-ai-engineering/spec.md, "CMS data"
// A/B). The mapper and components read the CMS value first; these apply only while that field is missing or blank
// (e.g. before the Strapi schema/content is deployed). Delete an entry once its content is live everywhere.
import { ROUTES } from "@/lib/routes";

/** Hero secondary CTA — Strapi: Hero → secondaryBtnLabel / secondaryBtnLink (empty today). */
export const HERO_SECONDARY = { label: "See the lifecycle", href: "#lifecycle" };
/** Hero capability chips — Strapi: Hero → chips (planned field). */
export const HERO_CHIPS = ["Data platforms", "AI & ML", "Agentic AI", "RAG & MCP", "Responsible AI"];

/** Principle requirement columns — Strapi: modernization-challenges → blockers.features (title / subtitle / icon). */
export const PRINCIPLE_REQUIREMENTS = [
  { title: "Reliable pipelines", text: "Data arrives complete, on time and validated." },
  { title: "Governed information", text: "Clear ownership, access and lineage." },
  { title: "Scalable infrastructure", text: "Platforms that grow with data and demand." },
  { title: "Secure & explainable AI", text: "Systems you can audit, trust and maintain." },
];
export const PRINCIPLE_HIGHLIGHT = "quality of the data behind it"; // Strapi: modernization-challenges → highlightTitle

/** Layer stack header — Strapi: PD-ModernizationCapabilities → title / subtitle (used until badgeLabel is filled). */
export const LAYERS_TITLE = "Five layers, each building on the last";
export const LAYERS_LEDE =
  "Each layer builds on the one before it — AI on trusted data, agents on reliable AI, all of it governed. Select a layer to see what’s included.";
/** Loop pill — Strapi: PD-ModernizationCapabilities → footnote (planned field). */
export const LAYERS_LOOP = "Continuous intelligence — monitor, refine and evolve, then loop back to 01";
/** Layer kickers by position — Strapi: capabilityCard → shortLabel (planned field). Step 05 wraps every layer. */
export const LAYER_KICKERS = ["Foundation", "Trusted data", "Intelligence", "Automation", "Applies across every layer"];

/** Bento header — Strapi: ServiceDetail (Why AI-First…) → title / subtitle (used until serviceLabel is filled). */
export const BENTO_TITLE = "From isolated pilots to AI the whole business can rely on";
export const BENTO_LEDE = "Five outcomes — and they compound. Quality data is the foundation the other four are built on.";
/** Featured tile label — Strapi: ServiceDetail (Why AI-First…) → first approachStep stepLabel. */
export const BENTO_FOUNDATION = "01 · The foundation";
/** Quality-bar visual — an aria-hidden illustration, not editable data. */
export const BENTO_CHECKS = [
  { label: "Completeness", pct: 96 },
  { label: "Validity", pct: 91 },
  { label: "Freshness", pct: 88 },
  { label: "Lineage coverage", pct: 100 },
];

/** Frameworks — Strapi: ServiceDetail (Powered by…) → title (used until serviceLabel is filled) and ctaLabel / ctaLink. */
export const FRAMEWORKS_TITLE = "The same proven methods, applied to data & AI";
export const FRAMEWORKS_LINK = { label: "How OrbitAI™ connects them", href: "/how-we-work/orbit-ai-ecosystem/" };

/** Coverage matrix — Strapi: ServiceDetail (Why Choose TechGrit ?) → extraTitle / ctaLabel / ctaLink / `PD-whyTechGrit` steps. */
export const MATRIX_LEDE = "Most teams stop at the model. Production AI needs the whole stack around it.";
export const MATRIX_LINK = { label: "Move beyond isolated pilots — talk to a data & AI engineer", href: ROUTES.contactUs };
export const MATRIX_HIGHLIGHT = "strong engineering and trusted data"; // Strapi: ServiceDetail → highlightTitle
/** Matrix row labels — Strapi: ServiceDetail → comparisonRows ([0] model-only, [1] TechGrit) and tableLabel. */
export const MATRIX_TABLE_LABEL = "What it takes to ship AI";
export const MATRIX_ROWS = [
  { kicker: "Common starting point", label: "Model-only approach" },
  { kicker: "End-to-end, production-ready", label: "TechGrit" },
];
export const MATRIX_COLUMNS = [
  { title: "Model development", tip: "Models are where most AI projects start — but they’re one piece of a working system." },
  { title: "Data engineering", tip: "A model is only as reliable as the pipelines and data that feed it." },
  { title: "AI integration", tip: "Value only shows up once models are wired into real products and workflows." },
  { title: "Agentic automation", tip: "Agents need governed data and dependable tooling to act safely." },
  { title: "Software engineering", tip: "Production AI is production software — tested, deployed and maintained." },
  { title: "Governance & scale", tip: "Security, monitoring and explainability keep AI trustworthy as usage grows." },
];

/** FAQ link — Strapi: PD-FAQ → ctaLabel / ctaLink. */
export const FAQ_LINK = { label: "Talk to a data & AI engineer", href: ROUTES.contactUs };

/** Closing CTA secondary text link — Strapi: CtaBanner → secondaryCtaLabel / secondaryCtaLink. */
export const CTA_SECONDARY = { label: "See data & AI case studies", href: ROUTES.caseStudies };
