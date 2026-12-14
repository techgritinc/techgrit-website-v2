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
};

/** One file per theme for a device size. */
export type HeroVisualSource = { light: string; dark: string };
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
  const mobile = pair(group.mobileLight, group.mobileDark);
  const tablet = pair(group.tabletLight, group.tabletDark);
  const desktop = pair(group.desktopLight, group.desktopDark);
  const any = desktop ?? tablet ?? mobile;
  if (!any) return null;
  return {
    mobile: mobile ?? tablet ?? any,
    tablet: tablet ?? desktop ?? any,
    desktop: desktop ?? tablet ?? any,
  };
}
