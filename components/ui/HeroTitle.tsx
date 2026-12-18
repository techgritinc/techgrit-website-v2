"use client";

import { Fragment, useLayoutEffect, useRef } from "react";

// H1 with "line-by-line rise, 80ms per line (100ms)". The headline wraps by width, so the words
// are split into spans and grouped into lines by their rendered offsetTop; each word gets a delay
// of 100ms + 80ms * lineIndex. Content is plain text in the DOM (accessible).
// Design: app/_home-light/HeroTitle.tsx (fluid variant).
export type HeroTitlePart = { text: string; highlight?: boolean };

export default function HeroTitle({ parts }: { parts: HeroTitlePart[] }) {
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

  return (
    <h1 ref={ref} className="m-0 text-hero-fluid leading-[1.0625] font-bold tracking-[-0.02em] text-primary">
      {parts.map((part, pi) => (
        <Fragment key={pi}>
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
