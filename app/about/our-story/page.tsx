import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAboutPageContent } from "@/cms/api/our-story";
import MotionShell from "@/components/ui/MotionShell";
import { ClosingCta } from "@/components/ui/closing-cta";
import LifeGallery from "@/app/_home-components/LifeGallery";
import { withSource } from "@/lib/routes";
import { AboutUsHero } from "./_components/about-us-hero";
import { AboutUsAchievements } from "./_components/about-us-achievements";
import { AboutUsWhoYouAre } from "./_components/about-us-who-you-are";
import { AboutUsOurRole } from "./_components/about-us-our-role";
import { AboutUsValues } from "./_components/about-us-values";
import { AboutHowWeWork } from "./_components/about-how-we-work";
import { AboutUsPartner } from "./_components/about-us-partner";
import type { AboutPageSectionEntry } from "@/cms/types/our-story-types";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getAboutPageContent();
  if (!content) return {};
  return { title: content.seo.metaTitle, description: content.seo.metaDescription };
}

// v2 light Our Story page: hero + photo panel, stats band, who-you-are bento, role statement, value rows,
// process stepper, partner columns, gallery bento, closing CTA. The order is fixed by the design; sections
// are looked up by CMS type and the plain/tinted background alternates by position.
export default async function AboutPage() {
  const content = await getAboutPageContent();
  if (!content) notFound();

  const all = content.sections.filter((s): s is NonNullable<AboutPageSectionEntry> => s !== undefined);
  const find = <T extends (typeof all)[number]["type"]>(t: T) => all.find((s) => s.type === t) as Extract<(typeof all)[number], { type: T }> | undefined;
  const hero = find("hero");
  const show = find("showcase");
  const stats = find("achievements");
  const who = find("whoYouAre");
  const role = find("ourRole");
  const values = find("values");
  const process = find("process");
  const partner = find("partner");
  const gallery = find("cultureGallery");
  const cta = find("finalCta");

  let n = 0;
  const alt = () => n++ % 2 === 1;

  return (
    <MotionShell>
      {hero && <AboutUsHero section={hero} image={show?.image ?? null} />}
      {stats && <AboutUsAchievements section={stats} />}
      {who && <AboutUsWhoYouAre section={who} alt={alt()} />}
      {role && <AboutUsOurRole section={role} alt={alt()} />}
      {values && <AboutUsValues section={values} alt={alt()} />}
      {process && <AboutHowWeWork section={process} alt={alt()} />}
      {partner && <AboutUsPartner section={partner} alt={alt()} />}
      {gallery && (
        <LifeGallery
          layout="bento"
          id="life"
          alt={alt()}
          heading={gallery.title}
          description={gallery.subtitle}
          eyebrow={gallery.eyebrow}
          images={[...gallery.photos.filter((p) => p.type === "video"), ...gallery.photos.filter((p) => p.type !== "video")]}
          squareVideo
        />
      )}
      {cta && (
        <ClosingCta
          section={{
            eyebrow: cta.eyebrow,
            title: cta.title,
            description: cta.description,
            ctaLabel: cta.ctaLabel,
            ctaLink: withSource(cta.ctaLink, "our-story"),
          }}
        />
      )}
    </MotionShell>
  );
}
