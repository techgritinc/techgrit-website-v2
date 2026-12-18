import { resolveMediaUrl } from "../../utils/media";
import type { AnySection, HomeIcon, StrapiMedia } from "./shared";
import { toFeatureImage, toIcon } from "./shared";

export type StrapiFeature = {
  id: number;
  title: string;
  subtitle: string | null;
  icon: StrapiMedia | null;
};

export type StrapiDashboardMetric = { id: number; value: string; label: string };

export type StrapiProgressPipelineItem = { id: number; name: string; progress: number };

export type StrapiPipelines = {
  id: number;
  name: string;
  progressPipeline: StrapiProgressPipelineItem[];
};

export type StrapiAiDashboard = {
  id: number;
  title: string;
  badgeLabel: string;
  footerText: string;
  deadline: string;
  metrics: StrapiDashboardMetric[];
  pipelines: StrapiPipelines;
};

// Same Strapi group as the hero visual (page-reusable-sections.hero-visuals), but typed on the full media
// object: unlike the hero's url-only reference, the Orbit mapper needs `mime` to tell a GIF from a video.
export type StrapiOrbitVisual = {
  mobileLight?: StrapiMedia | null;
  mobileDark?: StrapiMedia | null;
  tabletLight?: StrapiMedia | null;
  tabletDark?: StrapiMedia | null;
  desktopLight?: StrapiMedia | null;
  desktopDark?: StrapiMedia | null;
  iMobileLight?: StrapiMedia | null;
  iMobileDark?: StrapiMedia | null;
  iTabletLight?: StrapiMedia | null;
  iTabletDark?: StrapiMedia | null;
  iDesktopLight?: StrapiMedia | null;
  iDesktopDark?: StrapiMedia | null;
};

export type StrapiDeliveryEngineSection = {
  id: number;
  title: string;
  subtitle: string;
  badgeLabel: string;
  image: StrapiMedia[];
  // Orbit AI animation, six files (page-reusable-sections.hero-visuals): device size x theme. Typed as
  // single-or-list so the site tolerates the field's repeatable flag either way.
  visual?: StrapiOrbitVisual | StrapiOrbitVisual[] | null;
  features: StrapiFeature[];
  aiDashboard: StrapiAiDashboard | null;
  __component: "home.delivery-engine";
};

export type PlatformCapability = { title: string; description: string; icon: HomeIcon | null; tone: "blue" | "teal" };

export type PipelineAgent = { id: string; label: string; percent: number; color: string; delay: string };

export type DashboardMetric = { id: string; value: string; label: string };

export type DeliveryEngineData = {
  badgeLabel: string;
  title: string;
  subtitle: string;
  capabilities: PlatformCapability[];
  image: HomeIcon | null;
  visual: OrbitVisual | null;
  dashboard: {
    title: string;
    badgeLabel: string;
    footerText: string;
    deadline: string;
    metrics: DashboardMetric[];
    pipeline: PipelineAgent[];
  };
};

export function pickDeliveryEngineSection(sections: AnySection[]): StrapiDeliveryEngineSection | undefined {
  return sections.find((s): s is StrapiDeliveryEngineSection => s.__component === "home.delivery-engine");
}

const PIPELINE_PALETTE = [
  "var(--color-blue-bright)",
  "var(--color-blue-bright)",
  "var(--color-teal-bright)",
  "var(--color-amber)",
  "var(--color-orange)",
];

/** One animation file; GIF/WebP/PNG render as an image, video mimes as a looping <video>. */
export type OrbitAsset = { url: string; isVideo: boolean; hevcUrl?: string };
/** One file per theme for a device size. */
export type OrbitSource = { light: OrbitAsset; dark: OrbitAsset };
/** Orbit AI animation, one source per device size. */
export type OrbitVisual = { mobile: OrbitSource; tablet: OrbitSource; desktop: OrbitSource };

function toOrbitAsset(media: StrapiMedia | null | undefined): OrbitAsset | null {
  if (!media?.url) return null;
  return { url: resolveMediaUrl(media.url), isVideo: media.mime?.startsWith("video/") ?? false };
}

// A theme with no file falls back to the same size's other theme; a size with no files falls back to the
// nearest size that has one (desktop <-> tablet <-> mobile). Null when nothing is uploaded.
function toOrbitVisual(section: StrapiDeliveryEngineSection): OrbitVisual | null {
  const group = Array.isArray(section.visual) ? section.visual[0] : section.visual;
  const pair = (light: StrapiMedia | null | undefined, dark: StrapiMedia | null | undefined): OrbitSource | null => {
    const l = toOrbitAsset(light);
    const d = toOrbitAsset(dark);
    return l || d ? { light: (l ?? d)!, dark: (d ?? l)! } : null;
  };
  // Each HEVC twin rides on its own size and theme only; a missing one leaves that theme on its WebM/GIF
  // (never the other theme's HEVC, which would play the wrong theme's artwork).
  const withHevc = (base: OrbitSource | null, light: StrapiMedia | null | undefined, dark: StrapiMedia | null | undefined) =>
    base && {
      light: { ...base.light, hevcUrl: toOrbitAsset(light)?.url },
      dark: { ...base.dark, hevcUrl: toOrbitAsset(dark)?.url },
    };
  const mobile = withHevc(pair(group?.mobileLight, group?.mobileDark), group?.iMobileLight, group?.iMobileDark);
  const tablet = withHevc(pair(group?.tabletLight, group?.tabletDark), group?.iTabletLight, group?.iTabletDark);
  const desktop = withHevc(pair(group?.desktopLight, group?.desktopDark), group?.iDesktopLight, group?.iDesktopDark);
  const any = desktop ?? tablet ?? mobile;
  if (!any) return null;
  return {
    mobile: mobile ?? tablet ?? any,
    tablet: tablet ?? desktop ?? any,
    desktop: desktop ?? tablet ?? any,
  };
}

export function toDeliveryEngine(section: StrapiDeliveryEngineSection): DeliveryEngineData {
  const capabilities: PlatformCapability[] = section.features.map((feature, index) => ({
    title: feature.title,
    description: feature.subtitle ?? "",
    icon: toIcon(feature.icon),
    tone: index < 2 ? "blue" : "teal",
  }));

  // `aiDashboard` is an optional Strapi component on this section — the CMS can
  // save the section without ever filling it in, in which case these fields are
  // simply empty/blank rather than backfilled with placeholder content.
  const metrics: DashboardMetric[] = (section.aiDashboard?.metrics ?? []).map((metric) => ({
    id: String(metric.id),
    value: metric.value,
    label: metric.label,
  }));

  const pipeline: PipelineAgent[] = (section.aiDashboard?.pipelines?.progressPipeline ?? []).map((item, index) => ({
    id: String(item.id),
    label: item.name,
    percent: item.progress,
    color: PIPELINE_PALETTE[index % PIPELINE_PALETTE.length],
    delay: `${index * 0.5}s`,
  }));

  return {
    badgeLabel: section.badgeLabel,
    title: section.title,
    subtitle: section.subtitle,
    capabilities,
    image: toFeatureImage(section.image),
    visual: toOrbitVisual(section),
    dashboard: {
      title: section.aiDashboard?.title ?? "",
      badgeLabel: section.aiDashboard?.badgeLabel ?? "",
      footerText: section.aiDashboard?.footerText ?? "",
      deadline: section.aiDashboard?.deadline ?? "",
      metrics,
      pipeline,
    },
  };
}
