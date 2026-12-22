import { fetchCms } from "../fetcher";
import { resolveMediaUrl } from "../../utils/media";
import { hasHeroVisualBand, toHeroVisual } from "../../shared/hero-visual";
import type {
  StrapiDataAiEngineeringCtaBannerSection,
  StrapiDataAiEngineeringFaqSection,
  StrapiDataAiEngineeringHeroSection,
  StrapiDataAiEngineeringPage,
  StrapiDataAiEngineeringSection,
  StrapiFeature,
  StrapiMedia,
  StrapiDataAiEngineeringCapabilitiesSection,
  StrapiDataAiEngineeringChallengesSection,
  StrapiServiceDetailSection,
} from "../../types/data-ai-engineering-types";
import type {
  Blocker,
  Capability,
  CapabilitiesSection,
  DataAiEngineeringPageContent,
  DataAiEngineeringSection,
  FaqSection,
  FinalCtaSection,
  HeroSection,
  IndustriesSection,
  IntroSection,
  LifecycleSection,
  ModernizationStrategy,
  OutcomeSection,
  SectionImage,
  StrategiesSection,
  ValuePropositionTile,
  WhySection,
} from "@/app/what-we-do/data-ai-engineering/_data/types";
import { toSeoSocial } from "../../utils/seo";

const DATA_AI_ENGINEERING_ENDPOINT = "/api/pages/by-slug/data-and-ai-engineering";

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

function toBlockers(features: StrapiFeature[]): Blocker[] {
  return features.map((f) => ({ id: String(f.id), label: f.title }));
}

function toHeroSection(section: StrapiDataAiEngineeringHeroSection, order: number): HeroSection {
  return {
    type: "hero",
    order,
    eyebrow: section.badgeLabel,
    title: section.title,
    titleHighlight: section.highlightTitle,
    subtitle: section.subtitle,
    primaryCtaLabel: section.primaryBtnLabel,
    primaryCtaLink: section.primaryBtnLink,
    secondaryCtaLabel: section.secondaryBtnLabel ?? undefined,
    secondaryCtaLink: section.secondaryBtnLink ?? undefined,
    image: toImage(section.backgroundImage),
    chips: (section.chips ?? []).map((c) => c.title?.trim() ?? "").filter(Boolean),
    visual: toHeroVisual(section.visual),
    // No phone file uploaded -> no visual on phones (the shared mapper would otherwise borrow the tablet/desktop one).
    visualOnMobile: hasHeroVisualBand(section.visual, "mobile"),
  };
}

// This page's own occurrence has shipped `blockers: null` (unlike the sibling
// AI-Accelerated Modernization page, whose occurrences always carry a populated
// `blockers` object) — chipsLabel/chips fall back to empty rather than fabricating a
// label or chip data, matching the Software Product Engineering sibling's identical
// null-blockers handling.
function toIntroSection(section: StrapiDataAiEngineeringChallengesSection, order: number): IntroSection {
  return {
    type: "intro",
    order,
    eyebrow: section.eyebrow ?? section.title,
    title: section.extraTitle ?? section.title,
    description: section.subtitle,
    highlight: section.highlightTitle?.trim() || undefined,
    chipsLabel: section.blockers?.name ?? "",
    chips: section.blockers ? toBlockers(section.blockers.features) : [],
    // The principle's four requirement columns are the blockers' features (title, subtitle, icon).
    requirements: (section.blockers?.features ?? [])
      .filter((f) => f.title?.trim() && f.subtitle?.trim())
      .map((f) => ({ id: String(f.id), title: f.title.trim(), text: (f.subtitle ?? "").trim(), icon: toIconImage(f.icon) })),
  };
}

function toCapabilitiesSection(section: StrapiDataAiEngineeringCapabilitiesSection, order: number): CapabilitiesSection {
  const capabilities: Capability[] = section.capabilityCard.map((card, index) => ({
    id: String(card.id),
    order: index + 1,
    stepLabel: card.categoryLabel,
    title: card.title,
    lede: card.subtitle,
    note: card.structureInfo?.description,
    bullets: card.features.map((f) => ({ id: String(f.id), text: f.title })),
    icon: toImage(card.image ?? undefined),
    shortLabel: card.shortLabel?.trim() || undefined,
  }));

  return {
    type: "capabilities",
    order,
    eyebrow: section.badgeLabel ?? "",
    title: section.title,
    description: section.subtitle,
    footnote: section.footnote?.trim() || undefined,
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
    stepLabel: step.stepLabel?.trim() || undefined,
  }));

  return {
    type: "why",
    order,
    eyebrow: section.serviceLabel ?? "",
    title: section.title,
    lede: section.subtitle?.trim() || undefined,
    tiles,
  };
}

// The CMS doesn't currently supply a destination for every industry card — render a
// plain (non-clickable) tile when absent rather than guessing a route, same precedent
// as both sibling "What We Do" pages' own industries mapping.
function toIndustriesSection(section: StrapiServiceDetailSection, order: number): IndustriesSection {
  return {
    type: "industries",
    order,
    eyebrow: section.serviceLabel ?? "",
    title: section.title,
    industries: section.approachSteps.map((step, index) => ({
      order: index + 1,
      icon: toIconImage(step.icon),
      name: step.title,
      description: step.subtitle ?? "",
    })),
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
    lede: section.extraTitle?.trim() || undefined,
    highlight: section.highlightTitle?.trim() || undefined,
    tableLabel: section.tableLabel?.trim() || undefined,
    rows: (section.comparisonRows ?? [])
      .map((r) => ({ kicker: r.kicker?.trim() ?? "", label: r.label?.trim() ?? "" }))
      .filter((r) => r.label),
    ctaLabel: section.ctaLabel?.trim() || undefined,
    ctaLink: section.ctaLink?.trim() || undefined,
    // With the `PD-whyTechGrit` variant the block's approachSteps are the coverage-matrix columns
    // (title = column label, subtitle = tooltip, icon).
    columns: section.approachSteps.map((step) => ({ title: step.title, tip: step.subtitle ?? "", icon: toIconImage(step.icon) })),
  };
}

function toServiceDetailSection(section: StrapiServiceDetailSection, order: number): DataAiEngineeringSection | null {
  switch (section.variant) {
    case "PD-modernizationLifecycle":
      return toLifecycleSection(section, order);
    case "PD-strategiesWeSupport":
      return toStrategiesSection(section, order);
    case "PD-whyAI-assistedModernization":
      return section.approachSteps.length > 0 ? toWhySection(section, order) : toOutcomeSection(section, order);
    case "PD-IndustriesWeModernize":
      return toIndustriesSection(section, order);
    case "PD-whyTechGrit":
      return toOutcomeSection(section, order);
    default:
      return null;
  }
}

function toFaqSection(section: StrapiDataAiEngineeringFaqSection, order: number): FaqSection {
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
// data, just the other field on the same response — never a fabricated destination or
// label; only renders a secondary button when the CMS has actually labeled one.
function toCtaSection(section: StrapiDataAiEngineeringCtaBannerSection, order: number): FinalCtaSection {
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

function toSection(raw: StrapiDataAiEngineeringSection, order: number): DataAiEngineeringSection | null {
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

// Called directly from the (async) Data & AI Engineering Server Component
// (await getDataAiEngineeringData()) — runs on the server for every request, so CMS
// edits show up on the next page load with no rebuild. Mirrors both sibling "What We
// Do" pages' own fetchers exactly: the dynamic zone returns a variable-length,
// variable-order list with repeating component types (service-detail x5), so sections
// are mapped in the CMS's own returned order rather than picked by fixed slot; any
// section type the page doesn't render (or a genuinely malformed entry) is dropped.
// This page has no static fallback content: getDataAiEngineeringData() returns null
// when the CMS is unreachable or returns no usable sections, and the page itself calls
// notFound() in that case.
export async function getDataAiEngineeringData(): Promise<DataAiEngineeringPageContent | null> {
  const data = await fetchCms<StrapiDataAiEngineeringPage>(DATA_AI_ENGINEERING_ENDPOINT);
  if (!data) return null;

  const rawSections = data.sections ?? [];
  const sections = rawSections
    .map((raw, index) => toSection(raw, index + 1))
    .filter((section): section is DataAiEngineeringSection => section !== null);

  if (sections.length === 0) return null;

  return {
    seo: data.seo ? { metaTitle: data.seo.metaTitle, metaDescription: data.seo.metaDescription, social: toSeoSocial(data.seo) } : null,
    sections,
  };
}
