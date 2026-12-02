import { ArrowRightIcon } from "@/components/ui/icons";
import type { FeaturedPost as FeaturedPostContent } from "../_data/types";
import { CardShell, Media, meta } from "../../_components/card-shell";
import Badge from "@/components/ui/Badge";

/** Featured post (v2): large card — copy left, image right from xl; the whole card opens the post. */
export function FeaturedPost({ post }: { post: FeaturedPostContent }) {
  return (
    <section className="px-(--container-padding) pb-[48px] pt-2">
      <CardShell href={post.href} className="!grid grid-cols-1 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
        <div className="order-2 flex min-w-0 flex-col justify-center gap-5 p-7 sm:p-10 xl:order-1 xl:p-12">
          <Badge tone="tag" size="tag">{post.topic}</Badge>
          <h2 className="m-0 text-h2-fluid leading-[1.17] font-bold tracking-[-0.02em] text-primary">{post.title}</h2>
          <p className="m-0 text-body-fluid leading-[1.55] text-secondary">{post.excerpt}</p>
          {post.author.name && (
            <div className="flex items-center gap-3">
              <span className="tg-avatar" aria-hidden="true">
                {post.author.initials}
              </span>
              <div>
                <p className="m-0 text-[15px] font-semibold leading-5 text-primary">{post.author.name}</p>
                <p className="tg-caption m-0 text-muted">{meta(post.author.role, post.readTime)}</p>
              </div>
            </div>
          )}
          {post.href && (
            <span className="tg-btn-text w-fit">
              <span>{post.ctaLabel}</span>
              <ArrowRightIcon width={16} height={16} strokeWidth={1.8} />
            </span>
          )}
        </div>
        <div className="order-1 min-w-0 xl:order-2">
          <Media featured image={post.image ? { url: post.image.url, alt: post.image.alternativeText } : null} sizes="(min-width: 1140px) 45vw, 100vw" priority />
        </div>
      </CardShell>
    </section>
  );
}
