import type { CSSProperties } from "react";
import { HomeEyebrow, tgDelay } from "@/components/ui/home-ui";
import type { IntroSection, SupportTimeline } from "../_data/types";

// Reactive vs proactive (first challenge block). Eyebrow, the H2 (block `title`), the lede (CMS subtitle + headline
// sentence), the chip label (`blockers.name`) and the challenge chips all come from the CMS, each omitted when empty.
// The two timelines are CMS content too (challenge block → timelines: title, impact pill, steps), drawn here exactly
// like the design (design: managed-services/_light/Reactive.tsx). They are decorative (aria-hidden); the sr-only
// sentence is built from the same CMS text.

const delay = (ms: number, extra: Record<string, string> = {}) => ({ ["--ms-d" as string]: `${ms}ms`, ...extra }) as CSSProperties;

// Sequencing from the design: the muted (traditional) card draws first, the accent (TechGrit) card follows.
const SEQ = {
  muted: { line: 0, node: (i: number) => 150 + i * 120, label: (i: number) => 200 + i * 120 },
  accent: { line: 1800, node: (i: number) => 1850 + i * 100, label: (i: number) => 1900 + i * 100, pill: 2500 },
} as const;

function srText(timelines: SupportTimeline[]): string {
  return timelines
    .map((t) => `${t.title}${t.impactLabel ? ` (${t.impactLabel})` : ""}: ${t.steps.map((s) => s.label).join(", ")}.`)
    .join(" ");
}

function Track({ timeline }: { timeline: SupportTimeline }) {
  const accent = timeline.tone === "accent";
  const seq = accent ? SEQ.accent : SEQ.muted;
  return (
    <div className={`tg-ms-track${accent ? " tg-ms-track-own" : ""}`}>
      <div className="tg-ms-track-head">
        <p className={`m-0 text-[20px] leading-[26px] font-semibold sm:text-[24px] sm:leading-[30px] ${accent ? "text-primary" : "text-secondary"}`}>
          {timeline.title}
        </p>
        {timeline.impactLabel &&
          (accent ? (
            <span className="tg-ms-pill tg-ms-pill-ok tg-ms-s tg-ms-k-fade" style={delay(SEQ.accent.pill)}>
              {timeline.impactLabel}
            </span>
          ) : (
            <span className="tg-ms-pill">{timeline.impactLabel}</span>
          ))}
      </div>
      <div className="tg-ms-lane" style={{ ["--n" as string]: timeline.steps.length } as CSSProperties}>
        {!accent && <span className="tg-ms-band tg-ms-s" style={delay(800)} />}
        <span className="tg-ms-line tg-ms-s" style={delay(seq.line, accent ? { ["--ms-ld" as string]: "500ms" } : {})} />
        {timeline.steps.map((s, i) => (
          <div key={s.id} className="tg-ms-stepn">
            <span className="tg-ms-node tg-ms-s tg-ms-k-pop" style={delay(seq.node(i))} />
            <span className="tg-ms-lbl tg-ms-s tg-ms-k-fade" style={delay(seq.label(i))}>
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ManagedServicesReactive({ section }: { section: IntroSection }) {
  const lede = [section.description, section.extraTitle].filter(Boolean).join(" ");
  const title = section.heading;
  const familiar = section.chipsLabel.trim();
  const timelines = section.timelines;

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

      {timelines.length > 0 && (
        <>
          <p className="sr-only">{srText(timelines)}</p>

          <div data-tg="fade" aria-hidden="true" className="tg-ms-seq mt-7 flex flex-col gap-4 md:mt-10">
            {timelines.map((t) => (
              <Track key={t.id} timeline={t} />
            ))}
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
