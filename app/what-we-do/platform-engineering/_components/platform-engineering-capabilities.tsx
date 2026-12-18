"use client";

import { useCallback, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { tgDelay } from "@/components/ui/home-ui";
import { ArrowRightIcon, CircleCheckIcon } from "@/components/ui/icons";
import type { Capability, CapabilitiesSection, LifecycleSection } from "../_data/types";

// Capabilities, segmented tabs (>= 1140px) + one panel; stacked cards below. Header (badgeLabel / title / subtitle),
// capability title / lede / outcome / bullets, tab labels (`categoryLabel`) and icons (card `image`) all come from the CMS,
// each omitted when empty; journey tags come from the lifecycle block's step names (the lifecycle block no longer renders as
// its own section). Roving tabindex, arrow/Home/End keys. The CMS lede ends with a stray "Capabilities" heading word, which
// is stripped.
// Design rule with no CMS field: which lifecycle step NAME each of the six capabilities belongs to (capability index ->
// lifecycle step index); applied only when there are exactly six capabilities, otherwise the position is used. The
// displayed step NUMBER is always the capability's own position.
const CAPABILITY_STEP_OF = [0, 1, 2, 2, 4, 3];
const clean = (s: string) => s.replace(/\s*Capabilities\s*$/i, "").trim();
const stepName = (s: string) => s.replace(/^Platform\s+/i, "").trim();

function CapIcon({ cap, size, tone }: { cap: Capability; size: number; tone: "tab" | "tab-active" | "card" }) {
  // Icon comes from the CMS card image only; nothing renders until it is uploaded.
  const src = cap.icon?.url;
  if (!src) return null;
  const cls = tone === "tab-active" ? "tg-am-svc-icon" : tone === "card" ? "tg-cms-icon tg-cms-icon-accent" : "tg-cms-icon";
  return <Image src={src} alt="" width={size} height={size} unoptimized className={`${cls} shrink-0`} style={{ width: size, height: size }} />;
}

export function PlatformEngineeringCapabilities({ section, lifecycle }: { section: CapabilitiesSection; lifecycle?: LifecycleSection }) {
  const caps = section.capabilities;
  const base = useId();
  const [active, setActive] = useState(0);
  const tabsRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const btns = useRef<(HTMLButtonElement | null)[]>([]);

  const place = useCallback(() => {
    const b = btns.current[active];
    const pill = pillRef.current;
    if (!b || !pill) return;
    pill.style.width = `${b.offsetWidth}px`;
    pill.style.transform = `translateX(${b.offsetLeft}px)`;
  }, [active]);

  useLayoutEffect(() => {
    place();
    document.fonts?.ready.then(place);
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [place]);

  useLayoutEffect(() => {
    const b = btns.current[active];
    const wrap = tabsRef.current;
    if (!b || !wrap || wrap.scrollWidth <= wrap.clientWidth) return;
    wrap.scrollTo({ left: b.offsetLeft - (wrap.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  if (!caps.length) return null;

  const eyebrow = section.eyebrow.trim();
  const title = section.title.trim();
  const lede = section.description.trim();

  const labelOf = (i: number) => caps[i].stepLabel.trim() || caps[i].title;
  const stages = lifecycle?.stages ?? [];
  const journeyOf = (i: number) => {
    const idx = caps.length === CAPABILITY_STEP_OF.length ? CAPABILITY_STEP_OF[i] : i;
    const st = stages[idx];
    // The number is the capability's own position (01-06) so no two capabilities repeat a count; the name still comes
    // from the lifecycle step the capability belongs to (six capabilities share five lifecycle names).
    return st ? { n: String(i + 1).padStart(2, "0"), name: stepName(st.title) } : null;
  };

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = caps.length - 1;
    let n = active;
    if (e.key === "ArrowRight") n = active === last ? 0 : active + 1;
    else if (e.key === "ArrowLeft") n = active === 0 ? last : active - 1;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = last;
    else return;
    e.preventDefault();
    setActive(n);
    btns.current[n]?.focus();
  };

  const cap = caps[active];
  const j = journeyOf(active);

  return (
    <section id="capabilities" className="tg-band px-(--container-padding) py-10 sm:py-12 lg:py-[120px]">
      <div className="mx-auto flex max-w-[860px] flex-col items-center gap-5 text-center">
        {eyebrow && (
          <p data-tg="fade" className="tg-eyebrow tg-grad-text m-0">
            {eyebrow}
          </p>
        )}
        {title && (
          <h2 data-tg="rise" style={tgDelay(80)} className="m-0 text-h2-fluid leading-[1.17] font-bold tracking-[-0.02em] text-primary">
            {title}
          </h2>
        )}
        {lede && (
          <p data-tg="rise" style={tgDelay(160)} className="tg-body-l m-0 text-secondary">
            {lede}
          </p>
        )}
      </div>

      {/* Desktop: segmented tabs + one panel */}
      <div className="mt-8 hidden md:mt-12 lg:block">
        <div data-tg="fade" style={tgDelay(200)} className="flex justify-center">
          <div ref={tabsRef} role="tablist" aria-label={title || "Capabilities"} className="tg-pe-tabs">
            <span ref={pillRef} aria-hidden="true" className="tg-pe-pill" />
            {caps.map((c, i) => (
              <button
                key={c.id}
                ref={(el) => {
                  btns.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`${base}-t-${i}`}
                aria-selected={active === i}
                aria-controls={`${base}-p`}
                tabIndex={active === i ? 0 : -1}
                className="tg-pe-tab"
                onClick={() => setActive(i)}
                onKeyDown={onKey}
              >
                <CapIcon cap={c} size={18} tone={active === i ? "tab-active" : "tab"} />
                {labelOf(i)}
              </button>
            ))}
          </div>
        </div>

        <div data-tg="settle" style={tgDelay(300)} className="mt-8">
          <div key={active} id={`${base}-p`} role="tabpanel" aria-labelledby={`${base}-t-${active}`} className="tg-pe-cap tg-pe-cap-in">
            <div className="flex min-w-0 flex-1 flex-col gap-5">
              {j && (
                <span className="tg-pe-tag">
                  Journey step {j.n}
                  <span className="tg-grad-text">{j.name}</span>
                </span>
              )}
              <h3 className="m-0 text-fluid-h3 leading-[1.2] font-bold text-primary">{cap.title}</h3>
              <p className="tg-body m-0 text-secondary">{clean(cap.lede)}</p>
              {cap.note && (
                <div className="tg-pe-outcome">
                  <p className="tg-eyebrow tg-grad-text m-0 mb-2">Outcome</p>
                  <p className="tg-body-s m-0 text-primary">{cap.note}</p>
                </div>
              )}
            </div>
            <div className="flex w-full shrink-0 flex-col gap-5 lg:w-[460px]">
              <p className="tg-eyebrow m-0 text-muted">Capabilities</p>
              <ul className="tg-pe-list">
                {cap.bullets.map((b) => (
                  <li key={b.id}>
                    <CircleCheckIcon width={20} height={20} fill="url(#tg-grad-deep-fill)" />
                    {b.text}
                  </li>
                ))}
              </ul>
              <button type="button" className="tg-pe-next mt-2" onClick={() => setActive((active + 1) % caps.length)}>
                <span className="tg-grad-text">Next: {labelOf((active + 1) % caps.length)}</span>
                <ArrowRightIcon width={16} height={16} strokeWidth={1.8} stroke="url(#tg-grad-deep)" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile + tablet: one stacked card per capability, no tab track */}
      <ul className="m-0 mt-7 flex list-none flex-col gap-4 p-0 md:mt-10 lg:hidden">
        {caps.map((c, i) => {
          const jj = journeyOf(i);
          return (
            <li key={c.id} data-tg="rise-sm" className="tg-pe-card">
              <span className="flex items-center gap-3">
                <CapIcon cap={c} size={28} tone="card" />
                {jj && <span className="tg-eyebrow m-0 text-muted">Step {jj.n}</span>}
              </span>
              <h3 className="m-0 text-[22px] leading-[28px] font-semibold text-primary">{c.title}</h3>
              <p className="tg-body-s m-0 line-clamp-4 text-secondary">{clean(c.lede)}</p>
              <ul className="tg-pe-list">
                {c.bullets.slice(0, 4).map((b) => (
                  <li key={b.id}>
                    <CircleCheckIcon width={20} height={20} fill="url(#tg-grad-deep-fill)" />
                    <span className="tg-body-s">{b.text}</span>
                  </li>
                ))}
              </ul>
              {c.note && <p className="tg-body-s tg-pe-outcome m-0 line-clamp-4 text-primary">{c.note}</p>}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
