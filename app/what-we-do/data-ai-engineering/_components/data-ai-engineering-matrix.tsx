"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { ArrowForwardIcon, CircleCheckIcon, MinusIcon } from "@/components/ui/icons";
import { tgDelay } from "@/components/ui/home-ui";
import type { OutcomeSection, SectionImage } from "../_data/types";

// Why TechGrit — centred coverage matrix (design: data-ai-engineering/_light/Matrix.tsx). Everything comes from the CMS
// block ("Why Choose TechGrit ?" with the stray space before "?" removed, and its first paragraph; the gradient
// phrase is highlightTitle), the lede from extraTitle, the link from ctaLabel/ctaLink. The capability columns (label,
// tooltip, icon) come from the block's `PD-whyTechGrit` approachSteps; the row labels + corner label come from
// comparisonRows / tableLabel. Each part is omitted when its field is empty (no columns → no table or score cards); the
// rule "model-only covers the first column only" is fixed diagram structure.
// ≥960 is a table (columns highlight + show a tooltip on hover/focus); below, two score cards.
type Column = { title: string; tip: string; icon: SectionImage | null };
type Row = { kicker: string; label: string };

// The icon slot is always laid out at its design size (empty until the CMS supplies the icon).
function ColIcon({ icon, size }: { icon: SectionImage | null; size: number }) {
  return (
    <span className="flex shrink-0" style={{ width: size, height: size }}>
      {icon && <Image src={icon.url} alt="" width={size} height={size} unoptimized className="tg-cms-icon tg-cms-icon-accent" style={{ width: size, height: size }} />}
    </span>
  );
}

export function DataAiEngineeringMatrix({ section }: { section: OutcomeSection }) {
  const [hot, setHot] = useState<number | null>(null);
  const cols: Column[] = section.columns ?? [];
  const lede = section.lede;
  const link = section.ctaLabel && section.ctaLink ? { label: section.ctaLabel, href: section.ctaLink } : null;
  const paras = section.description
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const statement = paras[0] ?? section.heading;
  const highlight = (section.highlight ?? "").trim().replace(/[.\s]+$/, "").toLowerCase();
  const i = highlight ? statement.toLowerCase().indexOf(highlight) : -1;
  const tableLabel = section.tableLabel;
  const modelRow: Row | undefined = section.rows?.[0];
  const tgRow: Row | undefined = section.rows?.[1];
  const eyebrow = section.heading.replace(/\s+([?!:])/g, "$1").trim();
  const on = (c: number) => ({ onMouseEnter: () => setHot(c), onMouseLeave: () => setHot(null) });
  const lastCol = cols.length - 1;
  // Edge columns pin the tooltip to the table edge so it never clips.
  const tipStyle = (c: number): CSSProperties | undefined =>
    c === 0 ? { left: 8, transform: "none" } : c >= lastCol - 1 ? { left: "auto", right: 8, transform: "none" } : undefined;
  const tableCols = { gridTemplateColumns: `260px repeat(${cols.length}, minmax(110px, 1fr))` };

  return (
    <section className="px-(--container-padding) py-[32px] lg:py-[120px]">
      <div className="mx-auto flex max-w-[960px] flex-col items-center gap-5 text-center">
        <p data-tg="fade" className="tg-eyebrow inline-flex items-center gap-3">
          <span className="tg-grad-text">{eyebrow}</span>
        </p>
        <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2 text-center">
          {i === -1 ? (
            statement
          ) : (
            <>
              {statement.slice(0, i)}
              <span className="tg-grad-text">{statement.slice(i, i + highlight.length)}</span>
              {statement.slice(i + highlight.length)}
            </>
          )}
        </h2>
        {lede && (
          <p data-tg="rise" style={tgDelay(160)} className="tg-body-l max-w-[720px] text-secondary">
            {lede}
          </p>
        )}
      </div>

      {(cols.length > 0 || link) && (
        <div data-tg="fade" className="tg-dai-matrix-wrap mt-8 flex flex-col items-center gap-7 md:mt-12 md:gap-10">
          {cols.length > 0 && (
            <>
              {/* ≥960 · table */}
              <div className="tg-dai-matrix hidden w-full md:block">
                <div className="tg-dai-mscroll">
                  <div className="tg-dai-mgrid" style={tableCols} role="table" aria-label="What it takes to ship production AI: model-only approach versus TechGrit">
                    <div role="columnheader" className="tg-dai-mh tg-dai-mlab flex items-center py-5 pl-7">
                      {tableLabel && <span className="tg-eyebrow text-muted">{tableLabel}</span>}
                    </div>
                    {cols.map((col, c) => (
                      <div
                        key={col.title}
                        role="columnheader"
                        tabIndex={0}
                        aria-label={col.tip ? `${col.title}. ${col.tip}` : col.title}
                        className="tg-dai-mh tg-dai-mcell tg-dai-mhdr"
                        data-hot={hot === c}
                        style={{ "--i": c } as CSSProperties}
                        {...on(c)}
                        onFocus={() => setHot(c)}
                        onBlur={() => setHot(null)}
                      >
                        <ColIcon icon={col.icon} size={24} />
                        <span className="tg-caption text-primary">{col.title}</span>
                        {hot === c && col.tip && (
                          <span role="tooltip" className="tg-dai-tip" style={tipStyle(c)}>
                            {col.tip}
                          </span>
                        )}
                      </div>
                    ))}

                    {modelRow && (
                      <>
                        <div role="rowheader" className="tg-dai-mlab flex flex-col gap-1 py-[26px] pl-7 pr-4">
                          <span className="tg-eyebrow text-muted">{modelRow.kicker}</span>
                          <span className="text-24 font-semibold text-secondary">{modelRow.label}</span>
                        </div>
                        {cols.map((col, c) => (
                          <div key={col.title} role="cell" className="tg-dai-mcell" data-hot={hot === c} {...on(c)}>
                            {c === 0 ? (
                              <span className="tg-dai-m1 flex text-secondary">
                                <CircleCheckIcon width={24} height={24} aria-label="Covered" />
                              </span>
                            ) : (
                              <span className="tg-dai-dash flex text-border-25">
                                <MinusIcon width={20} height={20} aria-label="Not covered" />
                              </span>
                            )}
                          </div>
                        ))}
                      </>
                    )}

                    {tgRow && (
                      <>
                        <div role="rowheader" className="tg-dai-mlab tg-dai-tg flex flex-col gap-1 py-[26px] pl-7 pr-4" data-last="">
                          <span className="tg-eyebrow tg-grad-text w-fit">{tgRow.kicker}</span>
                          <span className="text-24 font-semibold text-primary">{tgRow.label}</span>
                        </div>
                        {cols.map((col, c) => (
                          <div key={col.title} role="cell" className="tg-dai-mcell tg-dai-tg" data-hot={hot === c} data-last="" {...on(c)}>
                            <span className="tg-dai-covered" style={{ "--i": c } as CSSProperties}>
                              <CircleCheckIcon width={20} height={20} aria-label="Covered" />
                            </span>
                          </div>
                        ))}
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* <960 · two stacked score cards (one per row the CMS supplies) */}
              <div className="flex w-full flex-col gap-4 md:hidden">
                {[
                  modelRow && { name: modelRow.label, kicker: modelRow.kicker, score: `1/${cols.length}`, all: false },
                  tgRow && { name: tgRow.label, kicker: tgRow.kicker, score: `${cols.length}/${cols.length}`, all: true },
                ]
                  .filter((card): card is { name: string; kicker: string; score: string; all: boolean } => Boolean(card))
                  .map((card) => (
                    <div key={card.name} className={`tg-dai-mcard ${card.all ? "tg-dai-mcard-tg" : ""}`}>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex flex-col gap-1">
                          <span className={`tg-eyebrow ${card.all ? "tg-grad-text w-fit" : "text-muted"}`}>{card.kicker}</span>
                          <span className={`text-24 font-semibold ${card.all ? "text-primary" : "text-secondary"}`}>{card.name}</span>
                        </div>
                        <span className={`text-fluid-score font-semibold ${card.all ? "tg-grad-text" : "text-secondary"}`}>{card.score}</span>
                      </div>
                      <ul className="m-0 mt-5 flex list-none flex-col gap-3 p-0">
                        {cols.map((col, c) => {
                          const covered = card.all || c === 0;
                          return (
                            <li key={col.title} className="flex items-center gap-3 text-[16px] leading-6" style={{ opacity: covered ? 1 : 0.55 }}>
                              <ColIcon icon={col.icon} size={20} />
                              <span className="min-w-0 flex-1 text-primary">{col.title}</span>
                              {covered ? (
                                <CircleCheckIcon width={20} height={20} fill="url(#tg-grad-deep-fill)" aria-label="Covered" />
                              ) : (
                                <MinusIcon width={20} height={20} className="text-border-25" aria-label="Not covered" />
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  ))}
              </div>
            </>
          )}

          {link && (
            <a href={link.href} className="tg-dai-mlink tg-grad-link inline-flex items-center gap-2 text-center text-[18px] font-semibold leading-6">
              <span className="tg-grad-text">{link.label}</span>
              <ArrowForwardIcon fill="url(#tg-grad-deep-fill)" />
            </a>
          )}
        </div>
      )}
    </section>
  );
}
