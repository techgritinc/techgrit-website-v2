import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDataAiEngineeringData } from "@/cms/api/what-we-do/data-ai-engineering";
import GradientDefs from "@/components/ui/HomeGradientDefs";
import HomeMotion from "@/components/ui/HomeMotion";
import ServiceFaq from "@/components/ui/ServiceFaq";
import ServiceCtaCard from "@/components/ui/ServiceCtaCard";
import { withSource } from "@/lib/routes";
import { CTA_SECONDARY, FAQ_LINK } from "./_data/fallbacks";
import { DataAiEngineeringHero } from "./_components/data-ai-engineering-hero";
import { DataAiEngineeringPrinciple } from "./_components/data-ai-engineering-principle";
import { DataAiEngineeringCapabilities } from "./_components/data-ai-engineering-capabilities";
import { DataAiEngineeringWhy } from "./_components/data-ai-engineering-why";
import { DataAiEngineeringStrategies } from "./_components/data-ai-engineering-strategies";
import { DataAiEngineeringMatrix } from "./_components/data-ai-engineering-matrix";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getDataAiEngineeringData();
  if (!content || !content.seo) return {};

  return {
    title: content.seo.metaTitle,
    description: content.seo.metaDescription,
  };
}

// Adds `tg-js` (hides [data-tg] until revealed) only when JS runs; HomeMotion sets __tgReady. If hydration
// never completes, the failsafe removes the class so content is never stuck invisible.
const PRE_ENTER = `document.querySelector('.tg-home')?.classList.add('tg-js');setTimeout(function(){if(!window.__tgReady){document.querySelector('.tg-home')?.classList.remove('tg-js')}},4000);`;

// v2 Data & AI Engineering (specs/v2-revamp/data-ai-engineering; design:
// D:\project\design\app\what-we-do\data-ai-engineering\page.tsx). Sections follow the CMS order.
export default async function DataAiEngineeringPage() {
  const content = await getDataAiEngineeringData();
  if (!content) notFound();

  return (
    <main className="tg-home overflow-x-clip" suppressHydrationWarning>
      <noscript>
        <style>{`[data-tg]{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <script dangerouslySetInnerHTML={{ __html: PRE_ENTER }} />
      <GradientDefs />
      <HomeMotion />
      {content.sections.map((section) => {
        switch (section.type) {
          case "hero":
            return <DataAiEngineeringHero key={section.order} data={section} />;
          case "intro":
            return <DataAiEngineeringPrinciple key={section.order} section={section} />;
          case "capabilities":
            return <DataAiEngineeringCapabilities key={section.order} section={section} />;
          case "why":
            return <DataAiEngineeringWhy key={section.order} section={section} />;
          case "strategies":
            return <DataAiEngineeringStrategies key={section.order} section={section} />;
          case "outcome":
            return <DataAiEngineeringMatrix key={section.order} section={section} />;
          case "faq":
            return <ServiceFaq key={section.order} section={section} fallbackLink={FAQ_LINK} variant="alt" />;
          case "finalCta":
            return (
              <ServiceCtaCard
                key={section.order}
                variant="dai"
                eyebrow={section.eyebrow}
                title={section.title}
                description={section.description}
                primary={{ label: section.primaryCtaLabel, href: withSource(section.primaryCtaLink, "data-ai") }}
                secondary={
                  section.secondaryCtaLabel && section.secondaryCtaLink
                    ? { label: section.secondaryCtaLabel, href: section.secondaryCtaLink }
                    : CTA_SECONDARY
                }
              />
            );
          default:
            return null; // lifecycle / industries have no v2 design here
        }
      })}
    </main>
  );
}
