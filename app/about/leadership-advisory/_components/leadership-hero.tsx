import PageHero from "@/components/ui/PageHero";
import { withSource } from "@/lib/routes";
import { HeroActions } from "../../_components/hero-actions";
import { LeaderRoster } from "./leader-roster";
import type { LeaderProfile, LeadershipHeroSection } from "@/cms/types/leadership-types";

/** Leadership hero (v2): copy left, roster panel right from xl; the second button is a text link. */
export function LeadershipHero({ section, profiles }: { section: LeadershipHeroSection; profiles: LeaderProfile[] }) {
  return (
    <PageHero
      eyebrow={section.badgeLabel}
      title={section.title.trim()}
      highlight={section.titleHighlight}
      lede={section.subtitle}
      aside={profiles.length ? <LeaderRoster profiles={profiles} /> : undefined}
    >
      <HeroActions
        primary={{ label: section.primaryCtaLabel, href: withSource(section.primaryCtaLink, "leadership") }}
        secondary={{ label: section.secondaryCtaLabel, href: section.secondaryCtaLink }}
      />
    </PageHero>
  );
}
