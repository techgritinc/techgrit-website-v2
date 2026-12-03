import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import { tgDelay } from "@/components/ui/home-ui";
import type { CapabilitiesSection } from "../_data/types";
import { PILLAR_DESC } from "../_data/fallbacks";

// Four pillars (2x2; design: _light/Pillars.tsx). Eyebrow / H2 / lede come from the block, the kicker is the part of
// `categoryLabel` after the "·", icon = card `image` (design glyph while empty), description = card `note` → the design's
// condensed text (only for a block of exactly four cards) → the CMS `subtitle`.
export function AiStrategyRoadmapCapabilities({ section }: { section: CapabilitiesSection }) {
  const items = section.capabilities.slice(0, 4);
  if (!items.length) return null;
  const useDesignText = section.capabilities.length === PILLAR_DESC.length;

  return (
    <section id="capabilities" className="tg-rule-top px-(--container-padding) py-10 sm:py-12 lg:py-[120px]">
      <SectionHeader eyebrow={section.eyebrow} title={section.title} lede={section.description} />

      <ul className="m-0 mt-7 grid list-none grid-cols-1 gap-5 p-0 lg:mt-14 lg:grid-cols-2">
        {items.map((c, i) => {
          const kicker = c.stepLabel.split(/\s*[·•]\s*/).pop()?.trim() || c.stepLabel;
          return (
            <li key={c.id} data-tg="settle" style={tgDelay(i * 100)} className="flex">
              <div className="tg-cto-pillar w-full">
                <span className="tg-cto-num" aria-hidden="true">
                  0<span data-count={i + 1}>{i + 1}</span>
                </span>
                <div className="flex min-w-0 flex-col gap-3">
                  <span className="tg-cto-kick">
                    {c.icon && (
                    <Image
                      src={c.icon.url}
                      alt=""
                      width={20}
                      height={20}
                      unoptimized
                      className="tg-cms-icon"
                      style={{ width: 20, height: 20 }}
                    />
                    )}
                    {kicker}
                  </span>
                  <h3 className="m-0 text-[24px] font-bold leading-[32px] tracking-[-0.01em] text-primary sm:text-[28px] sm:leading-[38px]">
                    {c.title}
                  </h3>
                  <p className="tg-body-s m-0 text-secondary">{c.note || (useDesignText ? PILLAR_DESC[i] : c.lede)}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
