import type { SeoSocial, StrapiMedia, StrapiSeo } from "../types/strapi-common";
import { resolveMediaUrl } from "./media";

const nonEmpty = (value: string | null | undefined): string | null => (value && value.trim() ? value.trim() : null);

// Link-preview crawlers (Teams, LinkedIn, Slack, WhatsApp, X) don't render SVG.
const isShareable = (media: StrapiMedia | null | undefined): media is StrapiMedia =>
  !!media?.url && media.mime !== "image/svg+xml";

// Maps the CMS `seo` component's share fields. ogImage wins; metaImage is the fallback so an
// editor who only fills one of the two still gets a preview image.
export function toSeoSocial(seo: StrapiSeo | undefined): SeoSocial {
  const media = [seo?.ogImage, seo?.metaImage].find(isShareable) ?? null;

  return {
    title: nonEmpty(seo?.ogTitle),
    description: nonEmpty(seo?.ogDescription),
    image: media
      ? { url: resolveMediaUrl(media.url), width: media.width, height: media.height, alt: media.alternativeText }
      : null,
    canonicalUrl: nonEmpty(seo?.canonicalURL),
  };
}
