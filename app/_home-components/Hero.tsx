import { splitHighlight } from "@/cms/utils/text";
import type { HeroData } from "@/cms/api/home/hero";
import HeroTitle from "@/components/ui/HomeHeroTitle";
import HeroVisual from "@/components/ui/HeroVisual";
import { HERO_VISUAL } from "./cms-gaps";
import { HomeButton, tgDelay } from "@/components/ui/home-ui";

// S1 · Hero (design: app/_home-light/Hero.tsx). Copy, CTAs and stats come from the CMS (hero + the
// 2nd statistics block). The right-hand visual is the designer's animated tracker video.
// Figma shows abbreviated units ("12+ yrs", "6 wks"); the CMS spells them out.
const abbreviate = (text?: string) => text?.replace(/\byears?\b/i, "yrs").replace(/\b(weeks?|wk)\b/i, "wks");

export default function Hero({ data }: { data: HeroData }) {
  const { before, highlight, after } = splitHighlight(data.title, data.highlightTitle);
  const { primaryBtn: primary, secondaryBtn: secondary, stats } = data;

  return (
    <section
      id="top"
      className="relative flex flex-col items-start gap-6 px-(--container-padding) pb-14 pt-16 sm:gap-8 sm:pb-16 sm:pt-20 min-[820px]:flex-row min-[820px]:items-center min-[820px]:gap-8 xl:pb-[88px] xl:pt-[104px] min-[1400px]:gap-16"
    >
      <div
        aria-hidden="true"
        className="tg-hero-glow pointer-events-none absolute left-1/2 top-[-160px] h-[560px] w-[720px] max-w-none min-[1400px]:left-[640px] min-[1400px]:h-[760px] min-[1400px]:w-[1000px]"
      />

      <div className="contents min-[820px]:relative min-[820px]:z-[1] min-[820px]:flex min-[820px]:min-w-0 min-[820px]:flex-1 min-[820px]:flex-col min-[820px]:items-start min-[820px]:gap-8 xl:max-w-[760px]">
        <HeroTitle
          parts={[
            { text: before },
            ...(highlight ? [{ text: highlight, highlight: true }] : []),
            ...(after ? [{ text: after }] : []),
          ]}
        />

        <p data-tg="rise" data-load="" style={tgDelay(300)} className="tg-body-l w-full max-w-[640px] text-secondary">
          {data.subtitle}
        </p>

        <div data-tg="rise-sm" data-load="" style={tgDelay(400)} className="flex w-full flex-wrap items-start gap-3 sm:w-auto sm:gap-4">
          <HomeButton href={primary.href} label={primary.label} />
          {secondary.label && <HomeButton href={secondary.href} label={secondary.label} variant="ghost" />}
        </div>

        {stats.length > 0 && (
          <div
            data-tg="fade"
            data-load=""
            style={tgDelay(500)}
            className="order-2 flex w-full items-start gap-4 border-t border-border-14 pt-6 sm:gap-7 sm:pt-8 min-[820px]:order-none"
          >
            {stats.map((stat, i) => (
              <div key={stat.id} className="contents">
                {i > 0 && <span aria-hidden="true" className="h-10 w-px shrink-0 bg-border-12 sm:h-12" />}
                <div className="flex min-w-px flex-1 flex-col gap-[6px]">
                  <p className="whitespace-nowrap font-display text-fluid-stat font-semibold leading-[1.2] tracking-[-0.5px] text-primary">
                    {stat.count !== undefined ? (
                      <>
                        <span data-count={stat.count}>{stat.count}</span>
                        {abbreviate(stat.suffix)}
                        {stat.postSuffix ? ` ${abbreviate(stat.postSuffix)}` : ""}
                      </>
                    ) : (
                      stat.staticValue
                    )}
                  </p>
                  <p className="tg-caption text-muted">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Animated engagement tracker (decorative). Files come from the CMS Hero Visual group.
          TODO(cms): drop the bundled fallback once the six files are published in Strapi. */}
      <div
        aria-hidden="true"
        className="relative z-[1] order-1 flex w-full shrink-0 flex-col items-center justify-start pt-2 sm:pt-4 min-[820px]:order-none min-[820px]:w-[330px] lg:w-[400px] min-[1400px]:min-h-[520px] min-[1400px]:w-[528px] min-[1400px]:pt-[28px]"
      >
        <div className="tg-hero-visual-glow pointer-events-none absolute left-[74px] top-[70px] hidden size-[380px] rounded-full min-[1400px]:block" />
        <div data-tg="settle-96" data-load="" style={tgDelay(300)} className="relative w-full max-w-[440px] min-[1400px]:w-[440px]">
          <HeroVisual sources={data.visual ?? HERO_VISUAL} />
        </div>
      </div>
    </section>
  );
}
