import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getInsightsPageContent } from "@/cms/api/insights/page-content";
import Button from "@/components/ui/Button";
import MotionShell from "@/components/ui/MotionShell";
import PageHero from "@/components/ui/PageHero";
import { ArrowRightIcon } from "@/components/ui/icons";
import { LeadershipProfilesGrid } from "@/app/about/leadership-advisory/_components/leadership-profiles-grid";
import { TileGrid } from "@/components/ui/TileGrid";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getInsightsPageContent("whitepapers");
  return content ? { title: content.seo.metaTitle, description: content.seo.metaDescription } : {};
}

// v2 light Whitepapers page: centred hero with the file download, "what you'll learn" tiles, authors.
export default async function WhitepapersPage() {
  const content = await getInsightsPageContent("whitepapers");
  if (!content) notFound();
  const h = content.hero;

  return (
    <MotionShell>
      <PageHero centered eyebrow={h.eyebrow} title={h.title} highlight={h.titleHighlight} lede={h.subtitle}>
        {h.primaryCtaLabel && h.primaryCtaLink ? (
          // A direct link to the CMS file: no attribution query, so the PDF URL stays intact.
          <Button href={h.primaryCtaLink} variant="primary" size="hero" gradient="v2" download target="_blank" rel="noopener noreferrer" className="!leading-6 justify-center">
            {h.primaryCtaLabel}
            <ArrowRightIcon width={16} height={16} strokeWidth={1.8} />
          </Button>
        ) : null}
      </PageHero>
      <TileGrid
        eyebrow={content.why.eyebrow}
        title={content.why.title}
        tiles={content.why.tiles.map((t) => ({ title: t.title, description: t.description, icon: t.icon }))}
      />
      <LeadershipProfilesGrid alt title={content.profilesTitle} subtitle={content.profilesSubtitle} profiles={content.profiles} />
    </MotionShell>
  );
}
