import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getHealthcarePageContent } from "@/cms/api/industries/healthcare";
import MotionShell from "@/components/ui/MotionShell";
import Stepper from "@/components/ui/Stepper";
import { TileGrid } from "@/components/ui/TileGrid";
import { ClosingCta } from "@/components/ui/closing-cta";
import { withSource } from "@/lib/routes";
import { IndustryHero } from "../_components/industry-hero";
import { ServiceRows } from "../_components/service-rows";
import { ChipCloud } from "../_components/chip-cloud";
import { Cases } from "../_components/cases";
import { Matrix } from "../_components/matrix";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getHealthcarePageContent();
  if (!content) return {};
  return { title: content.seo.metaTitle, description: content.seo.metaDescription };
}

const SOURCE = "healthcare";

// Stepper kicker word ("Use case 01") is UI chrome, not CMS copy.
const STEP_KICKER = "Use case";

export default async function HealthcarePage() {
  const content = await getHealthcarePageContent();
  if (!content) notFound();

  const sections = content.sections.filter((section) => section !== undefined);
  // Backgrounds alternate after the hero: first section plain, next tinted, and so on.
  let n = 0;
  const alt = () => n++ % 2 === 1;

  return (
    <MotionShell>
      {sections.map((section) => {
        switch (section.type) {
          case "hero":
            return (
              <IndustryHero
                key={section.order}
                eyebrow={section.eyebrow}
                title={section.title}
                highlight={section.titleHighlight}
                lede={section.subtitle}
                primary={{ label: section.primaryCtaLabel, href: withSource(section.primaryCtaLink, SOURCE) }}
                secondary={section.secondaryCtaLabel && section.secondaryCtaLink ? { label: section.secondaryCtaLabel, href: withSource(section.secondaryCtaLink, SOURCE) } : undefined}
                chips={section.chips}
                panel={section.panel ?? undefined}
              />
            );
          case "whatWeBuild":
            return (
              <TileGrid
                key={section.order}
                id="build"
                eyebrow={section.eyebrow}
                title={section.title}
                lede={section.description}
                alt={alt()}
                tiles={section.cards.map((c) => ({
                  title: c.title,
                  description: c.description || undefined,
                  icon: c.icon ? { url: c.icon.url, alternativeText: c.icon.alt } : null,
                }))}
              />
            );
          case "productLifecycle":
            return (
              <Stepper
                key={section.order}
                alt={alt()}
                eyebrow={section.eyebrow}
                title={section.title}
                lede={section.description}
                kicker={STEP_KICKER}
                label={section.title}
                items={section.cards.map((c) => ({
                  tab: c.stepLabel && !/^\d+$/.test(c.stepLabel.trim()) ? c.stepLabel : c.title,
                  title: c.title,
                  body: c.description,
                }))}
              />
            );
          case "engineeringServices":
            return (
              <ServiceRows
                key={section.order}
                eyebrow={section.eyebrow}
                title={section.title}
                alt={alt()}
                rows={section.cards.map((c) => ({ title: c.title, description: c.description || undefined }))}
              />
            );
          case "solutionsWeSupport":
            return (
              <ChipCloud
                key={section.order}
                eyebrow={section.eyebrow}
                title={section.title}
                lede={section.subtitle || undefined}
                alt={alt()}
                items={section.tiles.map((t) => t.title)}
              />
            );
          case "featuredCapabilities":
            return (
              <Cases
                key={section.order}
                eyebrow={section.eyebrow}
                title={section.title}
                alt={alt()}
                cases={section.cards.map((c) => ({
                  metric: c.metric || undefined,
                  label: c.label || undefined,
                  title: c.title,
                  description: c.description || undefined,
                  linkLabel: c.linkLabel || undefined,
                  href: c.link ? withSource(c.link, SOURCE) : undefined,
                }))}
              />
            );
          case "connectedSystems":
            return <Matrix key={section.order} eyebrow={section.eyebrow} title={section.title} lede={section.description || undefined} alt={alt()} categories={section.categories.map((c) => ({ name: c.name, items: c.items }))} />;
          case "finalCta":
            return (
              <ClosingCta
                key={section.order}
                section={{
                  eyebrow: section.eyebrow,
                  title: section.title,
                  description: section.description,
                  ctaLabel: section.primaryCtaLabel,
                  ctaLink: withSource(section.primaryCtaLink, SOURCE),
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
