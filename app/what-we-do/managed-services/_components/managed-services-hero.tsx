import Image from "next/image";
import HeroTitle from "@/components/ui/HomeHeroTitle";
import { HomeButton, tgDelay } from "@/components/ui/home-ui";
import { SparkleIcon } from "@/components/ui/icons";
import type { HeroSection } from "../_data/types";
import { HERO_LEDE, HERO_PROMISES, HERO_SECONDARY, HERO_VISUAL_FALLBACK } from "../_data/fallbacks";
import { ManagedServicesHeroVisual } from "./managed-services-visual";

// The Strapi `subtitle` is a long multi-paragraph text today; the design shows a one-sentence lede. The CMS text is
// used as soon as it is a single short paragraph (the Phase 5 content edit), otherwise the design lede applies.
const isShortLede = (s: string) => {
  const t = s.trim();
  return t.length > 0 && t.length <= 240 && !/\n\s*\n/.test(t);
};

function splitTitle(title: string, highlight: string) {
  const t = title.trim();
  const h = highlight.trim();
  const i = h && t.includes(h) ? t.indexOf(h) : -1;
  if (i === -1) return [{ text: t }];
  const after = t.slice(i + h.length);
  return [...(i > 0 ? [{ text: t.slice(0, i) }] : []), { text: h, highlight: true }, ...(after.trim() ? [{ text: after }] : [])];
}

export function ManagedServicesHero({ data }: { data: HeroSection }) {
  const secondary =
    data.secondaryCtaLabel && data.secondaryCtaLink
      ? { label: data.secondaryCtaLabel, href: data.secondaryCtaLink }
      : HERO_SECONDARY;
  const lede = isShortLede(data.subtitle) ? data.subtitle.trim() : HERO_LEDE;
  // CMS chips (with their own icons) win; the design's three promises only show until Hero → chips is filled.
  const promises = data.chips.length
    ? data.chips.map((c) => ({ key: c.id, label: c.label, src: c.icon?.url }))
    : HERO_PROMISES.map((label) => ({ key: label, label, src: undefined as string | undefined }));

  return (
    <section
      id="top"
      className="relative flex flex-col items-center gap-9 px-(--container-padding) pb-12 pt-16 lg:pb-24 xl:flex-row xl:gap-16 xl:pt-[112px]"
    >
      <div
        aria-hidden="true"
        className="tg-am-hero-glow pointer-events-none absolute right-[-120px] top-[-120px] h-[600px] w-[900px]"
      />

      <div className="relative z-[1] flex w-full min-w-0 flex-col items-start gap-6 md:gap-8 xl:flex-1">
        <span
          data-tg="rise-sm"
          data-load=""
          className="inline-flex items-center gap-[10px] rounded-full border border-hover-orange-border-40 bg-overlay-orange-08 py-2 pl-3 pr-4 text-primary"
        >
          <SparkleIcon width={16} height={16} fill="url(#tg-grad-deep-fill)" />
          <span className="tg-mono-label">{data.eyebrow}</span>
        </span>

        <HeroTitle fluid parts={splitTitle(data.title, data.titleHighlight)} />

        <p data-tg="rise" data-load="" style={tgDelay(300)} className="tg-body-l m-0 max-w-[640px] text-secondary">
          {lede}
        </p>

        <div data-tg="rise-sm" data-load="" style={tgDelay(400)} className="flex flex-wrap items-start gap-4">
          <HomeButton href={data.primaryCtaLink} label={data.primaryCtaLabel} />
          <HomeButton href={secondary.href} label={secondary.label} variant="ghost" shortLabel />
        </div>

        <ul data-tg="fade" data-load="" style={tgDelay(500)} className="tg-ms-promise">
          {promises.map((p) => (
            <li key={p.key}>
              {p.src && (
                <Image src={p.src} alt="" width={24} height={24} unoptimized className="tg-cms-icon tg-cms-icon-accent shrink-0" style={{ width: 24, height: 24 }} />
              )}
              {p.label}
            </li>
          ))}
        </ul>
      </div>

      {/* "Service health · AIOps" asset (GIF/video from the CMS Hero Visual group). Decorative. The design screenshot is a
          placeholder until the Hero → visual files are uploaded. */}
      <div className="relative z-[1] w-full shrink-0 xl:w-auto" aria-hidden="true">
        <div data-tg="fade" data-load="" className="flex justify-center">
          <ManagedServicesHeroVisual sources={data.visual ?? HERO_VISUAL_FALLBACK} />
        </div>
      </div>
    </section>
  );
}
