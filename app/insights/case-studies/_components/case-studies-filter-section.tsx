"use client";

import { useMemo, useState } from "react";
import { CaseStudiesFilters } from "./case-studies-filters";
import { CaseStudiesGrid } from "./case-studies-grid";
import type { CaseStudyCard, CaseStudyTab } from "@/cms/types/case-studies-types";

function filterCaseStudies(caseStudies: CaseStudyCard[], tabValue: string): CaseStudyCard[] {
  if (tabValue === "all") return caseStudies;
  if (tabValue === "featured") return caseStudies.filter((caseStudy) => caseStudy.isFeatured);
  return caseStudies.filter((caseStudy) => caseStudy.categorySlug === tabValue);
}

export function CaseStudiesFilterSection({ caseStudies, tabs }: { caseStudies: CaseStudyCard[]; tabs: CaseStudyTab[] }) {
  const defaultTab = tabs.find((tab) => tab.isDefault)?.value ?? tabs[0]?.value ?? "all";
  const [active, setActive] = useState(defaultTab);

  const filtered = useMemo(() => filterCaseStudies(caseStudies, active), [active, caseStudies]);

  return (
    <section className="px-(--container-padding) pb-[36px] pt-4 lg:pb-[96px]">
      {tabs.length > 0 && <CaseStudiesFilters tabs={tabs} active={active} onSelect={setActive} />}
      <div aria-live="polite" aria-atomic="true">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center gap-4 py-16 text-center">
            <p className="m-0 text-body-fluid leading-[1.55] text-secondary">No case studies match this filter yet.</p>
            <button type="button" className="tg-btn-text" onClick={() => setActive(defaultTab)}>
              Reset filter
            </button>
          </div>
        ) : (
          <CaseStudiesGrid caseStudies={filtered} />
        )}
      </div>
    </section>
  );
}
