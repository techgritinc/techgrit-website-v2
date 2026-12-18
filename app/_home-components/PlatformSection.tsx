"use client";

import { useState, useSyncExternalStore, type CSSProperties } from "react";
import Image from "next/image";
import type { DeliveryEngineData, OrbitAsset, OrbitVisual } from "@/cms/api/home/delivery-engine";
import { isAppleWebKit } from "@/cms/shared/hero-visual";
import { HomeEyebrow, tgDelay } from "@/components/ui/home-ui";

// S3 · Meet OrbitAI (design: app/_home-light/OrbitAI.tsx). Left: copy + the OrbitAI animation, which ships as
// CMS assets (DeliveryEngine -> Visual: one GIF/image or video per device size and theme) in the design's
// 448px square slot. Right: the CMS framework rows; hovering a row tints it.

// The file is chosen by the site's own breakpoints: < 560px mobile · 560-1139px tablet · >= 1140px desktop.
type Band = keyof OrbitVisual;
const BANDS: [string, Band][] = [
  ["(min-width: 1140px)", "desktop"],
  ["(min-width: 560px)", "tablet"],
];

function subscribeBand(onChange: () => void) {
  const queries = BANDS.map(([q]) => window.matchMedia(q));
  queries.forEach((q) => q.addEventListener("change", onChange));
  return () => queries.forEach((q) => q.removeEventListener("change", onChange));
}
const getBand = (): Band => BANDS.find(([q]) => window.matchMedia(q).matches)?.[1] ?? "mobile";

const noopSubscribe = () => () => {};

const DESIGN_RING = 416 / 448;
const RING: Record<Band, { d: number; cx: number; cy: number }> = {
  mobile: { d: 603 / 950, cx: 390.5 / 950, cy: 473.5 / 950 },
  tablet: { d: 831 / 1274, cx: 635.5 / 1274, cy: 635.5 / 1274 },
  desktop: { d: 831 / 1274, cx: 635.5 / 1274, cy: 635.5 / 1274 },
};
function ringFit(band: Band): CSSProperties {
  const { d, cx, cy } = RING[band];
  const size = (DESIGN_RING / d) * 100; // % of the slot
  return { width: `${size}%`, height: `${size}%`, left: `${50 - cx * size}%`, top: `${50 - cy * size}%` };
}

/** One theme's animation, shown only while that theme is active. */
function OrbitMedia({ asset, apple, themeClass, fit }: { asset: OrbitAsset; apple: boolean; themeClass: string; fit: CSSProperties }) {
  // Safari/iOS drops the WebM's alpha, so it plays the HEVC-with-alpha file when the CMS has one. Keyed by src so the
  // switch from the server-rendered WebM to the HEVC (after hydration) mounts a fresh video element.
  const useHevc = apple && Boolean(asset.hevcUrl);
  const src = useHevc ? asset.hevcUrl! : asset.url;
  return asset.isVideo || useHevc ? (
    <video key={src} src={src} autoPlay muted loop playsInline style={fit} className={`${themeClass} pointer-events-none absolute max-w-none object-contain`} />
  ) : (
    <Image src={src} alt="" width={448} height={448} unoptimized style={fit} className={`${themeClass} pointer-events-none absolute max-w-none object-contain`} />
  );
}

export default function PlatformSection({ data }: { data: DeliveryEngineData }) {
  const [active, setActive] = useState(0);
  // Server render and the first client pass use the desktop file; the real band applies after hydration.
  const band = useSyncExternalStore(subscribeBand, getBand, () => "desktop" as Band);
  const apple = useSyncExternalStore(noopSubscribe, isAppleWebKit, () => false);
  const source = data.visual?.[band];
  const fit = ringFit(band);

  const rows = data.capabilities.map((c, i) => ({
    n: String(i + 1).padStart(2, "0"),
    title: c.title,
    desc: c.description,
    icon: c.icon,
  }));
  if (!rows.length) return null;

  return (
    <section id="platform" className="flex flex-col gap-7 px-(--container-padding) py-10 sm:py-12 lg:flex-row lg:items-center lg:gap-20 lg:py-[120px]">
      <div className="flex w-full min-w-0 flex-col items-start gap-5 lg:w-[560px] lg:shrink-0 lg:gap-6">
        {data.badgeLabel && <HomeEyebrow>{data.badgeLabel}</HomeEyebrow>}
        <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2">
          {data.title}
        </h2>
        <p data-tg="rise" style={tgDelay(160)} className="tg-body-l text-secondary">
          {data.subtitle}
        </p>

        {/* Same slot as the design's orbit drawing: 448px square, scaled down to the column width on narrow screens.
            The media is fitted to it by its outer ring (see RING above). Rendered only when the CMS supplies files. */}
        {source && (
          <div data-tg="settle" className="mt-2 flex w-full justify-center lg:justify-start" aria-hidden="true">
            <div className="relative aspect-square w-full max-w-[448px]">
              <OrbitMedia key={`light-${source.light.url}`} asset={source.light} apple={apple} themeClass="tg-theme-light-only" fit={fit} />
              <OrbitMedia key={`dark-${source.dark.url}`} asset={source.dark} apple={apple} themeClass="tg-theme-dark-only" fit={fit} />
            </div>
          </div>
        )}
      </div>

      <div className="min-w-0 flex-1 border-t border-border-14">
        {rows.map((f, i) => (
          <div
            key={f.n}
            data-tg="rise"
            data-active={active === i}
            onMouseEnter={() => setActive(i)}
            style={tgDelay(i * 80)}
            className="tg-fw flex items-start gap-3 border-b border-border-14 py-5 sm:items-center sm:gap-6 sm:py-7"
          >
            <span className={`hidden text-xs font-medium leading-5 tracking-[0.5px] sm:inline ${active === i ? "tg-grad-text" : "text-muted"}`}>
              {f.n}
            </span>
            {f.icon && <Image className="tg-cms-icon mt-0.5 shrink-0 sm:mt-0" src={f.icon.url} alt={f.icon.alt} width={28} height={28} />}
            <span className="flex min-w-0 flex-1 flex-col gap-[6px]">
              <span className={`tg-h5 ${active === i ? "tg-grad-text" : ""}`}>{f.title}</span>
              <span className="tg-body-s text-secondary">{f.desc}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
