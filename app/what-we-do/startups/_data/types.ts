import type { HeroVisualSources } from "@/cms/shared/hero-visual";

import type { PageSeo } from "@/cms/types/strapi-common";
export type { PageSeo };

export interface SectionImage {
  url: string;
  alternativeText: string;
  width: number;
  height: number;
}

/** One growth-staircase step (Strapi: Hero → chips). Empty `chips` → the staircase is omitted. */
export interface HeroStep {
  id: string;
  name: string;
  sub: string;
  stage: string;
  /** CMS `ctaLink`, "" when empty (the component then links to the capabilities section). */
  href: string;
  icon: SectionImage | null;
}

export interface HeroSection {
  type: "hero";
  order: number;
  eyebrow: string; // Hero → badgeLabel (the pill); empty → the pill is omitted
  title: string;
  titleHighlight: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaLink: string;
  secondaryCtaLabel?: string;
  secondaryCtaLink?: string;
  steps: HeroStep[];
  visual: HeroVisualSources | null; // Strapi: Hero → visual (animation); null until uploaded → the staircase shows instead
  visualCaption?: string; // Strapi: Hero → visualCaption; empty → the caption chip is omitted
  /** Anchors (`cap-<verb>`) of the capability rows that exist, so a staircase step never links to a missing row. */
  capabilityAnchors: string[];
}

export interface Challenge {
  id: string;
  label: string;
}

export interface IntroSection {
  type: "intro";
  order: number;
  /** Block `eyebrow`, else block `title` (design mapper rule). */
  eyebrow: string;
  title: string; // intro `extraTitle` — the checklist H2; empty → omitted
  description: string; // block `subtitle` — the lede; only used once `title` (extraTitle) is filled
  chipsLabel: string;
  chips: Challenge[];
  ctaLabel?: string; // Strapi: challenge block → ctaLabel; empty → the button is omitted
  ctaLink?: string; // Strapi: challenge block → ctaLink
}

export interface GrowthStageBullet {
  id: string;
  text: string;
}

export interface GrowthStage {
  id: string;
  order: number;
  badgeLabel: string;
  title: string;
  lede: string;
  bullets: GrowthStageBullet[];
  icon: SectionImage | null;
}

export interface GrowthJourneySection {
  type: "growthJourney";
  order: number;
  eyebrow: string;
  title: string;
  lede: string; // block `subtitle` — the section lede
  stages: GrowthStage[];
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
  bullets: CapabilityBullet[];
}

export interface CapabilitiesSection {
  type: "capabilities";
  order: number;
  eyebrow: string;
  title: string;
  description: string;
  capabilities: Capability[];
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

export interface FounderSegmentCard {
  id: string;
  order: number;
  icon: SectionImage | null;
  name: string;
  description: string;
}

export interface WhoWeHelpSection {
  type: "whoWeHelp";
  order: number;
  eyebrow: string;
  title: string;
  segments: FounderSegmentCard[];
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
  ctaLabel?: string; // PD-FAQ → ctaLabel
  ctaLink?: string; // PD-FAQ → ctaLink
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

export type StartupsSection =
  | HeroSection
  | IntroSection
  | GrowthJourneySection
  | CapabilitiesSection
  | WhySection
  | WhoWeHelpSection
  | FaqSection
  | FinalCtaSection;

export interface StartupsPageContent {
  seo: PageSeo | null;
  sections: StartupsSection[];
}
