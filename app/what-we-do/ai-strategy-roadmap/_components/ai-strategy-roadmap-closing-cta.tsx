import { ClosingCta } from "@/components/ui/closing-cta";
import { withSource } from "@/lib/routes";
import type { FinalCtaSection } from "../_data/types";
import { CTA_COPY, CTA_GENERIC_TITLE, CTA_SECONDARY, CTA_SOURCE } from "../_data/fallbacks";

// Closing CTA: the shared v2 panel (button secondary, v2 motion, phone-short labels). Guard: while the banner still carries
// the site-wide generic title the design eyebrow / title / lede show; the primary label follows the same guard (design label). Primary link
// carries ?source=cto-as-a-service; the secondary is the CMS secondary when labelled, else "Talk to an expert".
export function AiStrategyRoadmapClosingCta({ cta }: { cta: FinalCtaSection }) {
  const generic = cta.title.trim().toLowerCase() === CTA_GENERIC_TITLE.toLowerCase();
  const secondary =
    cta.secondaryCtaLabel && cta.secondaryCtaLink
      ? { label: cta.secondaryCtaLabel, link: cta.secondaryCtaLink }
      : { label: CTA_SECONDARY.label, link: CTA_SECONDARY.href };
  return (
    <ClosingCta
      motion="v2"
      shortLabels
      secondaryStyle="button"
      section={{
        eyebrow: generic ? CTA_COPY.eyebrow : cta.eyebrow,
        title: generic ? CTA_COPY.title : cta.title,
        description: generic ? CTA_COPY.description : cta.description,
        ctaLabel: generic ? CTA_COPY.primaryLabel : cta.primaryCtaLabel || CTA_COPY.primaryLabel,
        ctaLink: withSource(cta.primaryCtaLink, CTA_SOURCE),
        secondaryCta: secondary,
      }}
    />
  );
}
