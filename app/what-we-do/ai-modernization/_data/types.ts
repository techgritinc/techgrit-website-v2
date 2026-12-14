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
  image: SectionImage | null; // legacy hero-card image — still read by the Insights pages; the v2 AI-Modernization hero ignores it
  visual?: HeroVisualSources | null; // animated "Before → After" asset (Strapi: Hero → Hero Visual); null until uploaded
  proofStats?: { value: string; label: string }[]; // Strapi: Hero → proofStats; absent/empty → hardcoded fallback
}

export interface Blocker {
  id: string;
  label: string;
}

export interface IntroSection {
  type: "intro";
  order: number;
  eyebrow: string;
  hasEyebrowField: boolean; // true once the CMS `eyebrow` is filled → this block's `title` is the comparison column title
  title: string;
  description: string;
  blockersLabel: string;
  blockers: Blocker[];
}

export interface ModernizationCapability {
  id: string;
  order: number;
  stepLabel: string;
  title: string;
  lede: string;
  note?: string; // optional insight callout (e.g. PRISM™ line) — not every capability has one
  icon: SectionImage | null; // CMS card image (icon on the gradient circle); null until uploaded
  bullets: { id: string; text: string }[];
}

export interface CapabilitiesSection {
  type: "capabilities";
  order: number;
  eyebrow: string;
  title: string;
  description: string;
  capabilities: ModernizationCapability[];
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
}

export interface StrategiesSection {
  type: "strategies";
  order: number;
  eyebrow: string;
  title: string;
  description: string; // lede under the heading (CMS subtitle); empty when unset
  strategies: ModernizationStrategy[];
}

export interface ValuePropositionTile {
  order: number;
  icon: SectionImage | null;
  title: string;
  description: string;
}

export interface WhySection {
  type: "why";
  order: number;
  eyebrow: string;
  title: string;
  image?: SectionImage | null; // single-file fallback for the scan visual (CMS section image) when `visual` is empty
  visual?: HeroVisualSources | null; // codebase-scan visual, light/dark × mobile/tablet/desktop (Strapi: ServiceDetail → visual)
  legend?: string[]; // scan-visual key labels in swatch order: mapped, dependency hotspot, modernization priority (Strapi: ServiceDetail → comparisonRows[].label)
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
  description: string; // lede under the heading (CMS subtitle); empty when unset
  industries: IndustryCard[];
}

// Plain heading + description block (FR-012) — the "Why TechGrit?" service-detail
// occurrence, which carries no approachSteps at all.
export interface OutcomeSection {
  type: "outcome";
  order: number;
  eyebrow?: string;
  heading: string;
  description: string;
  // Set by the `PD-whyTechGrit` variant (CMS fields); absent → chips are parsed from `description` / defaults.
  chipsLabel?: string;
  chips?: string[];
  note?: string;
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
  ctaLabel?: string; // Strapi: PD-FAQ → ctaLabel / ctaLink; absent → hardcoded fallback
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

export type AiModernizationSection =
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

export interface AiModernizationPageContent {
  seo: PageSeo;
  sections: AiModernizationSection[];
}
