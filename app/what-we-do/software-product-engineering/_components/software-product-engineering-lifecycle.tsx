import SectionHeader from "@/components/ui/SectionHeader";
import { ArrowForwardIcon } from "@/components/ui/icons";
import { tgDelay } from "@/components/ui/home-ui";
import type { LifecycleSection } from "../_data/types";
import { CHART_LEDE, CHART_LINK, CHART_SPANS, CHART_STAGES } from "../_data/fallbacks";

// Frameworks span chart (design: software-product-engineering/_light/Frameworks.tsx). Framework names + one-line
// descriptions come from the CMS lifecycle service-detail block (5 steps); the lede and link come from the block's
// subtitle and ctaLabel/ctaLink (design copy while empty). Stage columns and which stages each framework spans are
// diagram structure and stay in _data/fallbacks.ts. From 1140px it is a table; below, one card per framework.
// CMS descriptions read as continuations ("for product validation…", "to identify…") — drop the lead-in word.
const tidy = (d: string) => {
  const t = d.replace(/^(for|to)\s+/i, "").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
};
const pad = (n: number) => String(n).padStart(2, "0");

export function SoftwareProductEngineeringLifecycle({ section }: { section: LifecycleSection }) {
  const rows = section.stages.slice(0, CHART_SPANS.length);
  const link = section.ctaLabel && section.ctaLink ? { label: section.ctaLabel, href: section.ctaLink } : CHART_LINK;

  return (
    <section className="px-(--container-padding) py-[32px] lg:py-[120px]">
      <SectionHeader
        eyebrow={section.eyebrow}
        title={section.title.trim()}
        lede={section.lede || CHART_LEDE}
        wide
        extra={
          <a href={link.href} className="tg-grad-link inline-flex w-fit items-center gap-2 text-[18px] font-semibold leading-6">
            <span className="tg-grad-text">{link.label}</span>
            <ArrowForwardIcon fill="url(#tg-grad-deep-fill)" />
          </a>
        }
      />

      {/* Phones + tablets: the span chart becomes a simple card list */}
      <div className="mt-7 flex flex-col gap-4 md:mt-10 lg:hidden">
        {rows.map((fw, ri) => {
          const [from, to] = CHART_SPANS[ri];
          return (
            <article key={fw.order} className="flex flex-col gap-3 rounded-[24px] border border-border bg-ink-card p-5 sm:p-7">
              <p className="tg-mono-label tg-grad-text">
                {from === to
                  ? `Stage ${pad(from)} · ${CHART_STAGES[from - 1]}`
                  : `Stages ${pad(from)}–${pad(to)} · ${CHART_STAGES[from - 1]} to ${CHART_STAGES[to - 1]}`}
              </p>
              <h3 className="tg-h4">{fw.title}</h3>
              <p className="tg-body-s text-secondary">{tidy(fw.description)}</p>
            </article>
          );
        })}
      </div>

      <div data-tg="fade" style={tgDelay(200)} className="tg-spe-chart mt-8 hidden lg:mt-14 lg:block">
        <div className="tg-spe-chart-scroll">
          <div className="tg-spe-chart-grid" role="table" aria-label="Frameworks by lifecycle stage">
            <div className="tg-spe-chart-row tg-spe-chart-head" role="row">
              <div role="columnheader" className="flex items-center px-7 py-5">
                <span className="tg-mono-label text-muted">Framework ↓ Stage →</span>
              </div>
              {CHART_STAGES.map((name, i) => (
                <div key={name} role="columnheader" className="tg-spe-chart-cell min-h-[74px] flex-col justify-center gap-[2px] py-4 text-center">
                  <span className="tg-mono-label tg-grad-text">{pad(i + 1)}</span>
                  <span className="tg-caption text-primary">{name}</span>
                </div>
              ))}
            </div>

            {rows.map((fw, ri) => {
              const [from, to] = CHART_SPANS[ri];
              const count = to - from + 1;
              return (
                <div key={fw.order} className="tg-spe-chart-row" role="row" style={tgDelay(ri * 90)}>
                  <div role="rowheader" className="flex flex-col justify-center gap-[6px] px-7 py-6">
                    <p className="tg-h5">{fw.title}</p>
                    <p className="tg-caption max-w-[252px] text-muted">{tidy(fw.description)}</p>
                  </div>
                  {CHART_STAGES.map((name, si) => (
                    <div key={name} role="cell" className="tg-spe-chart-cell">
                      {si + 1 === from && (
                        <span className="tg-spe-span" style={{ flex: "none", width: `calc(${count * 100}% - 16px)`, ...tgDelay(300 + ri * 120) }}>
                          {count} {count === 1 ? "stage" : "stages"}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
