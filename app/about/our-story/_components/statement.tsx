import type { ReactNode } from "react";

/** Statement block (v2 "Principle" pattern): eyebrow, big statement with an optional gradient sweep on the highlight, lede. */
export function Statement({
  eyebrow,
  title,
  highlight,
  lede,
  ruled,
  alt,
  children,
}: {
  eyebrow: string;
  title: string;
  highlight?: string | null;
  lede?: string;
  ruled?: boolean;
  alt?: boolean;
  children?: ReactNode;
}) {
  const i = highlight ? title.indexOf(highlight) : -1;
  return (
    <section className={`${alt ? "tg-band " : ""}px-(--container-padding) py-[32px] lg:py-[120px] ${ruled ? "border-t border-border-8" : ""}`}>
      <div className="mx-auto flex max-w-[1000px] flex-col items-center gap-5 text-center">
        <p data-tg="fade" className="tg-eyebrow tg-grad-text m-0">
          {eyebrow}
        </p>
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
      </div>
      {children}
    </section>
  );
}
