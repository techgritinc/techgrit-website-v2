import type { PartnerSection } from "@/cms/types/our-story-types";
import SectionHeader from "@/components/ui/SectionHeader";
import { CheckCircleFillIcon } from "@/components/ui/icons";

/** Partner (v2): shared two-column header, check columns for each outcome, closing note in a feature card. */
export function AboutUsPartner({ section, alt }: { section: PartnerSection; alt?: boolean }) {
  return (
    <section className={`${alt ? "tg-band " : ""}px-(--container-padding) py-[32px] lg:py-[120px]`}>
      <SectionHeader eyebrow={section.eyebrow} title={section.title} lede={section.description} wide />
      <ul data-tg="fade" className="m-0 mt-8 grid list-none gap-x-10 gap-y-7 p-0 md:mt-12 md:grid-cols-2 md:gap-y-10 xl:grid-cols-3">
        {section.outcomes.map((outcome, i) => (
          <li key={outcome.order} className="tg-req tg-rv flex flex-col gap-3 pt-6" style={{ ["--tg-d" as string]: `${i * 80}ms` }}>
            <CheckCircleFillIcon width={32} height={32} fill="url(#tg-grad-deep)" />
            <p className="m-0 text-[22px] font-semibold leading-[28px] text-primary">{outcome.text}</p>
          </li>
        ))}
      </ul>
      <div data-tg="rise" className="tg-feat mt-8 flex flex-col gap-2 p-6 sm:flex-row sm:items-center sm:gap-6 sm:p-8 md:mt-12">
        <span className="tg-eyebrow tg-grad-text relative z-[1] shrink-0">{section.closingLabel}</span>
        <p className="relative z-[1] m-0 text-body-fluid leading-[1.55] text-primary">{section.closingText}</p>
      </div>
    </section>
  );
}
