import { ClosingCta } from "@/components/ui/closing-cta";
import { withSource } from "@/lib/routes";
import type { FinalCtaSection } from "../_data/types";
import { CTA_EYEBROW, CTA_SECONDARY } from "../_data/fallbacks";

const norm = (s: string) => s.trim().toLowerCase().replace(/[.\s]+/g, " ");

// Closing CTA: shared v2 ClosingCta (button secondary, v2 motion, short phone labels). The primary link carries
// ?source=managed-services; the CMS repeats the headline as the eyebrow, so then the design's eyebrow applies; the
// secondary falls back to the case studies while the CMS secondary CTA is empty.
export function ManagedServicesClosingCta({ cta }: { cta: FinalCtaSection }) {
  const eyebrow = !cta.eyebrow || norm(cta.eyebrow) === norm(cta.title) ? CTA_EYEBROW : cta.eyebrow;
  const secondary =
    cta.secondaryCtaLabel && cta.secondaryCtaLink ? { label: cta.secondaryCtaLabel, link: cta.secondaryCtaLink } : { label: CTA_SECONDARY.label, link: CTA_SECONDARY.href };

  return (
    <ClosingCta
      secondaryStyle="button"
      motion="v2"
      shortLabels
      section={{
        eyebrow,
        title: cta.title,
        description: cta.description,
        ctaLabel: cta.primaryCtaLabel,
        ctaLink: withSource(cta.primaryCtaLink, "managed-services"),
        secondaryCta: secondary,
      }}
    />
  );
}
