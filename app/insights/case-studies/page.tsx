import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCaseStudiesPageContent } from "@/cms/api/case-studies";
import { ClosingCta } from "@/components/ui/closing-cta";
import MotionShell from "@/components/ui/MotionShell";
import PageHero from "@/components/ui/PageHero";
import { withSource } from "@/lib/routes";
import { SubscribePanel } from "../_components/subscribe-form";
import { FeaturedCaseStudy } from "./_components/featured-case-study";
import { CaseStudiesFilterSection } from "./_components/case-studies-filter-section";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getCaseStudiesPageContent();
  if (!content) return {};

  return {
    title: content.seo.metaTitle,
    description: content.seo.metaDescription,
  };
}

// v2 light Case Studies page: centred hero, featured case, filter chips + grid, subscribe panel, closing CTA.
export default async function CaseStudiesPage() {
  const content = await getCaseStudiesPageContent();
  if (!content) notFound();

  const hero = content.sections.find((section) => section?.type === "hero");
  const tabFilters = content.sections.find((section) => section?.type === "tabFilters");
  const cardsSection = content.sections.find((section) => section?.type === "caseStudyCards");
  const newsletter = content.sections.find((section) => section?.type === "newsletter");
  const finalCta = content.sections.find((section) => section?.type === "finalCta");
  const featured = cardsSection?.caseStudies.find((caseStudy) => caseStudy.isFeatured);

  return (
    <MotionShell>
      {hero && <PageHero centered eyebrow={hero.eyebrow} title={hero.title} highlight={hero.titleHighlight} lede={hero.subtitle} />}
      {featured && <FeaturedCaseStudy caseStudy={featured} />}
      {cardsSection && tabFilters && <CaseStudiesFilterSection caseStudies={cardsSection.caseStudies} tabs={tabFilters.tabs} />}
      {newsletter && (
        <SubscribePanel
          category="case-studies"
          heading={newsletter.heading}
          copy={newsletter.copy}
          cta={newsletter.ctaLabel}
          placeholder={newsletter.placeholder}
          helper={newsletter.helperText}
          success={newsletter.successText}
        />
      )}
      {finalCta && (
        <ClosingCta
          section={{
            title: finalCta.title,
            description: finalCta.description,
            ctaLabel: finalCta.primaryCtaLabel,
            ctaLink: withSource(finalCta.primaryCtaLink, "case-studies"),
          }}
        />
      )}
    </MotionShell>
  );
}
