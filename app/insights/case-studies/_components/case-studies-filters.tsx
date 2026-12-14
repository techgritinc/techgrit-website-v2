import type { CaseStudyTab } from "@/cms/types/case-studies-types";

/** Filter chips (v2): buttons with a pressed state; the default tab comes from the CMS. */
export function CaseStudiesFilters({ tabs, active, onSelect }: { tabs: CaseStudyTab[]; active: string; onSelect: (value: string) => void }) {
  return (
    <div role="group" aria-label="Filter case studies by category" className="mb-10 flex flex-wrap gap-3">
      {tabs.map((tab) => (
        <button key={tab.value} type="button" className="tg-chip" aria-pressed={tab.value === active} onClick={() => onSelect(tab.value)}>
          {tab.label}
        </button>
      ))}
    </div>
  );
}
