"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import type { HeroVisualSources } from "@/cms/shared/hero-visual";

// Hero right-hand visual: the designer-supplied animated engagement tracker, delivered as transparent
// WebM videos (one per breakpoint band and theme). It plays once and holds on its last frame, like
// the design's tracker. Decorative (the parent is aria-hidden).

type Band = keyof HeroVisualSources;

function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const getTheme = () => (document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light");

// Each file is the card drawn at a fixed width (phone ~325px, tablet 330px, desktop 440px), so the file is
// chosen by the width of the box it fills, not by the hero's own layout edges:
//   < 480px: phone (box ~335px) · 480–819px: desktop (box reaches its 440px max)
//   820–1139px: tablet (box 330px) · >= 1140px: desktop (box 400–440px)
const BANDS: [string, Band][] = [
  ["(min-width: 1140px)", "desktop"],
  ["(min-width: 820px)", "tablet"],
  ["(min-width: 480px)", "desktop"],
];
function subscribeBand(onChange: () => void) {
  const queries = BANDS.map(([q]) => window.matchMedia(q));
  queries.forEach((q) => q.addEventListener("change", onChange));
  return () => queries.forEach((q) => q.removeEventListener("change", onChange));
}
const getBand = (): Band => BANDS.find(([q]) => window.matchMedia(q).matches)?.[1] ?? "mobile";

const noop = () => () => {};

// `band` pins one file size (What We Do heroes use the desktop files in a fixed box); `boxClassName` replaces the
// home card's per-band aspect ratios with a fixed box. Image assets (GIF/WebP) render as <img>, videos as <video>.
const IMAGE_SRC = /\.(gif|webp|png|jpe?g|avif)(\?|$)/i;

export default function HeroVisual({
  sources,
  band: pinnedBand,
  boxClassName,
  fluid = false,
  reserveAspect = "16 / 9",
  splitAt,
  disabledBands,
  natural,
}: {
  sources: HeroVisualSources;
  band?: Band;
  boxClassName?: string;
  // `fluid`: full-width box whose height follows the loaded file's own ratio (reserveAspect holds the space until
  // it loads) — for inline visuals whose dimensions come from the asset, not a fixed card.
  fluid?: boolean;
  reserveAspect?: string;
  // `splitAt`: one pixel edge that picks the desktop file (>= edge) or the mobile file (< edge), ignoring the home bands —
  // for visuals that ship a cropped mobile composition (Data & AI Engineering: 768).
  splitAt?: number;
  // `disabledBands`: bands that render nothing (and so download nothing), e.g. phones when the design has no phone visual.
  disabledBands?: Band[];
  // `natural`: draw the file at its own pixel size, pinned to the box's top-left and shifted by (x, y) px, instead of
  // scaling it to fit the box. For visuals the designer exported at 1:1 with the design's own drawing (Data & AI
  // Engineering): fitting them into the design's box would shrink the artwork and leave blank bands above/below.
  natural?: { x: number; y: number };
}) {
  // Server render (and the first client pass) have no band/theme, so the video mounts after hydration;
  // the box reserves the video's aspect ratio per band so nothing shifts.
  const mountedClient = useSyncExternalStore(noop, () => true, () => false);
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => "light" as const);
  const liveBand = useSyncExternalStore(subscribeBand, getBand, () => "desktop" as Band);
  const splitQuery = splitAt ? `(min-width: ${splitAt}px)` : null;
  const subscribeSplit = useCallback(
    (onChange: () => void) => {
      if (!splitQuery) return () => {};
      const mq = window.matchMedia(splitQuery);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    [splitQuery],
  );
  const splitBand = useSyncExternalStore(
    subscribeSplit,
    () => (splitQuery && !window.matchMedia(splitQuery).matches ? "mobile" : "desktop") as Band,
    () => "desktop" as Band,
  );
  const band = pinnedBand ?? (splitQuery ? splitBand : liveBand);
  const mounted = mountedClient && !disabledBands?.includes(band);
  const [reduced, setReduced] = useState(false);
  // The CSS aspect per band reserves space before load; once a file loads its own ratio wins, so a
  // fallback or a re-exported asset never leaves empty space under the card.
  const [ratio, setRatio] = useState<string | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const src = sources[band][theme];

  return (
    <div
      className={
        boxClassName ??
        (fluid
          ? "relative w-full"
          : "relative aspect-[650/992] w-full min-[480px]:aspect-[880/1028] min-[820px]:aspect-[660/1000] lg:aspect-[880/1028]")
      }
      style={
        boxClassName ? undefined : ratio ? { aspectRatio: ratio } : fluid ? { aspectRatio: reserveAspect } : undefined
      }
    >
      {mounted && IMAGE_SRC.test(src) && (
        // eslint-disable-next-line @next/next/no-img-element -- CMS animated asset (GIF): next/image would freeze it
        <img
          key={src}
          src={src}
          alt=""
          onLoad={(e) => {
            const { naturalWidth: w, naturalHeight: h } = e.currentTarget;
            if (w && h) setRatio(`${w} / ${h}`);
          }}
          className={natural ? "absolute max-w-none" : "absolute inset-0 size-full object-contain"}
          style={natural ? { left: natural.x, top: natural.y } : undefined}
        />
      )}
      {mounted && !IMAGE_SRC.test(src) && (
        <video
          key={src}
          src={src}
          muted
          playsInline
          autoPlay={!reduced}
          preload="auto"
          // Reduced motion: show the finished tracker (last frame) instead of playing it.
          onLoadedMetadata={(e) => {
            const v = e.currentTarget;
            if (v.videoWidth && v.videoHeight) setRatio(`${v.videoWidth} / ${v.videoHeight}`);
            if (reduced) v.currentTime = Math.max(v.duration - 0.05, 0);
          }}
          className={natural ? "absolute max-w-none" : "absolute inset-0 size-full"}
          style={natural ? { left: natural.x, top: natural.y } : undefined}
        />
      )}
    </div>
  );
}
