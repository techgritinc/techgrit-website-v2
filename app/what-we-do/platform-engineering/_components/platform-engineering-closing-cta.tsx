import { ClosingCta } from "@/components/ui/closing-cta";
import { withSource } from "@/lib/routes";
import type { FinalCtaSection } from "../_data/types";
import { CTA_SECONDARY, CTA_SOURCE } from "../_data/fallbacks";

// Closing CTA: the shared v2 panel (button secondary, v2 motion, phone-short labels). Primary link carries
// ?source=platform-engineering; the secondary button uses the CMS secondary CTA, else the case-studies fallback.
export function PlatformEngineeringClosingCta({ cta }: { cta: FinalCtaSection }) {
  const secondary = cta.secondaryCtaLabel && cta.secondaryCtaLink ? { label: cta.secondaryCtaLabel, link: cta.secondaryCtaLink } : { label: CTA_SECONDARY.label, link: CTA_SECONDARY.href };
  return (
    <ClosingCta
      motion="v2"
      shortLabels
      secondaryStyle="button"
      section={{
        eyebrow: cta.eyebrow,
        title: cta.title,
        description: cta.description,
        ctaLabel: cta.primaryCtaLabel,
        ctaLink: withSource(cta.primaryCtaLink, CTA_SOURCE),
        secondaryCta: secondary,
      }}
    />
  );
}
