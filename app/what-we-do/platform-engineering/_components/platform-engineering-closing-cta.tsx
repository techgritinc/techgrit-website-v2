import { ClosingCta } from "@/components/ui/closing-cta";
import { withSource } from "@/lib/routes";
import type { FinalCtaSection } from "../_data/types";

// Analytics source appended to the primary link (tracking, not content).
const CTA_SOURCE = "platform-engineering";

// Closing CTA: the shared v2 panel (button secondary, v2 motion, phone-short labels). Primary link carries
// ?source=platform-engineering; the secondary button is the CMS secondary CTA and is omitted when it is empty.
export function PlatformEngineeringClosingCta({ cta }: { cta: FinalCtaSection }) {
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
