import { resolveMediaUrl } from "../../utils/media";
import type { AnySection, StrapiMedia } from "./shared";
import type { StrapiStatistic } from "./statistics";
import { parseStatValue } from "./statistics";

export type StrapiHeroSection = {
  id: number;
  title: string;
  subtitle: string;
  primaryBtnLabel: string;
  primaryBtnLink: string;
  secondaryBtnLabel: string;
  secondaryBtnLink: string;
  highlightTitle: string;
  backgroundImage?: StrapiMedia[] | null;
  // Hero Visual group (page-reusable-sections.hero-visuals): one file per device size and theme. Typed as
  // single-or-list so the site keeps working while the field's repeatable flag is being settled in Strapi.
  visual?: StrapiHeroVisual | StrapiHeroVisual[] | null;
  __component: "page-reusable-sections.hero";
};

export type StrapiHeroVisual = {
  mobileLight?: StrapiMedia | null;
  mobileDark?: StrapiMedia | null;
  tabletLight?: StrapiMedia | null;
  tabletDark?: StrapiMedia | null;
  desktopLight?: StrapiMedia | null;
  desktopDark?: StrapiMedia | null;
};

/** One file per theme for a device size. */
export type HeroVisualSource = { light: string; dark: string };
/** Hero animated visual, one source per device size (phone / tablet / desktop card widths). */
export type HeroVisualSources = { mobile: HeroVisualSource; tablet: HeroVisualSource; desktop: HeroVisualSource };

// Bundled with the site, so the hero still has a background when the CMS hero has no
// video in `backgroundImage`.
export const HERO_FALLBACK_VIDEO = "/assets/hero/wave.mp4";

export type HeroStat = {
  id: string;
  label: string;
  count?: number;
  suffix?: string;
  suffixClassName?: string;
  postSuffix?: string;
  postSuffixClassName?: string;
  staticValue?: string;
};

export type HeroData = {
  badge?: { label: string; text: string; href: string };
  title: string;
  highlightTitle: string;
  subtitle: string;
  primaryBtn: { label: string; href: string };
  secondaryBtn: { label: string; href: string };
  background: { videoSrc: string; posterSrc?: string };
  /** Null when the CMS has no Hero Visual files. */
  visual: HeroVisualSources | null;
  stats: HeroStat[];
};

export function pickHeroSection(sections: AnySection[]): StrapiHeroSection | undefined {
  return sections.find((s): s is StrapiHeroSection => s.__component === "page-reusable-sections.hero");
}

export function toHeroStats(statistics: StrapiStatistic[] | undefined): HeroStat[] {
  if (!statistics) return [];
  return statistics.map((stat, index) => {
    const isLast = index === statistics.length - 1;
    const parsed = parseStatValue(stat.title, stat.highlightTitle);
    // The "+" suffix (500+, 70+, 12+) reads as part of the number, so it's white
    // like the digits themselves; a word suffix ("years", "weeks") keeps the amber accent.
    const suffixColor = parsed.suffix === "+" ? "text-primary" : "text-amber-light";
    return {
      id: String(stat.id),
      label: stat.subtitle ?? "",
      ...parsed,
      suffixClassName: isLast ? `${suffixColor} text-stat` : suffixColor,
      postSuffixClassName: parsed.postSuffix ? "text-amber-light text-stat ml-2" : undefined,
    };
  });
}

// The CMS field is named backgroundImage but accepts videos too: the first video is the
// hero background and the first image its poster (shown until the video can play). The
// poster is only used alongside a CMS video, so an image meant for something else never
// sits over the bundled fallback video.
function toHeroBackground(media: StrapiMedia[] | null | undefined): HeroData["background"] {
  const items = media ?? [];
  const video = items.find((m) => m.mime?.startsWith("video/"));
  if (!video) return { videoSrc: HERO_FALLBACK_VIDEO };
  const poster = items.find((m) => m.mime?.startsWith("image/"));
  return {
    videoSrc: resolveMediaUrl(video.url),
    posterSrc: poster ? resolveMediaUrl(poster.url) : undefined,
  };
}

// A theme with no file falls back to the same size's other theme; a size with no files falls back to the
// nearest size that has one (desktop <-> tablet <-> mobile). Null when the group is empty.
function toHeroVisual(raw: StrapiHeroSection["visual"]): HeroVisualSources | null {
  const group = Array.isArray(raw) ? raw[0] : raw;
  if (!group) return null;
  const url = (m: StrapiMedia | null | undefined) => (m?.url ? resolveMediaUrl(m.url) : null);
  const pair = (light: StrapiMedia | null | undefined, dark: StrapiMedia | null | undefined): HeroVisualSource | null => {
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

export function toHero(section: StrapiHeroSection, badgeStat: StrapiStatistic | undefined): HeroData {
  return {
    badge: badgeStat ? { label: badgeStat.title, text: badgeStat.subtitle ?? "", href: badgeStat.ctaLink ?? "" } : undefined,
    title: section.title,
    highlightTitle: section.highlightTitle,
    subtitle: section.subtitle,
    primaryBtn: { label: section.primaryBtnLabel, href: section.primaryBtnLink },
    secondaryBtn: { label: section.secondaryBtnLabel, href: section.secondaryBtnLink },
    background: toHeroBackground(section.backgroundImage),
    visual: toHeroVisual(section.visual),
    stats: [],
  };
}
