export type BlogAccentToken =
  | "blue-light" // --color-blue-light  (#38bdf8 — Modernization)
  | "orange" // --color-orange      (#E87722 — Product)
  | "amber" // --color-amber       (#F59E0B — Methodology)
  | "teal-light" // --color-teal-light  (#2dd4bf — Engineering)
  | "blue" // --color-blue        (#0284C7 — Industry)
  | "yellow" // --color-yellow      (#fbbf24 — Design)
  | "purple"; // --color-purple      (#a78bfa — Engineering, second accent)

export interface PostAuthor {
  name: string;
  role: string; // FeaturedPost only — e.g. "Principal Engineer"
  initials: string;
}

export interface PostImage {
  url: string;
  alternativeText: string;
  width: number;
  height: number;
}

export interface BlogHeroContent {
  eyebrow: string;
  heading: string;
  headingHighlight: string;
  lead: string;
}

export interface FeaturedPost {
  topic: string;
  title: string;
  excerpt: string;
  author: PostAuthor;
  readTime: string;
  ctaLabel: string;
  href: string | null;
  image: PostImage | null;
}

export interface BlogPost {
  slug: string | null;
  id: string;
  topic: string;
  categorySlug: string;
  title: string;
  excerpt: string;
  author: Pick<PostAuthor, "name" | "initials">;
  publishDate: string;
  readTime: string;
  href: string | null;
  image: PostImage | null;
}

export interface NewsletterPanelContent {
  heading: string;
  copy: string;
  ctaLabel: string;
  placeholder: string;
  helperText: string;
  successText: string;
}

import type { PageSeo } from "@/cms/types/strapi-common";
export type { PageSeo };

export interface Topic {
  label: string;
  value: string; // matches the CMS category slug, used to build the `?category=` filter link
  isDefault: boolean;
}

export interface BlogPageContent {
  seo: PageSeo;
  hero?: BlogHeroContent;
  featuredPost?: FeaturedPost;
  topics: Topic[];
  defaultCategory: string;
  posts: BlogPost[];
  newsletter?: NewsletterPanelContent;
}
