import type { ReactNode } from "react";

// v2 two-column section header (design: what-we-do/ai-modernization/_light/parts.tsx):
// title left, lede right, bottom-aligned from lg. `wide` gives the title column more room.
export default function SectionHeader({
  eyebrow,
  title,
  lede,
  id,
  wide = false,
  stacked = false,
  centered = false,
  extra,
}: {
  eyebrow?: string;
  title: ReactNode;
  lede?: string;
  id?: string;
  wide?: boolean;
  /** Keep the mobile/tablet layout at every width: the lede stays directly under the title instead of beside it from lg. */
  stacked?: boolean;
  /** Centre the eyebrow, title and lede (use with `stacked`). */
  centered?: boolean;
  /** Optional node rendered under the lede (e.g. a text link). */
  extra?: ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-4 ${stacked ? "" : "lg:flex-row lg:items-end lg:gap-20"} ${centered ? "items-center text-center" : ""}`}>
      <div className={`flex min-w-0 flex-col gap-3 lg:gap-5 ${wide ? "lg:flex-[1.5]" : "flex-1"} ${centered ? "items-center" : ""}`}>
        {eyebrow && (
          <p data-tg="rise-sm" className="tg-eyebrow tg-grad-text m-0">
            {eyebrow}
          </p>
        )}
        {title && (
          <h2
            id={id}
            data-tg="rise"
            style={{ ["--tg-d" as string]: "80ms" }}
            className="m-0 text-h2-fluid leading-[1.17] font-bold tracking-[-0.02em] text-primary"
          >
            {title}
          </h2>
        )}
      </div>
      {lede && (
        <div className={`flex min-w-0 flex-1 flex-col gap-4 lg:gap-6 ${stacked ? "max-w-[880px]" : ""} ${centered ? "items-center" : ""}`}>
          <p
            data-tg="rise"
            style={{ ["--tg-d" as string]: "160ms" }}
            className="m-0 whitespace-pre-line text-body-fluid leading-[1.55] text-secondary"
          >
            {lede}
          </p>
          {extra && (
            <div data-tg="rise" style={{ ["--tg-d" as string]: "240ms" }}>
              {extra}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
