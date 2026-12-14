"use client";

import { useSyncExternalStore } from "react";
import HeroVisual from "@/components/ui/HeroVisual";
import type { HeroVisualSources } from "@/cms/shared/hero-visual";

// The hero health visual picks its file by the design's own breakpoint (not HeroVisual's card-width bands):
//   phone < 768px · desktop file from 768px (fixed 568×520 box)
// (The reactive-vs-proactive timelines are CMS text now, drawn by managed-services-reactive.tsx.)
type Band = "mobile" | "tablet" | "desktop";

const subscribe = (cb: () => void) => {
  const qs = [window.matchMedia("(min-width: 768px)"), window.matchMedia("(min-width: 1140px)")];
  qs.forEach((q) => q.addEventListener("change", cb));
  return () => qs.forEach((q) => q.removeEventListener("change", cb));
};
const getBand = (): Band =>
  window.matchMedia("(min-width: 1140px)").matches ? "desktop" : window.matchMedia("(min-width: 768px)").matches ? "tablet" : "mobile";

function useBand(): Band {
  return useSyncExternalStore(subscribe, getBand, () => "desktop" as Band);
}

/** Hero "Service health · AIOps" asset: full-width card below 768px, a fixed 568×520 box from 768px. */
export function ManagedServicesHeroVisual({ sources }: { sources: HeroVisualSources }) {
  const band = useBand();
  const mobile = band === "mobile";
  return (
    <div className={mobile ? "relative mx-auto w-full max-w-[470px]" : "relative h-[520px] w-[568px]"}>
      {mobile ? (
        <HeroVisual sources={sources} band="mobile" fluid reserveAspect="385 / 363" />
      ) : (
        <HeroVisual sources={sources} band="desktop" boxClassName="relative size-full" />
      )}
    </div>
  );
}
