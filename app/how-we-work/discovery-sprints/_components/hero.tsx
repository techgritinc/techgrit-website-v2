import PageHero from "@/components/ui/PageHero";
import { HeroActions } from "@/components/ui/HeroActions";
import { CompassIcon } from "@/components/ui/icons";
import { withSource } from "@/lib/routes";
import type { CapabilitiesSection, HeroSection, ServiceDetailSection } from "@/cms/types/discovery-sprints-types";

const SOURCE = "discovery-sprints";
const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Hero (v2; design: how-we-work/discovery-sprints/_light/Hero.tsx): badge, headline, lede, primary button + optional second button, chip row of the
 * three coverage areas, and the "execution blueprint" panel (the first four journey stages). Badge, headline, lede and buttons are CMS hero fields; chips and
 * panel rows are derived from the CMS areas / journey; the panel title and footer pill are CMS `panelTitle` / `panelFootnote` (panel hidden when the title is empty).
 */
export function DiscoverySprintsHero({ data, caps, journey }: { data: HeroSection; caps?: CapabilitiesSection; journey?: ServiceDetailSection }) {
  const stages = journey?.steps.slice(0, 4) ?? [];
  const panel = data.panelTitle && stages.length > 0;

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
          <div className="tg-panel p-6 sm:p-8" aria-hidden="true">
            <div className="relative z-[1] flex flex-col gap-5">
              <div className="flex items-center gap-3">
                <CompassIcon fill="url(#tg-grad-deep)" />
                <span className="tg-eyebrow tg-grad-text">{data.panelTitle}</span>
              </div>
              <ol className="m-0 flex list-none flex-col gap-3 p-0">
                {stages.map((s, i) => (
                  <li key={s.id} className="tg-stage" style={{ ["--i" as string]: i }}>
                    <span className="tg-node !h-9 !w-9 !text-[13px]">{pad(i + 1)}</span>
                    <span className="flex min-w-0 flex-col">
                      <b className="text-[18px] leading-6 font-semibold text-primary">{s.title}</b>
                      <span className="line-clamp-1 text-base leading-6 text-secondary">{s.subtitle}</span>
                    </span>
                  </li>
                ))}
              </ol>
              {data.panelFootnote && <span className="tg-caption w-fit rounded-pill border border-border-orange-40 bg-overlay-orange-08 px-[14px] py-2 text-primary">{data.panelFootnote}</span>}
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
      {caps && caps.cards.length > 0 && (
        <ul className="m-0 mt-6 flex w-full list-none flex-wrap gap-[10px] border-t border-border-14 p-0 pt-7 md:mt-8">
          {caps.cards.map((c, k) => (
            <li key={c.id} data-tg="fade" data-load style={{ ["--tg-d" as string]: `${500 + k * 40}ms` }} className="tg-pill tg-caption px-[14px] py-2">
              {c.categoryLabel}
            </li>
          ))}
        </ul>
      )}
    </PageHero>
  );
}
