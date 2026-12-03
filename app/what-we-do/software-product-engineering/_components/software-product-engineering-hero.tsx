import HeroTitle from "@/components/ui/HomeHeroTitle";
import HeroVisual from "@/components/ui/HeroVisual";
import CtaLabel from "@/components/ui/cta-label";
import { HomeButton, tgDelay } from "@/components/ui/home-ui";
import { SparkleIcon } from "@/components/ui/icons";
import { splitLoose } from "@/cms/utils/text";
import type { HeroSection } from "../_data/types";
import { HERO_PROOF, HERO_SECONDARY } from "../_data/fallbacks";

// v2 Software Product Engineering hero (design: software-product-engineering/_light/Hero.tsx). Pill, two-part headline
// (the highlight starts its own line), lede, primary + secondary CTA and a 3-item proof rail come from the CMS Hero
// block; the secondary CTA and proof rail fall back to the design's copy while their fields are empty. The animated
// "product evolution" visual ships as a designer-supplied GIF/video (Hero → visual, desktop light/dark): the box is
// shown from 960px; the box is always laid out, the asset mounts once it exists.
export function SoftwareProductEngineeringHero({ data }: { data: HeroSection }) {
  const { before, highlight, after } = splitLoose(data.title, data.titleHighlight);
  const secondary =
    data.secondaryCtaLabel?.trim() && data.secondaryCtaLink?.trim()
      ? { label: data.secondaryCtaLabel, href: data.secondaryCtaLink }
      : HERO_SECONDARY;
  const proof = data.proofStats?.length ? data.proofStats : HERO_PROOF;

  return (
    <section
      id="top"
      className="relative flex flex-col items-center gap-9 px-(--container-padding) pb-12 pt-16 lg:pb-24 xl:flex-row xl:gap-[72px] xl:pt-[112px]"
    >
      <div
        aria-hidden="true"
        className="tg-am-hero-glow pointer-events-none absolute right-[-120px] top-[-120px] h-[600px] w-[900px]"
      />

      <div className="relative z-[1] flex w-full min-w-0 flex-col items-start gap-6 md:gap-8 xl:max-w-[720px] xl:flex-1">
        <span
          data-tg="rise-sm"
          data-load=""
          className="inline-flex items-center gap-[10px] rounded-full border border-hover-orange-border-40 bg-overlay-orange-08 py-2 pl-3 pr-4 text-primary"
        >
          <SparkleIcon width={16} height={16} fill="url(#tg-grad-deep-fill)" />
          <span className="tg-mono-label">{data.eyebrow.trim()}</span>
        </span>

        <HeroTitle
          hero
          sizeClass="text-fluid-hero-spe"
          parts={[
            { text: before },
            ...(highlight ? [{ text: highlight, highlight: true, breakBefore: true }] : []),
            ...(after.replace(/^[.\s]+$/, "") ? [{ text: after }] : []),
          ]}
        />

        <p data-tg="rise" data-load="" style={tgDelay(300)} className="tg-body-l max-w-[620px] text-secondary">
          {data.subtitle}
        </p>

        <div data-tg="rise-sm" data-load="" style={tgDelay(400)} className="flex flex-wrap items-start gap-4">
          <HomeButton arrow="phosphor" href={data.primaryCtaLink} label={data.primaryCtaLabel} />
          <HomeButton arrow="phosphor" href={secondary.href} label={<CtaLabel text={secondary.label} />} variant="ghost" />
        </div>

        <div
          data-tg="fade"
          data-load=""
          style={tgDelay(500)}
          className="flex w-full flex-col gap-6 border-t border-border-14 pt-8 sm:flex-row sm:gap-8"
        >
          {proof.map((p, i) => (
            <div key={p.label} className="contents">
              {i > 0 && <span aria-hidden="true" className="hidden h-12 w-px shrink-0 bg-border-12 sm:block" />}
              <div className="flex min-w-0 flex-1 flex-col gap-[6px]">
                <p className="font-display text-fluid-h3 font-semibold tracking-[-0.5px] text-primary">{p.value}</p>
                <p className="tg-caption text-muted">{p.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* The box is always laid out (empty until the asset exists) so the text column keeps the design's width. */}
      <div className="tg-spe-hero-visual relative hidden h-[520px] w-[580px] shrink-0 md:block" aria-hidden="true">
        {data.visual && (
          <div data-tg="fade" data-load="" className="relative size-full">
            <HeroVisual sources={data.visual} band="desktop" boxClassName="relative size-full" />
          </div>
        )}
      </div>
    </section>
  );
}
