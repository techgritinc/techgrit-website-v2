import type { HeroVisualSources } from "@/cms/shared/hero-visual";

import type { PageSeo } from "@/cms/types/strapi-common";
export type { PageSeo };

export interface SectionImage {
  url: string;
  alternativeText: string;
  width: number;
  height: number;
}

/** A promise-rail chip: label + optional CMS icon (Strapi: Hero → chips). */
export interface HeroChip {
  id: string;
  label: string;
  icon: SectionImage | null;
}

export interface HeroSection {
  type: "hero";
  order: number;
  eyebrow: string;
  title: string;
  titleHighlight: string; // exact substring of `title` rendered in the gradient
  subtitle: string; // CMS paragraph(s), shown as written as the hero lede
  primaryCtaLabel: string;
  primaryCtaLink: string;
  secondaryCtaLabel?: string;
  secondaryCtaLink?: string;
  chips: HeroChip[]; // promise rail; empty until Hero → chips is filled
  visual: HeroVisualSources | null; // "Service health · AIOps" asset (Strapi: Hero → visual); null until uploaded
}

export interface Blocker {
  id: string;
  label: string;
}

/** One column of the "AI handles / Engineers own" split panel (Strapi: challenge block → columns). */
export interface SplitColumn {
  id: string;
  name: string;
  icon: SectionImage | null; // the heading icon (Strapi: columns → icon); the circle stays empty until it is uploaded
  items: Blocker[];
}

/** One timeline card of the "Reactive vs proactive" comparison (Strapi: challenge block → timelines). */
export interface SupportTimeline {
  id: string;
  title: string;
  impactLabel: string; // the pill ("User impact: until fixed"); "" when empty
  tone: "muted" | "accent"; // muted = the traditional card, accent = the TechGrit card
  steps: { id: string; label: string }[];
}

export interface IntroSection {
  type: "intro";
  order: number;
  eyebrow: string;
  heading: string; // the block's raw `title` (the section H2); "" until it is filled in Strapi
  description: string; // CMS `subtitle`
  extraTitle: string; // CMS `extraTitle` — headline sentence that doubles as the lede
  chipsLabel: string; // CMS `blockers.name` — only trusted once `heading` is filled (see the components)
  chips: Blocker[];
  columns: SplitColumn[]; // Strapi: challenge block → columns; empty until added
  timelines: SupportTimeline[]; // reactive-vs-proactive timelines (Strapi: challenge block → timelines); empty until added
}

export interface CapabilityBullet {
  id: string;
  text: string;
}

export interface Capability {
  id: string;
  order: number;
  stepLabel: string | null; // this page's own CMS content leaves `categoryLabel` null on a couple of cards
  title: string | null; // and leaves `title` null on others — whichever is present doubles as the heading
  lede: string;
  note?: string; // optional outcome callout — not every capability has one
  icon: SectionImage | null; // CMS card image; null until uploaded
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

export interface LifecycleStage {
  order: number;
  title: string;
  description: string;
  icon: SectionImage | null; // CMS step icon; null until uploaded
}

export interface LifecycleSection {
  type: "lifecycle";
  order: number;
  eyebrow: string; // CMS `title` ("Our Managed Services Lifecycle")
  heading: string; // CMS `extraTitle` — the H2; "" until filled
  lede: string; // CMS `subtitle`; "" until filled
  stages: LifecycleStage[];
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
  eyebrow: string; // CMS `title` ("Why Choose TechGrit?")
  statement?: string; // CMS `extraTitle`
  tiles: ValuePropositionTile[];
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
  items: FaqItem[];
  ctaLabel?: string; // Strapi: PD-FAQ → ctaLabel / ctaLink; absent → the link is omitted
  ctaLink?: string;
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

export type ManagedServicesSection =
  | HeroSection
  | IntroSection
  | CapabilitiesSection
  | LifecycleSection
  | WhySection
  | FaqSection
  | FinalCtaSection;

export interface ManagedServicesPageContent {
  seo: PageSeo | null;
  sections: ManagedServicesSection[];
}
