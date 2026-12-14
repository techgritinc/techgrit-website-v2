import { ClosingCta } from "@/components/ui/closing-cta";
import { withSource } from "@/lib/routes";
import type { FinalCtaSection } from "../_data/types";

const norm = (s: string) => s.trim().toLowerCase().replace(/[.\s]+/g, " ");

// Closing CTA: shared v2 ClosingCta (button secondary, v2 motion, short phone labels). The primary link carries
// ?source=managed-services; the eyebrow is the CMS `badgeLabel` (dropped when it merely repeats the headline); the
// secondary is the CMS secondary CTA and is omitted when empty.
export function ManagedServicesClosingCta({ cta }: { cta: FinalCtaSection }) {
  const eyebrow = !cta.eyebrow || norm(cta.eyebrow) === norm(cta.title) ? undefined : cta.eyebrow;
  const secondary = cta.secondaryCtaLabel && cta.secondaryCtaLink ? { label: cta.secondaryCtaLabel, link: cta.secondaryCtaLink } : undefined;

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
