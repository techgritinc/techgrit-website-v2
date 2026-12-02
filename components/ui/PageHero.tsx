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
  children,
  aside,
}: {
  eyebrow?: string;
  title: string;
  highlight?: string | null;
  lede?: string;
  centered?: boolean;
  fit?: boolean;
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
      className={`relative flex flex-col items-center gap-8 px-(--container-padding) pb-14 pt-16 xl:gap-16 ${
        fit ? "xl:min-h-[calc(100svh-var(--nav-bar-height))] xl:justify-center xl:py-10" : "xl:pb-20 xl:pt-[104px]"
      } ${aside ? "xl:flex-row" : ""}`}
    >
      <div aria-hidden="true" className="tg-hero-glow" />
      <div className={`relative z-[1] flex w-full min-w-0 flex-col gap-7 ${centered ? "mx-auto max-w-[860px] items-center text-center" : "items-start xl:flex-1"}`}>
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
          <p data-tg="rise" data-load style={{ ["--tg-d" as string]: "300ms" }} className="m-0 max-w-[640px] text-body-l-fluid leading-[1.5] text-secondary">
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
        <div data-tg="settle" data-load style={{ ["--tg-d" as string]: "360ms" }} className="relative z-[1] w-full max-w-[600px] shrink-0 xl:w-[520px]">
          {aside}
        </div>
      )}
    </section>
  );
}
