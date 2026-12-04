"use client";

import { Fragment, useLayoutEffect, useRef } from "react";

// Hero H1 with a line-by-line rise (design: app/_home-light/HeroTitle.tsx). The headline wraps by
// width, so words are spans grouped into lines by their rendered offsetTop; each word's delay is
// 100ms + 80ms per line. The text stays plain in the DOM (accessible).
type Part = { text: string; highlight?: boolean };

export default function HeroTitle({ parts }: { parts: Part[] }) {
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
    <h1 ref={ref} className="tg-display">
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
