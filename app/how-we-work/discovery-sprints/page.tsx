import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDiscoverySprintsData } from "@/cms/api/how-we-work/discovery-sprints";
import MotionShell from "@/components/ui/MotionShell";
import Stepper from "@/components/ui/Stepper";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { ClosingCta } from "@/components/ui/closing-cta";
import { withSource } from "@/lib/routes";
import { DiscoverySprintsHero } from "./_components/hero";
import { DiscoverySprintsQuestions } from "./_components/questions";
import { DiscoverySprintsPhaseZero } from "./_components/phase-zero";
import { DiscoverySprintsDeliverables } from "./_components/deliverables";
import { DiscoverySprintsIdealWhy } from "./_components/ideal-why";
import { DiscoverySprintsJourney } from "./_components/journey";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getDiscoverySprintsData();
  if (!content) return {};

  return {
    title: content.seo.metaTitle,
    description: content.seo.metaDescription,
  };
}

const SOURCE = "discovery-sprints";
const pad = (n: number) => String(n).padStart(2, "0");

export default async function DiscoverySprintsPage() {
  const content = await getDiscoverySprintsData();
  if (!content) notFound();

  const s = content.sections;
  const lifecycle = s.find((x) => x.type === "serviceDetail" && x.variant === "lifecycle");
  const why = s.find((x) => x.type === "serviceDetail" && x.variant === "why");
  const caps = s.find((x) => x.type === "capabilities");

  return (
    <MotionShell>
      {s.map((section) => {
        switch (section.type) {
          case "hero":
            return (
              <DiscoverySprintsHero
                key={section.order}
                data={section}
                caps={caps?.type === "capabilities" ? caps : undefined}
                journey={lifecycle?.type === "serviceDetail" ? lifecycle : undefined}
              />
            );
          case "intro":
            return <DiscoverySprintsQuestions key={section.order} section={section} />;
          case "phaseZero":
            return <DiscoverySprintsPhaseZero key={section.order} section={section} />;
          case "capabilities":
            return (
              <Stepper
                upRightRest
                key={section.order}
                id="cover"
                alt
                eyebrow={section.eyebrow}
                title={section.title}
                lede={section.subtitle}
                kicker="Area"
                label="Discovery Sprint areas"
                nextWord="area"
                plainFoot
                items={section.cards.slice(0, 5).map((c, i) => ({
                  tab: c.categoryLabel,
                  title: c.categoryLabel,
                  body: c.title,
                  softLead: true,
                  bulletsLabel:
                    c.subtitle
                      .split(/\n+/)
                      .map((p) => p.trim())
                      .find(Boolean)
                      ?.replace(/:$/, "") || "What’s covered",
                  bullets: c.features.map((f) => f.text),
                  kicker: `Area ${pad(i + 1)}`,
                  icon: c.icon ? { url: c.icon.url, alt: c.icon.alternativeText } : null,
                }))}
              />
            );
          case "deliverables":
            return <DiscoverySprintsDeliverables key={section.order} section={section} />;
          case "idealFor":
            return <DiscoverySprintsIdealWhy key={section.order} ideal={section} why={why?.type === "serviceDetail" ? why : undefined} />;
          case "serviceDetail":
            return section.variant === "lifecycle" ? <DiscoverySprintsJourney key={section.order} section={section} /> : null;
          case "faq":
            return <FaqAccordion key={section.order} eyebrow={section.eyebrow} title={section.title} items={section.items} linkLabel={section.linkLabel} linkHref={section.linkHref} />;
          case "finalCta":
            return (
              <ClosingCta
                key={section.order}
                secondaryStyle="button"
                section={{
                  eyebrow: section.badgeLabel,
                  title: section.title,
                  description: section.subtitle,
                  ctaLabel: section.primaryCtaLabel,
                  ctaLink: withSource(section.primaryCtaLink, SOURCE),
                  secondaryCta: section.secondaryCtaLabel && section.secondaryCtaLink ? { label: section.secondaryCtaLabel, link: withSource(section.secondaryCtaLink, SOURCE) } : undefined,
                }}
              />
            );
          default:
            return null;
        }
      })}
    </MotionShell>
  );
}
