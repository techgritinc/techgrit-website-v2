import type { SummaryBodySection } from "@/cms/types/job-detail-types";

/** Summary block (v2): optional heading + paragraphs, inside the page's readable column. */
export function JobSummarySection({ section }: { section: SummaryBodySection }) {
  return (
    <div className="flex flex-col gap-4">
      {section.title && <h2 className="m-0 font-heading-calibri text-[28px] leading-9 font-semibold tracking-[-0.02em] min-[768px]:tracking-[-0.03em] text-primary">{section.title}</h2>}
      {section.paragraphs.map((paragraph, index) => (
        <p key={index} className="m-0 text-body-fluid leading-[1.55] text-secondary">
          {paragraph}
        </p>
      ))}
    </div>
  );
}
