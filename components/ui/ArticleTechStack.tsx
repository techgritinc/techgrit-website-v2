import Image from "next/image";
import type { TechStackSection } from "@/cms/types/case-study-detail-types";
import { NarrativeHeading } from "./ArticleNarrative";

/** Tech-stack cards (v2): numbered (or CMS-icon) label, tool name and role. */
export function ArticleTechStack({ section }: { section: TechStackSection }) {
  return (
    <section data-tg="rise" className="flex flex-col gap-6">
      <NarrativeHeading id={`narrative-${section.order}`}>{section.title}</NarrativeHeading>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {section.cards.map((card, index) => (
          <div key={card.order} className="flex flex-col gap-2 rounded-2xl border border-border bg-ink-card p-6">
            {card.icon ? (
              <Image className="tg-icon" src={card.icon.url} alt={card.icon.alt} width={24} height={24} />
            ) : (
              <span className="tg-mono-label tg-grad-text">{(card.stepLabel || String(index + 1)).padStart(2, "0")}</span>
            )}
            <h3 className="m-0 font-heading-calibri text-[18px] font-semibold leading-6 tracking-[-0.02em] text-primary">{card.title}</h3>
            {card.subtitle && <p className="m-0 text-sm leading-6 text-secondary">{card.subtitle}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
