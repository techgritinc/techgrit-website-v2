import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MotionShell from "@/components/ui/MotionShell";
import LifeGallery from "../_home-components/LifeGallery";
import { CareersHero } from "./_components/CareersHero";
import { WhyJoinSection } from "./_components/WhyJoinSection";
import { KekaJobsEmbed } from "./_components/keka-jobs-embed";
import { CareersCta } from "./_components/CareersCta";
import { getCareersPageContent } from "@/cms/api/careers";
import { buildMetadata } from "@/lib/seo";
import { getKekaEmbedConfig } from "@/lib/keka";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getCareersPageContent();
  if (!content) return {};
  return buildMetadata(content.seo);
}

// v2 light Careers page: hero + collage panel (stats inside the hero), benefit tiles, open roles from Keka Hire
// (filter chips + role cards), life gallery, closing CTA.
export default async function CareersPage() {
  const content = await getCareersPageContent();
  if (!content) notFound();
  // Open roles come from Keka Hire; the section is skipped when the Keka env values are not configured.
  const keka = getKekaEmbedConfig();

  return (
    <MotionShell>
      <CareersHero content={content.hero} stats={content.stats} />
      <WhyJoinSection heading={content.whyJoin.heading} subtitle={content.whyJoin.subtitle} benefits={content.benefits} />
      {keka && <KekaJobsEmbed content={content.openRoles} config={keka} />}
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
