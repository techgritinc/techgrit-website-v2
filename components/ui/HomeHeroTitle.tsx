"use client";

import { Fragment, useLayoutEffect, useRef } from "react";

// Hero H1 with a line-by-line rise (design: app/_home-light/HeroTitle.tsx). The headline wraps by
// width, so words are spans grouped into lines by their rendered offsetTop; each word's delay is
// 100ms + 80ms per line. The text stays plain in the DOM (accessible).
// `hero` applies the What We Do hero line-height (1.0625 vs home's 1.06); `fluid` also uses the smaller page-hero size
// (--text-hero-fluid, design HeroTitle `fluid`, e.g. Platform Engineering / Managed Services); `breakBefore` starts a part on its own line.
type Part = { text: string; highlight?: boolean; breakBefore?: boolean };

// `sizeClass` swaps the headline size for a page-specific fluid token (e.g. "text-fluid-hero-spe"); use it instead of
// `fluid`, not together with it.
export default function HomeHeroTitle({
  parts,
  hero = false,
  fluid = false,
  sizeClass = "",
}: {
  parts: Part[];
  hero?: boolean;
  fluid?: boolean;
  sizeClass?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const h = ref.current;
    if (!h) return;
    const apply = () => {
      const words = Array.from(h.querySelectorAll<HTMLElement>("[data-w]"));
      const tops: number[] = [];
      words.forEach((w) => {
        const top = w.offsetTop;
        let line = tops.findIndex((t) => Math.abs(t - top) < 6);
        if (line === -1) {
          tops.push(top);
          line = tops.length - 1;
        }
        w.style.setProperty("--tg-d", `${100 + line * 80}ms`);
      });
    };
    apply();
    document.fonts?.ready.then(apply);
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, []);

  const base = fluid ? "tg-display text-hero-fluid leading-[1.0625]" : hero ? "tg-display leading-[1.0625]" : "tg-display";

  return (
    <h1 ref={ref} className={`${base} ${sizeClass}`.trim()}>
      {parts.map((part, pi) => (
        <Fragment key={pi}>
          {part.breakBefore && <br />}
          {part.text
            .split(/(\s+)/)
            .filter((chunk) => chunk.length > 0)
            .map((chunk, wi) =>
              /^\s+$/.test(chunk) ? (
                chunk
              ) : (
                <span
                  key={`${pi}-${wi}`}
                  data-w=""
                  data-tg="rise-sm"
                  data-load=""
                  className={`inline-block ${part.highlight ? "tg-grad-text" : ""}`}
                >
                  {chunk}
                </span>
              ),
            )}
        </Fragment>
      ))}
    </h1>
  );
}
