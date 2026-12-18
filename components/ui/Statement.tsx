import type { ReactNode } from "react";

/**
 * Statement block (v2 "Principle" pattern): optional eyebrow, big statement with an optional gradient sweep on the highlight, lede, then an optional
 * emphasised line (`sweep`, gradient sweep on reveal) and extra body paragraphs (`more`) — Orbit AI Ecosystem.
 */
export function Statement({
  eyebrow,
  title,
  highlight,
  lede,
  sweep,
  more,
  ruled,
  tight,
  alt,
  children,
}: {
  eyebrow?: string;
  title: string;
  highlight?: string | null;
  lede?: string;
  /** Emphasised line under the lede (24px semibold, gradient sweep). */
  sweep?: string;
  /** Further body paragraphs under the emphasised line. */
  more?: string[];
  ruled?: boolean;
  /** How We Work (design: Discovery Sprints "why start"): 112px vertical rhythm from lg instead of 120px. */
  tight?: boolean;
  alt?: boolean;
  children?: ReactNode;
}) {
  const i = highlight ? title.indexOf(highlight) : -1;
  return (
    <section className={`${alt ? "tg-band " : ""}px-(--container-padding) py-[32px] ${tight ? "lg:py-[112px]" : "lg:py-[120px]"} ${ruled ? "border-t border-border-8" : ""}`}>
      <div className="mx-auto flex max-w-[1000px] flex-col items-center gap-5 text-center">
        {eyebrow && (
          <p data-tg="fade" className="tg-eyebrow tg-grad-text m-0">
            {eyebrow}
          </p>
        )}
        <h2 data-tg="rise" style={{ ["--tg-d" as string]: "100ms" }} className="m-0 text-statement leading-[1.0625] font-bold tracking-[-0.02em] text-primary">
          {i < 0 || !highlight ? (
            title
          ) : (
            <>
              {title.slice(0, i)}
              <span className="tg-sweep">{highlight}</span>
              {title.slice(i + highlight.length)}
            </>
          )}
        </h2>
        {lede && (
          <p data-tg="rise" style={{ ["--tg-d" as string]: "200ms" }} className="m-0 max-w-[760px] whitespace-pre-line text-body-l-fluid leading-[1.5] text-secondary">
            {lede}
          </p>
        )}
        {sweep && (
          <p data-tg="rise" style={{ ["--tg-d" as string]: "260ms" }} className="m-0 text-[24px] leading-[32px] font-semibold text-primary">
            <span className="tg-sweep">{sweep}</span>
          </p>
        )}
        {more?.map((p, i) => (
          <p key={i} data-tg="rise" style={{ ["--tg-d" as string]: `${320 + i * 60}ms` }} className="m-0 max-w-[760px] text-body-fluid leading-[1.55] text-secondary">
            {p}
          </p>
        ))}
      </div>
      {children}
    </section>
  );
}
