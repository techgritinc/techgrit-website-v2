import { fetchCms } from "../fetcher";
import { resolveMediaUrl } from "../../utils/media";
import { toHeroVisual } from "../../shared/hero-visual";
import type {
  StrapiPlatformEngineeringCtaBannerSection,
  StrapiPlatformEngineeringFaqSection,
  StrapiPlatformEngineeringHeroSection,
  StrapiPlatformEngineeringPage,
  StrapiPlatformEngineeringSection,
  StrapiMedia,
  StrapiPlatformEngineeringCapabilitiesSection,
  StrapiPlatformEngineeringChallengesSection,
  StrapiServiceDetailSection,
} from "../../types/platform-engineering-types";
import type {
  Capability,
  CapabilitiesSection,
  FaqSection,
  FinalCtaSection,
  HeroSection,
  IntroSection,
  LifecycleSection,
  ModernizationStrategy,
  OutcomeSection,
  PlatformEngineeringPageContent,
  PlatformEngineeringSection,
  SectionImage,
  StrategiesSection,
  ValuePropositionTile,
  WhySection,
} from "@/app/what-we-do/platform-engineering/_data/types";
import { toSeoSocial } from "../../utils/seo";

const PLATFORM_ENGINEERING_ENDPOINT = "/api/pages/by-slug/platform-engineering";

function toImage(media: StrapiMedia[] | undefined): SectionImage | null {
  const first = media?.[0];
  if (!first) return null;
  return {
    url: resolveMediaUrl(first.url),
    alternativeText: first.alternativeText ?? "",
    width: first.width,
    height: first.height,
  };
}

function toIconImage(media: StrapiMedia | null): SectionImage | null {
  if (!media) return null;
  return {
    url: resolveMediaUrl(media.url),
    alternativeText: media.alternativeText ?? "",
    width: media.width,
    height: media.height,
  };
}

// A pill label is short; today's Strapi content instead has the long headline in `badgeLabel` (spec Q2).
const PILL_MAX = 40;

// Hero field roles. Standard (target) shape: pill = badgeLabel, headline = title (+ highlightTitle), lede = subtitle.
// Legacy shape still in Strapi today: headline = badgeLabel, lede = title, no pill. The shape is detected from the
// badge length, so the content move (cms-spec D1) can ship before or after this code.
function toHeroSection(section: StrapiPlatformEngineeringHeroSection, order: number): HeroSection {
  const badge = section.badgeLabel?.trim() ?? "";
  const legacy = badge.length > PILL_MAX;
  return {
    type: "hero",
    order,
    pill: legacy ? "" : badge,
    headline: legacy ? badge : (section.title?.trim() ?? ""),
    headlineHighlight: legacy ? "" : (section.highlightTitle?.trim() ?? ""),
    lede: legacy ? (section.title?.trim() ?? "") : (section.subtitle?.trim() ?? ""),
    primaryCtaLabel: section.primaryBtnLabel,
    primaryCtaLink: section.primaryBtnLink,
    secondaryCtaLabel: section.secondaryBtnLabel ?? undefined,
    secondaryCtaLink: section.secondaryBtnLink ?? undefined,
    chips: (section.chips ?? []).map((c) => (c.label ?? c.title)?.trim() ?? "").filter(Boolean),
    visual: toHeroVisual(section.visual),
  };
}

// Intro block: eyebrow (CMS eyebrow, else the block title), H2 = extraTitle (empty until filled), lede = subtitle.
// The before/after diagram is built in code (no CMS media).
function toIntroSection(section: StrapiPlatformEngineeringChallengesSection, order: number): IntroSection {
  return {
    type: "intro",
    order,
    eyebrow: section.eyebrow?.trim() || section.title,
    title: section.extraTitle?.trim() ?? "",
    description: section.subtitle,
  };
}

// This page's own occurrence has shipped `subtitle: null` and `badgeLabel: null` —
// falls back to empty rather than fabricating a description or eyebrow label.
function toCapabilitiesSection(section: StrapiPlatformEngineeringCapabilitiesSection, order: number): CapabilitiesSection {
  const capabilities: Capability[] = section.capabilityCard.map((card, index) => ({
    id: String(card.id),
    order: index + 1,
    stepLabel: card.categoryLabel,
    title: card.title,
    lede: card.subtitle,
    note: card.structureInfo?.description,
    icon: toImage(card.image ?? undefined),
    bullets: card.features.map((f) => ({ id: String(f.id), text: f.title })),
  }));

  return {
    type: "capabilities",
    order,
    eyebrow: section.badgeLabel ?? "",
    title: section.title,
    description: section.subtitle ?? "",
    capabilities,
  };
}

function toLifecycleSection(section: StrapiServiceDetailSection, order: number): LifecycleSection {
  return {
    type: "lifecycle",
    order,
    eyebrow: section.serviceLabel ?? "",
    title: section.title,
    stages: section.approachSteps.map((step, index) => ({
      order: index + 1,
      title: step.title,
      description: step.subtitle ?? "",
    })),
  };
}

function toStrategiesSection(section: StrapiServiceDetailSection, order: number): StrategiesSection {
  const strategies: ModernizationStrategy[] = section.approachSteps.map((step, index) => ({
    order: index + 1,
    name: step.title,
    description: step.subtitle ?? "",
    icon: toIconImage(step.icon),
    href: step.link?.trim() || undefined,
  }));

  return {
    type: "strategies",
    order,
    eyebrow: section.serviceLabel ?? "",
    title: section.title,
    headline: section.extraTitle?.trim() ?? "",
    ctaLabel: section.ctaLabel?.trim() || undefined,
    ctaLink: section.ctaLink?.trim() || undefined,
    strategies,
  };
}

function toWhySection(section: StrapiServiceDetailSection, order: number): WhySection {
  const tiles: ValuePropositionTile[] = section.approachSteps.map((step, index) => ({
    order: index + 1,
    icon: toIconImage(step.icon),
    title: step.title,
    description: step.subtitle ?? "",
  }));

  return {
    type: "why",
    order,
    eyebrow: section.serviceLabel ?? "",
    title: section.title,
    headline: section.extraTitle?.trim() ?? "",
    lede: section.subtitle?.trim() ?? "",
    tiles,
  };
}

// An occurrence of `service-detail` with zero `approachSteps` is a plain heading +
// description block (the Outcome primitive), not a tile grid — same distinction both
// sibling pages' own mappers already make for their respective "Why TechGrit?" block.
function toOutcomeSection(section: StrapiServiceDetailSection, order: number): OutcomeSection {
  return {
    type: "outcome",
    order,
    eyebrow: section.serviceLabel ?? undefined,
    heading: section.title,
    description: section.subtitle ?? "",
    chips: [],
  };
}

// "Why Choose TechGrit?" authored with the `PD-whyTechGrit` variant: the chips are the approachSteps titles.
function toWhyTechGritSection(section: StrapiServiceDetailSection, order: number): OutcomeSection {
  return { ...toOutcomeSection(section, order), chips: section.approachSteps.map((s) => s.title?.trim()).filter(Boolean) };
}

function toServiceDetailSection(section: StrapiServiceDetailSection, order: number): PlatformEngineeringSection | null {
  switch (section.variant) {
    case "PD-modernizationLifecycle":
      return toLifecycleSection(section, order);
    case "PD-strategiesWeSupport":
      return toStrategiesSection(section, order);
    case "PD-whyAI-assistedModernization":
      return section.approachSteps.length > 0 ? toWhySection(section, order) : toOutcomeSection(section, order);
    case "PD-whyTechGrit":
      return toWhyTechGritSection(section, order);
    default:
      return null;
  }
}

function toFaqSection(section: StrapiPlatformEngineeringFaqSection, order: number): FaqSection {
  return {
    type: "faq",
    order,
    eyebrow: section.title,
    title: section.subtitle ?? "",
    ctaLabel: section.ctaLabel?.trim() || undefined,
    ctaLink: section.ctaLink?.trim() || undefined,
    items: section.questions.map((q, index) => ({
      id: String(q.id),
      question: q.question,
      answer: q.answer,
      defaultOpen: index === 0,
    })),
  };
}

// Same swapped-field CMS quirk as both sibling pages' own CTA banners: `primaryCtaLink`
// has shipped null while the real destination landed in `secondaryCtaLink` (with
// `secondaryCtaLabel` also null). Falls back to the mis-filed link — still genuine CMS
// data, just the other field on the same response — never a hardcoded destination; only
// renders a secondary button when the CMS has actually labeled one.
function toCtaSection(section: StrapiPlatformEngineeringCtaBannerSection, order: number): FinalCtaSection {
  const primaryCtaLink = section.primaryCtaLink ?? section.secondaryCtaLink ?? "";
  const hasSecondary = Boolean(section.secondaryCtaLabel) && Boolean(section.secondaryCtaLink) && section.secondaryCtaLink !== primaryCtaLink;

  return {
    type: "finalCta",
    order,
    eyebrow: section.badgeLabel,
    title: section.title,
    description: section.subtitle,
    primaryCtaLabel: section.primaryCtaLabel ?? "",
    primaryCtaLink,
    secondaryCtaLabel: hasSecondary ? section.secondaryCtaLabel! : undefined,
    secondaryCtaLink: hasSecondary ? section.secondaryCtaLink! : undefined,
  };
}

function toSection(raw: StrapiPlatformEngineeringSection, order: number): PlatformEngineeringSection | null {
  switch (raw.__component) {
    case "page-reusable-sections.hero":
      return toHeroSection(raw, order);
    case "page-reusable-sections.modernization-challenges":
      return toIntroSection(raw, order);
    case "page-reusable-sections.pd-modernization-capabilities":
      return toCapabilitiesSection(raw, order);
    case "page-reusable-sections.service-detail":
      return toServiceDetailSection(raw, order);
    case "page-reusable-sections.pd-faq":
      return toFaqSection(raw, order);
    case "page-reusable-sections.cta-banner":
      return toCtaSection(raw, order);
    default:
      return null;
  }
}

// Called directly from the (async) Platform Engineering Server Component
// (await getPlatformEngineeringData()) — runs on the server for every request, so CMS
// edits show up on the next page load with no rebuild. Mirrors both sibling "What We Do"
// pages' own fetchers exactly: the dynamic zone returns a variable-length, variable-order
// list with repeating component types (service-detail x5), so sections are mapped in the
// CMS's own returned order rather than picked by fixed slot; any section type the page
// doesn't render (or a genuinely malformed entry) is dropped. This page has no static
// fallback content: getPlatformEngineeringData() returns null when the CMS is
// unreachable or returns no usable sections, and the page itself calls notFound() in
// that case.
export async function getPlatformEngineeringData(): Promise<PlatformEngineeringPageContent | null> {
  const data = await fetchCms<StrapiPlatformEngineeringPage>(PLATFORM_ENGINEERING_ENDPOINT);
  if (!data) return null;

  const rawSections = data.sections ?? [];
  const sections = rawSections
    .map((raw, index) => toSection(raw, index + 1))
    .filter((section): section is PlatformEngineeringSection => section !== null);

  if (sections.length === 0) return null;

  return {
    seo: data.seo ? { metaTitle: data.seo.metaTitle, metaDescription: data.seo.metaDescription, social: toSeoSocial(data.seo) } : null,
    sections,
  };
}
