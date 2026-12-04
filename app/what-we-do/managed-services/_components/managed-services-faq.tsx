import { SplitFaq } from "@/components/ui/SplitFaq";
import type { FaqSection } from "../_data/types";

// Route wrapper around the shared split FAQ, on the alt background: link from the CMS `ctaLabel/ctaLink`, omitted when empty.
// (The section padding is overridden to the design's 72px / 120px.)
export function ManagedServicesFaq({ section }: { section: FaqSection }) {
  const link = section.ctaLabel && section.ctaLink ? { label: section.ctaLabel, href: section.ctaLink } : undefined;
  return (
    <div className="tg-band [&>section]:!py-[72px] lg:[&>section]:!py-[120px]">
      <SplitFaq eyebrow={section.eyebrow} title={section.title} items={section.items} link={link} />
    </div>
  );
}
