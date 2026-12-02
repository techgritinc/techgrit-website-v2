import { ArrowRightIcon } from "@/components/ui/icons";
import type { CaseStudyCard } from "@/cms/types/case-studies-types";
import { CardShell, Media } from "../../_components/card-shell";
import Badge from "@/components/ui/Badge";

/** Featured case study (v2): large card — copy left, image right from xl; the whole card opens the case study. */
export function FeaturedCaseStudy({ caseStudy }: { caseStudy: CaseStudyCard }) {
  return (
    <section className="px-(--container-padding) pb-[48px] pt-2">
      <CardShell href={caseStudy.ctaLink} className="!grid grid-cols-1 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div className="order-2 flex min-w-0 flex-col justify-center gap-5 p-7 sm:p-10 xl:order-1 xl:p-12">
          {caseStudy.categoryName && <Badge tone="tag" size="tag">{caseStudy.categoryName}</Badge>}
          <h2 className="m-0 text-h2-fluid leading-[1.17] font-bold tracking-[-0.02em] text-primary">{caseStudy.title}</h2>
          {caseStudy.subtitle && <p className="m-0 text-body-fluid leading-[1.55] text-secondary">{caseStudy.subtitle}</p>}
          {caseStudy.featuredValue && (
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <span className="tg-metric tg-grad-text">{caseStudy.featuredValue}</span>
              <span className="tg-eyebrow text-muted">{caseStudy.featuredLabel}</span>
            </div>
          )}
          <span className="tg-btn-text w-fit">
            <span>{caseStudy.ctaLabel}</span>
            <ArrowRightIcon width={16} height={16} strokeWidth={1.8} />
          </span>
        </div>
        <div className="order-1 min-w-0 xl:order-2">
          <Media featured image={caseStudy.image ? { url: caseStudy.image.url, alt: caseStudy.image.alt || caseStudy.title } : null} sizes="(min-width: 1140px) 45vw, 100vw" priority />
        </div>
      </CardShell>
    </section>
  );
}
