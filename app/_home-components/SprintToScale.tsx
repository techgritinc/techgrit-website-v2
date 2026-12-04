"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import type { FrameworkPhasesData } from "@/cms/api/home/framework-phases";

// S4 · Sprint-to-Scale (design: app/_home-light/SprintToScale.tsx). All content from the CMS framework
// phases. Scroll-driven stack: the left column (heading + week rows) stays pinned while the phase cards
// stack over each other; the matching week row turns active. After the last card the section scrolls
// away. Below lg it is one column (heading, progress pips, card stack) with the same mechanics.
function parseWeeks(label: string, fallback: number): [number, number] {
  const m = label.match(/(\d+)(?:\s*(?:[–—-]|to|through)\s*(\d+))?/i);
  if (!m) return [fallback, fallback];
  const a = Number(m[1]);
  return [a, m[2] ? Number(m[2]) : a];
}

const STEP_VH = 70; // scroll distance (vh) between two cards
const STICKY_TOP = 132; // px: header bar (75) + announcement strip (46) + breathing room
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

export default function SprintToScale({ data }: { data: FrameworkPhasesData }) {
  const { phases } = data;
  const trackRef = useRef<HTMLDivElement>(null);
  const [t, setT] = useState(0); // 0 .. phases.length - 1 (float scroll progress)

  const weekTags = useMemo(() => {
    const spans = phases.map((p, i) => parseWeeks(p.week, i + 1));
    // A week with no phase of its own belongs to the phase before it.
    for (let k = 0; k < spans.length - 1; k++) if (spans[k + 1][0] > spans[k][1] + 1) spans[k][1] = spans[k + 1][0] - 1;
    return spans.map(([a, b]) => (a === b ? `W${a}` : `W${a}–${b}`));
  }, [phases]);

  const count = phases.length;
  useEffect(() => {
    if (count < 2) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = trackRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const range = ((count - 1) * (window.innerHeight * STEP_VH)) / 100;
      // Progress starts when the sticky block reaches its pinned position (minus the track's top padding).
      const scrolled = STICKY_TOP - rect.top - parseFloat(getComputedStyle(el).paddingTop);
      setT(clamp(scrolled / range, 0, 1) * (count - 1));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [count]);

  if (!count) return null;
  // The CMS title may already contain the highlight ("…Framework." + "Sprint-to-Scale") — don't repeat it.
  const hl = data.highlightTitle?.trim() ?? "";
  const title = hl && data.title.includes(hl) ? data.title : `${data.title} ${hl}`.trim();
  const active = Math.min(count - 1, Math.floor(t + 0.5));

  return (
    <section id="methodology" className="border-y border-border-subtle bg-section-alt px-(--container-padding)">
      <div ref={trackRef} className="pb-12 pt-14 lg:pb-24 lg:pt-24" style={{ height: `calc(${(count - 1) * STEP_VH}vh + 100vh + 96px)` }}>
        <div
          className="sticky flex flex-col gap-5 sm:gap-6 lg:h-[calc(100vh-156px)] lg:min-h-[640px] lg:flex-row lg:items-center lg:gap-8"
          style={{ top: STICKY_TOP }}
        >
          <div className="flex min-w-0 flex-col gap-4 lg:basis-2/5 lg:gap-10">
            <div className="flex flex-col gap-3 sm:gap-5">
              {data.eyebrow && <p className="tg-eyebrow tg-grad-text">{data.eyebrow}</p>}
              <h2 className="tg-h2">{title}</h2>
            </div>
            <div aria-hidden="true" className="flex items-center gap-2 lg:hidden">
              {phases.map((p, i) => (
                <span
                  key={`pip-${i}`}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    i === active ? "w-8 bg-orange" : i < active ? "w-3 bg-border-orange-medium" : "w-3 bg-border-18"
                  }`}
                />
              ))}
            </div>
            <ol className="hidden flex-col gap-1 lg:flex">
              {phases.map((p, i) => {
                const isActive = active === i;
                return (
                  <li
                    key={`${p.title}-${i}`}
                    aria-current={isActive ? "step" : undefined}
                    className={`flex items-center gap-4 rounded-[20px] border px-5 py-4 transition-colors duration-300 ${
                      isActive ? "border-overlay-orange-35 bg-glass-hairline" : "border-transparent"
                    }`}
                  >
                    <span className={`min-w-[52px] text-xs font-medium leading-5 tracking-[0.5px] ${isActive ? "tg-grad-text" : "text-muted"}`}>
                      {weekTags[i]}
                    </span>
                    <span className={`text-sm font-medium leading-6 transition-colors duration-300 ${isActive ? "text-primary" : "text-secondary"}`}>
                      {p.title}
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Card stack: cards slide up over the previous one; earlier cards recede (smaller, nudged up, blurred). */}
          <div className="grid min-w-0 overflow-hidden pt-9 lg:relative lg:block lg:h-[580px] lg:basis-3/5 lg:pt-0">
            {phases.map((p, i) => {
              const enter = i === 0 ? 1 : clamp(t - (i - 1), 0, 1);
              const depth = clamp(t - i, 0, 3);
              const y = (1 - enter) * 115; // % of own height
              return (
                <div
                  key={`${p.title}-${i}`}
                  aria-hidden={i !== active}
                  className="tg-phase-card relative origin-top overflow-hidden rounded-[24px] border border-overlay-orange-35 bg-raised p-5 will-change-transform [grid-area:1/1] sm:p-7 lg:absolute lg:inset-x-0 lg:bottom-0 lg:top-[56px] lg:rounded-28 lg:p-8"
                  style={{
                    zIndex: i + 1,
                    transform: `translate3d(0, calc(${y}% - ${depth * 12}px), 0) scale(${1 - depth * 0.04})`,
                    filter: depth > 0 ? `blur(${Math.min(depth * 3, 8).toFixed(2)}px) brightness(${1 - depth * 0.03})` : undefined,
                  }}
                >
                  <div className="flex flex-col gap-6 md:gap-8">
                    <div className="flex min-w-0 flex-col gap-[14px]">
                      <p className="tg-eyebrow tg-grad-text">
                        Phase {i + 1} of {count}
                        {p.week ? ` · ${p.week}` : ""}
                      </p>
                      <h3 className="tg-h3">{p.title}</h3>
                      {p.description && <p className="tg-body text-secondary">{p.description}</p>}
                    </div>
                    {p.deliverables.length > 0 && (
                      <div className="flex w-full flex-col">
                        <p className="tg-eyebrow text-muted">You get</p>
                        {p.deliverables.map((d) => (
                          <div key={d} className="flex items-start gap-3 border-b border-border py-3 last:border-b-0 lg:items-center lg:py-[14px]">
                            {/* Row icon = the phase's CMS icon (Phases -> Icon), tinted to the design's accent. */}
                            {p.icon && <Image className="tg-cms-icon tg-cms-icon-accent shrink-0" src={p.icon.url} alt="" width={24} height={24} />}
                            <span className="tg-body text-primary">{d}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
