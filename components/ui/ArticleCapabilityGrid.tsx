import type { CapabilityGridSection } from "@/cms/types/case-study-detail-types";
import { NarrativeHeading } from "@/components/ui/ArticleNarrative";

/** Capability cards (v2): title, summary, accent-bullet list and an italic note. */
export function ArticleCapabilityGrid({ section }: { section: CapabilityGridSection }) {
  return (
    <section data-tg="rise" className="flex flex-col gap-6">
      <NarrativeHeading id={`capability-grid-${section.order}`}>{section.title}</NarrativeHeading>
      {section.subtitle && <p className="m-0 text-body-fluid leading-[1.55] text-secondary">{section.subtitle}</p>}
      <div className="grid gap-4 md:grid-cols-2">
        {section.cards.map((card) => (
          <div key={card.order} className="flex flex-col gap-3 rounded-2xl border border-border bg-ink-card p-6">
            <h3 className="m-0 font-heading-calibri text-[20px] font-semibold leading-[26px] tracking-[-0.02em] text-primary">{card.title}</h3>
            {card.subtitle && <p className="m-0 text-sm leading-6 text-secondary">{card.subtitle}</p>}
            {card.bullets.length > 0 && (
              <ul className="m-0 flex list-none flex-col gap-2 p-0">
                {card.bullets.map((bullet) => (
                  <li key={bullet.order} className="flex gap-3">
                    <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-orange" aria-hidden="true" />
                    <span className="text-sm leading-6 text-secondary">{bullet.text}</span>
                  </li>
                ))}
              </ul>
            )}
            {card.note && <p className="tg-caption m-0 border-t border-border pt-3 italic text-muted">{card.note}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
