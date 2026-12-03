import type { HeroVisualSources } from "@/cms/shared/hero-visual";

export interface PageSeo {
  metaTitle: string;
  metaDescription: string;
}

export interface SectionImage {
  url: string;
  alternativeText: string;
  width: number;
  height: number;
}

export interface HeroSection {
  type: "hero";
  order: number;
  eyebrow: string;
  title: string;
  titleHighlight: string; // exact substring of `title` rendered via the .text-gradient span
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaLink: string;
  secondaryCtaLabel?: string;
  secondaryCtaLink?: string;
  image: SectionImage | null;
  chips?: string[]; // Strapi: Hero → chips (planned field); empty → design fallback
  visual?: HeroVisualSources | null; // Strapi: Hero → visual (desktop >= 768, mobile < 768); null until uploaded
}

export interface Blocker {
  id: string;
  label: string;
}

// One principle requirement column (Strapi: modernization-challenges → blockers.features).
export interface Requirement {
  id: string;
  title: string;
  text: string;
  icon: SectionImage | null;
}

export interface IntroSection {
  type: "intro";
  order: number;
  eyebrow: string;
  title: string;
  description: string;
  chipsLabel: string;
  chips: Blocker[];
  highlight?: string; // Strapi: modernization-challenges → highlightTitle (gradient phrase)
  requirements?: Requirement[]; // empty → design fallback columns
}

export interface CapabilityBullet {
  id: string;
  text: string;
}

export interface Capability {
  id: string;
  order: number;
  stepLabel: string;
  title: string;
  lede: string;
  note?: string; // optional framework/outcome callout — not every capability has one
  bullets: CapabilityBullet[];
  icon?: SectionImage | null; // Strapi: capabilityCard → image
  shortLabel?: string; // Strapi: capabilityCard → shortLabel (planned) — the layer kicker
}

export interface CapabilitiesSection {
  type: "capabilities";
  order: number;
  eyebrow: string;
  title: string;
  description: string;
  hasEyebrowField?: boolean; // true once badgeLabel is filled: eyebrow = badgeLabel, heading = title, lede = description
  footnote?: string; // Strapi: PD-ModernizationCapabilities → footnote (planned) — the loop pill
  capabilities: Capability[];
}

export interface LifecycleStage {
  order: number;
  title: string;
  description: string;
}

export interface LifecycleSection {
  type: "lifecycle";
  order: number;
  eyebrow: string;
  title: string;
  stages: LifecycleStage[];
}

export interface ModernizationStrategy {
  order: number;
  name: string;
  description: string;
  icon?: SectionImage | null; // Strapi: approachStep → icon
  href?: string; // Strapi: approachStep → link
}

export interface StrategiesSection {
  type: "strategies";
  order: number;
  eyebrow: string;
  title: string;
  hasEyebrowField?: boolean; // true once serviceLabel is filled: eyebrow = serviceLabel, heading = title
  ctaLabel?: string; // Strapi: ServiceDetail → ctaLabel / ctaLink
  ctaLink?: string;
  strategies: ModernizationStrategy[];
}

export interface ValuePropositionTile {
  order: number;
  icon: SectionImage | null;
  title: string;
  description: string;
  stepLabel?: string; // Strapi: approachStep → stepLabel (tile 1: "01 · The foundation")
}

export interface WhySection {
  type: "why";
  order: number;
  eyebrow: string;
  title: string;
  hasEyebrowField?: boolean; // true once serviceLabel is filled: eyebrow = serviceLabel, heading = title, lede = lede
  lede?: string;
  tiles: ValuePropositionTile[];
}

export interface IndustryCard {
  order: number;
  icon: SectionImage | null;
  name: string;
  description: string;
  href?: string; // the CMS doesn't currently supply a destination for every industry card
}

export interface IndustriesSection {
  type: "industries";
  order: number;
  eyebrow: string;
  title: string;
  industries: IndustryCard[];
}

// Plain heading + description block — the "Why Choose TechGrit?" service-detail
// occurrence, which carries no approachSteps at all.
export interface OutcomeSection {
  type: "outcome";
  order: number;
  eyebrow?: string;
  heading: string;
  description: string;
  lede?: string; // Strapi: ServiceDetail → extraTitle
  highlight?: string; // Strapi: ServiceDetail → highlightTitle (gradient phrase)
  tableLabel?: string; // Strapi: ServiceDetail → tableLabel
  rows?: { kicker: string; label: string }[]; // Strapi: ServiceDetail → comparisonRows ([0] model-only, [1] TechGrit)
  ctaLabel?: string; // Strapi: ServiceDetail → ctaLabel / ctaLink
  ctaLink?: string;
  columns?: { title: string; tip: string; icon: SectionImage | null }[]; // `PD-whyTechGrit` approachSteps → matrix columns
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface FaqSection {
  type: "faq";
  order: number;
  eyebrow: string;
  title: string;
  ctaLabel?: string; // Strapi: PD-FAQ → ctaLabel / ctaLink
  ctaLink?: string;
  items: FaqItem[];
}

export interface FinalCtaSection {
  type: "finalCta";
  order: number;
  eyebrow: string;
  title: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaLink: string;
  secondaryCtaLabel?: string;
  secondaryCtaLink?: string;
}

export type DataAiEngineeringSection =
  | HeroSection
  | IntroSection
  | CapabilitiesSection
  | LifecycleSection
  | StrategiesSection
  | WhySection
  | IndustriesSection
  | OutcomeSection
  | FaqSection
  | FinalCtaSection;

export interface DataAiEngineeringPageContent {
  seo: PageSeo | null;
  sections: DataAiEngineeringSection[];
}
