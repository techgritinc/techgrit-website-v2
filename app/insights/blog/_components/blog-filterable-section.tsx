import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { TopicFilter } from "./topic-filter";
import { BlogPostGrid } from "./blog-post-grid";
import type { BlogPost, Topic } from "../_data/types";

// `posts` arrives already filtered by the CMS's own `?category=` param (see
// getBlogData in cms/api/insights/blog.ts) — no client-side filtering happens here.
export function BlogFilterableSection({
  topics,
  posts,
  activeCategory,
  defaultCategory,
}: {
  topics: Topic[];
  posts: BlogPost[];
  activeCategory: string;
  defaultCategory: string;
}) {
  const resetHref = defaultCategory === "all" ? `${ROUTES.blog}/` : `${ROUTES.blog}/?category=${defaultCategory}`;

  return (
    <section className="px-(--container-padding) pb-[36px] pt-4 lg:pb-[96px]">
      {topics.length > 0 && <TopicFilter topics={topics} activeCategory={activeCategory} />}
      <div aria-live="polite" aria-atomic="true">
        {posts.length === 0 ? (
          <div className="flex flex-col items-center gap-4 py-16 text-center">
            <p className="m-0 text-body-fluid leading-[1.55] text-secondary">No posts match this topic yet.</p>
            <Link href={resetHref} className="tg-btn-text">
              Reset filter
            </Link>
          </div>
        ) : (
          <BlogPostGrid posts={posts} />
        )}
      </div>
    </section>
  );
}
