import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getManagedServicesData } from "@/cms/api/what-we-do/managed-services";
import GradientDefs from "@/components/ui/HomeGradientDefs";
import HomeMotion from "@/components/ui/HomeMotion";
import { ManagedServicesHero } from "./_components/managed-services-hero";
import { ManagedServicesReactive } from "./_components/managed-services-reactive";
import { ManagedServicesAiSplit } from "./_components/managed-services-ai-split";
import { ManagedServicesCapabilities } from "./_components/managed-services-capabilities";
import { ManagedServicesLifecycle } from "./_components/managed-services-lifecycle";
import { ManagedServicesWhy } from "./_components/managed-services-why";
import { ManagedServicesFaq } from "./_components/managed-services-faq";
import { ManagedServicesClosingCta } from "./_components/managed-services-closing-cta";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getManagedServicesData();
  if (!content || !content.seo) return {};

  return {
    title: content.seo.metaTitle,
    description: content.seo.metaDescription,
  };
}

// Adds `tg-js` (hides [data-tg] until revealed) only when JS runs; HomeMotion sets __tgReady. If hydration
// never completes, the failsafe removes the class so content is never stuck invisible.
const PRE_ENTER = `document.querySelector('.tg-home')?.classList.add('tg-js');setTimeout(function(){if(!window.__tgReady){document.querySelector('.tg-home')?.classList.remove('tg-js')}},4000);`;

// v2 Managed Services (specs/v2-revamp/managed-services; design: D:\project\design\app\what-we-do\managed-services\page.tsx).
// Sections follow the CMS order; the CMS ships two `intro` blocks — reactive vs proactive, then AI handles / engineers own.
export default async function ManagedServicesPage() {
  const content = await getManagedServicesData();
  if (!content) notFound();

  let introIndex = 0;

  return (
    <main className="tg-home overflow-x-clip" suppressHydrationWarning>
      <noscript>
        <style>{`[data-tg]{opacity:1!important;transform:none!important}.tg-ms-s,.tg-ms-row,.tg-ms-acc{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <script dangerouslySetInnerHTML={{ __html: PRE_ENTER }} />
      <GradientDefs />
      <HomeMotion />
      {content.sections.map((section) => {
        switch (section.type) {
          case "hero":
            return <ManagedServicesHero key={section.order} data={section} />;
          case "intro":
            return introIndex++ === 0 ? (
              <ManagedServicesReactive key={section.order} section={section} />
            ) : (
              <ManagedServicesAiSplit key={section.order} section={section} />
            );
          case "capabilities":
            return <ManagedServicesCapabilities key={section.order} section={section} />;
          case "lifecycle":
            return <ManagedServicesLifecycle key={section.order} section={section} />;
          case "why":
            return <ManagedServicesWhy key={section.order} section={section} />;
          case "faq":
            return <ManagedServicesFaq key={section.order} section={section} />;
          case "finalCta":
            return <ManagedServicesClosingCta key={section.order} cta={section} />;
          default:
            return null;
        }
      })}
    </main>
  );
}
