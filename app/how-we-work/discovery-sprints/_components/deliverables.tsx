import SectionHeader from "@/components/ui/SectionHeader";
import { CheckCircleRegularIcon } from "@/components/ui/icons";
import type { DeliverablesSection } from "@/cms/types/discovery-sprints-types";

const rv = (ms: number) => ({ ["--tg-d" as string]: `${ms}ms` });

/**
 * What you'll receive (v2 hairline grid; design: discovery-sprints/_light/Sections.tsx `Deliverables`): the CMS deliverables as numbered cells separated by
 * 1px hairlines, plus an optional closing cell in the brand gradient (CMS `extraTitle` + `extraDescription`).
 */
export function DiscoverySprintsDeliverables({ section }: { section: DeliverablesSection }) {
  return (
    <section id="deliverables" className="scroll-mt-24 px-(--container-padding) py-[32px] lg:py-[120px]">
      <SectionHeader eyebrow={section.eyebrow} title={section.title} lede={section.subtitle} />
      <div data-tg="fade" className="tg-hgrid mt-8 grid-cols-1 sm:grid-cols-2 lg:mt-14 xl:grid-cols-4">
        {section.deliverables.map((x, i) => (
          <div key={x.id} className="tg-hcell tg-rv" style={rv(300 + i * 80)}>
            <span className="tg-mono-label text-muted">{x.number}</span>
            <h3 className="tg-htitle m-0 w-fit text-h3-fluid leading-[1.2] font-semibold tracking-[-0.5px] text-primary">{x.title}</h3>
            <p className="m-0 text-sm leading-6 text-secondary">{x.description}</p>
          </div>
        ))}
        {section.closing && (
          <div className="tg-hcell tg-hcell-own tg-rv" style={rv(300 + section.deliverables.length * 80)}>
            <CheckCircleRegularIcon fill="var(--color-badge-text)" />
            <h3 className="m-0 font-heading-calibri text-[24px] leading-[30px] font-semibold tracking-[-0.02em]">{section.closing.title}</h3>
            {section.closing.description && <p className="m-0 text-sm leading-6">{section.closing.description}</p>}
          </div>
        )}
      </div>
    </section>
  );
}
