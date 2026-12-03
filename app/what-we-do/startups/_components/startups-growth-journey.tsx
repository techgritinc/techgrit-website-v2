import Image from "next/image";
import { tgDelay } from "@/components/ui/home-ui";
import type { GrowthJourneySection } from "../_data/types";
import { STAGES_COPY, STAGES_LEDE, STAGES_TITLE } from "../_data/fallbacks";
import { StartupsSectionHeader } from "./startups-section-header";

// "We grow with you" (design: startups/_light/Stages.tsx) — three stage cards, ascending in height from 1140px, the last one
// highlighted. Eyebrow, stage pill and bullets are CMS. H2 / lede / card titles + ledes follow one guard: once the block's
// `subtitle` is filled (Phase 5 rewrites the leftover CTO copy) they all come from the CMS; until then the design copy shows.
// Stage icons are the CMS card image, with the design glyph as a placeholder.
export function StartupsGrowthJourney({ section }: { section: GrowthJourneySection }) {
  const stages = [...section.stages].sort((a, b) => a.order - b.order).slice(0, 3);
  if (!stages.length) return null;
  const fromCms = section.lede.length > 0;

  return (
    <section id="stages" className="tg-rule-top px-(--container-padding) py-10 sm:py-12 lg:py-[112px]">
      <StartupsSectionHeader
        eyebrow={section.eyebrow}
        title={fromCms && section.title ? section.title : STAGES_TITLE}
        lede={fromCms ? section.lede : STAGES_LEDE}
        layout="split"
      />
      <ul className={`tg-st-stage-grid ${stages.length === 3 ? "tg-st-stage-grid-3" : ""}`}>
        {stages.map((s, i) => {
          const copy = STAGES_COPY[i % STAGES_COPY.length];
          const icon = s.icon?.url;
          return (
            <li key={s.id} data-tg="fade" style={tgDelay(i * 150)}>
              <div className={`tg-st-stage ${i === stages.length - 1 ? "tg-st-stage-hot" : ""}`}>
                {icon && <Image src={icon} alt="" width={36} height={36} unoptimized className="tg-cms-icon tg-cms-icon-accent" style={{ width: 36, height: 36 }} />}
                <span className="tg-st-pill tg-mono-label text-primary">{s.badgeLabel}</span>
                <h3 className="m-0 text-[28px] font-semibold leading-[34px] text-primary">{fromCms ? s.title : copy.title}</h3>
                <p className="tg-body m-0 text-secondary">{fromCms ? s.lede : copy.lede}</p>
                <ul className="tg-st-bullets">
                  {s.bullets.map((b) => (
                    <li key={b.id}>
                      <span aria-hidden="true" className="tg-st-dot" />
                      <span className="tg-body-s text-primary">{b.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
