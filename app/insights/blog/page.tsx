import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogData } from "@/cms/api/insights/blog";
import MotionShell from "@/components/ui/MotionShell";
import PageHero from "@/components/ui/PageHero";
import { SubscribePanel } from "../_components/subscribe-form";
import { FeaturedPost } from "./_components/featured-post";
import { BlogFilterableSection } from "./_components/blog-filterable-section";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getBlogData();
  if (!content) return {};

  return {
    title: content.seo.metaTitle,
    description: content.seo.metaDescription,
  };
}

// v2 light Blog page: centred hero, featured post, topic chips + post grid, subscribe panel.
export default async function BlogPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const content = await getBlogData(category);
  if (!content) notFound();
  const n = content.newsletter;

  return (
    <MotionShell>
      {content.hero && <PageHero centered eyebrow={content.hero.eyebrow} title={content.hero.heading} highlight={content.hero.headingHighlight} lede={content.hero.lead} />}
      {content.featuredPost && <FeaturedPost post={content.featuredPost} />}
      <BlogFilterableSection topics={content.topics} posts={content.posts} activeCategory={category ?? content.defaultCategory} defaultCategory={content.defaultCategory} />
      {n && <SubscribePanel category="blog" heading={n.heading} copy={n.copy} cta={n.ctaLabel} placeholder={n.placeholder} helper={n.helperText} success={n.successText} />}
    </MotionShell>
  );
}
