import { ClosingCta } from "@/components/ui/closing-cta";
import type { CtaBannerFields } from "@/cms/shared/reusable-sections";

/** Role page closing CTA (v2): the global closing card fed by the shared CMS cta-banner. */
export function JobDetailFinalCta({ content }: { content: CtaBannerFields }) {
  return (
    <ClosingCta
      section={{
        title: content.title,
        description: content.description,
        ctaLabel: content.primaryCtaLabel,
        ctaLink: content.primaryCtaLink,
      }}
    />
  );
}
