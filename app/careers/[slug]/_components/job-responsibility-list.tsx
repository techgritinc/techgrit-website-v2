import { BlocksContent } from "@/components/ui/BlocksContent";
import type { ResponsibilityListBodySection } from "@/cms/types/job-detail-types";

/** Responsibilities / qualifications block (v2), inside the page's readable column. */
export function JobResponsibilityList({ section }: { section: ResponsibilityListBodySection }) {
  return (
    <div className="flex flex-col gap-6">
      <h2 className="m-0 font-heading-calibri text-[28px] leading-9 font-semibold tracking-[-0.02em] min-[768px]:tracking-[-0.03em] text-primary">{section.title}</h2>
      {section.groups.map((group, groupIndex) => (
        <div key={groupIndex} className="flex flex-col gap-3">
          {group.heading && <h3 className="m-0 font-heading-calibri text-[20px] leading-7 font-semibold tracking-[-0.02em] text-primary">{group.heading}</h3>}
          <div className="flex flex-col gap-4">
            {group.items.map((blocks, itemIndex) => (
              <BlocksContent key={itemIndex} content={blocks} size="lg" />
            ))}
          </div>
        </div>
      ))}
      {section.trailingText && <p className="m-0 text-body-fluid leading-[1.55] text-secondary">{section.trailingText}</p>}
    </div>
  );
}
