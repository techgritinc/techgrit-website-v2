import { ArticleSections } from "@/components/ui/ArticleSections";
import { ClosingCta } from "@/components/ui/closing-cta";
import MotionShell from "@/components/ui/MotionShell";
import { withSource } from "@/lib/routes";
import type { BlogDetailPageContent } from "@/cms/types/blog-detail-types";
import { ArticleHeader } from "../../_components/article-header";
import { meta } from "../../_components/card-shell";

/** The blog article (v2 light): header, one reading column, closing card. Shared by the public page and the draft /preview page. */
export function BlogDetailView({ content }: { content: BlogDetailPageContent }) {
  const h = content.header;
  const body = content.sections.filter((section) => section?.type !== "finalCta");
  const cta = content.sections.find((section) => section?.type === "finalCta");

  return (
    <MotionShell>
      <ArticleHeader backHref={h.allPostsUrl} backLabel={h.allPostsLabel} tag={h.categoryLabel} metaLine={meta(h.publishedDate, h.readTime)} title={h.title} />
      <article className="px-(--container-padding) pb-[36px] pt-6 lg:pb-[96px]">
        <div className="mx-auto max-w-[760px]">
          <ArticleSections sections={body} panel />
        </div>
      </article>
      {cta && cta.type === "finalCta" && (
        <ClosingCta
          section={{
            title: cta.title,
            description: cta.description,
            ctaLabel: cta.primaryCtaLabel,
            ctaLink: withSource(cta.primaryCtaLink, "blog"),
          }}
        />
      )}
    </MotionShell>
  );
}
