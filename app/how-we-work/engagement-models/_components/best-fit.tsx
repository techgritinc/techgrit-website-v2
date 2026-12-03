import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import { ArrowForwardIcon } from "@/components/ui/icons";
import type { FindFitSection } from "@/cms/types/engagement-models-types";
import { cleanTitle, modelIndex } from "./util";

/**
 * Best fit (v2; design: engagement-models/_light/Sections.tsx `BestFit`): the CMS goal → model pairs in one framed table from 768 (each row becomes a stacked
 * card below). Every row links to its model in the stepper (`#model-N`). Column labels, rows and heading are CMS.
 */
export function EngagementModelsBestFit({ section, models }: { section: FindFitSection; models: string[] }) {
  return (
    <section className="tg-band scroll-mt-24 px-(--container-padding) py-[32px] lg:py-[120px]">
      <SectionHeader eyebrow={section.eyebrow} title={section.title} />
      <div data-tg="fade" className="mt-8 lg:mt-14">
        <div className="tg-fit" role="table" aria-label={section.title}>
          <div className="tg-fit-head" role="row">
            <span role="columnheader" className="tg-eyebrow text-muted">
              {section.goalColumn.label}
            </span>
            <span aria-hidden />
            <span role="columnheader" className="tg-eyebrow text-muted">
              {section.modelColumn.label}
            </span>
          </div>
          {section.goalColumn.rows.map((g, n) => {
            const m = section.modelColumn.rows[n]?.text ?? "";
            return (
              <Link key={g.id} href={`#model-${modelIndex(models, m, n) + 1}`} role="row" className="tg-fit-row">
                <span role="cell" className="text-[19px] leading-7 text-primary">
                  {g.text}
                </span>
                <ArrowForwardIcon className="tg-fit-arrow" width={20} height={20} fill="url(#tg-grad-deep)" />
                <b role="cell" className="text-[20px] leading-7 font-semibold text-primary">
                  {cleanTitle(m)}
                </b>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
