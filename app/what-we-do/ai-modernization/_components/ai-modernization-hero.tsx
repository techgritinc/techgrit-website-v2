import HeroTitle from "@/components/ui/HomeHeroTitle";
import HeroVisual from "@/components/ui/HeroVisual";
import { HomeButton, tgDelay } from "@/components/ui/home-ui";
import { SparkleIcon } from "@/components/ui/icons";
import type { HeroSection } from "../_data/types";
import { HERO_PROOF, HERO_SECONDARY, HERO_VISUAL_FALLBACK } from "../_data/fallbacks";

// The CMS highlight can differ from the title in casing / trailing punctuation
// ("AI-assisted engineering." vs "...AI-Assisted engineering"), so match loosely.
function splitLoose(title: string, highlight: string) {
  const h = highlight.trim().replace(/[.\s]+$/, "");
  const i = h ? title.toLowerCase().indexOf(h.toLowerCase()) : -1;
  if (i === -1) return { before: title, highlight: "", after: "" };
  return { before: title.slice(0, i), highlight: title.slice(i, i + h.length), after: title.slice(i + h.length) };
}

export function AiModernizationHero({ data }: { data: HeroSection }) {
  const { before, highlight, after } = splitLoose(data.title, data.titleHighlight);
  const secondary =
    data.secondaryCtaLabel && data.secondaryCtaLink
      ? { label: data.secondaryCtaLabel, href: data.secondaryCtaLink }
      : HERO_SECONDARY;
  // CMS proof stats win; the hardcoded rail only shows until Hero → proofStats is filled. The longest value
  // (the platform list) gets the wider column, as in the design.
  const proof = data.proofStats?.length
    ? data.proofStats.map((p) => ({ ...p, grow: p.value.length > 10 }))
    : HERO_PROOF;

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
          <span className="tg-mono-label">{data.eyebrow}</span>
        </span>

        <HeroTitle
          hero
          parts={[
            { text: before },
            ...(highlight ? [{ text: highlight, highlight: true, breakBefore: true }] : []),
            ...(after ? [{ text: after }] : []),
          ]}
        />

        <p data-tg="rise" data-load="" style={tgDelay(300)} className="tg-body-l max-w-[620px] text-secondary">
          {data.subtitle}
        </p>

        <div data-tg="rise-sm" data-load="" style={tgDelay(400)} className="flex flex-wrap items-start gap-4">
          <HomeButton href={data.primaryCtaLink} label={data.primaryCtaLabel} />
          <HomeButton href={secondary.href} label={secondary.label} variant="ghost" />
        </div>

        <div
          data-tg="fade"
          data-load=""
          style={tgDelay(500)}
          className="flex w-full flex-col gap-6 border-t border-border-14 pt-8 sm:flex-row sm:gap-8"
        >
          {proof.map((p, i) => (
            <div key={p.value} className="contents">
              {i > 0 && <span aria-hidden="true" className="hidden h-12 w-px shrink-0 bg-border-12 sm:block" />}
              <div className={`flex min-w-0 flex-col gap-[6px] ${p.grow ? "flex-[2]" : "flex-1"}`}>
                <p className="font-display text-fluid-h3 font-semibold tracking-[-0.5px] text-primary">{p.value}</p>
                <p className="tg-caption text-muted">{p.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Animated "Before → After · Cloud-native" asset (GIF/video from the CMS Hero Visual group). The 560×500 box is
          always reserved (hidden below 960px) so the copy column keeps the design's width and wrapping even before the
          file is uploaded; the asset fills it once published. */}
      <div className="tg-am-hero-visual relative hidden h-[500px] w-[560px] shrink-0 md:block" aria-hidden="true">
        {/* CMS first; the design screenshot is only a placeholder until the Hero → visual files are uploaded. */}
        <div data-tg="fade" data-load="" className="relative size-full">
          <HeroVisual sources={data.visual ?? HERO_VISUAL_FALLBACK} band="desktop" boxClassName="relative size-full" />
        </div>
      </div>
    </section>
  );
}
