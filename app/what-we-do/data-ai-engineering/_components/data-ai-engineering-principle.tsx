import Image from "next/image";
import { tgDelay } from "@/components/ui/home-ui";
import type { IntroSection } from "../_data/types";
import { PRINCIPLE_HIGHLIGHT, PRINCIPLE_REQUIREMENTS } from "../_data/fallbacks";

// Principle (design: data-ai-engineering/_light/Principle.tsx). Eyebrow + statement + lede come from the CMS intro
// block (description paragraphs: 1 = statement, last = lede); the gradient sweeps across the block's highlightTitle (design phrase
// while empty; if the copy no longer contains it the statement renders without it). The four requirement columns come from the
// block's blockers.features (title / subtitle / CMS icon) with the design's four as fallback.
export function DataAiEngineeringPrinciple({ section }: { section: IntroSection }) {
  const paras = section.description
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const statement = (paras[0] ?? section.title).trim();
  const lede = paras.length > 1 ? paras[paras.length - 1] : "";
  const highlight = (section.highlight || PRINCIPLE_HIGHLIGHT).trim().replace(/[.s]+$/, "").toLowerCase();
  const i = highlight ? statement.toLowerCase().indexOf(highlight) : -1;
  const reqs = section.requirements?.length
    ? section.requirements
    : PRINCIPLE_REQUIREMENTS.map((r) => ({ id: r.title, title: r.title, text: r.text, icon: null }));

  return (
    <section className="tg-rule-top px-(--container-padding) py-[32px] lg:py-[112px]">
      <div className="mx-auto flex max-w-[1000px] flex-col items-center gap-5 text-center">
        <p data-tg="fade" className="tg-eyebrow inline-flex items-center gap-3">
          <span className="tg-grad-text">{section.eyebrow}</span>
        </p>
        <h2 data-tg="rise" style={tgDelay(100)} className="tg-display tg-dai-statement">
          {i === -1 ? (
            statement
          ) : (
            <>
              {statement.slice(0, i)}
              <span className="tg-dai-sweep">{statement.slice(i, i + highlight.length)}</span>
              {statement.slice(i + highlight.length)}
            </>
          )}
        </h2>
        {lede && (
          <p data-tg="rise" style={tgDelay(200)} className="tg-body-l max-w-[760px] text-secondary">
            {lede}
          </p>
        )}
      </div>

      <ul className="m-0 mt-8 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 md:mt-12 md:gap-8 lg:grid-cols-4">
        {reqs.map((r, idx) => (
          <li key={r.id} data-tg="rise" style={tgDelay(300 + idx * 80)} className="tg-dai-req flex flex-col gap-3 pt-6">
            <span className="tg-dai-req-ico flex h-8">
              {r.icon && <Image src={r.icon.url} alt="" width={32} height={32} unoptimized className="tg-cms-icon tg-cms-icon-accent" style={{ width: 32, height: 32 }} />}
            </span>
            <p className="text-24 font-semibold text-primary">{r.title}</p>
            <p className="tg-body-s text-secondary">{r.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
