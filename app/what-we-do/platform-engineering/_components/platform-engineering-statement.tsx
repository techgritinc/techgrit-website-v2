import { tgDelay } from "@/components/ui/home-ui";
import { QuoteFillIcon } from "@/components/ui/icons";
import type { OutcomeSection } from "../_data/types";

// The phrase swept in the gradient — a design rule with no CMS field on this branch (the copy in Strapi must keep it).
const STATEMENT_HIGHLIGHT = "remove friction";

// "Why TechGrit?" statement: eyebrow = CMS heading, statement = first CMS paragraph, sub-copy = last CMS paragraph,
// chips = the block's approach-step titles (variant `PD-whyTechGrit`; omitted when none). The "remove friction"
// gradient sweep is a design rule.
export function PlatformEngineeringStatement({ section }: { section: OutcomeSection }) {
  const paras = section.description.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
  const text = (paras[0] ?? section.heading).trim();
  const sub = paras.length > 1 ? paras[paras.length - 1] : "";
  const chips = section.chips;
  const i = text.toLowerCase().indexOf(STATEMENT_HIGHLIGHT);
  const groups =
    i === -1
      ? [{ t: text }]
      : [
          { t: text.slice(0, i) },
          { t: text.slice(i, i + STATEMENT_HIGHLIGHT.length), hl: true },
          { t: text.slice(i + STATEMENT_HIGHLIGHT.length) },
        ].filter((g) => g.t.length > 0);

  return (
    <section className="border-t border-border-subtle px-(--container-padding) py-10 sm:py-12 lg:py-[112px]">
      <div className="mx-auto flex max-w-[1000px] flex-col items-center gap-6 text-center">
        <p data-tg="fade" className="tg-eyebrow tg-grad-text m-0">
          {section.heading || section.eyebrow}
        </p>
        <div data-tg="fade" className="flex flex-col items-center gap-6">
          <span className="tg-pe-quote" aria-hidden="true">
            <QuoteFillIcon width={40} height={40} fill="url(#tg-grad-deep-fill)" />
          </span>
          <h2 className="m-0 text-statement leading-[1.0625] font-bold tracking-[-0.02em] text-primary">
            {groups.map((g, gi) => (
              <span key={gi} className="tg-pe-wg" style={{ ["--g" as string]: gi }}>
                {g.hl ? <span className="tg-sweep">{g.t}</span> : g.t}
              </span>
            ))}
          </h2>
        </div>
        {sub && (
          <p data-tg="rise" style={tgDelay(600)} className="tg-body-l m-0 max-w-[760px] text-secondary">
            {sub}
          </p>
        )}
        {chips.length > 0 && (
          <ul className="m-0 flex list-none flex-wrap justify-center gap-[10px] p-0">
            {chips.map((c, ci) => (
              <li
                key={c}
                data-tg="rise-sm"
                style={tgDelay(700 + ci * 60)}
                className="tg-pe-schip tg-caption rounded-full border border-border-14 bg-glass px-[14px] py-2 text-primary"
              >
                {c}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
