"use client";

import { useSyncExternalStore } from "react";
import HeroVisual from "@/components/ui/HeroVisual";
import type { HeroVisualSources } from "@/cms/shared/hero-visual";

// CMS-asset slots on this page pick their file by the design's own breakpoints (not HeroVisual's card-width bands):
//   hero health visual : phone < 768px · desktop file from 768px (fixed 568×520 box)
//   reactive timelines : mobile < 768px · tablet 768–1139px · desktop >= 1140px (width follows the section)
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

/** Reactive-vs-proactive timelines asset: fluid width, height follows the file. */
export function ManagedServicesTimelinesVisual({ sources }: { sources: HeroVisualSources }) {
  const band = useBand();
  const reserve = band === "desktop" ? "1185 / 367" : band === "tablet" ? "735 / 559" : "318 / 631";
  return <HeroVisual sources={sources} band={band} fluid reserveAspect={reserve} />;
}
