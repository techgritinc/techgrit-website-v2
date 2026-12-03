import { ClosingCta } from "@/components/ui/closing-cta";
import { withSource } from "@/lib/routes";
import type { FinalCtaSection } from "../_data/types";
import { CTA_COPY, CTA_GENERIC_TITLE, CTA_PRIMARY_LABEL, CTA_SECONDARY } from "../_data/fallbacks";

// Closing CTA: shared v2 ClosingCta (button secondary, v2 motion, short phone labels). While the banner still carries the
// site-wide generic title ("Step into an AI-first Future") the design eyebrow / title / lede show; a rewritten banner (Phase 5)
// takes over with no code change. The primary link carries ?source=startups; the secondary is the CMS one when labelled,
// else the startup case studies.
export function StartupsClosingCta({ cta }: { cta: FinalCtaSection }) {
  const generic = CTA_GENERIC_TITLE.test(cta.title);
  const secondary =
    cta.secondaryCtaLabel && cta.secondaryCtaLink
      ? { label: cta.secondaryCtaLabel, link: cta.secondaryCtaLink }
      : { label: CTA_SECONDARY.label, link: CTA_SECONDARY.href };

  return (
    <ClosingCta
      secondaryStyle="button"
      motion="v2"
      shortLabels
      section={{
        eyebrow: generic ? CTA_COPY.eyebrow : cta.eyebrow,
        title: generic ? CTA_COPY.title : cta.title,
        description: generic ? CTA_COPY.description : cta.description,
        ctaLabel: generic ? CTA_PRIMARY_LABEL : cta.primaryCtaLabel.trim() || CTA_PRIMARY_LABEL,
        ctaLink: withSource(cta.primaryCtaLink, "startups"),
        secondaryCta: secondary,
      }}
    />
  );
}
