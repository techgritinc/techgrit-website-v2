"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { HomeEyebrow, tgDelay } from "@/components/ui/home-ui";
import { SparkleIcon } from "@/components/ui/icons";
import type { LifecycleSection } from "../_data/types";

// Lifecycle timeline. Scroll-driven: from 960px the section is pinned (sticky) for ~1.3 screens and each step
// lights up, in order, as you scroll through it; the track line fills to the active node and steps already
// passed stay active. On phones (vertical list) each step activates as it crosses the viewport. Reduced
// motion: all steps shown active, no pinning. The "AI-assisted" tag is derived from the step text.
const usesAi = (text: string) => /\bAI\b/.test(text);
const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";
const subscribeReduce = (onChange: () => void) => {
  const mq = window.matchMedia(REDUCE_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const END = 0.85; // progress at which the last step becomes active (leaves a short dwell at the end)

export function AiModernizationLifecycle({ section }: { section: LifecycleSection }) {
  const n = section.stages.length;
  const outer = useRef<HTMLElement>(null);
  const stepEls = useRef<(HTMLDivElement | null)[]>([]);
  const [progress, setProgress] = useState(0); // 0..1 across the pinned scroll range
  const [mobileActive, setMobileActive] = useState(1);
  const reduce = useSyncExternalStore(subscribeReduce, () => window.matchMedia(REDUCE_QUERY).matches, () => false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const el = outer.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const range = r.height - window.innerHeight;
      setProgress(range > 0 ? Math.min(1, Math.max(0, -r.top / range)) : 0);
      // phone layout: a step is active once its node passes 65% of the viewport height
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

  const desktopActive = (i: number) => i === 0 || progress >= (i / (n - 1)) * END;
  const fill = Math.min(1, progress / END);

  return (
    <section
      ref={outer}
      className={`border-y border-border-8 bg-section-alt ${reduce ? "" : "md:h-[230vh]"}`}
    >
      <div
        className={`px-(--container-padding) py-8 md:flex md:flex-col md:justify-center lg:py-[72px] ${
          reduce ? "lg:py-[120px]" : "md:sticky md:top-[74px] md:min-h-[calc(100vh-74px)] md:py-12"
        }`}
      >
        <div className="mx-auto flex max-w-[800px] flex-col items-center gap-5 text-center">
          <HomeEyebrow>{section.eyebrow}</HomeEyebrow>
          <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2">
            {section.title}
          </h2>
        </div>

        <div className="relative mt-[72px] grid grid-cols-1 gap-7 md:grid-cols-5 md:gap-6">
          <span aria-hidden="true" className="absolute left-[10%] right-[10%] top-[31px] hidden h-[2px] bg-border-faint md:block" />
          <span
            aria-hidden="true"
            className="tg-am-track-fill absolute left-[10%] right-[10%] top-[31px] hidden h-[2px] bg-brand-90 md:block"
            style={{ transform: `scaleX(${reduce ? 1 : fill})` }}
          />
          {section.stages.map((stage, i) => {
            const active = reduce || desktopActive(i);
            const activeMobile = reduce || i < mobileActive;
            return (
              <div
                key={stage.order}
                ref={(el) => {
                  stepEls.current[i] = el;
                }}
                className="tg-am-step relative flex flex-col items-center gap-5 text-center"
                data-active={active}
                data-active-m={activeMobile}
                aria-current={active && (i === n - 1 || !desktopActive(i + 1)) ? "step" : undefined}
              >
                <span className="tg-am-step-node flex h-16 w-16 items-center justify-center rounded-full text-20 font-semibold">
                  {String(stage.order).padStart(2, "0")}
                </span>
                <h3 className="tg-am-step-title tg-h4">{stage.title}</h3>
                <p className="tg-body-s text-secondary">{stage.description}</p>
                {usesAi(stage.description) && (
                  <span className="inline-flex items-center gap-[6px] rounded-full bg-overlay-orange-10 py-[6px] pl-[10px] pr-3">
                    <SparkleIcon width={16} height={16} fill="url(#tg-grad-deep-fill)" />
                    <span className="tg-mono-label tg-grad-text">AI-assisted</span>
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
