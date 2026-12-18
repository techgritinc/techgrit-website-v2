import { ClosingCta } from "@/components/ui/closing-cta";
import { withSource } from "@/lib/routes";
import type { FinalCtaSection } from "../_data/types";

// Closing CTA: shared v2 ClosingCta (button secondary, v2 motion, short phone labels). Every part (eyebrow, title, lede,
// primary label, secondary button) is the CMS banner's, exactly as entered; the secondary is omitted when it is not
// labelled. The primary link carries ?source=startups.
export function StartupsClosingCta({ cta }: { cta: FinalCtaSection }) {
  const secondary = cta.secondaryCtaLabel && cta.secondaryCtaLink ? { label: cta.secondaryCtaLabel, link: cta.secondaryCtaLink } : undefined;

  return (
    <ClosingCta
      secondaryStyle="button"
      motion="v2"
      shortLabels
      section={{
        eyebrow: cta.eyebrow,
        title: cta.title,
        description: cta.description,
        ctaLabel: cta.primaryCtaLabel.trim(),
        ctaLink: withSource(cta.primaryCtaLink, "startups"),
        secondaryCta: secondary,
      }}
    />
  );
}
