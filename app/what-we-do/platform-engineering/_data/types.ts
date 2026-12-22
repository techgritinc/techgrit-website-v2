import type { HeroVisualSources } from "@/cms/shared/hero-visual";

import type { PageSeo } from "@/cms/types/strapi-common";
export type { PageSeo };

export interface SectionImage {
  url: string;
  alternativeText: string;
  width: number;
  height: number;
}

// Hero roles are normalised in the mapper: Strapi still has the long headline in `badgeLabel` and the lede in `title`
// (spec Q2); once the content moves to the standard roles (cms-spec D1) the same fields fill from badgeLabel/title/subtitle.
export interface HeroSection {
  type: "hero";
  order: number;
  pill: string; // CMS badgeLabel (standard shape); empty while Strapi still holds the headline there
  headline: string;
  headlineHighlight: string; // CMS highlightTitle (standard shape); empty → the second sentence is highlighted
  lede: string;
  primaryCtaLabel: string;
  primaryCtaLink: string;
  secondaryCtaLabel?: string;
  secondaryCtaLink?: string;
  chips: string[]; // Strapi: Hero → chips (schema change); empty until added
  visual: HeroVisualSources | null; // Strapi: Hero → visual (portal card asset); null until uploaded
}

// "Engineering Platforms…" block: header + the before/after diagram asset.
export interface IntroSection {
  type: "intro";
  order: number;
  eyebrow: string; // CMS eyebrow, else the block title
  title: string; // CMS extraTitle (the H2); empty until filled
  description: string; // CMS subtitle (first paragraph is the lede)
}

export interface CapabilityBullet {
  id: string;
  text: string;
}

export interface Capability {
  id: string;
  order: number;
  stepLabel: string; // CMS categoryLabel (tab label once shortened)
  title: string;
  lede: string;
  note?: string; // optional outcome callout — not every capability has one
  icon: SectionImage | null; // CMS card image; null until uploaded
  bullets: CapabilityBullet[];
}

export interface CapabilitiesSection {
  type: "capabilities";
  order: number;
  eyebrow: string; // CMS badgeLabel — empty until filled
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
  stages: LifecycleStage[];
}

export interface ModernizationStrategy {
  order: number;
  name: string;
  description: string;
  icon: SectionImage | null;
  href?: string;
}

export interface StrategiesSection {
  type: "strategies";
  order: number;
  eyebrow: string;
  title: string;
  headline: string; // CMS extraTitle (the H2); empty until filled
  ctaLabel?: string;
  ctaLink?: string;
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
  headline: string; // CMS extraTitle (the H2); empty until filled
  lede: string; // CMS subtitle — only used together with `headline`
  tiles: ValuePropositionTile[];
}

// Plain heading + description block — the "Why Choose TechGrit?" service-detail occurrence; chips come from the
// `PD-whyTechGrit` variant's approachSteps titles.
export interface OutcomeSection {
  type: "outcome";
  order: number;
  eyebrow?: string;
  heading: string;
  description: string;
  chips: string[];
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

export type PlatformEngineeringSection =
  | HeroSection
  | IntroSection
  | CapabilitiesSection
  | LifecycleSection
  | StrategiesSection
  | WhySection
  | OutcomeSection
  | FaqSection
  | FinalCtaSection;

export interface PlatformEngineeringPageContent {
  seo: PageSeo | null;
  sections: PlatformEngineeringSection[];
}
