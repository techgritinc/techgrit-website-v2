import Image from "next/image";
import HeroTitle from "@/components/ui/HomeHeroTitle";
import { HomeButton, tgDelay } from "@/components/ui/home-ui";
import { SparkleIcon } from "@/components/ui/icons";
import type { HeroSection } from "../_data/types";
import { ManagedServicesHeroVisual } from "./managed-services-visual";

// Everything on this hero comes from the CMS Hero block: pill, headline, lede (`subtitle`, shown as written, paragraph
// breaks kept), the CTAs, the promise rail (`chips`, each with its own icon) and the visual. The secondary button, the
// promise rail and the visual are omitted when their fields are empty.

function splitTitle(title: string, highlight: string) {
  const t = title.trim();
  const h = highlight.trim();
  const i = h && t.includes(h) ? t.indexOf(h) : -1;
  if (i === -1) return [{ text: t }];
  const after = t.slice(i + h.length);
  return [...(i > 0 ? [{ text: t.slice(0, i) }] : []), { text: h, highlight: true }, ...(after.trim() ? [{ text: after }] : [])];
}

export function ManagedServicesHero({ data }: { data: HeroSection }) {
  const secondary = data.secondaryCtaLabel && data.secondaryCtaLink ? { label: data.secondaryCtaLabel, href: data.secondaryCtaLink } : null;
  const lede = data.subtitle.trim();
  const promises = data.chips.map((c) => ({ key: c.id, label: c.label, src: c.icon?.url }));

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
          <span className="tg-mono-label">{data.eyebrow}</span>
        </span>

        <HeroTitle fluid parts={splitTitle(data.title, data.titleHighlight)} />

        {lede && (
          <p data-tg="rise" data-load="" style={tgDelay(300)} className="tg-body-l m-0 max-w-[640px] whitespace-pre-line text-secondary">
            {lede}
          </p>
        )}

        <div data-tg="rise-sm" data-load="" style={tgDelay(400)} className="flex flex-wrap items-start gap-4">
          <HomeButton href={data.primaryCtaLink} label={data.primaryCtaLabel} />
          {secondary && <HomeButton href={secondary.href} label={secondary.label} variant="ghost" shortLabel />}
        </div>

        {promises.length > 0 && (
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
        )}
      </div>

      {/* "Service health · AIOps" asset (GIF/video from the CMS Hero Visual group). Decorative; omitted when no file is
          published. */}
      {data.visual && (
        <div className="relative z-[1] w-full shrink-0 min-[1200px]:w-auto" aria-hidden="true">
          <div data-tg="fade" data-load="" className="flex justify-center">
            <ManagedServicesHeroVisual sources={data.visual} />
          </div>
        </div>
      )}
    </section>
  );
}
