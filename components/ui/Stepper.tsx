"use client";

import { useEffect, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import { ArrowForwardIcon, ArrowUpRightIcon, ArrowsClockwiseIcon } from "@/components/ui/icons";

export type StepItem = {
  tab: string;
  title: string;
  body?: string;
  bullets?: string[];
  /** Small caps line above the tab title (How We Work: "Best for …", "Area 01"). */
  kicker?: string;
  /** CMS icon shown in the tab card and the stacked card header. Nothing renders when absent. */
  icon?: { url: string; alt: string } | null;
  /** Text after "<kicker> 01 · " in the panel eyebrow. */
  eyebrowSuffix?: string;
  /** Small label above the bullet pills ("What's included"). */
  bulletsLabel?: string;
  /** Highlighted block under the pills (Engagement Models "Structure"). */
  outcome?: { label: string; text: string };
  /** First paragraph in the secondary text colour (Discovery Sprints areas) instead of primary. */
  softLead?: boolean;
  /** Every paragraph at body size in the secondary colour (Orbit AI layers) instead of body + small. */
  uniformBody?: boolean;
};

const pad = (n: number) => String(n).padStart(2, "0");
const paras = (s: string) =>
  s
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

/**
 * Interactive stepper (v2; design: industries/_light/Stepper.tsx, how-we-work/<page>/_light Models + Cover): tablist + detail panel from lg (1140), stacked cards below.
 * Used by the Industries pages (FinTech "Use case", Consumer Lending "Stage") and the How We Work pages (models, coverage areas). All copy is CMS; the `kicker` word,
 * "Next …" and the progress dots are UI chrome. `id` is the in-page anchor. `deepLink="model"` makes `#model-N` links (hash or in-page click) select that step,
 * and scroll to its stacked card below lg. `nextWord` ("model", "area") words the next action; default keeps "Next: <tab>".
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
  deepLink,
  nextWord,
  plainFoot,
  loopNote,
  tallPanel,
  upRightRest,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  lede?: string;
  items: StepItem[];
  kicker: string;
  label: string;
  alt?: boolean;
  deepLink?: string;
  nextWord?: string;
  /** How We Work footer row (design: Models/Cover): no top padding and no wrapping, unlike the Industries stepper. */
  plainFoot?: boolean;
  /** Dashed note under the tab list (desktop) and under the stacked cards (mobile) — Orbit AI "one integrated path". Optional. */
  loopNote?: string;
  /** Detail panel keeps a 604px minimum height from lg so it does not jump between steps (Orbit AI layers). */
  tallPanel?: boolean;
  /** How We Work (design: Models/Cover/Layers): unselected tab cards show an up-right arrow, the selected one a right arrow. Industries keeps right throughout. */
  upRightRest?: boolean;
}) {
  const last = items.length - 1;
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!deepLink) return;
    const re = new RegExp(`^#${deepLink}-(\\d+)$`);
    const go = (hash: string = window.location.hash) => {
      const m = re.exec(hash);
      if (!m) return;
      const n = Math.max(0, Math.min(last, Number(m[1]) - 1));
      setActive(n);
      if (!window.matchMedia("(min-width: 1140px)").matches) document.getElementById(`${deepLink}-m${n + 1}`)?.scrollIntoView({ block: "start" });
    };
    // next/link updates the hash with pushState (no hashchange), so also react to clicks on in-page links.
    const onClick = (e: MouseEvent) => {
      const href = (e.target as HTMLElement | null)?.closest(`a[href^="#${deepLink}-"]`)?.getAttribute("href");
      if (href) go(href);
    };
    go();
    const onHash = () => go();
    window.addEventListener("hashchange", onHash);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", onHash);
      document.removeEventListener("click", onClick);
    };
  }, [deepLink, last]);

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

  const eyebrowText = (step: StepItem, i: number) => `${kicker} ${pad(i + 1)}${step.eyebrowSuffix ? ` · ${step.eyebrowSuffix}` : ""}`;
  const icon = (step: StepItem) =>
    step.icon ? (
      <span className="tg-chipico">
        <Image src={step.icon.url} alt={step.icon.alt} width={24} height={24} className="tg-cms-icon tg-cms-icon-accent h-6 w-6 object-contain" unoptimized />
      </span>
    ) : null;

  const body = (i: number, compact = false) => {
    const step = items[i];
    return (
      <div className={`${!compact && i === active ? "tg-panel-in " : ""}relative z-[1] flex flex-col gap-5`}>
        {!compact && <p className="tg-eyebrow tg-grad-text m-0 w-fit">{eyebrowText(step, i)}</p>}
        <h3 className="m-0 font-heading-calibri text-h3-fluid leading-[1.2] font-semibold tracking-[-0.5px] text-primary">{step.title}</h3>
        {step.body &&
          paras(step.body).map((p, n) => (
            <p key={n} className={`m-0 ${n === 0 || step.uniformBody ? `text-body-fluid leading-[1.55] ${step.softLead || step.uniformBody ? "text-secondary" : "text-primary"}` : "text-sm leading-6 text-secondary"}`}>
              {p}
            </p>
          ))}
        {step.bullets && step.bullets.length > 0 && (
          <>
            {step.bulletsLabel && <p className="tg-eyebrow m-0 text-muted">{step.bulletsLabel}</p>}
            <ul className="m-0 flex list-none flex-wrap gap-[10px] p-0">
              {step.bullets.map((b, n) => (
                <li key={`${b}-${n}`} className="tg-pill tg-caption px-[14px] py-2">
                  {b}
                </li>
              ))}
            </ul>
          </>
        )}
        {step.outcome && (
          <div className="tg-outcome flex flex-col gap-2 p-5">
            <p className="tg-eyebrow tg-grad-text m-0 w-fit">{step.outcome.label}</p>
            <p className="m-0 text-[20px] leading-[26px] font-semibold text-primary">{step.outcome.text}</p>
          </div>
        )}
        {!compact && (
          <div className={`flex items-center justify-between gap-4${plainFoot ? "" : " flex-wrap pt-2"}`}>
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
              {i < last ? (nextWord ? `Next ${nextWord}: ${items[i + 1].tab}` : `Next: ${items[i + 1].tab}`) : nextWord ? `Back to ${nextWord} ${pad(1)}` : `Back to ${pad(1)}`}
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
                const rich = Boolean(step.kicker || step.icon);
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
                    data-rich={rich || undefined}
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
                        {icon(step)}
                        <span className="tg-step-text">
                          {step.kicker && <span className="tg-step-kick">{step.kicker}</span>}
                          <span className="tg-step-title">{step.tab}</span>
                        </span>
                        {upRightRest && !on ? (
                          <ArrowUpRightIcon className="tg-step-go" width={20} height={20} fill="url(#tg-grad-deep)" />
                        ) : (
                          <ArrowForwardIcon className="tg-step-go" width={20} height={20} fill={on ? "var(--color-badge-text)" : "url(#tg-grad-deep)"} />
                        )}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
            {loopNote && (
              <div className="tg-looprow">
                <p className="tg-loop tg-rv" style={{ ["--tg-d" as string]: "900ms" }}>
                  <ArrowsClockwiseIcon fill="url(#tg-grad-deep)" />
                  {loopNote}
                </p>
              </div>
            )}
          </div>

          <div className="tg-settle-in hidden min-w-0 flex-1 lg:grid">
            {items.map((step, i) => (
              <div
                key={`${step.tab}-${i}`}
                id={deepLink ? `${deepLink}-${i + 1}` : undefined}
                className={`tg-panel col-start-1 row-start-1 p-8 lg:p-11${tallPanel ? " lg:min-h-[604px]" : ""} ${i === active ? "" : "invisible"}`}
                role="tabpanel"
                aria-hidden={i !== active}
              >
                {body(i)}
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4 lg:hidden">
            {items.map((step, i) => (
              <article key={`${step.tab}-${i}`} id={deepLink ? `${deepLink}-m${i + 1}` : undefined} className="tg-panel flex scroll-mt-24 flex-col gap-4 p-5 sm:p-8">
                <div className="relative z-[1] flex items-center gap-3">
                  {icon(step)}
                  <p className="tg-eyebrow tg-grad-text m-0">{eyebrowText(step, i)}</p>
                </div>
                {body(i, true)}
              </article>
            ))}
            {loopNote && (
              <p className="tg-loop tg-rv" style={{ ["--tg-d" as string]: "900ms" }}>
                <ArrowsClockwiseIcon fill="url(#tg-grad-deep)" />
                {loopNote}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
