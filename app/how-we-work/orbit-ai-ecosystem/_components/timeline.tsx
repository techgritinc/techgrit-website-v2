import SectionHeader from "@/components/ui/SectionHeader";
import type { ServiceDetailSection } from "@/cms/types/orbit-ai-ecosystem-types";

const num = (i: number) => String(i + 1).padStart(2, "0");

/**
 * From understanding to working software (v2 timeline; design: orbit-ai-ecosystem/_light/Sections.tsx `Action`): the CMS steps as numbered nodes on a vertical rail
 * below 1280 and on one horizontal line from 1280; the last node is filled with the brand gradient. Eyebrow (CMS `serviceLabel`), heading, lede and steps are CMS.
 */
export function OrbitAiTimeline({ section }: { section: ServiceDetailSection }) {
  return (
    <section className="tg-band scroll-mt-24 px-(--container-padding) py-[32px] lg:py-[120px]">
      <SectionHeader eyebrow={section.serviceLabel} title={section.title} lede={section.subtitle} />
      <div data-tg="fade" className="mt-8 lg:mt-14">
        <ol className="tg-tl">
          {section.steps.map((s, i) => (
            <li key={s.id} style={{ ["--i" as string]: i }}>
              <span className="tg-node tg-tl-node">{num(i)}</span>
              <div className="tg-tl-body">
                <h3 className="m-0 font-heading-calibri text-[24px] leading-[30px] font-semibold tracking-[-0.02em] text-primary">{s.title}</h3>
                <p className="m-0 text-sm leading-6 text-secondary">{s.subtitle}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
