import HeroTitle from "@/components/ui/HomeHeroTitle";
import HeroVisual from "@/components/ui/HeroVisual";
import { HomeButton, tgDelay } from "@/components/ui/home-ui";
import { SparkleIcon } from "@/components/ui/icons";
import { withSource } from "@/lib/routes";
import type { HeroSection } from "../_data/types";
import {
  CTA_SOURCE,
  HERO_BADGE,
  HERO_HEADLINE,
  HERO_LEDE,
  HERO_PRIMARY_LABEL,
  HERO_PROOF,
  HERO_SECONDARY,
  HERO_VISUAL_FALLBACK,
} from "../_data/fallbacks";

// The CMS highlight can differ from the title in casing / trailing punctuation, so match loosely.
function splitLoose(title: string, highlight: string) {
  const h = highlight.trim().replace(/[.\s]+$/, "");
  const i = h ? title.toLowerCase().indexOf(h.toLowerCase()) : -1;
  if (i === -1) return { before: title, highlight: "", after: "" };
  return { before: title.slice(0, i), highlight: title.slice(i, i + h.length), after: title.slice(i + h.length) };
}

// v2 hero (design: ai-strategy-roadmap/_light/Hero.tsx). Guard: while Hero → badgeLabel is empty the design copy shows;
// once it is filled, pill / headline (+ gradient highlight) / lede / primary label are all the CMS's, together.
// The "Technology & AI roadmap" card is a CMS asset (Hero → visual): the mobile file below 768px, the desktop file in a
// fixed 568x520 box from 768px. The design screenshot is only a placeholder until the files are uploaded.
export function AiStrategyRoadmapHero({ data }: { data: HeroSection }) {
  const fromCms = Boolean(data.eyebrow);
  const parts = fromCms
    ? (() => {
        const { before, highlight, after } = splitLoose(data.title, data.titleHighlight);
        return [{ text: before }, ...(highlight ? [{ text: highlight, highlight: true }] : []), ...(after ? [{ text: after }] : [])];
      })()
    : [{ text: HERO_HEADLINE.before }, { text: HERO_HEADLINE.highlight, highlight: true }, { text: HERO_HEADLINE.after }];
  const secondary =
    data.secondaryCtaLabel && data.secondaryCtaLink
      ? { label: data.secondaryCtaLabel, href: data.secondaryCtaLink }
      : HERO_SECONDARY;
  const proof = data.proofStats?.length ? data.proofStats : HERO_PROOF;

  return (
    <section
      id="top"
      className="relative flex flex-col items-center gap-9 px-(--container-padding) pb-12 pt-16 lg:pb-24 min-[1360px]:flex-row min-[1360px]:gap-16 min-[1360px]:pt-[104px]"
    >
      <div aria-hidden="true" className="tg-am-hero-glow pointer-events-none absolute right-[-120px] top-[-160px] h-[760px] w-[1000px]" />

      <div className="relative z-[1] flex w-full min-w-0 flex-col items-start gap-6 md:gap-8 min-[1360px]:flex-1">
        <span
          data-tg="rise-sm"
          data-load=""
          className="inline-flex max-w-full items-center gap-[10px] rounded-full border border-hover-orange-border-40 bg-overlay-orange-08 py-2 pl-3 pr-4 text-primary"
        >
          <SparkleIcon width={16} height={16} fill="url(#tg-grad-deep-fill)" className="shrink-0" />
          <span className="tg-mono-label">{fromCms ? data.eyebrow : HERO_BADGE}</span>
        </span>

        <HeroTitle hero sizeClass="text-fluid-hero-cto" parts={parts} />

        <p data-tg="rise" data-load="" style={tgDelay(300)} className="tg-body-l m-0 max-w-[640px] text-secondary">
          {fromCms ? data.subtitle : HERO_LEDE}
        </p>

        <div data-tg="rise-sm" data-load="" style={tgDelay(400)} className="flex flex-wrap items-start gap-4">
          <HomeButton
            arrow="phosphor"
            href={withSource(data.primaryCtaLink, CTA_SOURCE)}
            label={fromCms && data.primaryCtaLabel ? data.primaryCtaLabel : HERO_PRIMARY_LABEL}
          />
          <HomeButton arrow="phosphor" href={secondary.href} label={secondary.label} variant="ghost" />
        </div>

        <dl
          data-tg="fade"
          data-load=""
          style={tgDelay(560)}
          className="m-0 flex w-full flex-wrap gap-x-8 gap-y-5 border-t border-border-14 pt-7"
        >
          {proof.map((p) => (
            <div key={p.value} className="flex min-w-[130px] flex-1 flex-col gap-1">
              <dt className="text-[20px] font-semibold leading-[26px] text-primary sm:text-[24px] sm:leading-[30px]">{p.value}</dt>
              <dd className="tg-caption m-0 text-muted">{p.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="relative z-[1] w-full shrink-0 min-[1360px]:w-auto" aria-hidden="true">
        <div
          data-tg="fade"
          data-load=""
          className="relative mx-auto aspect-[297/385] w-full max-w-[480px] min-[768px]:aspect-auto min-[768px]:h-[520px] min-[768px]:w-[568px] min-[768px]:max-w-none"
        >
          <HeroVisual sources={data.visual ?? HERO_VISUAL_FALLBACK} splitAt={768} boxClassName="relative size-full" />
        </div>
      </div>
    </section>
  );
}
