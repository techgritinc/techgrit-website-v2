import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getEngagementModelsData } from "@/cms/api/how-we-work/engagement-models";
import MotionShell from "@/components/ui/MotionShell";
import Stepper from "@/components/ui/Stepper";
import { ClosingCta } from "@/components/ui/closing-cta";
import { withSource } from "@/lib/routes";
import { EngagementModelsHero } from "./_components/hero";
import { EngagementModelsWhy } from "./_components/why";
import { EngagementModelsBestFit } from "./_components/best-fit";
import { cleanTitle } from "./_components/util";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getEngagementModelsData();
  if (!content) return {};

  return {
    title: content.seo.metaTitle,
    description: content.seo.metaDescription,
  };
}

const SOURCE = "engagement-models";

export default async function EngagementModelsPage() {
  const content = await getEngagementModelsData();
  if (!content) notFound();

  const s = content.sections;
  const caps = s.find((x) => x.type === "capabilities");
  const fit = s.find((x) => x.type === "findFit");
  const models = caps?.type === "capabilities" ? caps.cards.map((c) => c.categoryLabel) : [];

  return (
    <MotionShell>
      {s.map((section) => {
        switch (section.type) {
          case "hero":
            return <EngagementModelsHero key={section.order} data={section} fit={fit?.type === "findFit" ? fit : undefined} models={models} />;
          case "capabilities":
            return (
              <Stepper
                upRightRest
                key={section.order}
                id="models"
                alt
                eyebrow={section.eyebrow}
                title={section.title}
                lede={section.description}
                kicker="Model"
                label="Engagement models"
                nextWord="model"
                plainFoot
                deepLink="model"
                items={section.cards.slice(0, 5).map((c) => ({
                  tab: cleanTitle(c.categoryLabel),
                  title: cleanTitle(c.categoryLabel),
                  body: c.subtitle,
                  bullets: c.features.map((f) => f.text),
                  bulletsLabel: "What’s included",
                  kicker: c.title.replace(/^best for\s*/i, ""),
                  eyebrowSuffix: c.title,
                  icon: c.icon ? { url: c.icon.url, alt: c.icon.alternativeText } : null,
                  outcome: c.outcomeText ? { label: c.outcomeLabel || "Structure", text: c.outcomeText } : undefined,
                }))}
              />
            );
          case "why":
            return <EngagementModelsWhy key={section.order} section={section} />;
          case "findFit":
            return <EngagementModelsBestFit key={section.order} section={section} models={models} />;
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
