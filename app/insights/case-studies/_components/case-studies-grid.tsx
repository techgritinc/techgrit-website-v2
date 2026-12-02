import { ArrowRightIcon } from "@/components/ui/icons";
import type { CaseStudyCard } from "@/cms/types/case-studies-types";
import { CardShell, Media } from "../../_components/card-shell";
import Badge from "@/components/ui/Badge";

function CaseCard({ caseStudy, i }: { caseStudy: CaseStudyCard; i: number }) {
  return (
    <CardShell href={caseStudy.ctaLink} i={i}>
      <Media image={caseStudy.image ? { url: caseStudy.image.url, alt: caseStudy.image.alt || caseStudy.title } : null} sizes="(min-width: 1140px) 33vw, (min-width: 560px) 50vw, 100vw" />
      <div className="flex flex-1 flex-col gap-3 p-6">
        {caseStudy.categoryName && <Badge tone="tag" size="tag">{caseStudy.categoryName}</Badge>}
        {caseStudy.featuredValue && <p className="tg-metric tg-grad-text m-0 mt-2">{caseStudy.featuredValue}</p>}
        {caseStudy.featuredLabel && <p className="tg-eyebrow m-0 text-muted">{caseStudy.featuredLabel}</p>}
        <h3 className="m-0 mt-1 line-clamp-3 font-heading-calibri text-[22px] font-semibold leading-[28px] tracking-[-0.02em] text-primary">{caseStudy.title}</h3>
        {caseStudy.subtitle && <p className="m-0 line-clamp-3 flex-1 text-sm leading-6 text-secondary">{caseStudy.subtitle}</p>}
        <span className="tg-btn-text mt-auto w-fit">
          <span>{caseStudy.ctaLabel}</span>
          <ArrowRightIcon width={16} height={16} strokeWidth={1.8} />
        </span>
      </div>
    </CardShell>
  );
}

/** Case-study grid (v2): three-up from 1280, two-up from 560. */
export function CaseStudiesGrid({ caseStudies }: { caseStudies: CaseStudyCard[] }) {
  return (
    <div data-tg="fade" className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {caseStudies.map((caseStudy, i) => (
        <CaseCard key={caseStudy.order} caseStudy={caseStudy} i={i} />
      ))}
    </div>
  );
}
