import type { OurRoleSection } from "@/cms/types/our-story-types";
import { Statement } from "@/components/ui/Statement";

/** "Our role" (v2): big centred statement with the gradient sweep on the highlight phrase, ruled from the section above. */
export function AboutUsOurRole({ section, alt }: { section: OurRoleSection; alt?: boolean }) {
  return <Statement ruled eyebrow={section.eyebrow} title={section.title} highlight={section.titleHighlight} lede={section.description} alt={alt} />;
}
