import type { CaseStudyDetailSectionEntry } from "@/cms/types/case-study-detail-types";
import { ArticleCapabilityGrid } from "@/components/ui/ArticleCapabilityGrid";
import { ArticleNarrativeBlock } from "@/components/ui/ArticleNarrative";
import { ArticleResponsibilitySection } from "@/components/ui/ArticleResponsibilitySection";
import { ArticleTechStack } from "@/components/ui/ArticleTechStack";

/** Renders the CMS body sections (narrative, responsibilities, tech stack, capability grid) in order. Shared by Blog and Case Studies. */
export function ArticleSections({ sections, panel }: { sections: CaseStudyDetailSectionEntry[]; panel?: boolean }) {
  return (
    <div className="flex flex-col gap-9 lg:gap-16">
      {sections.map((section, index) => {
        const key = `${section?.type}-${index}`;
        switch (section?.type) {
          case "narrativeBlock":
            return <ArticleNarrativeBlock key={key} entry={section} featureVariant={panel ? "panel" : "plain"} />;
          case "responsibilityList":
            return <ArticleResponsibilitySection key={key} section={section} />;
          case "techStack":
            return <ArticleTechStack key={key} section={section} />;
          case "capabilityGrid":
            return <ArticleCapabilityGrid key={key} section={section} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
