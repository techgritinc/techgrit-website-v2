import { SplitFaq } from "@/components/ui/SplitFaq";
import type { FaqSection } from "../_data/types";
import { FAQ_LINK } from "../_data/fallbacks";

// Route wrapper around the shared split FAQ on the alt background (design: dai-alt with the section padding 72 → 120px).
// Link from the CMS `ctaLabel/ctaLink`, else the fallback.
export function PlatformEngineeringFaq({ section }: { section: FaqSection }) {
  const link = section.ctaLabel && section.ctaLink ? { label: section.ctaLabel, href: section.ctaLink } : FAQ_LINK;
  return (
    <div className="tg-band [&>section]:!pb-[72px] [&>section]:!pt-[72px] lg:[&>section]:!pb-[120px] lg:[&>section]:!pt-[120px]">
      <SplitFaq eyebrow={section.eyebrow} title={section.title} items={section.items} link={link} />
    </div>
  );
}
