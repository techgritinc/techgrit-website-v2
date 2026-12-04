import { HomeEyebrow, tgDelay } from "@/components/ui/home-ui";
import type { IntroSection } from "../_data/types";
import { ManagedServicesTimelinesVisual } from "./managed-services-visual";

// Screen-reader description of the (decorative) timelines asset — no CMS field for it, so it stays in code.
const TIMELINES_SR =
  "With traditional support, users are affected from the moment an issue occurs until the fix is released. With TechGrit managed services, AI detects the early signal and an engineer resolves it before users are affected.";

// Reactive vs proactive (first challenge block). Eyebrow, the H2 (block `title`), the lede (CMS subtitle + headline
// sentence), the chip label (`blockers.name`) and the challenge chips all come from the CMS, each omitted when empty. The
// timelines are a CMS media asset (decorative, omitted when not published); the sr-only sentence carries the meaning.
export function ManagedServicesReactive({ section }: { section: IntroSection }) {
  const lede = [section.description, section.extraTitle].filter(Boolean).join(" ");
  const title = section.heading;
  const familiar = section.chipsLabel.trim();

  return (
    <section id="approach" className="border-t border-border-subtle px-(--container-padding) py-10 sm:py-12 lg:py-[112px]">
      <div className="mx-auto flex max-w-[980px] flex-col items-center gap-5 text-center">
        {section.eyebrow && <HomeEyebrow>{section.eyebrow}</HomeEyebrow>}
        {title && (
          <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2">
            {title}
          </h2>
        )}
        {lede && (
          <p data-tg="rise" style={tgDelay(160)} className="tg-body-l m-0 max-w-[780px] text-secondary">
            {lede}
          </p>
        )}
      </div>

      {section.visual && (
        <>
          <p className="sr-only">{TIMELINES_SR}</p>

          <div data-tg="fade" aria-hidden="true" className="mt-7 md:mt-10">
            <ManagedServicesTimelinesVisual sources={section.visual} />
          </div>
        </>
      )}

      {section.chips.length > 0 && (
        <div className="mt-7 flex flex-wrap items-center justify-center gap-[10px] pt-2 md:mt-10">
          {familiar && (
            <p data-tg="fade" className="tg-eyebrow m-0 text-muted">
              {familiar}
            </p>
          )}
          {section.chips.map((c, i) => (
            <span
              key={c.id}
              data-tg="rise-sm"
              style={tgDelay(i * 40)}
              className="tg-caption rounded-full border border-border-14 bg-glass px-[14px] py-2 text-primary"
            >
              {c.label}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}
