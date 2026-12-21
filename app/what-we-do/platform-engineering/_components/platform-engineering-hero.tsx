import HeroTitle from "@/components/ui/HomeHeroTitle";
import { HomeButton, tgDelay } from "@/components/ui/home-ui";
import { SparkleIcon } from "@/components/ui/icons";
import type { HeroSection } from "../_data/types";
import { HERO_BANDS, PlatformEngineeringVisual } from "./platform-engineering-visual";

// Hero. The mapper normalises the field roles (cms-spec D1): standard shape = pill `badgeLabel`, headline `title` +
// `highlightTitle`, lede `subtitle`; while Strapi still holds the headline in `badgeLabel` the legacy read applies (and
// then there is no pill). Everything is CMS-only: the pill, secondary button, chips and the portal-card visual
// (Hero → visual) are each omitted when their field is empty.
export function PlatformEngineeringHero({ data }: { data: HeroSection }) {
  const headline = data.headline.trim();
  const highlight = data.headlineHighlight.trim();
  // Standard shape: the gradient part is the CMS `highlightTitle` (kept as-is when it is the tail of the headline);
  // legacy shape (no highlight): the second sentence of the headline is the gradient part.
  let first = headline;
  let second = "";
  if (highlight) {
    const at = headline.lastIndexOf(highlight);
    first = at > 0 ? headline.slice(0, at).trim() : headline;
    second = at > 0 ? highlight : "";
  } else {
    const cut = headline.search(/[.!?]\s+\S/);
    first = cut === -1 ? headline : headline.slice(0, cut + 1);
    second = cut === -1 ? "" : headline.slice(cut + 1).trim();
  }
  const secondary = data.secondaryCtaLabel && data.secondaryCtaLink ? { label: data.secondaryCtaLabel, href: data.secondaryCtaLink } : null;
  const chips = data.chips;

  return (
    <section
      id="top"
      className="relative flex flex-col items-center gap-9 px-(--container-padding) pb-12 pt-16 lg:pb-24 min-[1200px]:flex-row min-[1200px]:gap-16 min-[1200px]:pt-[112px]"
    >
      <div aria-hidden="true" className="tg-am-hero-glow pointer-events-none absolute right-[-120px] top-[-120px] h-[600px] w-[900px]" />

      <div className="relative z-[1] flex w-full min-w-0 flex-col items-start gap-6 md:gap-8 min-[1200px]:flex-1">
        {data.pill && (
          <span
            data-tg="rise-sm"
            data-load=""
            className="inline-flex items-center gap-[10px] rounded-full border border-hover-orange-border-40 bg-overlay-orange-08 py-2 pl-3 pr-4 text-primary"
          >
            <SparkleIcon width={16} height={16} fill="url(#tg-grad-deep-fill)" />
            <span className="tg-mono-label">{data.pill}</span>
          </span>
        )}

        <HeroTitle fluid parts={[{ text: second ? `${first} ` : first }, ...(second ? [{ text: second, highlight: true }] : [])]} />

        <p data-tg="rise" data-load="" style={tgDelay(300)} className="tg-body-l max-w-[620px] text-secondary">
          {data.lede}
        </p>

        <div data-tg="rise-sm" data-load="" style={tgDelay(400)} className="flex flex-wrap items-start gap-4">
          <HomeButton href={data.primaryCtaLink} label={data.primaryCtaLabel} />
          {secondary && <HomeButton href={secondary.href} label={secondary.label} variant="ghost" shortLabel />}
        </div>

        {chips.length > 0 && (
          <ul className="m-0 flex w-full list-none flex-wrap gap-[10px] border-t border-border-14 p-0 pt-7">
            {chips.map((c, i) => (
              <li
                key={c}
                data-tg="fade"
                data-load=""
                style={tgDelay(500 + i * 40)}
                className="tg-caption rounded-full border border-border-14 bg-glass px-[14px] py-2 text-primary"
              >
                {c}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* "Developer portal · Create a new service" card — a CMS asset (GIF/video/image; Hero → visual). Mobile file
          below 768px, desktop file in a fixed 568x520 box from 768px. Omitted when no file is published. */}
      {data.visual && (
        <div className="relative z-[1] w-full shrink-0 min-[1200px]:w-auto" aria-hidden="true">
          <div data-tg="fade" data-load="" className="relative mx-auto w-full max-w-[440px] min-[768px]:h-[520px] min-[768px]:w-[568px] min-[768px]:max-w-none">
            <PlatformEngineeringVisual
              sources={data.visual}
              bands={HERO_BANDS}
              boxClassName="relative aspect-[297/452] w-full min-[768px]:aspect-auto min-[768px]:h-[520px] min-[768px]:w-[568px]"
            />
          </div>
        </div>
      )}
    </section>
  );
}
