import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAiStrategyRoadmapData } from "@/cms/api/what-we-do/ai-strategy-roadmap";
import GradientDefs from "@/components/ui/HomeGradientDefs";
import HomeMotion from "@/components/ui/HomeMotion";
import ServiceFaq from "@/components/ui/ServiceFaq";
import { AiStrategyRoadmapHero } from "./_components/ai-strategy-roadmap-hero";
import { AiStrategyRoadmapTriggers } from "./_components/ai-strategy-roadmap-triggers";
import { AiStrategyRoadmapCapabilities } from "./_components/ai-strategy-roadmap-capabilities";
import { AiStrategyRoadmapLifecycle } from "./_components/ai-strategy-roadmap-lifecycle";
import { AiStrategyRoadmapWhy } from "./_components/ai-strategy-roadmap-why";
import { AiStrategyRoadmapAdvisorySegments } from "./_components/ai-strategy-roadmap-advisory-segments";
import { AiStrategyRoadmapClosingCta } from "./_components/ai-strategy-roadmap-closing-cta";
import { FAQ_LINK } from "./_data/fallbacks";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getAiStrategyRoadmapData();
  if (!content || !content.seo) return {};

  return {
    title: content.seo.metaTitle,
    description: content.seo.metaDescription,
  };
}

// Adds `tg-js` (hides [data-tg] until revealed) only when JS runs; HomeMotion sets __tgReady. If hydration
// never completes, the failsafe removes the class so content is never stuck invisible.
const PRE_ENTER = `document.querySelector('.tg-home')?.classList.add('tg-js');setTimeout(function(){if(!window.__tgReady){document.querySelector('.tg-home')?.classList.remove('tg-js')}},4000);`;

// v2 AI Strategy & Roadmap (specs/v2-revamp/ai-strategy-roadmap; design: D:\project\design\app\what-we-do\ai-strategy-roadmap\page.tsx).
// Sections follow the CMS order. Only the intro block that carries trigger chips renders (the design has no section for a chip-less intro).
export default async function AiStrategyRoadmapPage() {
  const content = await getAiStrategyRoadmapData();
  if (!content) notFound();

  const hero = content.sections.find((s) => s.type === "hero");
  const bookHref = hero?.type === "hero" ? hero.primaryCtaLink : "";

  return (
    <main className="tg-home overflow-x-clip" suppressHydrationWarning>
      <noscript>
        <style>{`[data-tg]{opacity:1!important;transform:none!important}.tg-cto-s,.tg-cto-rcell{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <script dangerouslySetInnerHTML={{ __html: PRE_ENTER }} />
      <GradientDefs />
      <HomeMotion />
      {content.sections.map((section) => {
        switch (section.type) {
          case "hero":
            return <AiStrategyRoadmapHero key={section.order} data={section} />;
          case "intro":
            return <AiStrategyRoadmapTriggers key={section.order} section={section} bookHref={bookHref} />;
          case "capabilities":
            return <AiStrategyRoadmapCapabilities key={section.order} section={section} />;
          case "lifecycle":
            return <AiStrategyRoadmapLifecycle key={section.order} section={section} />;
          case "why":
            return <AiStrategyRoadmapWhy key={section.order} section={section} />;
          case "advisorySegments":
            return <AiStrategyRoadmapAdvisorySegments key={section.order} section={section} />;
          case "faq":
            return <ServiceFaq key={section.order} section={section} fallbackLink={FAQ_LINK} variant="band" />;
          case "finalCta":
            return <AiStrategyRoadmapClosingCta key={section.order} cta={section} />;
          default:
            return null;
        }
      })}
    </main>
  );
}
