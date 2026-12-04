"use client";

import { useSyncExternalStore } from "react";
import HeroVisual from "@/components/ui/HeroVisual";
import type { HeroVisualSources } from "@/cms/shared/hero-visual";

// CMS media (GIF/video/image) for this page's two illustrative visuals, selecting the file by the width at which the
// design switches its layout (not HeroVisual's own 480/820/1140 card bands):
//   hero portal card : < 768px mobile file · >= 768px desktop file (fixed 568x520 box)
//   shared platform  : < 768px mobile · 768-1139px tablet · >= 1140px desktop (full-width diagram)
type Band = keyof HeroVisualSources;
type Bands = [string, Band][];

export const HERO_BANDS: Bands = [["(min-width: 768px)", "desktop"]];
export const DIAGRAM_BANDS: Bands = [
  ["(min-width: 1140px)", "desktop"],
  ["(min-width: 768px)", "tablet"],
];

function useBand(bands: Bands): Band {
  const subscribe = (onChange: () => void) => {
    const queries = bands.map(([q]) => window.matchMedia(q));
    queries.forEach((q) => q.addEventListener("change", onChange));
    return () => queries.forEach((q) => q.removeEventListener("change", onChange));
  };
  return useSyncExternalStore(
    subscribe,
    () => bands.find(([q]) => window.matchMedia(q).matches)?.[1] ?? "mobile",
    () => "mobile" as Band,
  );
}

export function PlatformEngineeringVisual({
  sources,
  bands,
  boxClassName,
  reserveAspect,
}: {
  sources: HeroVisualSources;
  bands: Bands;
  /** Fixed box (hero card at >= 768px). Omit for a fluid box whose height follows the loaded file. */
  boxClassName?: string;
  reserveAspect?: string;
}) {
  const band = useBand(bands);
  return <HeroVisual sources={sources} band={band} boxClassName={boxClassName} fluid={!boxClassName} reserveAspect={reserveAspect} />;
}
