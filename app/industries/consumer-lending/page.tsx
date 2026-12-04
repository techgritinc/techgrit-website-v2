import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getConsumerLendingPageContent } from "@/cms/api/industries/consumer-lending";
import MotionShell from "@/components/ui/MotionShell";
import StatsBand from "@/components/ui/StatsBand";
import Stepper from "@/components/ui/Stepper";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { ClosingCta } from "@/components/ui/closing-cta";
import { ROUTES, withSource } from "@/lib/routes";
import { IndustryHero } from "../_components/industry-hero";
import { Numbered } from "../_components/numbered";
import { Cases } from "../_components/cases";
import { CtxPanels } from "../_components/ctx-panels";
import { Matrix } from "../_components/matrix";
import { StatusCards } from "../_components/status-cards";
import { Adapter } from "../_components/adapter";
import { Quote } from "../_components/quote";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getConsumerLendingPageContent();
  if (!content || !content.seo) return {};
  return { title: content.seo.metaTitle, description: content.seo.metaDescription };
}

const SOURCE = "consumer-lending";

// The stepper keeps its production anchor id (the CMS hero link is "#domain-depth"; the design's "#lifecycle" is not used).
const DOMAIN_DEPTH_ID = "domain-depth";
// Stepper kicker word ("Stage 01") is UI chrome, not CMS copy.
const STEP_KICKER = "Stage";

export default async function ConsumerLendingPage() {
  const content = await getConsumerLendingPageContent();
  if (!content) notFound();

  const sections = content.sections;
  const stages = sections.find((s) => s.type === "domainDepth");
  const stageChips = stages && stages.type === "domainDepth" ? stages.stages.map((x) => x.label).filter(Boolean) : [];
  // Backgrounds alternate after the hero: first section plain, next tinted, and so on.
  let n = 0;
  const alt = () => n++ % 2 === 1;

  return (
    <MotionShell>
      {sections.map((s) => {
        switch (s.type) {
          case "hero":
            return (
              <IndustryHero
                key={s.order}
                eyebrow={s.eyebrow}
                title={s.title}
                highlight={s.titleHighlight}
                lede={s.subtitle}
                primary={{ label: s.primaryCtaLabel, href: withSource(s.primaryCtaLink, SOURCE) }}
                secondary={s.secondaryCtaLabel && s.secondaryCtaLink ? { label: s.secondaryCtaLabel, href: withSource(s.secondaryCtaLink, SOURCE) } : undefined}
                chips={s.chips.length ? s.chips : stageChips}
                panel={s.panel ?? undefined}
              />
            );
          case "metrics":
            return <StatsBand key={s.order} stats={s.metrics.map((m) => ({ value: m.value, label: m.label }))} />;
          case "intro":
            return (
              <Numbered
                key={s.order}
                eyebrow={s.eyebrow}
                title={s.title}
                lede={s.description}
                alt={alt()}
                items={s.blockers.map((b, i) => {
                  const numeric = /^\d+$/.test((b.label ?? "").trim());
                  return {
                    n: numeric ? b.label.trim().padStart(2, "0") : String(i + 1).padStart(2, "0"),
                    title: numeric ? undefined : b.label,
                    text: b.description || b.label,
                  };
                })}
              />
            );
          case "domainDepth":
            return (
              <Stepper
                key={s.order}
                id={DOMAIN_DEPTH_ID}
                alt={alt()}
                eyebrow={s.eyebrow}
                title={s.title}
                lede={s.description}
                kicker={STEP_KICKER}
                label={s.title}
                items={s.stages.map((x) => ({ tab: x.label || x.title, title: x.title, body: x.description, bullets: x.points.map((p) => p.text) }))}
              />
            );
          case "capabilities":
            return s.role === "ourWork" ? (
              <Cases
                key={s.order}
                eyebrow={s.eyebrow}
                title={s.title}
                lede={s.description}
                alt={alt()}
                cases={s.capabilities.map((c) => ({
                  metric: c.metricLabel,
                  label: c.stepLabel,
                  title: c.title,
                  description: [c.lede, c.note].filter(Boolean).join(" "),
                }))}
              />
            ) : (
              <CtxPanels
                key={s.order}
                eyebrow={s.eyebrow}
                title={s.title}
                lede={s.description}
                alt={alt()}
                groups={s.capabilities.map((c) => ({ title: c.title, items: c.bullets.map((b) => b.text) }))}
              />
            );
          case "connectedSystems":
            return <Matrix key={s.order} eyebrow={s.eyebrow} title={s.title} lede={s.description} categories={s.categories} alt={alt()} />;
          case "appliedAi":
          case "howWeWork":
            return (
              <StatusCards
                key={s.order}
                eyebrow={s.eyebrow}
                title={s.title}
                lede={s.description}
                alt={alt()}
                cards={s.cards.map((c) => ({ status: c.label, title: c.title, description: c.description }))}
              />
            );
          case "institutional": {
            const [feat, ...rest] = [...s.rowOne, ...s.rowTwo];
            if (!feat) return null;
            return (
              <Adapter
                key={s.order}
                eyebrow={s.eyebrow}
                title={s.title}
                lede={s.description}
                feature={{ title: feat.title, description: feat.description }}
                tiles={rest.map((c) => ({ title: c.title, description: c.description, icon: c.icon }))}
                foot={s.extraText ?? undefined}
                alt={alt()}
              />
            );
          }
          case "quote":
            return <Quote key={s.order} quote={s.quote} citation={s.citation} alt={alt()} />;
          case "faq":
            return (
              <FaqAccordion
                key={s.order}
                eyebrow={s.eyebrow}
                title={s.title}
                items={s.items}
                linkLabel={s.linkLabel}
                linkHref={s.linkUrl || ROUTES.contactUs}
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
