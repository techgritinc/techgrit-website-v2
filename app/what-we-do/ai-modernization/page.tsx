import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAiModernizationData } from "@/cms/api/what-we-do/ai-modernization";
import GradientDefs from "@/components/ui/HomeGradientDefs";
import HomeMotion from "@/components/ui/HomeMotion";
import type { IntroSection, OutcomeSection } from "./_data/types";
import { AiModernizationHero } from "./_components/ai-modernization-hero";
import { AiModernizationChallenge } from "./_components/ai-modernization-challenge";
import { AiModernizationCapabilities } from "./_components/ai-modernization-capabilities";
import { AiModernizationLifecycle } from "./_components/ai-modernization-lifecycle";
import { AiModernizationStrategies } from "./_components/ai-modernization-strategies";
import { AiModernizationWhy } from "./_components/ai-modernization-why";
import { AiModernizationIndustries } from "./_components/ai-modernization-industries";
import ServiceFaq from "@/components/ui/ServiceFaq";
import { FAQ_LINK } from "./_data/fallbacks";
import { AiModernizationClosingCta } from "./_components/ai-modernization-closing-cta";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getAiModernizationData();
  if (!content) return {};

  return {
    title: content.seo.metaTitle,
    description: content.seo.metaDescription,
  };
}

// Adds `tg-js` (hides [data-tg] until revealed) only when JS runs; HomeMotion sets __tgReady. If hydration
// never completes, the failsafe removes the class so content is never stuck invisible.
const PRE_ENTER = `document.querySelector('.tg-home')?.classList.add('tg-js');setTimeout(function(){if(!window.__tgReady){document.querySelector('.tg-home')?.classList.remove('tg-js')}},4000);`;

// v2 AI-Accelerated Modernization (specs/v2-revamp/ai-accelerated-modernization; design:
// D:\project\design\app\what-we-do\ai-modernization\page.tsx). Sections follow the CMS order.
export default async function AiModernizationPage() {
  const content = await getAiModernizationData();
  if (!content) notFound();

  const intros = content.sections.filter((s): s is IntroSection => s.type === "intro");
  const outcome = content.sections.find((s): s is OutcomeSection => s.type === "outcome");
  const firstIntroOrder = intros[0]?.order;

  return (
    <main className="tg-home overflow-x-clip" suppressHydrationWarning>
      <noscript>
        <style>{`[data-tg]{opacity:1!important;transform:none!important}.tg-am-compare-row,.tg-am-node,.tg-am-bar,.tg-am-col-label,.tg-am-axis-line{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <script dangerouslySetInnerHTML={{ __html: PRE_ENTER }} />
      <GradientDefs />
      <HomeMotion />
      {content.sections.map((section) => {
        switch (section.type) {
          case "hero":
            return <AiModernizationHero key={section.order} data={section} />;
          case "intro":
            // Both challenge blocks render once, as a single comparison section.
            if (section.order !== firstIntroOrder) return null;
            return <AiModernizationChallenge key={section.order} challenge={intros[0]} approach={intros[1]} />;
          case "capabilities":
            return <AiModernizationCapabilities key={section.order} section={section} />;
          case "lifecycle":
            return <AiModernizationLifecycle key={section.order} section={section} />;
          case "strategies":
            return <AiModernizationStrategies key={section.order} section={section} />;
          case "why":
            return <AiModernizationWhy key={section.order} section={section} />;
          case "industries":
            return <AiModernizationIndustries key={section.order} section={section} />;
          case "faq":
            return <ServiceFaq key={section.order} section={section} fallbackLink={FAQ_LINK} />;
          case "finalCta":
            return <AiModernizationClosingCta key={section.order} cta={section} outcome={outcome} />;
          default:
            return null; // "outcome" is folded into the closing CTA
        }
      })}
    </main>
  );
}
