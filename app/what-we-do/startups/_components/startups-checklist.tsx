"use client";

import { useEffect, useRef, useState } from "react";
import { HomeButton } from "@/components/ui/home-ui";
import { CheckIcon } from "@/components/ui/icons";
import { withSource } from "@/lib/routes";
import type { IntroSection } from "../_data/types";
import { StartupsSectionHeader } from "./startups-section-header";

// Interaction demo, not content: indices (by chip position, as in the design) that tick themselves once as the section
// enters; any user click cancels it.
const CHECK_DEMO = [0, 1, 5];

// Challenge checklist (design: startups/_light/Checklist.tsx). Eyebrow, H2 (block `extraTitle`), lede (`subtitle`) and the
// real challenges are all CMS, each omitted when empty. The button label comes from the block's `ctaLabel` (the button is
// omitted without one) and links to `ctaLink`, else the hero primary link, with `?source=startups`; the ticked cards ride on
// it as `challenges=id,id`. The result-strip sentences are interaction microcopy and stay in code.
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

  const title = section.title;
  const lede = section.description;
  const label = section.ctaLabel;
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
          {label && <HomeButton arrow="phosphor" href={href} label={label} />}
        </div>
      </div>
    </section>
  );
}
