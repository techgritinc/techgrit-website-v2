import type { ReactNode } from "react";
import HeroTitle, { type HeroTitlePart } from "./HeroTitle";
import { SparkleIcon } from "./icons";

// v2 page hero (design: app/insights/_light/Hero.tsx): badge, headline (gradient highlight), lede.
// `centered` stacks and centres the copy (listing pages); otherwise copy left and an optional
// `aside` (image or panel) on the right from xl (1280px). `children` render under the lede
// (CTA row, contact details). `fit` makes the hero fill the viewport from xl.
export default function PageHero({
  eyebrow,
  title,
  highlight,
  lede,
  centered,
  fit,
  roomy,
  tall,
  asideNarrow,
  children,
  aside,
}: {
  eyebrow?: string;
  title: string;
  highlight?: string | null;
  lede?: string;
  centered?: boolean;
  fit?: boolean;
  /** Industries heroes (design: industries/_light/Hero.tsx): a little more air — 24/32 copy gap and taller bottom padding. */
  roomy?: boolean;
  /** How We Work heroes (design: how-we-work/<page>/_light/Hero.tsx): taller bottom padding from lg and a 112px top from xl. Use with `roomy`. */
  tall?: boolean;
  /** How We Work heroes: narrower panel column (480px from xl, 520px max) and an earlier entrance. `"orbit"`: the Orbit AI diagram column (460px). */
  asideNarrow?: boolean | "orbit";
  children?: ReactNode;
  aside?: ReactNode;
}) {
  const i = highlight ? title.lastIndexOf(highlight) : -1;
  const parts: HeroTitlePart[] =
    i < 0 || !highlight
      ? [{ text: title }]
      : [{ text: title.slice(0, i) }, { text: highlight, highlight: true }, { text: title.slice(i + highlight.length) }].filter((p) => p.text);

  return (
    <section
      id="top"
      className={`relative flex flex-col items-center px-(--container-padding) pt-16 xl:gap-16 ${roomy ? `gap-9 pb-12 ${tall ? "lg:pb-24" : "lg:pb-20"}` : "gap-8 pb-14"} ${
        fit ? "xl:min-h-[calc(100svh-var(--nav-bar-height))] xl:justify-center xl:py-10" : roomy ? `xl:pb-24 ${tall ? "xl:pt-[112px]" : "xl:pt-[104px]"}` : "xl:pb-20 xl:pt-[104px]"
      } ${aside ? "xl:flex-row" : ""}`}
    >
      <div aria-hidden="true" className="tg-hero-glow" />
      <div className={`relative z-[1] flex w-full min-w-0 flex-col ${roomy ? "gap-6 md:gap-8" : "gap-7"} ${centered ? "mx-auto max-w-[860px] items-center text-center" : "items-start xl:flex-1"}`}>
        {eyebrow && (
          <span
            data-tg="rise-sm"
            data-load
            className="inline-flex max-w-full items-center gap-[10px] rounded-full border border-border-orange-40 bg-overlay-orange-08 py-2 pl-3 pr-4 text-primary"
          >
            <SparkleIcon fill="url(#tg-grad-deep)" className="shrink-0" />
            <span className="tg-mono-label">{eyebrow}</span>
          </span>
        )}
        <HeroTitle parts={parts} />
        {lede && (
          <p data-tg="rise" data-load style={{ ["--tg-d" as string]: "300ms" }} className={`m-0 ${roomy ? "max-w-[620px]" : "max-w-[640px]"} text-body-l-fluid leading-[1.5] text-secondary`}>
            {lede}
          </p>
        )}
        {children && (
          <div data-tg="rise-sm" data-load style={{ ["--tg-d" as string]: "400ms" }} className={`w-full ${centered ? "flex justify-center" : ""}`}>
            {children}
          </div>
        )}
      </div>
      {aside && (
        <div data-tg="settle" data-load style={{ ["--tg-d" as string]: asideNarrow ? "300ms" : "360ms" }} className={`relative z-[1] w-full shrink-0 ${asideNarrow === "orbit" ? "max-w-[460px] xl:w-[460px]" : asideNarrow ? "max-w-[520px] xl:w-[480px]" : "max-w-[600px] xl:w-[520px]"}`}>
          {aside}
        </div>
      )}
    </section>
  );
}
