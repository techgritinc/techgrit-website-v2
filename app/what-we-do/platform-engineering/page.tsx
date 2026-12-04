import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPlatformEngineeringData } from "@/cms/api/what-we-do/platform-engineering";
import GradientDefs from "@/components/ui/HomeGradientDefs";
import HomeMotion from "@/components/ui/HomeMotion";
import type { LifecycleSection } from "./_data/types";
import { PlatformEngineeringHero } from "./_components/platform-engineering-hero";
import { PlatformEngineeringSharedPlatform } from "./_components/platform-engineering-shared-platform";
import { PlatformEngineeringCapabilities } from "./_components/platform-engineering-capabilities";
import { PlatformEngineeringWhy } from "./_components/platform-engineering-why";
import { PlatformEngineeringStrategies } from "./_components/platform-engineering-strategies";
import { PlatformEngineeringStatement } from "./_components/platform-engineering-statement";
import { PlatformEngineeringFaq } from "./_components/platform-engineering-faq";
import { PlatformEngineeringClosingCta } from "./_components/platform-engineering-closing-cta";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getPlatformEngineeringData();
  if (!content || !content.seo) return {};

  return {
    title: content.seo.metaTitle,
    description: content.seo.metaDescription,
  };
}

// Adds `tg-js` (hides [data-tg] until revealed) only when JS runs; HomeMotion sets __tgReady. If hydration
// never completes, the failsafe removes the class so content is never stuck invisible.
const PRE_ENTER = `document.querySelector('.tg-home')?.classList.add('tg-js');setTimeout(function(){if(!window.__tgReady){document.querySelector('.tg-home')?.classList.remove('tg-js')}},4000);`;

// v2 Platform Engineering (specs/v2-revamp/platform-engineering; design:
// D:\project\design\app\what-we-do\platform-engineering\page.tsx). Sections follow the CMS order.
export default async function PlatformEngineeringPage() {
  const content = await getPlatformEngineeringData();
  if (!content) notFound();

  const lifecycle = content.sections.find((s): s is LifecycleSection => s.type === "lifecycle");

  return (
    <main className="tg-home overflow-x-clip" suppressHydrationWarning>
      <noscript>
        <style>{`[data-tg]{opacity:1!important;transform:none!important}.tg-pe-fcell,.tg-pe-wg{opacity:1!important;transform:none!important;top:0!important}`}</style>
      </noscript>
      <script dangerouslySetInnerHTML={{ __html: PRE_ENTER }} />
      <GradientDefs />
      <HomeMotion />
      {content.sections.map((section) => {
        switch (section.type) {
          case "hero":
            return <PlatformEngineeringHero key={section.order} data={section} />;
          case "intro":
            return <PlatformEngineeringSharedPlatform key={section.order} section={section} />;
          case "capabilities":
            return <PlatformEngineeringCapabilities key={section.order} section={section} lifecycle={lifecycle} />;
          case "why":
            return <PlatformEngineeringWhy key={section.order} section={section} />;
          case "strategies":
            return <PlatformEngineeringStrategies key={section.order} section={section} />;
          case "outcome":
            return <PlatformEngineeringStatement key={section.order} section={section} />;
          case "faq":
            return <PlatformEngineeringFaq key={section.order} section={section} />;
          case "finalCta":
            return <PlatformEngineeringClosingCta key={section.order} cta={section} />;
          default:
            return null; // lifecycle is folded into the capabilities tabs (journey tags)
        }
      })}
    </main>
  );
}
