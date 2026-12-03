"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { tgDelay } from "@/components/ui/home-ui";
import { ArrowRightIcon, ArrowUpRightIcon, SparkleIcon } from "@/components/ui/icons";
import type { CapabilitiesSection, ModernizationCapability } from "../_data/types";
import { SERVICE_ICON_FALLBACKS, SERVICE_INSIGHT_FALLBACK } from "../_data/fallbacks";
import SectionHeader from "@/components/ui/SectionHeader";
import { sentenceLines } from "./ai-modernization-section-header";

// Services explorer: tablist (left) + tabpanel (right) from 1140px; stacked cards below. Roving tabindex,
// arrow-key navigation, panel content cross-fades (320ms) on change; "Next: …" advances (wraps at the end).

/** "01 · Assess" -> { n: "01", label: "Assess" } */
function parseStep(label: string, index: number) {
  const [n, ...rest] = label.split(/\s*[·•|-]\s*/);
  return { n: rest.length ? n.trim() : String(index + 1).padStart(2, "0"), label: (rest.length ? rest.join(" ") : label).trim() };
}

/** "Understand … decisions. We assess:" -> { text: "Understand … decisions.", cue: "We assess" } */
function splitLede(lede: string) {
  const m = lede.trim().match(/^([\s\S]*?)\s*([^.!?:]*):\s*$/);
  if (!m) return { text: lede, cue: "What's included" };
  return { text: m[1].trim(), cue: m[2].trim() || "What's included" };
}

function ServiceIcon({ cap, size }: { cap: ModernizationCapability; size: number }) {
  // CMS card image first; the design icon (by card position) is a placeholder until the images are uploaded.
  const src = cap.icon?.url ?? SERVICE_ICON_FALLBACKS[cap.order - 1];
  if (!src) return null;
  return <Image src={src} alt="" width={size} height={size} unoptimized className="tg-am-svc-icon" style={{ width: size, height: size }} />;
}

export function AiModernizationCapabilities({ section }: { section: CapabilitiesSection }) {
  const caps = section.capabilities;
  const [active, setActive] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const select = (i: number, focus = false) => {
    if (i === active) return;
    setActive(i);
    setAnimKey((k) => k + 1);
    if (focus) tabRefs.current[i]?.focus();
  };

  const onKey = (e: KeyboardEvent) => {
    const last = caps.length - 1;
    const map: Record<string, number> = {
      ArrowDown: active === last ? 0 : active + 1,
      ArrowRight: active === last ? 0 : active + 1,
      ArrowUp: active === 0 ? last : active - 1,
      ArrowLeft: active === 0 ? last : active - 1,
      Home: 0,
      End: last,
    };
    if (e.key in map) {
      e.preventDefault();
      select(map[e.key], true);
    }
  };

  if (caps.length === 0) return null;
  const cap = caps[active];
  const next = caps[(active + 1) % caps.length];
  const step = parseStep(cap.stepLabel, active);
  const { text, cue } = splitLede(cap.lede);
  const total = String(caps.length).padStart(2, "0");

  return (
    <section id="services" className="px-(--container-padding) pb-9 pt-10 lg:pb-[120px]">
      <SectionHeader eyebrow={section.eyebrow} title={sentenceLines(section.title)} lede={section.description} />

      {/* Phones + tablets: all services as stacked cards, no tab list. */}
      <div className="mt-7 flex flex-col gap-4 md:mt-10 lg:hidden">
        {caps.map((c, i) => {
          const st = parseStep(c.stepLabel, i);
          const sp = splitLede(c.lede);
          return (
            <article key={c.id} className="flex flex-col gap-4 rounded-[24px] border border-border-faint bg-ink-card p-5 sm:p-8">
              <div className="flex items-center gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-brand-70">
                  <ServiceIcon cap={c} size={24} />
                </span>
                <div className="flex min-w-0 flex-col gap-1">
                  <p className="tg-mono-label text-muted">
                    Service {st.n} of {total}
                  </p>
                  <h3 className="tg-h4">{c.title}</h3>
                </div>
              </div>
              <p className="tg-body text-secondary">{sp.text}</p>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {c.bullets.map((b) => (
                  <li key={b.id} className="tg-caption rounded-full border border-border-14 bg-glass px-3 py-[7px] text-primary">
                    {b.text}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <div className="mt-9 hidden gap-7 md:mt-14 md:gap-10 lg:flex lg:flex-row lg:items-start">
        <div
          role="tablist"
          aria-label={section.title}
          aria-orientation="vertical"
          onKeyDown={onKey}
          data-tg="rise"
          style={tgDelay(100)}
          className="flex w-full shrink-0 flex-col lg:w-[500px]"
        >
          {caps.map((c, i) => {
            const s = parseStep(c.stepLabel, i);
            const selected = i === active;
            return (
              <button
                key={c.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`am-tab-${i}`}
                aria-selected={selected}
                aria-controls="am-tabpanel"
                tabIndex={selected ? 0 : -1}
                onClick={() => select(i)}
                className="tg-am-tab"
              >
                <span className={`text-20 font-semibold ${selected ? "tg-grad-text" : "text-muted"}`}>{s.n}</span>
                <span className="flex min-w-0 flex-1 flex-col gap-[6px]">
                  <span className={`tg-eyebrow ${selected ? "tg-grad-text" : "text-muted"}`}>{s.label}</span>
                  <span className="tg-am-tab-title tg-h4">{c.title}</span>
                </span>
                <span className="tg-am-tab-circle" aria-hidden="true">
                  {selected ? <ArrowRightIcon width={20} height={20} strokeWidth={1.8} /> : <ArrowUpRightIcon width={20} height={20} strokeWidth={1.8} />}
                </span>
              </button>
            );
          })}
        </div>

        <div
          data-tg="slide-x-24"
          style={tgDelay(200)}
          className="relative min-w-0 flex-1 self-stretch overflow-hidden rounded-[32px] border border-border-faint bg-ink-card"
        >
          <span aria-hidden="true" className="tg-am-panel-glow pointer-events-none absolute -bottom-10 right-0 h-[320px] w-[420px]" />
          <div
            key={animKey}
            role="tabpanel"
            id="am-tabpanel"
            aria-labelledby={`am-tab-${active}`}
            tabIndex={0}
            className="tg-am-panel relative flex h-full flex-col gap-6 p-6 sm:p-12 md:gap-8"
          >
            <div className="flex items-center gap-5">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-70">
                <ServiceIcon cap={cap} size={32} />
              </span>
              <div className="flex min-w-0 flex-col gap-1">
                <p className="tg-mono-label text-muted">
                  Service {step.n} of {total}
                </p>
                <h3 className="tg-h3">{cap.title}</h3>
              </div>
            </div>

            <p className="tg-body text-secondary">{text}</p>

            <p className="tg-eyebrow text-muted">{cue}</p>
            <ul className="m-0 flex list-none flex-wrap gap-[10px] p-0">
              {cap.bullets.map((b) => (
                <li key={b.id} className="tg-am-chip tg-caption rounded-full border border-border-14 bg-glass px-[14px] py-2 text-primary">
                  {b.text}
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-4 rounded-2xl border border-border-orange-35 bg-overlay-orange-08 p-5">
              <SparkleIcon width={24} height={24} className="shrink-0" fill="url(#tg-grad-deep-fill)" />
              <p className="tg-body-s min-w-0 flex-1 text-primary">{cap.note ?? SERVICE_INSIGHT_FALLBACK}</p>
            </div>

            <div className="mt-auto flex flex-wrap items-center justify-between gap-4 border-t border-border-faint pt-6">
              <div className="flex items-center gap-[6px]" role="presentation">
                {caps.map((c, i) => (
                  <button
                    key={c.id}
                    type="button"
                    aria-label={`Go to ${c.title}`}
                    data-on={i === active}
                    onClick={() => select(i)}
                    className="tg-am-seg"
                    tabIndex={-1}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => select((active + 1) % caps.length)}
                className="tg-am-next tg-body-s inline-flex cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-primary"
              >
                Next: {next.title}
                <ArrowRightIcon width={16} height={16} strokeWidth={1.8} stroke="url(#tg-grad-deep)" className="tg-am-next-arrow" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
