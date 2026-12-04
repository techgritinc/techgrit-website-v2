import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getHomeData } from "@/cms/api/home";
import { ClosingCta } from "@/components/ui/closing-cta";
import BlogSection from "@/app/_home-components/BlogSection";
import CaseStudiesSection from "@/app/_home-components/CaseStudiesSection";
import GradientDefs from "@/app/_home-components/GradientDefs";
import Hero from "@/app/_home-components/Hero";
import HomeMotion from "@/app/_home-components/HomeMotion";
import HomeTestimonials from "@/app/_home-components/HomeTestimonials";
import IndustriesSection from "@/app/_home-components/IndustriesSection";
import LifeCollage from "@/app/_home-components/LifeCollage";
import PlatformSection from "@/app/_home-components/PlatformSection";
import ReImagineSection from "@/app/_home-components/ReImagineSection";
import SprintToScale from "@/app/_home-components/SprintToScale";
import SubscribeBand from "@/app/_home-components/SubscribeBand";
import TrustedClients from "@/app/_home-components/TrustedClients";

export async function generateMetadata(): Promise<Metadata> {
  const data = await getHomeData();
  if (!data || !data.seo) return {};

  return {
    title: data.seo.metaTitle,
    description: data.seo.metaDescription,
  };
}

// Adds `tg-js` (hides [data-tg] until revealed) only when JS runs; HomeMotion sets __tgReady. If hydration
// never completes, the failsafe removes the class so content is never stuck invisible.
const PRE_ENTER = `document.querySelector('.tg-home')?.classList.add('tg-js');setTimeout(function(){if(!window.__tgReady){document.querySelector('.tg-home')?.classList.remove('tg-js')}},4000);`;

// v2 homepage (specs/v2-revamp/home; design: D:\project\design\app\page.tsx). Section order follows the design.
export default async function Home() {
  const data = await getHomeData();
  if (!data) notFound();

  const cta = data.ctaBanner;

  return (
    // The header bar is fixed on every route; the home page reserves its height here (other routes get a spacer from the header).
    <main className="tg-home relative overflow-x-clip pt-nav-bar" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: PRE_ENTER }} />
      <GradientDefs />
      <HomeMotion />
      {data.hero && <Hero data={data.hero} />}
      <TrustedClients data={data.trustedClients} />
      {data.deliveryEngine && <PlatformSection data={data.deliveryEngine} />}
      {data.frameworkPhases && <SprintToScale data={data.frameworkPhases} />}
      {data.valueProposition && <ReImagineSection data={data.valueProposition} />}
      {data.futureIndustry && <IndustriesSection data={data.futureIndustry} />}
      {data.reviews && <HomeTestimonials data={data.reviews} />}
      {data.caseStudies && <CaseStudiesSection data={data.caseStudies} />}
      {data.newsletter && <SubscribeBand data={data.newsletter} />}
      {data.blogSection && <BlogSection data={data.blogSection} />}
      {data.cultureGallery && <LifeCollage data={data.cultureGallery} />}
      {cta && (
        <ClosingCta
          variant="home"
          section={{
            eyebrow: cta.badgeLabel,
            title: cta.title,
            description: cta.subtitle,
            ctaLabel: cta.primaryCta.label,
            ctaLink: cta.primaryCta.href,
            secondaryCta: cta.secondaryCta.label ? { label: cta.secondaryCta.label, link: cta.secondaryCta.href } : undefined,
          }}
        />
      )}
    </main>
  );
}
