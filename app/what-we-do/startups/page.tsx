import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getStartupsData } from "@/cms/api/what-we-do/startups";
import GradientDefs from "@/components/ui/HomeGradientDefs";
import HomeMotion from "@/components/ui/HomeMotion";
import ServiceFaq from "@/components/ui/ServiceFaq";
import { FAQ_LINK } from "./_data/fallbacks";
import { StartupsHero } from "./_components/startups-hero";
import { StartupsChecklist } from "./_components/startups-checklist";
import { StartupsGrowthJourney } from "./_components/startups-growth-journey";
import { StartupsCapabilities } from "./_components/startups-capabilities";
import { StartupsWhy } from "./_components/startups-why";
import { StartupsWhoWeHelp } from "./_components/startups-who-we-help";
import { StartupsClosingCta } from "./_components/startups-closing-cta";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getStartupsData();
  if (!content || !content.seo) return {};

  return {
    title: content.seo.metaTitle,
    description: content.seo.metaDescription,
  };
}

// Adds `tg-js` (hides [data-tg] until revealed) only when JS runs; HomeMotion sets __tgReady. If hydration
// never completes, the failsafe removes the class so content is never stuck invisible.
const PRE_ENTER = `document.querySelector('.tg-home')?.classList.add('tg-js');setTimeout(function(){if(!window.__tgReady){document.querySelector('.tg-home')?.classList.remove('tg-js')}},4000);`;

// v2 Startups (specs/v2-revamp/startups; design: D:\project\design\app\what-we-do\startups\page.tsx). Sections follow the CMS order.
export default async function StartupsPage() {
  const content = await getStartupsData();
  if (!content) notFound();

  const hero = content.sections.find((s) => s.type === "hero");
  const heroLink = hero?.type === "hero" ? hero.primaryCtaLink : "";

  return (
    <main className="tg-home overflow-x-clip" suppressHydrationWarning>
      <noscript>
        <style>{`[data-tg]{opacity:1!important;transform:none!important}.tg-st-step,.tg-st-check{opacity:1!important}`}</style>
      </noscript>
      <script dangerouslySetInnerHTML={{ __html: PRE_ENTER }} />
      <GradientDefs />
      <HomeMotion />
      {content.sections.map((section) => {
        switch (section.type) {
          case "hero":
            return <StartupsHero key={section.order} data={section} />;
          case "intro":
            return <StartupsChecklist key={section.order} section={section} heroLink={heroLink} />;
          case "growthJourney":
            return <StartupsGrowthJourney key={section.order} section={section} />;
          case "capabilities":
            return <StartupsCapabilities key={section.order} section={section} />;
          case "why":
            return <StartupsWhy key={section.order} section={section} />;
          case "whoWeHelp":
            return <StartupsWhoWeHelp key={section.order} section={section} />;
          case "faq":
            return <ServiceFaq key={section.order} section={section} fallbackLink={FAQ_LINK} variant="band" />;
          case "finalCta":
            return <StartupsClosingCta key={section.order} cta={section} />;
          default:
            return null;
        }
      })}
    </main>
  );
}
