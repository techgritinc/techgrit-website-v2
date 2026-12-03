import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import { HeroActions } from "@/components/ui/HeroActions";
import { ArrowForwardIcon } from "@/components/ui/icons";
import { withSource } from "@/lib/routes";
import type { FindFitSection, HeroSection } from "@/cms/types/engagement-models-types";
import { cleanTitle, modelIndex } from "./util";

const SOURCE = "engagement-models";

/**
 * Hero (v2; design: how-we-work/engagement-models/_light/Hero.tsx): badge, headline, lede, primary button + optional second button,
 * chip row of the model names and the "which model fits?" selector panel. Badge, headline, lede and buttons are CMS (hero fields);
 * the chips and selector rows are derived from the CMS models and best-fit pairs; the panel title is CMS `panelTitle` (panel hidden when empty).
 */
export function EngagementModelsHero({ data, fit, models }: { data: HeroSection; fit?: FindFitSection; models: string[] }) {
  const pairs = fit ? fit.goalColumn.rows.map((g, n) => ({ id: g.id, goal: g.text, model: fit.modelColumn.rows[n]?.text ?? "" })) : [];
  const panel = data.panelTitle && pairs.length > 0;

  return (
    <PageHero
      roomy
      tall
      asideNarrow
      eyebrow={data.badgeLabel}
      title={data.title.trim()}
      highlight={data.titleHighlight}
      lede={data.subtitle}
      aside={
        panel ? (
          <div className="tg-panel flex flex-col gap-5 p-6 sm:p-8">
            <div className="relative z-[1] flex flex-col gap-5">
              <p className="tg-eyebrow tg-grad-text m-0">{data.panelTitle}</p>
              <ul className="m-0 flex list-none flex-col gap-3 p-0">
                {pairs.map((p, n) => (
                  <li key={p.id}>
                    <Link href={`#model-${modelIndex(models, p.model, n) + 1}`} className="tg-pick">
                      <span className="flex min-w-0 flex-col gap-1">
                        <span className="text-sm leading-6 text-secondary">{p.goal}</span>
                        <b className="text-[18px] leading-6 font-semibold text-primary">{cleanTitle(p.model)}</b>
                      </span>
                      <ArrowForwardIcon className="tg-pick-arrow shrink-0" width={18} height={18} fill="url(#tg-grad-deep)" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ) : undefined
      }
    >
      <HeroActions
        secondaryStyle="button"
        primary={{ label: data.primaryCtaLabel, href: withSource(data.primaryCtaLink, SOURCE) }}
        secondary={data.secondaryCtaLabel && data.secondaryCtaLink ? { label: data.secondaryCtaLabel, href: withSource(data.secondaryCtaLink, SOURCE) } : undefined}
      />
      {models.length > 0 && (
        <ul className="m-0 mt-6 flex w-full list-none flex-wrap gap-[10px] border-t border-border-14 p-0 pt-7 md:mt-8">
          {models.map((m, k) => (
            <li key={`${m}-${k}`} data-tg="fade" data-load style={{ ["--tg-d" as string]: `${500 + k * 40}ms` }} className="tg-pill tg-caption px-[14px] py-2">
              {cleanTitle(m)}
            </li>
          ))}
        </ul>
      )}
    </PageHero>
  );
}
