import type { CSSProperties } from "react";
import { tgDelay } from "@/components/ui/home-ui";
import { ArrowRightIcon } from "@/components/ui/icons";
import type { IntroSection } from "../_data/types";
import { INTRO_TITLE } from "../_data/fallbacks";

// Intro: centred header + the before/after "shared platform" diagram. H2 = CMS extraTitle, else the design H2; lede = first
// CMS paragraph. The diagram is a light, code-built illustration (decision 2026-12-02: kept in code, not a CMS asset), so its
// labels are fixed design copy here. It is aria-hidden; the sr-only sentence carries the meaning.
const DIAGRAM_SR =
  "Without a platform every team rebuilds CI/CD, infrastructure, security and monitoring. With a shared engineering platform those capabilities are built once and every team builds product on top.";
const TEAMS = ["Team A", "Team B", "Team C", "Team D"];
const DUPES = ["CI/CD", "Infrastructure", "Security", "Monitoring"];
const WASTE = "Up to 4× the setup, the drift and the on-call";

const d = (ms: number) => ({ ["--pe-d" as string]: `${ms}ms` }) as CSSProperties;
const PANEL_TITLE = "text-[20px] font-semibold leading-[26px] text-primary sm:text-[24px] sm:leading-[30px]";

export function PlatformEngineeringSharedPlatform({ section }: { section: IntroSection }) {
  const lede = section.description.split(/\n\s*\n/).map((p) => p.trim()).find(Boolean) ?? "";

  return (
    <section className="border-t border-border-subtle px-(--container-padding) py-8 lg:py-[112px]">
      <div className="mx-auto flex max-w-[860px] flex-col items-center gap-5 text-center">
        <p data-tg="fade" className="tg-eyebrow tg-grad-text m-0">
          {section.eyebrow}
        </p>
        <h2 data-tg="rise" style={tgDelay(80)} className="m-0 text-h2-fluid leading-[1.17] font-bold tracking-[-0.02em] text-primary">
          {section.title || INTRO_TITLE}
        </h2>
        {lede && (
          <p data-tg="rise" style={tgDelay(160)} className="tg-body-l m-0 text-secondary">
            {lede}
          </p>
        )}
      </div>

      <p className="sr-only">{DIAGRAM_SR}</p>

      <div data-tg="fade" aria-hidden="true" className="tg-pe-seq tg-pe-dia mt-8 lg:mt-14">
        {/* Before */}
        <div className="tg-pe-panel tg-pe-s tg-pe-k-fade" style={d(0)}>
          <div className="flex flex-col gap-1">
            <span className="tg-pe-field-label">Without a platform</span>
            <span className={PANEL_TITLE}>Every team rebuilds the same plumbing.</span>
          </div>
          <div className="tg-pe-teams">
            {TEAMS.map((t, ti) => (
              <div key={t} className="tg-pe-team">
                <div className="tg-pe-blk tg-pe-blk-team tg-pe-s tg-pe-k-fade" style={d(200 + ti * 30)}>
                  {t}
                </div>
                {DUPES.map((b, bi) => (
                  <div key={b} className="tg-pe-blk tg-pe-blk-dup tg-pe-s tg-pe-k-fade" style={d(320 + bi * 120 + ti * 30)}>
                    {b}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <p className="tg-pe-waste">{WASTE}</p>
        </div>

        {/* Arrow node */}
        <span className="tg-pe-arrow tg-pe-s tg-pe-k-pop" style={d(1000)}>
          <ArrowRightIcon width={24} height={24} strokeWidth={2.6} />
        </span>

        {/* After */}
        <div className="tg-pe-panel tg-pe-panel-after tg-pe-s tg-pe-k-settle" style={d(1300)}>
          <div className="flex flex-col gap-1">
            <span className="tg-pe-field-label">With platform engineering</span>
            <span className={PANEL_TITLE}>Teams build product. The platform handles the rest.</span>
          </div>
          <div className="tg-pe-teams">
            {TEAMS.map((t, ti) => (
              <div key={t} className="tg-pe-team">
                <div className="tg-pe-blk tg-pe-blk-team tg-pe-s tg-pe-k-drop" style={d(1700 + ti * 80)}>
                  {t}
                </div>
                <div className="tg-pe-blk tg-pe-blk-prod tg-pe-s tg-pe-k-drop" style={d(1900 + ti * 80)}>
                  Product
                </div>
              </div>
            ))}
          </div>
          <div className="tg-pe-bar tg-pe-s tg-pe-k-up" style={d(1500)}>
            <b>Shared engineering platform</b>
            <span>CI/CD · Infrastructure as Code · Security · Observability</span>
          </div>
        </div>
      </div>
    </section>
  );
}
