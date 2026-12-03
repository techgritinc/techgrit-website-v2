"use client";

import { useCallback, useEffect, useId, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import { tgDelay } from "@/components/ui/home-ui";
import { ArrowForwardIcon } from "@/components/ui/icons";
import type { CapabilitiesSection, IntroSection, SectionImage } from "../_data/types";
import { QUALITY_STAGE, STAGE_FRAMEWORKS, STAGE_SHORT_LABELS } from "../_data/fallbacks";

// Lifecycle explorer (design: software-product-engineering/_light/Explorer.tsx): a 7-stage tablist + detail panel.
// From 1140px — when it fits under the header and motion is allowed — the section pins and scrolling drives the stage;
// below 1140px every stage is a stacked card. CMS supplies the section header (intro block), stage 1 = the
// capabilities block header + card 1, then one card per stage. Strapi has 6 cards for 7 stages: until a 7th card is
// added in position 5 (content), stage 5 uses QUALITY_STAGE. Short labels / frameworks come from the card when its
// planned field is filled, else the design's values; stage icons are the card `image` (no stand-in icons).
type Stage = {
  short: string;
  icon: SectionImage | null;
  kicker: string;
  headline: string;
  body: string;
  chips: string[];
  outcome: string;
  frameworks: string[];
};

const STAGE_COUNT = 7;
const QUALITY_INDEX = 4;

// Scroll-driven mode: each STEP px of scrolling advances one stage (~45vh, like the AI Modernization lifecycle).
const stepFor = (vh: number) => Math.round(Math.min(460, Math.max(320, vh * 0.45)));
const TRACK_PAD = 48; // gap between the section header and the stepper (lg:pt-12)
const HOLD = 140; // extra dwell on the last stage before the page continues
const PIN_GAP = 24; // breathing room under the sticky header

const flat = (s: string) => s.replace(/\s*\n+\s*/g, " ").trim();
const pad = (n: number) => String(n).padStart(2, "0");
const idx = (n: number) => ({ "--i": n }) as CSSProperties; // panel stagger index

function buildStages(cap: CapabilitiesSection): Stage[] {
  const cards = cap.capabilities;
  // 7 cards → 1:1; 6 cards → the Quality stage (position 5) has no card yet.
  const cardFor = (i: number) => (cards.length >= STAGE_COUNT ? cards[i] : i === QUALITY_INDEX ? undefined : cards[i < QUALITY_INDEX ? i : i - 1]);

  return Array.from({ length: STAGE_COUNT }, (_, i) => {
    const card = cardFor(i);
    let body: { kicker: string; headline: string; body: string; chips: string[]; outcome: string };
    if (i === 0 && card) {
      // Stage 1 headline/lede live on the capabilities block itself; the card holds chips + outcome.
      body = { kicker: cap.eyebrow, headline: cap.title, body: flat(cap.description), chips: card.bullets.map((b) => b.text), outcome: card.note ?? "" };
    } else if (card) {
      body = { kicker: card.stepLabel, headline: card.title, body: flat(card.lede), chips: card.bullets.map((b) => b.text), outcome: card.note ?? "" };
    } else {
      body = QUALITY_STAGE;
    }
    return {
      ...body,
      kicker: `Stage ${pad(i + 1)} · ${body.kicker.trim()}`,
      short: card?.shortLabel || STAGE_SHORT_LABELS[i],
      icon: card?.icon ?? null,
      frameworks: card?.frameworks?.length ? card.frameworks : STAGE_FRAMEWORKS[i],
    };
  });
}

function StageIcon({ icon, size, className = "" }: { icon: SectionImage | null; size: number; className?: string }) {
  if (!icon) return null;
  return <Image src={icon.url} alt="" width={size} height={size} unoptimized className={`tg-cms-icon ${className}`} style={{ width: size, height: size }} />;
}

export function SoftwareProductEngineeringExplorer({ intro, capabilities }: { intro: IntroSection; capabilities: CapabilitiesSection }) {
  const stages = buildStages(capabilities);
  const last = stages.length - 1;
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const track = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [step, setStep] = useState(400);
  const stepRef = useRef(400);
  const pinTopRef = useRef(110);
  const [pinTop, setPinTop] = useState(110);
  const fillRef = useRef<HTMLSpanElement>(null);
  const pinnedRef = useRef(false);
  const [innerH, setInnerH] = useState(0);

  useEffect(() => {
    pinnedRef.current = pinned;
  }, [pinned]);

  // Pin only where it fits: desktop width, motion allowed, and the whole explorer fits under the header.
  useEffect(() => {
    const check = () => {
      // The header is sticky on this route: pin just below it (measured, not a fixed offset).
      const header = document.querySelector("header");
      pinTopRef.current = Math.round((header?.offsetHeight ?? 80) + PIN_GAP);
      setPinTop(pinTopRef.current);
      // The pinned panel padding is 34px tighter than the default, so estimate the pinned height from either mode.
      const h = (inner.current?.offsetHeight ?? 0) - (pinnedRef.current ? 0 : 34);
      const ok =
        window.matchMedia("(min-width: 1140px)").matches &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
        h + pinTopRef.current + 20 <= window.innerHeight;
      setPinned(ok);
      stepRef.current = stepFor(window.innerHeight);
      setStep(stepRef.current);
      if (h) setInnerH(h);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Scroll position -> stage.
  useEffect(() => {
    if (!pinned) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const top = track.current?.getBoundingClientRect().top ?? 0;
        const scrolled = pinTopRef.current - TRACK_PAD - top;
        // Continuous position along the track: the line fills smoothly, a stage lights as the tip reaches its node.
        const pos = Math.min(last, Math.max(0, scrolled / stepRef.current));
        if (fillRef.current) fillRef.current.style.transform = `scaleX(${pos / last})`;
        setActive(Math.min(last, Math.floor(pos + 0.001)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pinned, last]);

  const go = useCallback(
    (i: number, focus = false) => {
      const next = (i + stages.length) % stages.length;
      if (pinned && track.current) {
        // Moving the scroll position moves the stage (the scroll listener sets `active`).
        const absTop = track.current.getBoundingClientRect().top + window.scrollY;
        window.scrollTo({ top: absTop - (pinTopRef.current - TRACK_PAD) + next * stepRef.current + 4, behavior: "smooth" });
      } else {
        setActive(next);
      }
      if (focus) tabs.current[next]?.focus();
    },
    [pinned, stages.length],
  );

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(active + 1, true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(active - 1, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      go(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      go(last, true);
    }
  };

  const s = stages[active];
  const nextStage = stages[(active + 1) % stages.length];

  return (
    <section id="lifecycle" className="px-(--container-padding) py-[32px] lg:py-[120px]">
      <SectionHeader eyebrow={intro.eyebrow} title={intro.title} lede={intro.description} wide />

      {/* Phones + tablets: every stage as a stacked card, no selector strip (users just scroll). */}
      <div className="mt-7 flex flex-col gap-4 md:mt-10 lg:hidden">
        {stages.map((st, i) => (
          <article key={st.short} className="tg-spe-panel flex flex-col gap-4 p-5 sm:p-8">
            <div className="relative z-[1] flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-border-18 bg-ink-card">
                  {st.icon && <StageIcon icon={st.icon} size={22} className="tg-cms-icon-accent" />}
                </span>
                <p className="tg-eyebrow tg-grad-text">
                  {pad(i + 1)} · {st.kicker}
                </p>
              </div>
              <h3 className="tg-h3">{st.headline}</h3>
              <p className="tg-body line-clamp-5 text-secondary">{st.body}</p>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {st.chips.map((c) => (
                  <li key={c} className="tg-caption rounded-full border border-border-14 bg-glass px-3 py-[7px] text-primary">
                    {c}
                  </li>
                ))}
              </ul>
              <div className="tg-spe-outcome flex flex-col gap-2 p-4">
                <p className="tg-eyebrow tg-grad-text">Outcome</p>
                <p className="tg-h5">{st.outcome}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Desktop: the stepper + panel pin under the header while scrolling drives the stage. */}
      <div
        ref={track}
        className="hidden lg:block lg:pt-12"
        style={pinned && innerH ? { height: TRACK_PAD + innerH + last * step + HOLD } : undefined}
      >
        <div ref={inner} className={pinned ? "sticky" : ""} style={pinned ? { top: pinTop } : undefined}>
          <div data-tg="rise" style={tgDelay(200)} className="mt-9 overflow-x-auto pb-2 [scrollbar-width:none] lg:mt-0 lg:overflow-visible [&::-webkit-scrollbar]:hidden">
            <div role="tablist" aria-label="Software development lifecycle stages" onKeyDown={onKey} className="tg-spe-steps">
              <div className="tg-spe-track" aria-hidden="true">
                <span
                  ref={fillRef}
                  className={`tg-spe-track-fill ${pinned ? "tg-spe-track-live" : ""}`}
                  style={pinned ? undefined : { transform: `scaleX(${active / last})` }}
                />
              </div>
              {stages.map((st, i) => (
                <button
                  key={st.short}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`${base}-tab-${i}`}
                  aria-selected={i === active}
                  aria-controls={`${base}-panel`}
                  tabIndex={i === active ? 0 : -1}
                  data-done={i < active}
                  className="tg-spe-tab"
                  onClick={() => go(i)}
                >
                  <span className="tg-spe-node">
                    <StageIcon icon={st.icon} size={24} />
                  </span>
                  <span className="tg-spe-num">{pad(i + 1)}</span>
                  <span className="tg-spe-label">{st.short}</span>
                </button>
              ))}
            </div>
          </div>

          <div
            data-tg="rise"
            style={tgDelay(300)}
            role="tabpanel"
            id={`${base}-panel`}
            aria-labelledby={`${base}-tab-${active}`}
            className={`tg-spe-panel ${pinned ? "mt-6 lg:min-h-[462px]" : "mt-12"}`}
          >
            <div
              key={active}
              className={`tg-spe-panel-in relative z-[1] grid gap-7 p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-14 ${pinned ? "lg:p-8" : "lg:p-[49px]"}`}
            >
              <div className="flex min-w-0 flex-col gap-5">
                <p style={idx(0)} className="tg-eyebrow tg-grad-text">
                  {s.kicker}
                </p>
                <h3 style={idx(1)} className="tg-h3">
                  {s.headline}
                </h3>
                <p style={idx(2)} className="tg-body max-w-[818px] text-secondary">
                  {s.body}
                </p>
                <div style={idx(3)} className="mt-3 flex flex-col gap-5">
                  <p className="tg-eyebrow text-muted">What’s included</p>
                  <ul className="m-0 flex list-none flex-wrap gap-[10px] p-0">
                    {s.chips.map((c) => (
                      <li key={c} className="tg-spe-chip tg-caption rounded-full border border-border-14 bg-glass px-4 py-[9px] text-primary">
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <aside className="flex min-w-0 flex-col gap-4">
                <div style={idx(2)} className="tg-spe-outcome flex flex-col gap-[10px] p-[25px]">
                  <p className="tg-eyebrow tg-grad-text">Outcome</p>
                  <p className="tg-h5">{s.outcome}</p>
                </div>
                <div style={idx(3)} className="tg-spe-aside-card flex flex-col gap-3 px-[25px] py-[21px]">
                  <p className="tg-eyebrow text-muted">Frameworks used</p>
                  <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                    {s.frameworks.map((f) => (
                      <li key={f} className="tg-spe-chip tg-caption rounded-full border border-border-14 bg-glass px-4 py-[9px] text-primary">
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div style={idx(4)} className="mt-2 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-[6px]" role="group" aria-label="Stage progress">
                    {stages.map((st, i) => (
                      <button
                        key={st.short}
                        type="button"
                        aria-label={`Go to stage ${pad(i + 1)}: ${st.short}`}
                        className="tg-spe-dash"
                        data-on={i === active}
                        data-past={i < active}
                        onClick={() => go(i)}
                      />
                    ))}
                  </div>
                  <button type="button" onClick={() => go(active + 1)} className="tg-spe-next inline-flex items-center gap-2 text-[16px] font-medium leading-6 text-primary">
                    <span>{active === last ? `Back to ${nextStage.short.toLowerCase()}` : `Next: ${nextStage.short}`}</span>
                    <ArrowForwardIcon className="tg-spe-next-arrow" fill="url(#tg-grad-deep-fill)" />
                  </button>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
