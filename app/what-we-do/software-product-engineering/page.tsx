import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSoftwareProductEngineeringData } from "@/cms/api/what-we-do/software-product-engineering";
import GradientDefs from "@/components/ui/HomeGradientDefs";
import HomeMotion from "@/components/ui/HomeMotion";
import ServiceFaq from "@/components/ui/ServiceFaq";
import ServiceCtaCard from "@/components/ui/ServiceCtaCard";
import type { CapabilitiesSection, WhySection } from "./_data/types";
import { CTA_SECONDARY, FAQ_LINK } from "./_data/fallbacks";
import { SoftwareProductEngineeringHero } from "./_components/software-product-engineering-hero";
import { SoftwareProductEngineeringExplorer } from "./_components/software-product-engineering-explorer";
import { SoftwareProductEngineeringLifecycle } from "./_components/software-product-engineering-lifecycle";
import { SoftwareProductEngineeringWhy } from "./_components/software-product-engineering-why";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSoftwareProductEngineeringData();
  if (!content || !content.seo) return {};

  return {
    title: content.seo.metaTitle,
    description: content.seo.metaDescription,
  };
}

// Adds `tg-js` (hides [data-tg] until revealed) only when JS runs; HomeMotion sets __tgReady. If hydration
// never completes, the failsafe removes the class so content is never stuck invisible.
const PRE_ENTER = `document.querySelector('.tg-home')?.classList.add('tg-js');setTimeout(function(){if(!window.__tgReady){document.querySelector('.tg-home')?.classList.remove('tg-js')}},4000);`;

// v2 Software Product Engineering (specs/v2-revamp/software-product-engineering; design:
// D:\project\design\app\what-we-do\software-product-engineering\page.tsx). Sections follow the CMS order.
export default async function SoftwareProductEngineeringPage() {
  const content = await getSoftwareProductEngineeringData();
  if (!content) notFound();

  const capabilities = content.sections.find((s): s is CapabilitiesSection => s.type === "capabilities");
  // The CMS has two "why" blocks: "Why Software Product Engineering?" (5 tiles, no v2 design) and "Why Choose TechGrit?"
  // (7 steps). Only the latter is in the design — the `PD-whyTechGrit` variant marks it; ≥ 6 steps is the fallback.
  const whyBlocks = content.sections.filter((s): s is WhySection => s.type === "why");
  const whyChoose = whyBlocks.find((s) => s.variant === "PD-whyTechGrit") ?? whyBlocks.find((s) => s.tiles.length >= 6);
  const firstIntro = content.sections.find((s) => s.type === "intro");

  return (
    <main className="tg-home overflow-x-clip" suppressHydrationWarning>
      <noscript>
        <style>{`[data-tg]{opacity:1!important;transform:none!important}.tg-spe-span,.tg-spe-chart-row{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <script dangerouslySetInnerHTML={{ __html: PRE_ENTER }} />
      <GradientDefs />
      <HomeMotion />
      {content.sections.map((section) => {
        switch (section.type) {
          case "hero":
            return <SoftwareProductEngineeringHero key={section.order} data={section} />;
          case "intro":
            // The intro header + capabilities cards render together as the lifecycle explorer.
            if (section !== firstIntro || !capabilities) return null;
            return <SoftwareProductEngineeringExplorer key={section.order} intro={section} capabilities={capabilities} />;
          case "lifecycle":
            return <SoftwareProductEngineeringLifecycle key={section.order} section={section} />;
          case "why":
            return section === whyChoose ? <SoftwareProductEngineeringWhy key={section.order} section={section} /> : null;
          case "faq":
            return <ServiceFaq key={section.order} section={section} fallbackLink={FAQ_LINK} />;
          case "finalCta":
            return (
              <ServiceCtaCard
                key={section.order}
                eyebrow={section.eyebrow}
                title={section.title}
                description={section.description}
                primary={{ label: section.primaryCtaLabel, href: section.primaryCtaLink }}
                secondary={
                  section.secondaryCtaLabel && section.secondaryCtaLink
                    ? { label: section.secondaryCtaLabel, href: section.secondaryCtaLink }
                    : CTA_SECONDARY
                }
                dedupeLede
              />
            );
          default:
            return null; // capabilities (inside the explorer); strategies / "Why Software Product Engineering?" / industries / outcome have no v2 design here
        }
      })}
    </main>
  );
}
