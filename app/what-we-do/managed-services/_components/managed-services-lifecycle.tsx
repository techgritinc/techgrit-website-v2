"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { HomeEyebrow, tgDelay } from "@/components/ui/home-ui";
import { ArrowRightIcon, ArrowsClockwiseIcon, UsersThreeIcon } from "@/components/ui/icons";
import type { LifecycleSection } from "../_data/types";

// Label in the middle of the loop diagram — part of the diagram itself (no CMS field), so it stays in code.
const LOOP_CORE = ["Always-on", "engineering team"];

// Lifecycle loop. Eyebrow (CMS `title`), H2 (`extraTitle`), lede (`subtitle`), the five stage names / descriptions and the
// node icons come from the CMS `lifecycle` block (the H2, lede and icons are each omitted when empty). The loop is
// decorative-plus-interactive: hovering/focusing a node (or its row) lights both; an auto-step moves the highlight every
// 3s unless the pointer is inside, focus is inside, or reduced motion is on. Hidden below 768px; above the list from
// 768px (scaled), beside it at full size from 1280px.
const C = 260;
const R = 190;
const pos = (deg: number) => ({ x: C + R * Math.cos((deg * Math.PI) / 180), y: C + R * Math.sin((deg * Math.PI) / 180) });
const delay = (ms: number) => ({ ["--ms-d" as string]: `${ms}ms` });

export function ManagedServicesLifecycle({ section }: { section: LifecycleSection }) {
  const stages = section.stages.slice(0, 5);
  const maskId = useId();
  const [active, setActive] = useState(1);
  const [paused, setPaused] = useState(false);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  useEffect(() => {
    if (paused || reduce.current || stages.length < 2) return;
    const t = window.setInterval(() => setActive((a) => (a + 1) % stages.length), 3000);
    return () => window.clearInterval(t);
  }, [paused, stages.length]);

  if (stages.length < 5) return null;

  const pause = { onMouseEnter: () => setPaused(true), onMouseLeave: () => setPaused(false), onFocus: () => setPaused(true), onBlur: () => setPaused(false) };
  const title = section.heading;
  const lede = section.lede;

  return (
    <section className="tg-band px-(--container-padding) py-10 sm:py-12 lg:py-[120px]">
      <div className="flex flex-col gap-7 lg:gap-12 xl:flex-row xl:items-center xl:gap-20">
        <div className="flex min-w-0 flex-col gap-5 xl:flex-1">
          <HomeEyebrow>{section.eyebrow}</HomeEyebrow>
          {title && (
            <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2">
              {title}
            </h2>
          )}
          {lede && (
            <p data-tg="rise" style={tgDelay(160)} className="tg-body m-0 text-secondary">
              {lede}
            </p>
          )}

          {/* Loop sits above the list below 1280px (360px wide) and is hidden on small phones */}
          <div data-tg="fade" className="tg-ms-seq hidden justify-center py-2 min-[768px]:flex xl:hidden" {...pause}>
            <LoopDiagram stages={stages} active={active} setActive={setActive} maskId={`${maskId}-a`} />
          </div>

          <div role="list" className="flex flex-col pt-2" {...pause}>
            {stages.map((s, i) => (
              <button
                key={s.order}
                type="button"
                role="listitem"
                className="tg-ms-stage"
                data-on={active === i}
                aria-current={active === i ? "true" : undefined}
                data-tg="rise-sm"
                style={tgDelay(200 + i * 60)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <span className="tg-ms-stage-n">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex min-w-0 flex-1 flex-col gap-[2px]">
                  <span className="tg-ms-stage-t text-[20px] font-semibold leading-[26px] text-primary">{s.title}</span>
                  <span className="tg-body-s text-secondary">{s.description}</span>
                </span>
              </button>
            ))}
          </div>
          <p className="tg-caption m-0 inline-flex items-center gap-2 text-muted min-[768px]:hidden">
            <ArrowsClockwiseIcon width={16} height={16} />
            {`Every cycle feeds the next: ${stages[stages.length - 1].title} leads back to ${stages[0].title}.`}
          </p>
        </div>

        <div data-tg="fade" className="tg-ms-seq hidden shrink-0 xl:block" {...pause}>
          <LoopDiagram stages={stages} active={active} setActive={setActive} maskId={`${maskId}-b`} />
        </div>
      </div>
    </section>
  );
}

function LoopDiagram({
  stages,
  active,
  setActive,
  maskId,
}: {
  stages: LifecycleSection["stages"];
  active: number;
  setActive: (i: number) => void;
  maskId: string;
}) {
  const n = stages.length;
  const step = 360 / n;
  return (
    <div className="tg-ms-loop-wrap">
      <div className="tg-ms-loop">
        <span className="tg-ms-lglow" aria-hidden="true" />
        <svg className="tg-ms-ring-svg" viewBox="0 0 520 520" aria-hidden="true">
          <defs>
            <mask id={maskId}>
              <circle className="tg-ms-ring-mask" cx={C} cy={C} r={R} fill="none" stroke="white" strokeWidth="12" strokeDasharray="1194" strokeDashoffset="0" transform={`rotate(-90 ${C} ${C})`} />
            </mask>
          </defs>
          <circle cx={C} cy={C} r={R} fill="none" className="tg-ms-ring" strokeWidth="1.5" strokeDasharray="6 8" mask={`url(#${maskId})`} />
        </svg>

        {stages.map((_, i) => {
          const a = -90 + i * step + step / 2;
          const p = pos(a);
          return (
            <span key={`c-${i}`} className="tg-ms-chev tg-ms-s tg-ms-k-fade" aria-hidden="true" style={{ left: p.x, top: p.y, transform: `rotate(${a + 90}deg)`, ...delay(1500) }}>
              <ArrowRightIcon width={20} height={20} strokeWidth={1.8} />
            </span>
          );
        })}

        <div className="tg-ms-core tg-ms-s tg-ms-k-settle" style={delay(1700)}>
          <UsersThreeIcon width={32} height={32} fill="url(#tg-grad-deep-fill)" />
          <span>
            {LOOP_CORE[0]}
            <br />
            {LOOP_CORE[1]}
          </span>
        </div>

        {stages.map((s, i) => {
          const a = -90 + i * step;
          const p = pos(a);
          const src = s.icon?.url;
          const on = active === i;
          return (
            <button
              key={s.order}
              type="button"
              className="tg-ms-node-btn tg-ms-s tg-ms-k-pop"
              data-on={on}
              aria-pressed={on}
              aria-label={s.title}
              style={{ left: p.x - 48, top: p.y - 32, ...delay(400 + i * 180) }}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
            >
              <span className="tg-ms-dot">
                {/* Accent glyph at rest; ink on the gradient circle when active (same filters as .tg-am-svc-icon). */}
                {src && (
                  <Image
                  src={src}
                  alt=""
                  width={28}
                  height={28}
                  unoptimized
                  className={on ? "tg-am-svc-icon" : "tg-cms-icon tg-cms-icon-accent"}
                  style={{ width: 28, height: 28 }}
                />
                )}
              </span>
              <span className="tg-ms-nlbl">{s.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
