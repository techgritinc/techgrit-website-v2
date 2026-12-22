import type { Metadata } from "next";
import type { SeoSocial } from "@/cms/types/strapi-common";

// Same origin robots.txt points crawlers at. Next resolves relative metadata URLs against it.
export const SITE_URL = "https://www.techgrit.com";
export const SITE_NAME = "TechGrit";

type SeoInput = { metaTitle: string | null; metaDescription: string | null; social?: SeoSocial } | null | undefined;

export function buildMetadata(seo: SeoInput): Metadata {
  if (!seo) return {};

  const title = seo.metaTitle || undefined;
  const description = seo.metaDescription || undefined;
  const social = seo.social;
  const shareTitle = social?.title ?? title;
  const shareDescription = social?.description ?? description;
  const image = social?.image;
  const images = image
    ? [{ url: image.url, width: image.width, height: image.height, alt: image.alt ?? shareTitle }]
    : undefined;

  return {
    title,
    description,
    ...(social?.canonicalUrl ? { alternates: { canonical: social.canonicalUrl } } : {}),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: shareTitle,
      description: shareDescription,
      images,
    },
    twitter: {
      card: images ? "summary_large_image" : "summary",
      title: shareTitle,
      description: shareDescription,
      images: images?.map((i) => i.url),
    },
  };
}
