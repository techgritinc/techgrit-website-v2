import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getJobDetailContent } from "@/cms/api/job-detail";
import MotionShell from "@/components/ui/MotionShell";
import { JobDetailHeader } from "./_components/job-detail-header";
import { JobSummarySection } from "./_components/job-summary-section";
import { JobResponsibilityList } from "./_components/job-responsibility-list";
import { JobDetailFinalCta } from "./_components/job-detail-final-cta";
import { buildMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const content = await getJobDetailContent(slug);
  if (!content) return {};
  return buildMetadata(content.seo);
}

// v2 light role page: hero (title, meta pills, Apply), readable body column, closing CTA.
export default async function JobDetailPage({ params }: Props) {
  const { slug } = await params;
  const content = await getJobDetailContent(slug);
  if (!content) notFound();

  return (
    <MotionShell>
      <JobDetailHeader header={content.header} applicationForm={content.applicationForm} roleSlug={slug} />
      <section className="px-(--container-padding) py-[28px] lg:py-[88px]">
        <div className="mx-auto flex max-w-[860px] flex-col gap-9 md:gap-14">
          {content.body.map((section, index) =>
            section.type === "summary" ? (
              <JobSummarySection key={index} section={section} />
            ) : (
              <JobResponsibilityList key={index} section={section} />
            ),
          )}
        </div>
      </section>
      <JobDetailFinalCta content={content.finalCta} />
    </MotionShell>
  );
}
