"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ServiceDetailSection } from "@/cms/types/discovery-sprints-types";

// Journey (v2; design: discovery-sprints/_light/Journey.tsx). Scroll-driven: from md (960) the section is pinned for ~1.6 screens and each step lights up in order
// as you scroll, with the track line filling to the active node (steps already passed stay lit). Below md the steps form a vertical list and each lights up as it
// crosses the viewport. Reduced motion: every step lit, no pinning. Heading, lede and steps are CMS. (The design switches its light-up logic at a literal 768, which
// leaves a dead zone 768–959 where only step one is lit; here the single md edge drives both, matching the layout switch.)
const END = 0.85; // progress at which the last step becomes active (short dwell at the end)
const pad = (n: number) => String(n).padStart(2, "0");
const REDUCE = "(prefers-reduced-motion: reduce)";
const subscribeReduce = (cb: () => void) => {
  const m = window.matchMedia(REDUCE);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

export function DiscoverySprintsJourney({ section }: { section: ServiceDetailSection }) {
  const steps = section.steps;
  const n = steps.length;
  const outer = useRef<HTMLElement>(null);
  const stepEls = useRef<(HTMLLIElement | null)[]>([]);
  const [progress, setProgress] = useState(0);
  const [mobileActive, setMobileActive] = useState(1);
  const reduce = useSyncExternalStore(subscribeReduce, () => window.matchMedia(REDUCE).matches, () => false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = outer.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const range = r.height - window.innerHeight;
      setProgress(range > 0 ? Math.min(1, Math.max(0, -r.top / range)) : 0);
      let count = 0;
      stepEls.current.forEach((s) => {
        if (s && s.getBoundingClientRect().top < window.innerHeight * 0.65) count += 1;
      });
      setMobileActive(Math.max(1, count));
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
  }, []);

  if (n === 0) return null;
  const desktopActive = (i: number) => i === 0 || (n > 1 && progress >= (i / (n - 1)) * END);
  const fill = Math.min(1, progress / END);

  return (
    <section id="journey" ref={outer} className={reduce ? "" : "md:h-[220vh]"}>
      <div
        className={`px-(--container-padding) py-[32px] md:flex md:flex-col md:justify-center lg:py-[72px] ${
          reduce ? "lg:py-[120px]" : "md:sticky md:top-(--nav-height) md:min-h-[calc(100vh-var(--nav-height))] md:py-12"
        }`}
      >
        <div className="flex max-w-[760px] flex-col gap-5">
          {section.serviceLabel && (
            <p data-tg="rise-sm" className="tg-eyebrow m-0">
              <span className="tg-grad-text">{section.serviceLabel}</span>
            </p>
          )}
          <h2 data-tg="rise" style={{ ["--tg-d" as string]: "80ms" }} className="m-0 text-h2-fluid leading-[1.17] font-bold tracking-[-0.02em] text-primary">
            {section.title}
          </h2>
          {section.subtitle && (
            <p data-tg="rise" style={{ ["--tg-d" as string]: "160ms" }} className="m-0 text-body-fluid leading-[1.55] text-secondary">
              {section.subtitle}
            </p>
          )}
        </div>

        <ol className="relative m-0 mt-9 grid list-none grid-cols-1 gap-7 p-0 md:mt-16 md:grid-cols-4 md:gap-6">
          <span aria-hidden="true" className="tg-jline hidden md:block" />
          <span aria-hidden="true" className="tg-jline tg-jfill hidden md:block" style={{ transform: `scaleX(${reduce ? 1 : fill})` }} />
          {steps.map((s, i) => {
            const active = reduce || desktopActive(i);
            const activeMobile = reduce || i < mobileActive;
            return (
              <li
                key={s.id}
                ref={(el) => {
                  stepEls.current[i] = el;
                }}
                className="tg-jstep relative grid grid-cols-[56px_minmax(0,1fr)] items-start gap-x-5 gap-y-2 md:flex md:flex-col md:gap-5"
                data-active={active}
                data-active-m={activeMobile}
                aria-current={active && (i === n - 1 || !desktopActive(i + 1)) ? "step" : undefined}
              >
                <span className="tg-jnode row-span-2 flex h-14 w-14 items-center justify-center rounded-full text-[18px] leading-6 font-semibold md:row-span-1">{pad(i + 1)}</span>
                <h3 className="tg-jtitle m-0 text-[clamp(18px,calc(0.7vw+14px),26px)] leading-[1.25] font-semibold tracking-[-0.02em]">{s.title}</h3>
                <p className="m-0 text-sm leading-6 text-secondary">{s.subtitle}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
