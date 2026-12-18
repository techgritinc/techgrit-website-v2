import { ClosingCta } from "@/components/ui/closing-cta";
import { withSource } from "@/lib/routes";
import type { FinalCtaSection } from "../_data/types";
import { CTA_SOURCE } from "../_data/tracking";

// Closing CTA: the shared v2 panel (button secondary, v2 motion, phone-short labels). Every part (eyebrow, title, lede,
// primary label, secondary button) is the CMS banner's, exactly as entered; the secondary is omitted when it is not
// labelled. The primary link carries ?source=cto-as-a-service.
export function AiStrategyRoadmapClosingCta({ cta }: { cta: FinalCtaSection }) {
  const secondary = cta.secondaryCtaLabel && cta.secondaryCtaLink ? { label: cta.secondaryCtaLabel, link: cta.secondaryCtaLink } : undefined;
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
