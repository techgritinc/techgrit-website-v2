import { fetchCms } from "../fetcher";
import { resolveMediaUrl } from "../../utils/media";
import { toHeroVisual } from "../../shared/hero-visual";
import type {
  StrapiStartupsCtaBannerSection,
  StrapiStartupsFaqSection,
  StrapiStartupsHeroSection,
  StrapiStartupsPage,
  StrapiStartupsSection,
  StrapiBlocks,
  StrapiFeature,
  StrapiHeroChip,
  StrapiMedia,
  StrapiStartupsCapabilitiesSection,
  StrapiStartupsChallengesSection,
  StrapiServiceDetailSection,
} from "../../types/startups-types";
import type {
  Challenge,
  Capability,
  CapabilitiesSection,
  FaqSection,
  FinalCtaSection,
  FounderSegmentCard,
  GrowthJourneySection,
  GrowthStage,
  HeroSection,
  HeroStep,
  IntroSection,
  SectionImage,
  StartupsPageContent,
  StartupsSection,
  ValuePropositionTile,
  WhoWeHelpSection,
  WhySection,
} from "@/app/what-we-do/startups/_data/types";
import { capabilityAnchor } from "@/app/what-we-do/startups/_data/helpers";
import { toSeoSocial } from "../../utils/seo";

const STARTUPS_ENDPOINT = "/api/pages/by-slug/startups";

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

// Chips render exactly as the CMS returns them (design parity). Any stray/leftover chip is a content fix in Strapi (cms-spec).
function toChips(features: StrapiFeature[]): Challenge[] {
  return features.map((f) => ({ id: String(f.id), label: f.title ?? "" }));
}

/** Plain text of a Strapi rich-text ("blocks") field, or a plain string. */
function blocksToText(value: StrapiBlocks | string | null | undefined): string {
  if (!value) return "";
  if (typeof value === "string") return value.trim();
  return value
    .map((block) => (block.children ?? []).map((c) => c.text ?? "").join(""))
    .join(" ")
    .trim();
}

// Hero → chips are the growth staircase: title = step, subtitle = outcome line, description = stage tag, ctaLink = anchor.
function toHeroSteps(chips: StrapiHeroChip[] | null | undefined): HeroStep[] {
  return (chips ?? [])
    .filter((c) => c.title?.trim())
    .map((c) => ({
      id: String(c.id),
      name: c.title.trim(),
      sub: c.subtitle?.trim() ?? "",
      stage: blocksToText(c.description),
      href: c.ctaLink?.trim() ?? "",
      icon: toIconImage(c.icon ?? null),
    }));
}

function toHeroSection(section: StrapiStartupsHeroSection, order: number): HeroSection {
  return {
    type: "hero",
    order,
    eyebrow: section.badgeLabel ?? "",
    title: section.title ?? "",
    titleHighlight: section.highlightTitle ?? "",
    subtitle: section.subtitle ?? "",
    primaryCtaLabel: section.primaryBtnLabel ?? "",
    primaryCtaLink: section.primaryBtnLink ?? "",
    secondaryCtaLabel: section.secondaryBtnLabel?.trim() || undefined,
    secondaryCtaLink: section.secondaryBtnLink?.trim() || undefined,
    steps: toHeroSteps(section.chips),
    visual: toHeroVisual(section.visual),
    visualCaption: section.visualCaption?.trim() || undefined,
    capabilityAnchors: [], // filled once every section is mapped (see getStartupsData)
  };
}

function toIntroSection(section: StrapiStartupsChallengesSection, order: number): IntroSection {
  return {
    type: "intro",
    order,
    eyebrow: section.eyebrow ?? section.title, // same as the design mapper
    title: section.extraTitle?.trim() ?? "",
    description: section.subtitle?.trim() ?? "",
    chipsLabel: section.blockers?.name?.trim() ?? "",
    chips: section.blockers ? toChips(section.blockers.features) : [],
    ctaLabel: section.ctaLabel?.trim() || undefined,
    ctaLink: section.ctaLink?.trim() || undefined,
  };
}

// The last stage card is visually highlighted on this page — a presentational rule the component applies by
// position, not content the CMS supplies.
function toGrowthJourneySection(section: StrapiStartupsCapabilitiesSection, order: number): GrowthJourneySection {
  const stages: GrowthStage[] = section.capabilityCard.map((card, index) => ({
    id: String(card.id),
    order: index + 1,
    badgeLabel: card.categoryLabel,
    title: (card.title ?? "").trim(),
    lede: card.subtitle?.trim() ?? "",
    bullets: card.features.map((f) => ({ id: String(f.id), text: (f.title ?? "").trim() })),
    icon: toImage(card.image ?? undefined),
  }));

  return {
    type: "growthJourney",
    order,
    eyebrow: section.badgeLabel ?? "",
    title: section.title,
    lede: section.subtitle?.trim() ?? "",
    stages,
  };
}

function toCapabilitiesSection(section: StrapiStartupsCapabilitiesSection, order: number): CapabilitiesSection {
  const capabilities: Capability[] = section.capabilityCard.map((card, index) => ({
    id: String(card.id),
    order: index + 1,
    stepLabel: card.categoryLabel,
    title: (card.title ?? "").trim(),
    lede: card.subtitle?.trim() ?? "",
    bullets: card.features.map((f) => ({ id: String(f.id), text: (f.title ?? "").trim() })),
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

// `page-reusable-sections.pd-modernization-capabilities` occurs twice on this page with
// no `variant` field to tell them apart (unlike `service-detail` below) — distinguished
// by `badgeLabel`, the only stable per-occurrence signal the CMS provides. Confirmed live
// (2026-08-26): "We grow with you" → growth journey, "What we build for startups" →
// capabilities. If the CMS ever changes either badgeLabel, this will silently fall through
// to the `default: capabilities` branch — same class of risk every sibling "What We Do"
// page's own header.ts/footer.ts title-matching already carries.
function toModernizationCapabilitiesSection(
  section: StrapiStartupsCapabilitiesSection,
  order: number,
): StartupsSection {
  switch (section.badgeLabel) {
    case "We grow with you":
      return toGrowthJourneySection(section, order);
    default:
      return toCapabilitiesSection(section, order);
  }
}

function toWhySection(section: StrapiServiceDetailSection, order: number): WhySection {
  const tiles: ValuePropositionTile[] = section.approachSteps.map((step, index) => ({
    id: String(step.id),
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
    tiles,
  };
}

function toWhoWeHelpSection(section: StrapiServiceDetailSection, order: number): WhoWeHelpSection {
  const segments: FounderSegmentCard[] = section.approachSteps.map((step, index) => ({
    id: String(step.id),
    order: index + 1,
    icon: toIconImage(step.icon),
    name: step.title,
    description: step.subtitle ?? "",
  }));

  return {
    type: "whoWeHelp",
    order,
    eyebrow: section.serviceLabel ?? "",
    title: section.title,
    segments,
  };
}

function toServiceDetailSection(section: StrapiServiceDetailSection, order: number): StartupsSection | null {
  switch (section.variant) {
    case "PD-whyAI-assistedModernization":
      return toWhySection(section, order);
    case "PD-IndustriesWeModernize":
      return toWhoWeHelpSection(section, order);
    default:
      return null;
  }
}

function toFaqSection(section: StrapiStartupsFaqSection, order: number): FaqSection {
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

// Same swapped-field CMS quirk as every sibling "What We Do" page's own CTA banner:
// `primaryCtaLink` has shipped null while the real destination landed in
// `secondaryCtaLink` (with `secondaryCtaLabel` also null). Falls back to the mis-filed
// link — still genuine CMS data, just the other field on the same response; only renders
// a secondary button when the CMS has actually labeled one.
function toCtaSection(section: StrapiStartupsCtaBannerSection, order: number): FinalCtaSection {
  const primaryCtaLink = section.primaryCtaLink ?? section.secondaryCtaLink ?? "";
  // A secondary shows whenever the CMS labelled it (the mis-filed-link case has no label). It may legitimately share the primary link.
  const hasSecondary = Boolean(section.secondaryCtaLabel?.trim() && section.secondaryCtaLink?.trim());

  return {
    type: "finalCta",
    order,
    eyebrow: section.badgeLabel ?? "",
    title: section.title,
    description: section.subtitle ?? "",
    primaryCtaLabel: section.primaryCtaLabel ?? "",
    primaryCtaLink,
    secondaryCtaLabel: hasSecondary ? section.secondaryCtaLabel! : undefined,
    secondaryCtaLink: hasSecondary ? section.secondaryCtaLink! : undefined,
  };
}

function toSection(raw: StrapiStartupsSection, order: number): StartupsSection | null {
  switch (raw.__component) {
    case "page-reusable-sections.hero":
      return toHeroSection(raw, order);
    case "page-reusable-sections.modernization-challenges":
      return toIntroSection(raw, order);
    case "page-reusable-sections.pd-modernization-capabilities":
      return toModernizationCapabilitiesSection(raw, order);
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

// The hero staircase links to capability rows, so its anchors are derived from the capabilities section once every
// section is mapped.
function resolveCrossSection(sections: StartupsSection[]): void {
  const hero = sections.find((s): s is HeroSection => s.type === "hero");
  const capabilities = sections.find((s): s is CapabilitiesSection => s.type === "capabilities");
  if (hero && capabilities) hero.capabilityAnchors = capabilities.capabilities.map((c) => capabilityAnchor(c.stepLabel));
}

// Called directly from the (async) Startups Server Component (await getStartupsData()) —
// runs on the server for every request, so CMS edits show up on the next page load with
// no rebuild. Mirrors every sibling "What We Do" page's own fetcher exactly: the dynamic
// zone returns a variable-length, variable-order list with repeating component types, so
// sections are mapped in the CMS's own returned order rather than picked by fixed slot;
// any section type the page doesn't render (or a genuinely malformed entry) is dropped —
// this page's CMS response has no "related services"-style component at all, so that
// section simply doesn't render, same as it doesn't for the AI Strategy & Roadmap sibling.
// This page has no static fallback content: getStartupsData() returns null when the CMS
// is unreachable or returns no usable sections, and the page itself calls notFound() in
// that case.
export async function getStartupsData(): Promise<StartupsPageContent | null> {
  const data = await fetchCms<StrapiStartupsPage>(STARTUPS_ENDPOINT);
  if (!data) return null;

  const rawSections = data.sections ?? [];
  const sections = rawSections
    .map((raw, index) => toSection(raw, index + 1))
    .filter((section): section is StartupsSection => section !== null);

  if (sections.length === 0) return null;

  resolveCrossSection(sections);

  return {
    seo: data.seo ? { metaTitle: data.seo.metaTitle, metaDescription: data.seo.metaDescription, social: toSeoSocial(data.seo) } : null,
    sections,
  };
}
