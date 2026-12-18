import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MotionShell from "@/components/ui/MotionShell";
import LifeGallery from "../_home-components/LifeGallery";
import { CareersHero } from "./_components/CareersHero";
import { WhyJoinSection } from "./_components/WhyJoinSection";
import { OpenRolesSection } from "./_components/open-roles-section";
import { CareersCta } from "./_components/CareersCta";
import { getCareersPageContent } from "@/cms/api/careers";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getCareersPageContent();
  if (!content) return {};
  return { title: content.seo.metaTitle, description: content.seo.metaDescription };
}

// v2 light Careers page: hero + collage panel (stats inside the hero), benefit tiles, role rows with
// filter chips, life gallery, closing CTA.
export default async function CareersPage() {
  const content = await getCareersPageContent();
  if (!content) notFound();

  return (
    <MotionShell>
      <CareersHero content={content.hero} stats={content.stats} />
      <WhyJoinSection heading={content.whyJoin.heading} subtitle={content.whyJoin.subtitle} benefits={content.benefits} />
      <OpenRolesSection content={content.openRoles} filters={content.filters} roles={content.roles} />
      <LifeGallery
        layout="bento"
        id="life"
        heading={content.lifeAtTechGrit.heading}
        description={content.lifeAtTechGrit.description}
        eyebrow={content.lifeAtTechGrit.eyebrow}
        images={[...content.lifeAtTechGrit.images.filter((p) => p.type === "video"), ...content.lifeAtTechGrit.images.filter((p) => p.type !== "video")]}
        squareVideo
      />
      <CareersCta content={content.cta} />
    </MotionShell>
  );
}
