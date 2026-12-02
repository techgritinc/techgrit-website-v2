import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLeadershipPageContent } from "@/cms/api/leadership";
import MotionShell from "@/components/ui/MotionShell";
import { ClosingCta } from "@/components/ui/closing-cta";
import { withSource } from "@/lib/routes";
import { LeadershipHero } from "./_components/leadership-hero";
import { LeadershipProfiles } from "./_components/leadership-profiles";
import { LeadershipWhyItMatters } from "./_components/leadership-why-it-matters";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getLeadershipPageContent();
  if (!content) return {};
  return { title: content.seo.metaTitle, description: content.seo.metaDescription };
}

// v2 light Leadership & Advisory page: hero + roster panel, leader rows, "why it matters" columns, closing CTA.
export default async function LeadershipAdvisoryPage() {
  const content = await getLeadershipPageContent();
  if (!content) notFound();

  return (
    <MotionShell>
      <LeadershipHero section={content.hero} profiles={content.profiles} />
      <LeadershipProfiles profiles={content.profiles} />
      <LeadershipWhyItMatters section={content.whyItMatters} />
      <ClosingCta section={{ ...content.finalCta, ctaLink: withSource(content.finalCta.ctaLink, "leadership") }} />
    </MotionShell>
  );
}
