import type { ResponsibilitySection } from "@/cms/types/case-study-detail-types";
import { BlocksContent } from "@/components/ui/BlocksContent";
import { NarrativeHeading } from "./ArticleNarrative";

/** Prose groups (v2): heading, optional lead line, then each group as a light card. */
export function ArticleResponsibilitySection({ section }: { section: ResponsibilitySection }) {
  return (
    <section data-tg="rise" className="flex flex-col gap-6">
      <NarrativeHeading id={`narrative-${section.order}`}>{section.title}</NarrativeHeading>
      {section.extraTitle && <p className="m-0 text-body-fluid leading-[1.55] text-secondary">{section.extraTitle}</p>}
      <div className="grid gap-5 md:grid-cols-2">
        {section.groups.map((group, groupIndex) => (
          <div key={groupIndex} className="flex flex-col gap-4 rounded-2xl border border-border bg-ink-card p-6">
            {group.heading && <h3 className="m-0 font-heading-calibri text-[18px] font-semibold leading-6 tracking-[-0.02em] text-primary">{group.heading}</h3>}
            <div className="flex flex-col gap-4">
              {group.items.map((blocks, itemIndex) => (
                <BlocksContent key={itemIndex} content={blocks} size="lg" articleLinks />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
