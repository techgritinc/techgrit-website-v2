import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getConstructionPageContent } from "@/cms/api/industries/construction";
import MotionShell from "@/components/ui/MotionShell";
import StatsBand from "@/components/ui/StatsBand";
import { TileGrid } from "@/components/ui/TileGrid";
import { ClosingCta } from "@/components/ui/closing-cta";
import { withSource } from "@/lib/routes";
import { IndustryHero } from "../_components/industry-hero";
import { NamesStrip } from "../_components/names-strip";
import { Pains } from "../_components/pains";
import { Hub } from "../_components/hub";
import { Matrix } from "../_components/matrix";
import { Cases } from "../_components/cases";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getConstructionPageContent();
  if (!content) return {};
  return { title: content.seo.metaTitle, description: content.seo.metaDescription };
}

const SOURCE = "construction";

export default async function ConstructionPage() {
  const content = await getConstructionPageContent();
  if (!content) notFound();

  const sections = content.sections.filter((section) => section !== undefined);
  // Backgrounds alternate after the hero: first section plain, next tinted, and so on (stats band and name strip do not count).
  let n = 0;
  const alt = () => n++ % 2 === 1;

  return (
    <MotionShell>
      {sections.map((s) => {
        switch (s.type) {
          case "hero":
            return (
              <div key={s.order}>
                <IndustryHero
                  eyebrow={s.eyebrow}
                  title={s.title}
                  highlight={s.titleHighlight}
                  lede={s.subtitle}
                  primary={{ label: s.primaryCtaLabel, href: withSource(s.primaryCtaLink, SOURCE) }}
                  secondary={s.secondaryCtaLabel && s.secondaryCtaLink ? { label: s.secondaryCtaLabel, href: withSource(s.secondaryCtaLink, SOURCE) } : undefined}
                  chips={s.chips}
                  panel={s.panel ?? undefined}
                />
                {s.stats.length > 0 && <StatsBand stats={s.stats.map((x) => ({ value: x.value, label: x.label }))} />}
              </div>
            );
          case "integrationsStrip":
            return <NamesStrip key={s.order} label={s.label} names={s.partners.map((p) => p.name)} />;
          case "challenges":
            return <Pains key={s.order} id="challenges" eyebrow={s.eyebrow} title={s.title} lede={s.description || undefined} items={s.challenges.map((c) => c.label)} alt={alt()} />;
          case "solutions":
            return (
              <TileGrid
                key={s.order}
                id="solutions"
                eyebrow={s.eyebrow}
                title={s.title}
                alt={alt()}
                tiles={s.solutions.map((t) => ({
                  title: t.title,
                  description: t.description || undefined,
                  icon: t.icon ? { url: t.icon.url, alternativeText: t.icon.alt } : null,
                }))}
              />
            );
          case "lifecycleDiagram":
            return <Hub key={s.order} eyebrow={s.eyebrow} title={s.title} engineLabel={s.engineLabel} engineSubLabel={s.engineSubLabel || undefined} nodes={s.nodes.map((x) => x.name)} alt={alt()} />;
          case "advantage":
            return (
              <TileGrid
                key={s.order}
                numbered
                cols={3}
                eyebrow={s.eyebrow}
                title={s.title}
                lede={s.description || undefined}
                alt={alt()}
                tiles={s.points.map((p) => ({ title: p.title, description: p.description || undefined, icon: null }))}
                result={s.resultTitle ? { title: s.resultTitle, description: s.resultDescription || undefined } : undefined}
              />
            );
          case "connectedSystems":
            return <Matrix key={s.order} eyebrow={s.eyebrow} title={s.title} lede={s.description || undefined} alt={alt()} categories={s.categories.map((c) => ({ name: c.name, items: c.items }))} />;
          case "impact":
            return (
              <Cases
                key={s.order}
                eyebrow={s.eyebrow}
                title={s.title}
                alt={alt()}
                cases={s.caseStudies.map((c) => ({
                  metric: c.metric || undefined,
                  label: c.label || undefined,
                  title: c.title,
                  description: c.description || undefined,
                  linkLabel: c.linkLabel || undefined,
                  href: c.link ? withSource(c.link, SOURCE) : undefined,
                }))}
              />
            );
          case "finalCta":
            return (
              <ClosingCta
                key={s.order}
                section={{
                  eyebrow: s.eyebrow,
                  title: s.title,
                  description: s.description,
                  ctaLabel: s.primaryCtaLabel,
                  ctaLink: withSource(s.primaryCtaLink, SOURCE),
                  secondaryCta: s.secondaryCtaLabel && s.secondaryCtaLink ? { label: s.secondaryCtaLabel, link: withSource(s.secondaryCtaLink, SOURCE) } : undefined,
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
