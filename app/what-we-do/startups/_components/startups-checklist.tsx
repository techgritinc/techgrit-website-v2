"use client";

import { useEffect, useRef, useState } from "react";
import { HomeButton } from "@/components/ui/home-ui";
import { CheckIcon } from "@/components/ui/icons";
import { withSource } from "@/lib/routes";
import type { IntroSection } from "../_data/types";
import { CHECK_CTA_LABEL, CHECK_DEMO, CHECK_LEDE, CHECK_TITLE } from "../_data/fallbacks";
import { StartupsSectionHeader } from "./startups-section-header";

// Challenge checklist (design: startups/_light/Checklist.tsx). Eyebrow + the real challenges are CMS; the H2 and lede follow
// one guard (block `extraTitle` filled → CMS H2 + `subtitle`, else the design copy). The button label/link come from the
// planned `ctaLabel`/`ctaLink` fields (fallback: design label → the hero primary link) with `?source=startups`, and the
// ticked cards ride on it as `challenges=id,id`. The result-strip sentences are interaction microcopy and stay in code.
export function StartupsChecklist({ section, heroLink }: { section: IntroSection; heroLink: string }) {
  const [on, setOn] = useState<Set<string>>(new Set());
  const touched = useRef(false);
  const wrap = useRef<HTMLDivElement>(null);
  const chips = section.chips;

  // One-time demo: three cards tick themselves as the section enters. Any user interaction cancels it.
  useEffect(() => {
    const el = wrap.current;
    if (!el || chips.length < 6 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timers: number[] = [];
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        timers = CHECK_DEMO.map((idx, k) =>
          window.setTimeout(() => {
            if (touched.current || !chips[idx]) return;
            setOn((prev) => new Set(prev).add(chips[idx].id));
          }, 900 + k * 300),
        );
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [chips]);

  if (!chips.length) return null;

  const toggle = (id: string) => {
    touched.current = true;
    setOn((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const fromCms = section.title.length > 0;
  const title = fromCms ? section.title : CHECK_TITLE;
  const lede = fromCms && section.description ? section.description : CHECK_LEDE;
  const label = section.ctaLabel || CHECK_CTA_LABEL;
  const base = withSource(section.ctaLink || heroLink, "startups");
  const n = on.size;
  const href = n ? `${base}${base.includes("?") ? "&" : "?"}challenges=${encodeURIComponent([...on].join(","))}` : base;

  return (
    <section className="tg-rule-top px-(--container-padding) py-10 sm:py-12 lg:py-[112px]">
      <StartupsSectionHeader eyebrow={section.eyebrow} title={title} lede={lede} layout="split" />

      <div ref={wrap} data-tg="fade" className="tg-st-check-wrap mt-7 flex flex-col gap-6 lg:mt-14">
        <ul className="tg-st-check-grid">
          {chips.map((c, i) => (
            <li key={c.id}>
              <button
                type="button"
                role="checkbox"
                aria-checked={on.has(c.id)}
                onClick={() => toggle(c.id)}
                className="tg-st-check"
                style={{ "--i": i } as React.CSSProperties}
              >
                <span className="tg-st-box">
                  <CheckIcon width={16} height={16} />
                </span>
                <span>{c.label}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="tg-st-result tg-st-result-sticky">
          <p aria-live="polite" className="tg-body m-0 text-primary">
            {n
              ? `${n} selected — we’ll start the first conversation with ${n === 1 ? "that one" : "these"}.`
              : "Pick the ones that sound like you, or talk to us directly."}
          </p>
          <HomeButton arrow="phosphor" href={href} label={label} />
        </div>
      </div>
    </section>
  );
}
