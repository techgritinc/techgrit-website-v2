import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import { withSource } from "@/lib/routes";
import { HeroActions } from "../../_components/hero-actions";
import type { HeroSection, SectionImage } from "@/cms/types/our-story-types";

/** Our Story hero (v2): copy left, the CMS photo in a panel right from xl; the second button is an optional text link. */
export function AboutUsHero({ section, image }: { section: HeroSection; image: SectionImage | null }) {
  return (
    <PageHero
      eyebrow={section.eyebrow}
      title={section.title}
      highlight={section.titleHighlight}
      lede={section.subtitle}
      aside={
        image ? (
          <div className="tg-panel p-3 sm:p-4">
            <Image
              src={image.url}
              alt={image.alternativeText}
              width={image.width}
              height={image.height}
              priority
              className="relative z-[1] block h-auto max-h-[520px] w-full rounded-2xl object-cover"
            />
          </div>
        ) : undefined
      }
    >
      <HeroActions
        primary={{ label: section.primaryCtaLabel, href: withSource(section.primaryCtaLink, "our-story") }}
        secondary={{ label: section.secondaryCtaLabel, href: section.secondaryCtaLink }}
      />
    </PageHero>
  );
}
