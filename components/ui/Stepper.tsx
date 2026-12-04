"use client";

import { useState, type KeyboardEvent } from "react";
import SectionHeader from "@/components/ui/SectionHeader";
import { ArrowForwardIcon } from "@/components/ui/icons";

export type StepItem = { tab: string; title: string; body?: string; bullets?: string[] };

const pad = (n: number) => String(n).padStart(2, "0");
const paras = (s: string) =>
  s
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

/**
 * Interactive stepper (v2; design: industries/_light/Stepper.tsx): tablist + detail panel from lg (1140), stacked cards below.
 * Used by the Industries pages (FinTech "Use case", Consumer Lending "Stage"). All copy is CMS; the `kicker` word,
 * "Next: …" and the progress dots are UI chrome. `id` is the in-page anchor.
 */
export default function Stepper({
  id,
  eyebrow,
  title,
  lede,
  items,
  kicker,
  label,
  alt,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  lede?: string;
  items: StepItem[];
  kicker: string;
  label: string;
  alt?: boolean;
}) {
  const last = items.length - 1;
  const [active, setActive] = useState(0);
  if (!items[active]) return null;

  const select = (i: number, focusIn?: HTMLElement) => {
    const n = Math.max(0, Math.min(last, i));
    setActive(n);
    focusIn?.querySelector<HTMLElement>(`[data-i="${n}"]`)?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    const list = e.currentTarget as HTMLElement;
    if (e.key === "Home") return (e.preventDefault(), select(0, list));
    if (e.key === "End") return (e.preventDefault(), select(last, list));
    const next = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (!next) return;
    e.preventDefault();
    select(active + next, list);
  };

  const body = (i: number, compact = false) => {
    const step = items[i];
    return (
      <div className={`${!compact && i === active ? "tg-panel-in " : ""}relative z-[1] flex flex-col gap-5`}>
        {!compact && (
          <p className="tg-eyebrow tg-grad-text m-0 w-fit">
            {kicker} {pad(i + 1)}
          </p>
        )}
        <h3 className="m-0 font-heading-calibri text-h3-fluid leading-[1.2] font-semibold tracking-[-0.5px] text-primary">{step.title}</h3>
        {step.body &&
          paras(step.body).map((p, n) => (
            <p key={n} className={`m-0 ${n === 0 ? "text-body-fluid leading-[1.55] text-primary" : "text-sm leading-6 text-secondary"}`}>
              {p}
            </p>
          ))}
        {step.bullets && step.bullets.length > 0 && (
          <ul className="m-0 flex list-none flex-wrap gap-[10px] p-0">
            {step.bullets.map((b, n) => (
              <li key={`${b}-${n}`} className="tg-pill tg-caption px-[14px] py-2">
                {b}
              </li>
            ))}
          </ul>
        )}
        {!compact && (
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="flex items-center gap-[6px]" role="group" aria-label={`${label} progress`}>
              {items.map((s, k) => (
                <button
                  key={`${s.tab}-${k}`}
                  type="button"
                  className="tg-seg"
                  data-on={k === active}
                  data-past={k < active}
                  aria-label={`${kicker} ${pad(k + 1)}: ${s.title}`}
                  aria-current={k === active}
                  onClick={() => select(k)}
                />
              ))}
            </div>
            <button type="button" className="tg-next inline-flex items-center gap-2 text-left text-sm leading-6" onClick={() => select(i < last ? i + 1 : 0)}>
              {i < last ? `Next: ${items[i + 1].tab}` : `Back to ${pad(1)}`}
              <ArrowForwardIcon width={16} height={16} fill="url(#tg-grad-deep)" />
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <section id={id} className={`${alt ? "tg-band " : ""}scroll-mt-24 px-(--container-padding) py-[32px] lg:py-[120px]`}>
      <SectionHeader eyebrow={eyebrow} title={title} lede={lede} />
      <div data-tg="fade" className="mt-8 lg:mt-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-14">
          <div className="tg-steps hidden lg:flex">
            <div role="tablist" aria-orientation="vertical" aria-label={label} className="flex flex-col" onKeyDown={onKey}>
              {items.map((step, i) => {
                const on = active === i;
                const isLast = i === last;
                return (
                  <button
                    key={`${step.tab}-${i}`}
                    data-i={i}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    tabIndex={on ? 0 : -1}
                    className="tg-step tg-rv"
                    data-last={isLast}
                    style={{ ["--tg-d" as string]: `${200 + i * 90}ms` }}
                    onClick={() => select(i)}
                  >
                    <span className="tg-rail" aria-hidden="true">
                      <span className="tg-rail-pad" />
                      <span className="tg-node">{pad(i + 1)}</span>
                      {!isLast && <span className="tg-conn" />}
                    </span>
                    <span className="tg-cardwrap">
                      <span className="tg-step-card">
                        <span className="tg-step-text">
                          <span className="tg-step-title">{step.tab}</span>
                        </span>
                        <ArrowForwardIcon className="tg-step-go" width={20} height={20} fill={on ? "var(--color-badge-text)" : "url(#tg-grad-deep)"} />
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="tg-settle-in hidden min-w-0 flex-1 lg:grid">
            {items.map((step, i) => (
              <div key={`${step.tab}-${i}`} className={`tg-panel col-start-1 row-start-1 p-8 lg:p-11 ${i === active ? "" : "invisible"}`} role="tabpanel" aria-hidden={i !== active}>
                {body(i)}
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4 lg:hidden">
            {items.map((step, i) => (
              <article key={`${step.tab}-${i}`} className="tg-panel flex flex-col gap-4 p-5 sm:p-8">
                <p className="tg-eyebrow tg-grad-text relative z-[1] m-0">
                  {kicker} {pad(i + 1)}
                </p>
                {body(i, true)}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
