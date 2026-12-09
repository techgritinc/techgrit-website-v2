"use client";

import { useSyncExternalStore } from "react";
import HeroVisual from "@/components/ui/HeroVisual";
import type { HeroVisualSources } from "@/cms/shared/hero-visual";

// Hero growth animation (Strapi: Hero → visual): a full-width band under the headline row. The file is picked by the
// page's own breakpoints, not HeroVisual's card-width bands: phone < 768px · tablet 768–1139px · desktop >= 1140px. The
// width follows the section and the height follows the loaded file; the ratios below only hold the space until it loads.
type Band = "mobile" | "tablet" | "desktop";

const subscribe = (cb: () => void) => {
  const qs = [window.matchMedia("(min-width: 768px)"), window.matchMedia("(min-width: 1140px)")];
  qs.forEach((q) => q.addEventListener("change", cb));
  return () => qs.forEach((q) => q.removeEventListener("change", cb));
};
const getBand = (): Band =>
  window.matchMedia("(min-width: 1140px)").matches ? "desktop" : window.matchMedia("(min-width: 768px)").matches ? "tablet" : "mobile";

const RESERVE: Record<Band, string> = { desktop: "2464 / 744", tablet: "1432 / 744", mobile: "746 / 1112" };

export function StartupsHeroVisual({ sources }: { sources: HeroVisualSources }) {
  const band = useSyncExternalStore(subscribe, getBand, () => "desktop" as Band);
  return <HeroVisual sources={sources} band={band} fluid reserveAspect={RESERVE[band]} />;
}
