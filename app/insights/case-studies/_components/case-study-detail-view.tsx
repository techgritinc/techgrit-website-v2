import { ArticleSections } from "@/components/ui/ArticleSections";
import { Pic } from "@/components/ui/ArticleFigure";
import { ClosingCta } from "@/components/ui/closing-cta";
import MotionShell from "@/components/ui/MotionShell";
import StatsBand from "@/components/ui/StatsBand";
import { withSource } from "@/lib/routes";
import type { CaseStudyDetailPageContent } from "@/cms/types/case-study-detail-types";
import { ArticleHeader } from "../../_components/article-header";
import { meta } from "../../_components/card-shell";
import { TeamPanel } from "./team-panel";

/** The case-study article (v2 light): header with image, stats band, body + sticky team card, closing card. Shared by the public page and the draft /preview page. */
export function CaseStudyDetailView({ content }: { content: CaseStudyDetailPageContent }) {
  const h = content.hero;
  const statistics = content.sections.find((section) => section?.type === "statistics");
  const cta = content.sections.find((section) => section?.type === "finalCta");
  const body = content.sections.filter(
    (section) => section?.type === "narrativeBlock" || section?.type === "responsibilityList" || section?.type === "techStack" || section?.type === "capabilityGrid",
  );
  const team = content.team?.members.length ? content.team : null;

  return (
    <MotionShell>
      <ArticleHeader
        backHref={h.allCaseStudiesUrl}
        backLabel={h.allCaseStudiesLabel}
        tag={h.caseStudyLabel}
        metaLine={meta(h.publishedDate, h.categoryLabel)}
        metaIcon={h.publishedDateIcon}
        title={h.title}
        subtitle={h.subtitle}
      >
        {h.image && <Pic url={h.image.url} alt={h.image.alt} width={h.image.width} height={h.image.height} priority className="mt-4 overflow-hidden rounded-3xl border border-border" />}
      </ArticleHeader>
      {statistics && statistics.type === "statistics" && statistics.stats.length > 0 && <StatsBand stats={statistics.stats.map((stat) => ({ value: stat.value, label: stat.label }))} />}
      <section className="px-(--container-padding) pb-[36px] pt-6 lg:pb-[96px]">
        <div className={team ? "flex flex-col gap-10 lg:flex-row lg:gap-16" : ""}>
          <div className={team ? "min-w-0 flex-1" : "mx-auto max-w-[860px]"}>
            <ArticleSections sections={body} />
          </div>
          {team && <TeamPanel section={team} />}
        </div>
      </section>
      {cta && cta.type === "finalCta" && (
        <ClosingCta
          section={{
            title: cta.title,
            description: cta.description,
            ctaLabel: cta.primaryCtaLabel,
            ctaLink: withSource(cta.primaryCtaLink, "case-study"),
          }}
        />
      )}
    </MotionShell>
  );
}
