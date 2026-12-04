import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import type { BlogSectionData } from "@/cms/api/home/blog-section";
import { HomeEyebrow, HomeGradLink, tgDelay } from "@/components/ui/home-ui";

// S10 · From the blog (design: app/_home-light/BlogTeasers.tsx). Phones: a snap carousel that bleeds to
// the screen edge; 2 columns from sm, 3 from lg. Card hover: image scales, title turns gradient, arrow nudges.
export default function BlogSection({ data }: { data: BlogSectionData }) {
  const posts = data.posts.slice(0, 3);
  if (!posts.length) return null;

  return (
    <section
      id="blog"
      className="flex scroll-mt-[90px] flex-col gap-6 border-y border-border-subtle bg-section-alt px-(--container-padding) py-10 sm:py-12 lg:gap-10 lg:py-[120px]"
    >
      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-4">
          {data.badgeLabel && <HomeEyebrow>{data.badgeLabel}</HomeEyebrow>}
          <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2">
            {data.title}
          </h2>
        </div>
        {data.viewAllLabel && data.viewAllLink && <HomeGradLink href={data.viewAllLink} label={data.viewAllLabel} sizeClass="text-base" />}
      </div>

      <div className="scrollbar-none -mx-(--container-padding) flex snap-x snap-mandatory scroll-px-(--container-padding) gap-4 overflow-x-auto px-(--container-padding) pb-2 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-7 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 lg:gap-11">
        {posts.map((p, i) => {
          const cardProps = {
            "data-tg": "rise",
            style: tgDelay(i * 100),
            className: "tg-post flex w-[82%] shrink-0 snap-start flex-col gap-4 sm:w-auto sm:shrink",
          };
          const card = (
            <>
              <div className="tg-post-media relative h-[220px] w-full sm:h-[240px] lg:h-[263px]">
                {p.image ? (
                  <Image src={p.image.url} alt={p.image.alt || p.title} fill sizes="(min-width: 1140px) 33vw, (min-width: 560px) 50vw, 82vw" className="object-cover" />
                ) : (
                  <div className="tg-post-fallback size-full" />
                )}
              </div>
              <p className="tg-eyebrow tg-grad-text">{p.topic}</p>
              <h3 className="tg-h4 tg-post-title">{p.title}</h3>
              {p.excerpt && <p className="tg-body-s line-clamp-3 text-secondary">{p.excerpt}</p>}
              {p.ctaLabel && (
                <span className="mt-auto inline-flex items-center gap-2 text-sm leading-6 text-primary">
                  {p.ctaLabel}
                  <ArrowRightIcon width={16} height={16} strokeWidth={1.8} stroke="url(#tg-grad-deep)" className="tg-arrow" />
                </span>
              )}
            </>
          );
          // The link and its label come only from the CMS: a post without a link renders as a plain, non-clickable card.
          return p.ctaLink ? (
            <Link key={p.id} href={p.ctaLink} {...cardProps}>
              {card}
            </Link>
          ) : (
            <div key={p.id} {...cardProps}>
              {card}
            </div>
          );
        })}
      </div>
    </section>
  );
}
