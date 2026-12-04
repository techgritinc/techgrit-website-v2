import SectionHeader from "@/components/ui/SectionHeader";
import { ReqColumns } from "@/components/ui/ReqColumns";
import type { ServiceDetailSection } from "@/cms/types/orbit-ai-ecosystem-types";

/**
 * Why OrbitAI (v2 "principle" columns; design: orbit-ai-ecosystem/_light/Sections.tsx `WhyOrbit`): the CMS reasons as hairline-topped columns (3 across from 1140, 2 from 560)
 * with their CMS icons. Eyebrow (CMS `serviceLabel`), heading, lede and reasons are all CMS.
 */
export function OrbitAiWhy({ section }: { section: ServiceDetailSection }) {
  return (
    <section className="border-t border-border-8 px-(--container-padding) py-[32px] lg:py-[112px]">
      <SectionHeader eyebrow={section.serviceLabel} title={section.title} lede={section.subtitle} wide />
      <ReqColumns
        start={200}
        step={80}
        items={section.steps.map((s) => ({ id: s.id, title: s.title, description: s.subtitle, icon: s.icon ? { url: s.icon.url, alt: s.icon.alternativeText } : null }))}
      />
    </section>
  );
}
