"use client";

import { useState, type CSSProperties, type KeyboardEvent } from "react";
import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import { ArrowForwardIcon, ArrowUpRightIcon, ArrowsClockwiseIcon } from "@/components/ui/icons";
import type { Capability, CapabilitiesSection, SectionImage } from "../_data/types";
import { LAYERS_LEDE, LAYERS_LOOP, LAYERS_TITLE, LAYER_KICKERS } from "../_data/fallbacks";

// Lifecycle layer stack (design: data-ai-engineering/_light/LayerStack.tsx). Layers = the first five CMS capability
// cards: a vertical stepper (tablist, ↑/↓/Home/End) + detail panel from 1140px, stacked cards below. Kicker =
// card.shortLabel, icon = card.image, loop pill = block.footnote — design copy while those planned fields are empty.
// Header: once the block's badgeLabel is filled the eyebrow/heading/lede are badgeLabel/title/subtitle; until then the
// eyebrow is the block title and the heading/lede are the design's.
const pad = (n: number) => String(n).padStart(2, "0");
const ledeOf = (c: Capability) => c.lede.replace(/\s*Capabilities\s*$/i, "").trim();

// The icon slot is always laid out at its design size (empty until the CMS supplies the icon).
// `shrink` (stacked cards): like the design's inline icon it may give up width to a long eyebrow before that wraps.
function LayerIcon({ icon, size, className = "", shrink = false }: { icon?: SectionImage | null; size: number; className?: string; shrink?: boolean }) {
  return (
    <span className={shrink ? "flex min-w-0" : "flex shrink-0"} style={{ width: size, height: size }}>
      {icon && (
        <Image
          src={icon.url}
          alt=""
          width={size}
          height={size}
          unoptimized
          className={`tg-cms-icon tg-cms-icon-accent ${className}`}
          style={shrink ? { width: size, height: size, maxWidth: "100%", objectFit: "contain" } : { width: size, height: size }}
        />
      )}
    </span>
  );
}

export function DataAiEngineeringCapabilities({ section }: { section: CapabilitiesSection }) {
  const layers = section.capabilities.slice(0, 5);
  const last = layers.length - 1;
  const [active, setActive] = useState(0);
  if (!layers[active]) return null;

  const loop = section.footnote || LAYERS_LOOP;
  const header = section.hasEyebrowField
    ? { eyebrow: section.eyebrow, title: section.title, lede: section.description }
    : { eyebrow: section.title, title: LAYERS_TITLE, lede: LAYERS_LEDE };

  const select = (i: number, focusIn?: HTMLElement) => {
    const n = Math.max(0, Math.min(last, i));
    setActive(n);
    focusIn?.querySelector<HTMLElement>(`[data-i="${n}"]`)?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    const next = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    const list = e.currentTarget as HTMLElement;
    if (e.key === "Home") {
      e.preventDefault();
      select(0, list);
      return;
    }
    if (e.key === "End") {
      e.preventDefault();
      select(last, list);
      return;
    }
    if (!next) return;
    e.preventDefault();
    select(active + next, list);
  };

  const kicker = (c: Capability, i: number) => c.shortLabel || LAYER_KICKERS[i] || "";

  const renderPanel = (i: number) => {
    const cap = layers[i];
    const nextLabel = i < last ? `Next layer: ${layers[i + 1].stepLabel}` : `Back to layer ${pad(1)}`;
    return (
      <div className={`${i === active ? "tg-dai-panel-in " : ""}relative z-[1] flex flex-col gap-5`}>
        <p className="tg-eyebrow tg-grad-text w-fit">
          Layer {pad(i + 1)} · {cap.stepLabel}
        </p>
        <h3 className="tg-h3 font-heading-calibri">{cap.title}</h3>
        <p className="tg-body whitespace-pre-line text-secondary">{ledeOf(cap)}</p>
        <p className="tg-eyebrow text-muted">Capabilities</p>
        <ul className="m-0 flex list-none flex-wrap gap-[10px] p-0">
          {cap.bullets.map((b) => (
            <li key={b.id} className="tg-dai-chip tg-caption rounded-full border border-border-14 bg-glass px-[14px] py-2 text-primary">
              {b.text}
            </li>
          ))}
        </ul>
        {cap.note && (
          <div className="tg-dai-outcome flex flex-col gap-2 p-5">
            <p className="tg-eyebrow tg-grad-text w-fit">Outcome</p>
            <p className="text-[20px] font-semibold leading-[26px] text-primary">{cap.note}</p>
          </div>
        )}
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-[6px]" role="group" aria-label="Layer progress">
            {layers.map((l, li) => (
              <button
                key={l.id}
                type="button"
                className="tg-dai-seg"
                data-on={li === active}
                data-past={li < active}
                aria-label={`Layer ${pad(li + 1)}: ${l.stepLabel}`}
                aria-current={li === active}
                onClick={() => select(li)}
              />
            ))}
          </div>
          <button type="button" className="tg-dai-next tg-body-s inline-flex items-center gap-2" onClick={() => select(i < last ? i + 1 : 0)}>
            {nextLabel}
            <ArrowForwardIcon fill="url(#tg-grad-deep-fill)" />
          </button>
        </div>
      </div>
    );
  };

  return (
    <section id="lifecycle" className="tg-alt-band px-(--container-padding) py-[32px] lg:py-[120px]">
      <SectionHeader eyebrow={header.eyebrow} title={header.title} lede={header.lede} />

      <div data-tg="fade" className="tg-dai-ex mt-8 lg:mt-14">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-14">
          {/* ≥1140 · top-down stepper (role=tablist, ↑/↓) */}
          <div className="tg-dai-steps hidden lg:flex">
            <div role="tablist" aria-orientation="vertical" aria-label="Lifecycle layers" className="flex flex-col" onKeyDown={onKey}>
              {layers.map((l, i) => {
                const on = active === i;
                const isLast = i === last;
                return (
                  <button
                    key={l.id}
                    data-i={i}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    tabIndex={on ? 0 : -1}
                    className="tg-dai-step tg-dai-step-in"
                    data-last={isLast}
                    style={{ "--d": `${200 + i * 110}ms` } as CSSProperties}
                    onClick={() => select(i)}
                  >
                    <span className="tg-dai-rail" aria-hidden="true">
                      <span className="tg-dai-rail-pad" />
                      <span className="tg-dai-node">{pad(i + 1)}</span>
                      {!isLast && <span className="tg-dai-conn" />}
                    </span>
                    <span className="tg-dai-cardwrap">
                      <span className="tg-dai-card">
                        <span className="tg-dai-chipico">
                          <LayerIcon icon={l.icon} size={24} />
                        </span>
                        <span className="tg-dai-ctext">
                          <span className="tg-dai-kick">{kicker(l, i)}</span>
                          <span className="tg-dai-ctitle">{l.stepLabel}</span>
                        </span>
                        {on ? (
                          <ArrowForwardIcon className="tg-dai-go" width={20} height={20} />
                        ) : (
                          <ArrowUpRightIcon className="tg-dai-go" width={20} height={20} fill="url(#tg-grad-deep-fill)" />
                        )}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="tg-dai-looprow">
              <p className="tg-dai-loop">
                <ArrowsClockwiseIcon fill="url(#tg-grad-deep-fill)" />
                {loop}
              </p>
            </div>
          </div>

          {/* ≥1140 · detail panel */}
          <div className="tg-dai-panel-wrap hidden min-w-0 flex-1 lg:grid">
            {/* every panel shares one grid cell so the box is as tall as the longest — no layout jump between layers */}
            {layers.map((l, i) => (
              <div
                key={l.id}
                className={`tg-dai-panel col-start-1 row-start-1 p-8 lg:min-h-[604px] lg:p-11 ${i === active ? "" : "invisible"}`}
                role="tabpanel"
                aria-hidden={i !== active}
              >
                {renderPanel(i)}
              </div>
            ))}
          </div>

          {/* <1140 · every layer as a stacked card (no selector, users just scroll) */}
          <div className="flex flex-col gap-4 lg:hidden">
            {layers.map((l, i) => (
              <article key={l.id} className="tg-dai-panel flex flex-col gap-4 p-5 sm:p-8">
                <div className="relative z-[1] flex flex-col gap-4">
                  <div className="flex items-center gap-3">
                    <LayerIcon icon={l.icon} size={24} shrink />
                    <p className="tg-eyebrow tg-grad-text">
                      Layer {pad(i + 1)} · {l.stepLabel}
                    </p>
                  </div>
                  <h3 className="tg-h3 font-heading-calibri">{l.title}</h3>
                  <p className="tg-body line-clamp-5 whitespace-pre-line text-secondary">{ledeOf(l)}</p>
                  <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                    {l.bullets.map((b) => (
                      <li key={b.id} className="tg-caption rounded-full border border-border-14 bg-glass px-3 py-[7px] text-primary">
                        {b.text}
                      </li>
                    ))}
                  </ul>
                  {l.note && (
                    <div className="tg-dai-outcome flex flex-col gap-2 p-4">
                      <p className="tg-eyebrow tg-grad-text w-fit">Outcome</p>
                      <p className="text-17 font-semibold text-primary">{l.note}</p>
                    </div>
                  )}
                </div>
              </article>
            ))}
            <p className="tg-dai-loop">
              <ArrowsClockwiseIcon fill="url(#tg-grad-deep-fill)" />
              {loop}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
