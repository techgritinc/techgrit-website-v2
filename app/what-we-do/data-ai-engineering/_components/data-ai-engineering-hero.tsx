import HeroTitle from "@/components/ui/HomeHeroTitle";
import HeroVisual from "@/components/ui/HeroVisual";
import CtaLabel from "@/components/ui/cta-label";
import { HomeButton, tgDelay } from "@/components/ui/home-ui";
import { SparkleIcon } from "@/components/ui/icons";
import type { HeroSection } from "../_data/types";

// v2 Data & AI Engineering hero (design: data-ai-engineering/_light/Hero.tsx). Reads the standard hero roles (after the
// CMS re-file, content B1): pill = badgeLabel, headline = title with `highlightTitle` in gradient (inline), lede =
// subtitle. The secondary CTA and the five capability chips come only from the CMS and are omitted when empty.
// The "Sources → Trusted data platform → Intelligence" pipeline ships as a designer-supplied GIF/video (Hero → visual):
// desktop files from 768px; below that the cropped mobile files are used only if the CMS has them (no phone file -> no
// visual on phones, so the shared mapper's nearest-size fallback never shows the wide desktop file in the phone box).
// The box is only rendered once the asset exists.
function splitHeadline(title: string, highlight: string) {
  const h = highlight.trim().replace(/[.\s]+$/, "");
  const i = h ? title.toLowerCase().indexOf(h.toLowerCase()) : -1;
  if (i === -1) return { before: title, highlight: "", after: "" };
  // The match ignores a trailing "." in the CMS value, so the title's own closing punctuation sits just past it:
  // pull it into the highlight (the design colours the full stop with its sentence, and it stays in the same
  // word as the last letter, so it can never wrap onto a line of its own). `after` keeps anything further on.
  const end = i + h.length + (title.slice(i + h.length).match(/^[.!?…]+/)?.[0].length ?? 0);
  return { before: title.slice(0, i), highlight: title.slice(i, end), after: title.slice(end) };
}

export function DataAiEngineeringHero({ data }: { data: HeroSection }) {
  const { before, highlight, after } = splitHeadline(data.title.trim(), data.titleHighlight);
  const secondary =
    data.secondaryCtaLabel?.trim() && data.secondaryCtaLink?.trim() ? { label: data.secondaryCtaLabel, href: data.secondaryCtaLink } : null;
  const chips = data.chips ?? [];

  return (
    <section
      id="top"
      className="relative flex flex-col items-center gap-9 px-(--container-padding) pb-12 pt-16 lg:pb-24 min-[1200px]:flex-row min-[1200px]:gap-16 min-[1200px]:pt-[112px]"
    >
      <div
        aria-hidden="true"
        className="tg-am-hero-glow pointer-events-none absolute right-[-120px] top-[-120px] h-[600px] w-[900px]"
      />

      <div className="relative z-[1] flex w-full min-w-0 flex-col items-start gap-6 md:gap-8 min-[1200px]:flex-1">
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
          sizeClass="text-fluid-hero-dai"
          parts={[{ text: before }, ...(highlight ? [{ text: highlight, highlight: true }] : []), ...(after ? [{ text: after }] : [])]}
        />

        <p data-tg="rise" data-load="" style={tgDelay(300)} className="tg-body-l max-w-[620px] text-secondary">
          {data.subtitle}
        </p>

        <div data-tg="rise-sm" data-load="" style={tgDelay(400)} className="flex flex-wrap items-start gap-4">
          <HomeButton arrow="phosphor" href={data.primaryCtaLink} label={data.primaryCtaLabel} />
          {secondary && <HomeButton arrow="phosphor" href={secondary.href} label={<CtaLabel text={secondary.label} />} variant="ghost" />}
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

      {data.visual && (
        // The box is the design's drawing area (588×520; on phones a 329×458 window that crops, like the design's
        // `overflow: hidden`). The files are exported at the design's own scale, so they play at natural size.
        // With no phone file in the CMS the box is hidden below 768px (and loads nothing there).
        <div
          className={`tg-dai-hero-visual relative z-[1] h-[520px] w-[588px] shrink-0 [@media(max-width:767px)]:h-[458px] [@media(max-width:767px)]:w-[329px] [@media(max-width:767px)]:overflow-hidden ${data.visualOnMobile ? "" : "[@media(max-width:767px)]:hidden"}`}
          aria-hidden="true"
        >
          <div data-tg="fade" data-load="" className="relative size-full">
            <HeroVisual
              sources={data.visual}
              splitAt={768}
              disabledBands={data.visualOnMobile ? undefined : ["mobile"]}
              boxClassName="relative size-full"
              natural={{ x: -5, y: -2 }}
            />
          </div>
        </div>
      )}
    </section>
  );
}
