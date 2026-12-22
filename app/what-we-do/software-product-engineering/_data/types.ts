import type { HeroVisualSources } from "@/cms/shared/hero-visual";

import type { PageSeo } from "@/cms/types/strapi-common";
export type { PageSeo };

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
  titleHighlight: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaLink: string;
  secondaryCtaLabel?: string;
  secondaryCtaLink?: string;
  image: SectionImage | null;
  visual?: HeroVisualSources | null; // Strapi: Hero → visual; null until uploaded
  proofStats?: { value: string; label: string }[]; // Strapi: Hero → proofStats; empty → the proof rail is omitted
}

export interface Blocker {
  id: string;
  label: string;
}

export interface IntroSection {
  type: "intro";
  order: number;
  eyebrow: string;
  title: string;
  description: string;
  chipsLabel: string;
  chips: Blocker[];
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
  note?: string;
  bullets: CapabilityBullet[];
  icon?: SectionImage | null; // Strapi: capabilityCard → image
  shortLabel?: string; // Strapi: capabilityCard → shortLabel — the stepper label; empty → the label is omitted
  frameworks?: string[]; // Strapi: capabilityCard → frameworks (features.title) — "Frameworks used"; empty → the card is omitted
}

export interface CapabilitiesSection {
  type: "capabilities";
  order: number;
  eyebrow: string;
  title: string;
  description: string;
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
  lede?: string; // Strapi: ServiceDetail → subtitle
  ctaLabel?: string; // Strapi: ServiceDetail → ctaLabel / ctaLink
  ctaLink?: string;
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
  variant?: string; // Strapi ServiceDetail variant ("PD-whyTechGrit" marks the "Why Choose TechGrit?" block)
  eyebrow: string;
  title: string;
  highlight?: string; // Strapi: ServiceDetail → highlightTitle (gradient phrase in the statement)
  tiles: ValuePropositionTile[];
}

export interface IndustryCard {
  order: number;
  icon: SectionImage | null;
  name: string;
  description: string;
  href?: string;
}

export interface IndustriesSection {
  type: "industries";
  order: number;
  eyebrow: string;
  title: string;
  industries: IndustryCard[];
}

export interface OutcomeSection {
  type: "outcome";
  order: number;
  eyebrow?: string;
  heading: string;
  description: string;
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

export type SoftwareProductEngineeringSection =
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

export interface SoftwareProductEngineeringPageContent {
  seo: PageSeo | null;
  sections: SoftwareProductEngineeringSection[];
}
