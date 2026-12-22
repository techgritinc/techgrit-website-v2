import { fetchCms } from "../fetcher";
import { resolveMediaUrl } from "../../utils/media";
import { toHeroVisual } from "../../shared/hero-visual";
import type {
  StrapiAiStrategyRoadmapCtaBannerSection,
  StrapiAiStrategyRoadmapFaqSection,
  StrapiAiStrategyRoadmapHeroSection,
  StrapiAiStrategyRoadmapPage,
  StrapiAiStrategyRoadmapSection,
  StrapiFeature,
  StrapiMedia,
  StrapiAiStrategyRoadmapCapabilitiesSection,
  StrapiAiStrategyRoadmapChallengesSection,
  StrapiServiceDetailSection,
} from "../../types/ai-strategy-roadmap-types";
import type {
  AdvisorySegmentCard,
  AdvisorySegmentsSection,
  Capability,
  CapabilitiesSection,
  TriggerChip,
  FaqSection,
  FinalCtaSection,
  HeroSection,
  IntroSection,
  LifecycleSection,
  AiStrategyRoadmapPageContent,
  AiStrategyRoadmapSection,
  SectionImage,
  ValuePropositionTile,
  WhySection,
} from "@/app/what-we-do/ai-strategy-roadmap/_data/types";
import { toSeoSocial } from "../../utils/seo";

const AI_STRATEGY_ROADMAP_ENDPOINT = "/api/pages/by-slug/ai-strategy-roadmap";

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
function toChips(features: StrapiFeature[]): TriggerChip[] {
  return features.map((f) => ({ id: String(f.id), label: f.title ?? "", icon: toIconImage(f.icon) }));
}

function toHeroSection(section: StrapiAiStrategyRoadmapHeroSection, order: number): HeroSection {
  return {
    type: "hero",
    order,
    eyebrow: (section.badgeLabel ?? "").trim(),
    title: section.title,
    titleHighlight: section.highlightTitle ?? "",
    subtitle: section.subtitle,
    primaryCtaLabel: section.primaryBtnLabel,
    primaryCtaLink: section.primaryBtnLink,
    secondaryCtaLabel: section.secondaryBtnLabel?.trim() || undefined,
    secondaryCtaLink: section.secondaryBtnLink?.trim() || undefined,
    visual: toHeroVisual(section.visual),
    proofStats: (section.proofStats ?? [])
      .filter((p): p is typeof p & { value: string; label: string } => Boolean(p.value?.trim() && p.label?.trim()))
      .map((p) => ({ value: p.value.trim(), label: p.label.trim() })),
  };
}

// Same as the design mapper: eyebrow = block `eyebrow`, else the block `title`. `extraTitle` ("" while empty) falls back to the design H2.
function toIntroSection(section: StrapiAiStrategyRoadmapChallengesSection, order: number): IntroSection {
  return {
    type: "intro",
    order,
    eyebrow: section.eyebrow ?? section.title,
    title: section.extraTitle?.trim() ?? "",
    ctaLabel: section.ctaLabel?.trim() ?? "",
    ctaLink: section.ctaLink?.trim() ?? "",
    chips: section.blockers ? toChips(section.blockers.features) : [],
  };
}

function toCapabilitiesSection(section: StrapiAiStrategyRoadmapCapabilitiesSection, order: number): CapabilitiesSection {
  const capabilities: Capability[] = section.capabilityCard.map((card, index) => ({
    id: String(card.id),
    order: index + 1,
    stepLabel: card.categoryLabel,
    title: card.title.trim(),
    lede: card.subtitle,
    note: card.note?.trim() || undefined,
    icon: toImage(card.image ?? undefined),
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
      tag: step.tag?.trim() || undefined,
    })),
  };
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

function toAdvisorySegmentsSection(section: StrapiServiceDetailSection, order: number): AdvisorySegmentsSection {
  const cards: AdvisorySegmentCard[] = section.approachSteps.map((step, index) => ({
    id: String(step.id),
    order: index + 1,
    icon: toIconImage(step.icon),
    name: step.title,
    description: step.subtitle ?? "",
  }));

  return {
    type: "advisorySegments",
    order,
    eyebrow: section.serviceLabel ?? "",
    title: section.title,
    cards,
  };
}

function toServiceDetailSection(section: StrapiServiceDetailSection, order: number): AiStrategyRoadmapSection | null {
  switch (section.variant) {
    case "PD-modernizationLifecycle":
      return toLifecycleSection(section, order);
    case "PD-whyAI-assistedModernization":
      return toWhySection(section, order);
    case "PD-IndustriesWeModernize":
      return toAdvisorySegmentsSection(section, order);
    default:
      return null;
  }
}

// The CMS's own `title` field for this component reads as a short label ("Frequently
// asked questions") rather than the punchy headline the reference design puts in the
// big H2, while `subtitle` carries that headline — same title→eyebrow, subtitle→heading
// swap the sibling "What We Do" pages' own FAQ sections already use.
function toFaqSection(section: StrapiAiStrategyRoadmapFaqSection, order: number): FaqSection {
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

// Same swapped-field CMS quirk as the sibling "What We Do" pages' own CTA banners:
// `primaryCtaLink` has shipped null while the real destination landed in
// `secondaryCtaLink` (with `secondaryCtaLabel` also null). Falls back to the mis-filed
// link — still genuine CMS data, just the other field on the same response; only renders
// a secondary button when the CMS has actually labeled one.
function toCtaSection(section: StrapiAiStrategyRoadmapCtaBannerSection, order: number): FinalCtaSection {
  const primaryCtaLink = section.primaryCtaLink ?? section.secondaryCtaLink ?? "";
  // A secondary shows whenever the CMS labelled it (the mis-filed-link case has no label). It may legitimately share the primary link.
  const hasSecondary = Boolean(section.secondaryCtaLabel?.trim() && section.secondaryCtaLink?.trim());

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

function toSection(raw: StrapiAiStrategyRoadmapSection, order: number): AiStrategyRoadmapSection | null {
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

// Called directly from the (async) AI Strategy & Roadmap Server Component
// (await getAiStrategyRoadmapData()) — runs on the server for every request, so CMS
// edits show up on the next page load with no rebuild. Mirrors the sibling "What We Do"
// pages' own fetchers exactly: the dynamic zone returns a variable-length, variable-order
// list with repeating component types, so sections are mapped in the CMS's own returned
// order rather than picked by fixed slot; any section type the page doesn't render (or a
// genuinely malformed entry) is dropped. This page has no static fallback content:
// getAiStrategyRoadmapData() returns null when the CMS is unreachable or returns no
// usable sections, and the page itself calls notFound() in that case.
export async function getAiStrategyRoadmapData(): Promise<AiStrategyRoadmapPageContent | null> {
  const data = await fetchCms<StrapiAiStrategyRoadmapPage>(AI_STRATEGY_ROADMAP_ENDPOINT);
  if (!data) return null;

  const rawSections = data.sections ?? [];
  const sections = rawSections
    .map((raw, index) => toSection(raw, index + 1))
    .filter((section): section is AiStrategyRoadmapSection => section !== null);

  if (sections.length === 0) return null;

  return {
    seo: data.seo ? { metaTitle: data.seo.metaTitle, metaDescription: data.seo.metaDescription, social: toSeoSocial(data.seo) } : null,
    sections,
  };
}
