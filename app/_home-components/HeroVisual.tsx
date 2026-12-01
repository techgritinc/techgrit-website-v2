"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { HeroVisualSources } from "@/cms/api/home/hero";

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

export default function HeroVisual({ sources }: { sources: HeroVisualSources }) {
  // Server render (and the first client pass) have no band/theme, so the video mounts after hydration;
  // the box reserves the video's aspect ratio per band so nothing shifts.
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => "light" as const);
  const band = useSyncExternalStore(subscribeBand, getBand, () => "desktop" as Band);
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
      className="relative aspect-[650/992] w-full min-[480px]:aspect-[880/1028] min-[820px]:aspect-[660/1000] lg:aspect-[880/1028]"
      style={ratio ? { aspectRatio: ratio } : undefined}
    >
      {mounted && (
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
          className="absolute inset-0 size-full"
        />
      )}
    </div>
  );
}
