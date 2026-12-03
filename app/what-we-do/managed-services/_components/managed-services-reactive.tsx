import { HomeEyebrow, tgDelay } from "@/components/ui/home-ui";
import type { IntroSection } from "../_data/types";
import { REACTIVE_FAMILIAR, REACTIVE_TITLE, TIMELINES_FALLBACK, TIMELINES_SR } from "../_data/fallbacks";
import { ManagedServicesTimelinesVisual } from "./managed-services-visual";

// Reactive vs proactive (first challenge block). Eyebrow, the lede (CMS subtitle + headline sentence) and the challenge
// chips come from the CMS. The H2 (block `title`) and the chip label (`blockers.name`) switch to the CMS values together
// once `title` is filled, so the old "Common challenges include:" label never sits under a new H2. The timelines are
// a CMS media asset (decorative); the sr-only sentence carries the meaning.
export function ManagedServicesReactive({ section }: { section: IntroSection }) {
  const lede = [section.description, section.extraTitle].filter(Boolean).join(" ");
  const cmsHeading = section.heading.length > 0;
  const title = cmsHeading ? section.heading : REACTIVE_TITLE;
  const familiar = (cmsHeading && section.chipsLabel.trim()) || REACTIVE_FAMILIAR;

  return (
    <section id="approach" className="border-t border-border-subtle px-(--container-padding) py-10 sm:py-12 lg:py-[112px]">
      <div className="mx-auto flex max-w-[980px] flex-col items-center gap-5 text-center">
        <HomeEyebrow>{section.eyebrow}</HomeEyebrow>
        <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2">
          {title}
        </h2>
        {lede && (
          <p data-tg="rise" style={tgDelay(160)} className="tg-body-l m-0 max-w-[780px] text-secondary">
            {lede}
          </p>
        )}
      </div>

      <p className="sr-only">{TIMELINES_SR}</p>

      <div data-tg="fade" aria-hidden="true" className="mt-7 md:mt-10">
        <ManagedServicesTimelinesVisual sources={section.visual ?? TIMELINES_FALLBACK} />
      </div>

      {section.chips.length > 0 && (
        <div className="mt-7 flex flex-wrap items-center justify-center gap-[10px] pt-2 md:mt-10">
          <p data-tg="fade" className="tg-eyebrow m-0 text-muted">
            {familiar}
          </p>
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
