import { cache } from "react";
import { fetchCms } from "./fetcher";
import type { CultureGalleryImage } from "./home/culture-gallery";
import { pickMediaAsset, resolveMediaUrl } from "../utils/media";
import { parseYouTubeId } from "../utils/youtube";
import { mapCtaBanner, mapSectionIcon, mapStatistics } from "../shared/reusable-sections";
import type {
  ApplicationFormContent,
  Benefit,
  CareersHeroContent,
  CareersPageContent,
  CollageImage,
  DepartmentFilter,
  JobFormField,
  OpenRole,
  OpenRolesContent,
  StrapiApplicationFormSection,
  StrapiCareersCtaBannerSection,
  StrapiCareersPage,
  StrapiCultureGallerySection,
  StrapiJobsSection,
  StrapiServiceDetailSection,
  StrapiTabFiltersSection,
} from "../types/careers-types";
import type { StrapiHeroSection, StrapiStatisticsSection } from "../shared/reusable-sections";
import { toSeoSocial } from "../utils/seo";

// NOTE: populate paths for the dynamic zone follow Strapi v5's `on`-keyed syntax, same
// convention as cms/api/construction.ts and cms/api/contact.ts. This is the single source
// for the Careers route — every section renders from this one fetch, no static fallback.
const CAREERS_ENDPOINT =
  "/api/pages/by-slug/careers" +
  "?populate[seo][populate]=*" +
  "&populate[sections][on][page-reusable-sections.hero][populate][backgroundImage]=true" +
  "&populate[sections][on][page-reusable-sections.hero][populate][videoLinks][populate]=thumbnail" +
  "&populate[sections][on][page-reusable-sections.statistics][populate]=statistics" +
  "&populate[sections][on][page-reusable-sections.service-detail][populate][approachSteps][populate]=icon" +
  "&populate[sections][on][page-reusable-sections.tab-filters][populate]=TabItems" +
  "&populate[sections][on][careers.job-application-details][populate][jobs][populate]=job_category,locationIcon,clockIcon" +
  "&populate[sections][on][careers.job-application-form-content][populate][jobFormFields][populate]=icon" +
  "&populate[sections][on][page-reusable-sections.culture-gallery][populate][image]=true" +
  "&populate[sections][on][page-reusable-sections.culture-gallery][populate][videoLinks][populate]=thumbnail" +
  "&populate[sections][on][page-reusable-sections.cta-banner][populate]=true";

// The CMS's "FullTime"/"PartTime"-style enum has no space/hyphen formatting. An
// unrecognized value is passed through as-is rather than guessed at.
const JOB_TYPE_LABELS: Record<string, string> = {
  FullTime: "Full-time", PartTime: "Part-time", Contract: "Contract", Internship: "Internship",
};

// The collage has no per-image layout field in the CMS schema at all (not a missing-value
// gap, a missing-field one — flagged to the CMS team). Until/unless they add one, span is
// derived from each image's position: 1st tall, 2nd/3rd default, 4th wide.
const COLLAGE_SPAN_BY_INDEX: CollageImage["span"][] = ["tall", "default", "default", "wide"];

function mapCareersHero(cms: StrapiHeroSection): CareersHeroContent {
  // A valid video link wins over an uploaded video: the Nth valid link replaces the Nth
  // uploaded video tile in place (so the tile keeps its collage position). Links beyond the
  // number of video tiles are ignored; with no valid link the uploaded videos stay.
  const linkVideos = (cms.videoLinks ?? []).flatMap((link) => {
    const id = parseYouTubeId(link.url);
    return id ? [{ id, thumbnailUrl: link.thumbnail ? resolveMediaUrl(link.thumbnail.url) : null }] : [];
  });
  let nextLink = 0;

  const images = cms.backgroundImage.slice(0, 4).map((media, index) => {
    const isVideo = media.mime?.startsWith("video/") ?? false;
    const link = isVideo ? linkVideos[nextLink++] : undefined;
    return {
      src: isVideo ? resolveMediaUrl(media.url) : resolveMediaUrl(pickMediaAsset(media, ["medium", "small"]).url),
      alt: media.alternativeText ?? "",
      type: isVideo ? ("video" as const) : ("image" as const),
      span: COLLAGE_SPAN_BY_INDEX[index] ?? "default",
      youtubeId: link?.id ?? null,
      thumbnailUrl: link?.thumbnailUrl ?? null,
    };
  });

  return {
    eyebrow: cms.badgeLabel,
    heading: cms.title,
    headingHighlight:
      cms.highlightTitle && cms.title.includes(cms.highlightTitle) ? cms.highlightTitle : "",
    lead: cms.subtitle ?? "",
    // primaryBtnLink is currently null in the CMS — flagged to the CMS team; the in-page
    // anchor is the only destination this CTA has ever had.
    primaryCta: { label: cms.primaryBtnLabel, href: cms.primaryBtnLink ?? "#roles" },
    // secondaryBtnLink is null in the CMS today; the in-page gallery anchor is its default target.
    secondaryCta: { label: cms.secondaryBtnLabel ?? "", href: cms.secondaryBtnLink ?? "#life" },
    images: images as [CollageImage, CollageImage, CollageImage, CollageImage],
  };
}

function mapCareersBenefits(cms: StrapiServiceDetailSection): Benefit[] {
  return cms.approachSteps.map((step) => ({
    icon: mapSectionIcon(step.icon),
    title: step.title,
    description: step.subtitle ?? "",
  }));
}

function mapCareersFilters(cms: StrapiTabFiltersSection): DepartmentFilter[] {
  return cms.TabItems.map((tab) => ({ value: tab.value, label: tab.label, isDefault: tab.isDefault }));
}

function mapOpenRolesHeading(cms: StrapiTabFiltersSection): OpenRolesContent {
  return { heading: cms.title, subtitle: cms.subtitle ?? "", filterLabel: cms.TabTitle };
}

// isActive:false jobs are closed postings the CMS keeps on record — not shown. Individual
// jobs have no CMS `slug` field; each job's `id` is used as its stable identifier instead
// (only ever a React key / internal application-dialog context, never a URL segment).
function mapCareersRoles(cms: StrapiJobsSection): OpenRole[] {
  return cms.jobs
    .filter((job) => job.isActive)
    .map((job) => ({
      slug: String(job.id),
      title: job.title,
      department: job.job_category.slug,
      location: job.workmode,
      type: JOB_TYPE_LABELS[job.jobType] ?? job.jobType,
      ctaLabel: job.ctaLabel,
      ctaLink: job.ctaLink,
      locationIcon: mapSectionIcon(job.locationIcon),
      clockIcon: mapSectionIcon(job.clockIcon),
    }));
}

// Life at TechGrit gallery: photos from the CultureGallery block in CMS order, and the video comes from the
// block's YouTube `videoLinks` only (uploaded video files are not used here). The first link takes the slot
// where the first uploaded video sat in the media list (so it keeps its design position); further links, or a
// link with no video slot, go last.
function buildCareersGalleryItems(cms: StrapiCultureGallerySection): CultureGalleryImage[] {
  const links: CultureGalleryImage[] = (cms.videoLinks ?? []).flatMap((link) => {
    const youtubeId = parseYouTubeId(link.url);
    return youtubeId
      ? [{
          id: `link-${link.id}`,
          src: null,
          alt: link.label ?? "",
          type: "video" as const,
          youtubeId,
          thumbnailUrl: link.thumbnail ? resolveMediaUrl(link.thumbnail.url) : null,
        }]
      : [];
  });
  const items: CultureGalleryImage[] = [];
  let slotted = false;
  for (const media of cms.image ?? []) {
    if (media.mime?.startsWith("video/")) {
      if (!slotted && links.length > 0) {
        items.push(links[0]);
        slotted = true;
      }
      continue;
    }
    items.push({
      id: String(media.url),
      src: resolveMediaUrl(pickMediaAsset(media, ["medium", "small"]).url),
      alt: media.alternativeText ?? "",
      type: "image",
    });
  }
  return [...items, ...links.slice(slotted ? 1 : 0)];
}

function mapCareersCultureGallery(cms: StrapiCultureGallerySection) {
  return {
    eyebrow: cms.badgeLabel,
    heading: cms.title,
    description: cms.subtitle,
    images: buildCareersGalleryItems(cms),
  };
}

function mapCareersCta(cms: StrapiCareersCtaBannerSection) {
  const fields = mapCtaBanner(cms);
  return {
    heading: fields.title,
    copy: fields.description,
    ctaLabel: fields.primaryCtaLabel,
    ctaLink: fields.primaryCtaLink,
  };
}

// The CMS's jobFormFields have no field-type discriminator (text vs. file vs. textarea) —
// application-dialog.tsx renders each of the fixed 5 entries by position. `fieldRequiredLabel`
// is passed through as-is ("*" / "optional" / null) for the label, and only "*" drives the
// HTML `required` attribute.
function mapJobFormField(field: StrapiApplicationFormSection["jobFormFields"][number]): JobFormField {
  const requiredMark = field.fieldRequiredLabel;
  return {
    label: field.label,
    placeholder: field.placeholder,
    requiredMark: requiredMark === "*" || requiredMark === "optional" ? requiredMark : null,
    acceptedFormatsAndSize: field.acceptedFormatsAndSize,
    uploadPromptText: field.uploadPromptText,
    icon: mapSectionIcon(field.icon),
  };
}

function mapApplicationForm(cms: StrapiApplicationFormSection): ApplicationFormContent {
  return {
    badgeLabel: cms.badgeLabel,
    subtitle: cms.subtitle,
    ctaLabel: cms.ctaLabel,
    privacyNote: cms.privacyNote,
    fields: cms.jobFormFields.map(mapJobFormField),
  };
}

// Narrows the flat `sections` array to one component by its `__component` discriminator —
// used below instead of repeating `.find((s): s is X => ...)` per section.
function findSection<T extends { __component: string }>(
  sections: { __component: string }[],
  component: T["__component"]
): T | undefined {
  return sections.find((section): section is T => section.__component === component);
}

// Returns the full Careers page content in one shot — every section is CMS-driven, no
// static fallback. Returns null when the CMS is unreachable or any required section is
// missing, so the caller 404s rather than render a page with holes in it.
//
// Wrapped in React's cache() because generateMetadata() and the page component each call
// this independently — without memoization, one page request fires two identical CMS
// requests. cache() scopes the memoized result to a single request's render pass (not
// shared across requests), so only the first call actually hits the network.
export const getCareersPageContent = cache(async (): Promise<CareersPageContent | null> => {
  const data = await fetchCms<StrapiCareersPage>(CAREERS_ENDPOINT);
  if (!data) return null;

  const hero = findSection<StrapiHeroSection>(data.sections, "page-reusable-sections.hero");
  const statistics = findSection<StrapiStatisticsSection>(data.sections, "page-reusable-sections.statistics");
  const whyJoin = findSection<StrapiServiceDetailSection>(data.sections, "page-reusable-sections.service-detail");
  const tabFilters = findSection<StrapiTabFiltersSection>(data.sections, "page-reusable-sections.tab-filters");
  const jobsSection = findSection<StrapiJobsSection>(data.sections, "careers.job-application-details");
  const applicationForm = findSection<StrapiApplicationFormSection>(data.sections, "careers.job-application-form-content");
  const cultureGallery = findSection<StrapiCultureGallerySection>(data.sections, "page-reusable-sections.culture-gallery");
  const ctaBanner = findSection<StrapiCareersCtaBannerSection>(data.sections, "page-reusable-sections.cta-banner");

  if (!hero || !statistics || !whyJoin || !tabFilters || !jobsSection || !applicationForm || !cultureGallery || !ctaBanner) {
    return null;
  }

  return {
    seo: {
      metaTitle: data.seo?.metaTitle ?? "",
      metaDescription: data.seo?.metaDescription ?? "",
      social: toSeoSocial(data.seo),
    },
    hero: mapCareersHero(hero),
    stats: mapStatistics(statistics).map(({ value, label }) => ({ value, label })),
    whyJoin: { heading: whyJoin.title, subtitle: whyJoin.subtitle ?? "" },
    benefits: mapCareersBenefits(whyJoin),
    openRoles: mapOpenRolesHeading(tabFilters),
    filters: mapCareersFilters(tabFilters),
    roles: mapCareersRoles(jobsSection),
    lifeAtTechGrit: mapCareersCultureGallery(cultureGallery),
    cta: mapCareersCta(ctaBanner),
    applicationForm: mapApplicationForm(applicationForm),
  };
});
