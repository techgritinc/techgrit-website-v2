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

export interface AiStrategyRoadmapPageContent {
  seo: PageSeo | null;
  sections: AiStrategyRoadmapSection[];
}

export type AiStrategyRoadmapSection =
  | HeroSection
  | IntroSection
  | CapabilitiesSection
  | LifecycleSection
  | WhySection
  | AdvisorySegmentsSection
  | FaqSection
  | FinalCtaSection;

export interface HeroSection {
  type: "hero";
  order: number;
  eyebrow: string; // Strapi: Hero → badgeLabel (the pill). Filled = the guard that switches the hero copy to the CMS.
  title: string;
  titleHighlight: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaLink: string;
  secondaryCtaLabel?: string;
  secondaryCtaLink?: string;
  proofStats?: { value: string; label: string }[]; // Strapi: Hero → proofStats; absent/empty → design rail
  visual?: HeroVisualSources | null; // Strapi: Hero → visual; null until uploaded
}

export interface TriggerChip {
  id: string;
  label: string;
  icon: SectionImage | null; // Strapi: blockers → features → icon
}

export interface IntroSection {
  type: "intro";
  order: number;
  eyebrow: string; // block `eyebrow`, else block `title` (design mapper rule)
  title: string; // Strapi: extraTitle ("" while empty → design H2)
  ctaLabel: string; // Strapi: ctaLabel (new field; "" until deployed)
  ctaLink: string; // Strapi: ctaLink (new field)
  chips: TriggerChip[];
}

export interface Capability {
  id: string;
  order: number;
  stepLabel: string; // "01 · Strategy"
  title: string;
  lede: string;
  note?: string; // Strapi: capabilityCard → note (condensed description)
  icon: SectionImage | null; // Strapi: capabilityCard → image
}

export interface CapabilitiesSection {
  type: "capabilities";
  order: number;
  eyebrow: string;
  title: string;
  description: string;
  capabilities: Capability[];
}

export interface EngagementStage {
  order: number;
  title: string;
  description: string;
  tag?: string; // Strapi: approachSteps → tag (new field)
}

export interface LifecycleSection {
  type: "lifecycle";
  order: number;
  eyebrow: string;
  title: string;
  stages: EngagementStage[];
}

export interface ValuePropositionTile {
  id: string;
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
  tiles: ValuePropositionTile[];
}

export interface AdvisorySegmentCard {
  id: string;
  order: number;
  icon: SectionImage | null;
  name: string;
  description: string;
}

export interface AdvisorySegmentsSection {
  type: "advisorySegments";
  order: number;
  eyebrow: string;
  title: string;
  cards: AdvisorySegmentCard[];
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
  ctaLabel?: string;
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
