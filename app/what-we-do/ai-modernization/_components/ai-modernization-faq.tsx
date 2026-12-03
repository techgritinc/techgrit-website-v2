import { SplitFaq } from "@/components/ui/SplitFaq";
import type { FaqSection } from "../_data/types";
import { FAQ_LINK } from "../_data/fallbacks";

// Route wrapper around the shared split FAQ: link from the CMS `ctaLabel/ctaLink`, else the fallback.
export function AiModernizationFaq({ section }: { section: FaqSection }) {
  const link = section.ctaLabel && section.ctaLink ? { label: section.ctaLabel, href: section.ctaLink } : FAQ_LINK;
  return <SplitFaq eyebrow={section.eyebrow} title={section.title} items={section.items} link={link} />;
}
