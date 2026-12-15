import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getOrbitAiEcosystemData } from "@/cms/api/how-we-work/orbit-ai-ecosystem";
import MotionShell from "@/components/ui/MotionShell";
import Stepper from "@/components/ui/Stepper";
import { ClosingCta } from "@/components/ui/closing-cta";
import { withSource } from "@/lib/routes";
import { OrbitAiHero } from "./_components/hero";
import { OrbitAiOpportunity } from "./_components/opportunity";
import { OrbitAiPath } from "./_components/path";
import { OrbitAiChallenges } from "./_components/challenges";
import { OrbitAiAchieve } from "./_components/achieve";
import { OrbitAiTimeline } from "./_components/timeline";
import { OrbitAiWhy } from "./_components/why";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getOrbitAiEcosystemData();
  if (!content) return {};

  return {
    title: content.seo.metaTitle,
    description: content.seo.metaDescription,
  };
}

const SOURCE = "orbit-ai";
/** Strip the "01 · " / "02. " prefix the CMS puts on layer names. */
const strip = (t: string) => t.replace(/^\s*\d+\s*[·.\-:]\s*/, "").trim();

export default async function OrbitAiPage() {
  const content = await getOrbitAiEcosystemData();
  if (!content) notFound();

  const s = content.sections;
  const path = s.find((x) => x.type === "integratedPath");
  // The CMS reuses one block twice: the first is the "why OrbitAI exists" statement (+ stages), the second the icon-tile challenges.
  const opportunity = s.find((x) => x.type === "challenges");

  return (
    <MotionShell>
      {s.map((section) => {
        switch (section.type) {
          case "hero":
            return <OrbitAiHero key={section.order} data={section} path={path?.type === "integratedPath" ? path : undefined} />;
          case "challenges":
            return section === opportunity ? <OrbitAiOpportunity key={section.order} section={section} /> : <OrbitAiChallenges key={section.order} section={section} />;
          case "capabilities":
            return (
              <Stepper
                upRightRest
                key={section.order}
                id="layers"
                alt
                eyebrow={section.eyebrow}
                title={section.title}
                lede={section.description}
                kicker="Layer"
                label="OrbitAI layers"
                nextWord="layer"
                plainFoot
                tallPanel
                deepLink="layer"
                loopNote={section.footnote}
                items={section.cards.slice(0, 5).map((c) => ({
                  tab: strip(c.categoryLabel),
                  title: c.title.trim(),
                  body: c.subtitle,
                  uniformBody: true,
                  bullets: c.features.map((f) => f.text),
                  bulletsLabel: "Capabilities",
                  kicker: c.kicker,
                  eyebrowSuffix: strip(c.categoryLabel),
                  icon: c.icon ? { url: c.icon.url, alt: c.icon.alternativeText } : null,
                  outcome: c.outcomeText ? { label: c.outcomeLabel?.trim() || "Outcome", text: c.outcomeText.trim() } : undefined,
                }))}
              />
            );
          case "integratedPath":
            return <OrbitAiPath key={section.order} section={section} />;
          case "serviceDetail":
            if (section.variant === "achieve") return <OrbitAiAchieve key={section.order} section={section} />;
            if (section.variant === "understanding") return <OrbitAiTimeline key={section.order} section={section} />;
            return <OrbitAiWhy key={section.order} section={section} />;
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
