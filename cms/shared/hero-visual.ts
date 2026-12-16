import { resolveMediaUrl } from "../utils/media";

// Hero Visual group (Strapi: page-reusable-sections.hero-visuals) — one animated file per device size and
// theme. Shared by the home hero and the What We Do heroes (AI-Accelerated Modernization).

type MediaRef = { url: string };

export type StrapiHeroVisual = {
  mobileLight?: MediaRef | null;
  mobileDark?: MediaRef | null;
  tabletLight?: MediaRef | null;
  tabletDark?: MediaRef | null;
  desktopLight?: MediaRef | null;
  desktopDark?: MediaRef | null;
  // HEVC-with-alpha twins of the six files above (Safari/iOS only; other browsers keep the WebM/GIF).
  iMobileLight?: MediaRef | null;
  iMobileDark?: MediaRef | null;
  iTabletLight?: MediaRef | null;
  iTabletDark?: MediaRef | null;
  iDesktopLight?: MediaRef | null;
  iDesktopDark?: MediaRef | null;
};

/** One file per theme for a device size. `lightHevc`/`darkHevc` are the HEVC-with-alpha versions, when uploaded. */
export type HeroVisualSource = { light: string; dark: string; lightHevc?: string; darkHevc?: string };

/** Safari and every iOS browser (WebKit) drop the alpha channel of a VP9 WebM but play HEVC-with-alpha. */
export const isAppleWebKit = () => /apple/i.test(navigator.vendor);

/** The file to play for a theme: the HEVC one on Apple WebKit when uploaded, otherwise the regular file. */
export function pickVisualSrc(source: HeroVisualSource, theme: "light" | "dark", apple: boolean): string {
  const hevc = theme === "dark" ? source.darkHevc : source.lightHevc;
  return apple && hevc ? hevc : source[theme];
}
/** Hero animated visual, one source per device size (phone / tablet / desktop card widths). */
export type HeroVisualSources = { mobile: HeroVisualSource; tablet: HeroVisualSource; desktop: HeroVisualSource };

// Typed as single-or-list so the site keeps working while the field's repeatable flag is being settled in Strapi.
export type StrapiHeroVisualField = StrapiHeroVisual | StrapiHeroVisual[] | null | undefined;

/** True when the CMS itself holds a file for this device size (the fallbacks below don't count). Lets a page that
 *  wants no visual at one size (e.g. no phone animation) tell "not uploaded" from "borrowed from another size". */
export function hasHeroVisualBand(raw: StrapiHeroVisualField, band: keyof HeroVisualSources): boolean {
  const group = Array.isArray(raw) ? raw[0] : raw;
  if (!group) return false;
  const light = group[`${band}Light` as const];
  const dark = group[`${band}Dark` as const];
  return Boolean(light?.url || dark?.url);
}

// A theme with no file falls back to the same size's other theme; a size with no files falls back to the
// nearest size that has one (desktop <-> tablet <-> mobile). Null when the group is empty.
export function toHeroVisual(raw: StrapiHeroVisualField): HeroVisualSources | null {
  const group = Array.isArray(raw) ? raw[0] : raw;
  if (!group) return null;
  const url = (m: MediaRef | null | undefined) => (m?.url ? resolveMediaUrl(m.url) : null);
  const pair = (light: MediaRef | null | undefined, dark: MediaRef | null | undefined): HeroVisualSource | null => {
    const l = url(light);
    const d = url(dark);
    return l || d ? { light: (l ?? d)!, dark: (d ?? l)! } : null;
  };
  // Each HEVC file is attached only to its own size and theme; a missing one leaves that theme on its WebM/GIF
  // (never the other theme's HEVC, which would play the wrong theme's artwork).
  const withHevc = (base: HeroVisualSource | null, light: MediaRef | null | undefined, dark: MediaRef | null | undefined) =>
    base && { ...base, lightHevc: url(light) ?? undefined, darkHevc: url(dark) ?? undefined };
  const mobile = withHevc(pair(group.mobileLight, group.mobileDark), group.iMobileLight, group.iMobileDark);
  const tablet = withHevc(pair(group.tabletLight, group.tabletDark), group.iTabletLight, group.iTabletDark);
  const desktop = withHevc(pair(group.desktopLight, group.desktopDark), group.iDesktopLight, group.iDesktopDark);
  const any = desktop ?? tablet ?? mobile;
  if (!any) return null;
  return {
    mobile: mobile ?? tablet ?? any,
    tablet: tablet ?? desktop ?? any,
    desktop: desktop ?? tablet ?? any,
  };
}
