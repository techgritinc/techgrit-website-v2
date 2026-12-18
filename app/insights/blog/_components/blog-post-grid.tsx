import type { BlogPost } from "../_data/types";
import { CardShell, Media, meta } from "../../_components/card-shell";
import Badge from "@/components/ui/Badge";

function PostCard({ post, i }: { post: BlogPost; i: number }) {
  return (
    <CardShell href={post.href} i={i}>
      <Media image={post.image ? { url: post.image.url, alt: post.image.alternativeText } : null} sizes="(min-width: 1140px) 33vw, (min-width: 560px) 50vw, 100vw" />
      <div className="flex flex-1 flex-col gap-4 p-6">
        <Badge tone="tag" size="tag">{post.topic}</Badge>
        <h3 className="m-0 line-clamp-3 font-heading-calibri text-[22px] font-semibold leading-[28px] tracking-[-0.02em] text-primary">{post.title}</h3>
        <p className="m-0 line-clamp-3 flex-1 text-sm leading-6 text-secondary">{post.excerpt}</p>
        <div className="flex items-center gap-3 border-t border-border pt-4">
          {post.author.name && (
            <span className="tg-avatar" aria-hidden="true">
              {post.author.initials}
            </span>
          )}
          <div className="min-w-0">
            {post.author.name && <p className="m-0 truncate text-[15px] font-semibold leading-5 text-primary">{post.author.name}</p>}
            <p className="tg-caption m-0 text-muted">{meta(post.publishDate, post.readTime)}</p>
          </div>
        </div>
      </div>
    </CardShell>
  );
}

/** Post grid (v2): three-up from 1280, two-up from 560. */
export function BlogPostGrid({ posts }: { posts: BlogPost[] }) {
  return (
    <div data-tg="fade" className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {posts.map((post, i) => (
        <PostCard key={post.id} post={post} i={i} />
      ))}
    </div>
  );
}
