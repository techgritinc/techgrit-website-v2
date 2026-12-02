import type { CSSProperties } from "react";
import { tgDelay } from "@/components/ui/home-ui";
import { ArrowRightIcon } from "@/components/ui/icons";
import type { StrategiesSection } from "../_data/types";
import { STRATEGIES_LEDE } from "../_data/fallbacks";
import { SectionHeader } from "./ai-modernization-section-header";

// Strategy spectrum. The first five strategies are the ascending bars (speed -> depth of change); the sixth
// ("Replace") sits off-spectrum in the dashed card. Axis / "Or step off the path" labels are fixed diagram copy.
const HEIGHTS = [72, 120, 168, 216, 264];
const FROM = [0.15, 0.3, 0.45, 0.6, 1];
const TO = [0.03, 0.06, 0.09, 0.12, 0.15];

export function AiModernizationStrategies({ section }: { section: StrategiesSection }) {
  const bars = section.strategies.slice(0, 5);
  const replace = section.strategies.length > 5 ? section.strategies[section.strategies.length - 1] : undefined;
  const ordered = replace ? bars : section.strategies;

  return (
    <section className="px-(--container-padding) py-8 lg:py-[120px]">
      <SectionHeader eyebrow={section.eyebrow} title={section.title} lede={section.description || STRATEGIES_LEDE} />

      <div className="mt-9 flex flex-col gap-7 md:mt-14 md:gap-10 min-[1360px]:flex-row min-[1360px]:items-start">
        <div data-tg="fade" className="tg-am-spectrum flex min-w-0 flex-1 flex-col gap-6">
          <div className="grid grid-cols-1 gap-x-4 gap-y-8 min-[480px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-5">
            {ordered.map((s, i) => (
              <div key={s.order} className="flex cursor-default flex-col gap-6">
                <div className="flex h-[264px] items-end">
                  <div
                    className="tg-am-bar flex w-full items-start rounded-b-[4px] rounded-t-2xl border-t border-border-orange-45 px-4 pt-4"
                    style={
                      {
                        height: HEIGHTS[i] ?? 264,
                        "--am-from": FROM[i] ?? 1,
                        "--am-to": TO[i] ?? 0.15,
                        ...tgDelay(i * 110),
                      } as CSSProperties
                    }
                  >
                    <span className={`tg-mono-label ${i >= 3 ? "text-on-brand" : "text-primary"}`}>{String(s.order).padStart(2, "0")}</span>
                  </div>
                </div>
                <div className="tg-am-col-label flex flex-col gap-2" style={tgDelay(300 + i * 110)}>
                  <h3 className="tg-h4">{s.name}</h3>
                  <p className="tg-caption text-secondary">{s.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="tg-mono-label whitespace-nowrap text-muted">Faster · less change</span>
            <span aria-hidden="true" className="tg-am-axis-line h-px min-w-[24px] flex-1" />
            <ArrowRightIcon width={16} height={16} strokeWidth={1.8} stroke="url(#tg-grad-deep)" />
            <span className="tg-mono-label tg-grad-text whitespace-nowrap">Deeper transformation</span>
          </div>
        </div>

        {replace && (
          <div
            data-tg="slide-x-24"
            style={tgDelay(300)}
            className="tg-am-replace flex w-full shrink-0 flex-col justify-end gap-4 self-stretch rounded-[24px] border border-dashed border-border-25 bg-glass-hairline px-7 py-8 min-[1360px]:w-[280px]"
          >
            <p className="tg-eyebrow text-muted">Or step off the path</p>
            <p className="tg-mono-label tg-grad-text">{String(replace.order).padStart(2, "0")}</p>
            <h3 className="tg-h3">{replace.name}</h3>
            <p className="tg-body-s text-secondary">{replace.description}</p>
          </div>
        )}
      </div>
    </section>
  );
}
