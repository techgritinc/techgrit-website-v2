import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import { tgDelay } from "@/components/ui/home-ui";
import { CircleCheckIcon } from "@/components/ui/icons";
import type { SectionImage, WhySection } from "../_data/types";

// Why AI-first data engineering — bento (design: data-ai-engineering/_light/Bento.tsx). Tile 1 is the featured
// "foundation" tile with the animated quality bars (an aria-hidden illustration with fixed values); tiles 2–5 are
// numbered 02–05 with their CMS icons. Header: eyebrow / heading / lede are the block's serviceLabel / title / subtitle.
const pad = (n: number) => String(n).padStart(2, "0");

// Decorative quality-bar illustration (aria-hidden, not editable content — no CMS field exists for it).
const BENTO_CHECKS = [
  { label: "Completeness", pct: 96 },
  { label: "Validity", pct: 91 },
  { label: "Freshness", pct: 88 },
  { label: "Lineage coverage", pct: 100 },
];

// The icon slot is always laid out at its design size (empty until the CMS supplies the icon).
function TileIcon({ icon, size = 24 }: { icon: SectionImage | null; size?: number }) {
  return (
    <span className="flex shrink-0" style={{ width: size, height: size }}>
      {icon && <Image src={icon.url} alt="" width={size} height={size} unoptimized className="tg-cms-icon tg-cms-icon-accent" style={{ width: size, height: size }} />}
    </span>
  );
}

export function DataAiEngineeringWhy({ section }: { section: WhySection }) {
  const [feat, ...rest] = section.tiles;
  if (!feat) return null;
  const header = { eyebrow: section.eyebrow, title: section.title, lede: section.lede };

  return (
    <section className="px-(--container-padding) py-[32px] lg:py-[120px]">
      <SectionHeader eyebrow={header.eyebrow} title={header.title} lede={header.lede} wide />

      <div data-tg="fade" className="tg-dai-bento mt-8 grid gap-5 md:mt-12 xl:grid-cols-[minmax(0,520px)_minmax(0,1fr)]">
        <article className="tg-dai-feat flex flex-col gap-5 p-7 sm:p-9">
          <div className="relative z-[1] flex items-center justify-between">
            <p className="tg-eyebrow tg-grad-text">{feat.stepLabel}</p>
            <TileIcon icon={feat.icon} size={32} />
          </div>
          <div className="tg-dai-qual relative z-[1] flex flex-col gap-[10px] p-5" aria-hidden="true">
            {BENTO_CHECKS.map((c, i) => (
              <div key={c.label} className="flex items-center gap-3" style={{ "--bd": `${500 + i * 120}ms` } as React.CSSProperties}>
                <span className="tg-caption w-[104px] shrink-0 text-secondary sm:w-[120px]">{c.label}</span>
                <span className="tg-dai-track">
                  <span className="tg-dai-bar block" style={{ width: `${c.pct}%` }} />
                </span>
                <span className="tg-dai-tick flex">
                  <CircleCheckIcon width={16} height={16} fill="url(#tg-grad-deep-fill)" />
                </span>
              </div>
            ))}
          </div>
          <h3 className="tg-h3 font-heading-calibri relative z-[1]">{feat.title}</h3>
          <p className="tg-body relative z-[1] text-secondary">{feat.description}</p>
        </article>

        <div className="grid gap-5 sm:grid-cols-2">
          {rest.slice(0, 4).map((t, i) => (
            <article key={t.order} className="tg-dai-tile flex min-h-[204px] flex-col gap-3 p-7" style={tgDelay(1000 + i * 80)}>
              <div className="flex items-center justify-between">
                <span className="tg-dai-bchip">
                  <TileIcon icon={t.icon} />
                </span>
                <span className="tg-mono-label text-muted">{pad(i + 2)}</span>
              </div>
              <h3 className="font-heading-calibri text-24 font-semibold tracking-tile text-primary">{t.title}</h3>
              <p className="tg-body-s text-secondary">{t.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
