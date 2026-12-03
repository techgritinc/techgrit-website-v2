"use client";

import { useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { HomeEyebrow, tgDelay } from "@/components/ui/home-ui";
import type { LifecycleSection } from "../_data/types";
import { FLOW_TAG } from "../_data/fallbacks";

// Engagement flow (design: _light/Flow.tsx). From 1140px the steps are chevrons (click or arrow keys / Home / End set the
// active step, which highlights its description); below that a vertical numbered list. Step names + descriptions are CMS
// rows; the duration pill is approachSteps → tag (fallback: "2 weeks" on the first step only).
const d = (ms: number) => ({ "--cto-d": `${ms}ms` }) as CSSProperties;

export function AiStrategyRoadmapLifecycle({ section }: { section: LifecycleSection }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const stages = section.stages;
  const n = stages.length;
  if (!n) return null;

  const tagOf = (i: number, own?: string) => own || (stages.some((s) => s.tag) ? undefined : i === FLOW_TAG.index ? FLOW_TAG.label : undefined);

  const go = (i: number) => {
    const j = (i + n) % n;
    setActive(j);
    refs.current[j]?.focus();
  };
  const onKey = (e: KeyboardEvent, i: number) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      go(i + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      go(i - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      go(0);
    } else if (e.key === "End") {
      e.preventDefault();
      go(n - 1);
    }
  };
  const num = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <section id="engagement" className="tg-alt-band px-(--container-padding) py-10 sm:py-12 lg:py-[120px]">
      <div className="mx-auto flex max-w-[995px] flex-col items-center gap-5 text-center">
        <HomeEyebrow className="m-0">{section.eyebrow}</HomeEyebrow>
        <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2 m-0">
          {section.title}
        </h2>
      </div>

      {/* lg+ : chevrons */}
      <div data-tg="fade" className="tg-cto-seq mt-9 hidden md:mt-14 lg:block">
        <div role="group" aria-label={section.title} className="tg-cto-chevs">
          {stages.map((s, i) => (
            <button
              key={s.order}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              aria-current={active === i ? "step" : undefined}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKey(e, i)}
              className="tg-cto-chev tg-cto-s tg-cto-k-slide"
              style={{ ...d(i * 120), zIndex: n - i }}
            >
              <span className="tg-cto-chev-in" aria-hidden="true" />
              <span className="tg-cto-chev-lbl">
                <small>{num(i)}</small>
                <b>{s.title}</b>
              </span>
            </button>
          ))}
        </div>

        <ol className="m-0 mt-7 grid list-none gap-6 p-0 md:mt-10" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
          {stages.map((s, i) => (
            <li key={s.order} className="tg-cto-s tg-cto-k-fade flex flex-col gap-4" style={d(500 + i * 100)}>
              <p className="tg-cto-desc" data-on={active === i}>
                {s.description}
              </p>
              {tagOf(i, s.tag) && (
                <span className="tg-cto-dur tg-cto-s tg-cto-k-pop" style={d(1100)}>
                  {tagOf(i, s.tag)}
                </span>
              )}
            </li>
          ))}
        </ol>
      </div>

      {/* below lg : vertical step list */}
      <div className="mt-7 md:mt-10 lg:hidden">
        <ol className="tg-cto-steps">
          {stages.map((s, i) => (
            <li key={s.order} data-tg="rise-sm" style={tgDelay(i * 60)}>
              <div className="tg-cto-step">
                <span className="tg-cto-step-n" aria-hidden="true">
                  {num(i)}
                </span>
                <div className="flex min-w-0 flex-col gap-2">
                  <h3 className="m-0 text-[20px] font-semibold leading-[26px] text-primary sm:text-[24px] sm:leading-[30px]">{s.title}</h3>
                  <p className="tg-body-s m-0 text-secondary">{s.description}</p>
                  {tagOf(i, s.tag) && <span className="tg-cto-dur">{tagOf(i, s.tag)}</span>}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
