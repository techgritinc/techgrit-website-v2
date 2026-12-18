import { ClosingCta } from "@/components/ui/closing-cta";
import type { ClosingCtaContent } from "@/cms/types/careers-types";

/** Careers closing CTA (v2): the global closing card fed by the CMS cta-banner; a missing link falls back to /contact-us. */
export function CareersCta({ content }: { content: ClosingCtaContent }) {
  return (
    <ClosingCta
      section={{
        title: content.heading,
        description: content.copy,
        ctaLabel: content.ctaLabel,
        ctaLink: content.ctaLink ?? "/contact-us",
      }}
    />
  );
}
