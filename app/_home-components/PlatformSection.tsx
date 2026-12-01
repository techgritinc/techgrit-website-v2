"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import type { DeliveryEngineData } from "@/cms/api/home/delivery-engine";
import { HomeEyebrow, tgDelay } from "./home-ui";

// S3 · Meet OrbitAI (design: app/_home-light/OrbitAI.tsx). Left: copy + orbit visual. Right: the CMS
// framework rows. Hovering a row tints it and lifts the matching orbit node; rings rotate slowly.
// The orbit is a fixed 448px drawing scaled down to fit narrow screens.
const SLOTS: [number, number][] = [[79.84, 95.29], [314.12, 156.35], [31.48, 254.85], [181.88, 284.58], [133.6, 413.6]];
const ORBITS = [
  { r: 208, ringClass: "border border-dashed border-border-ghost", dur: "70s", dir: "normal" },
  { r: 144, ringClass: "border border-overlay-orange-25", dur: "46s", dir: "reverse" },
  { r: 76.8, ringClass: "border border-border", dur: "30s", dir: "normal" },
] as const;
const ringOf = (x: number, y: number) => {
  const d = Math.hypot(x - 224, y - 224);
  let best = 0;
  ORBITS.forEach((o, k) => {
    if (Math.abs(o.r - d) < Math.abs(ORBITS[best].r - d)) best = k;
  });
  return best;
};
// Evenly place N nodes on the middle ring for non-default counts.
const ringPos = (i: number, n: number): [number, number] => {
  const a = (-135 + (360 / n) * i) * (Math.PI / 180);
  return [224 + 150 * Math.cos(a) - 60, 224 + 150 * Math.sin(a) - 16];
};
const PARTICLES: [number, number, number][] = [
  [85.48, 171.55, 6.4], [331.91, 129.04, 4.8], [183.2, 288.11, 4.8], [401.73, 325.6, 4.8], [149.66, 25.34, 6.4],
];
const orbitVars = (dur: string, dir: string) =>
  ({ "--orb-d": dur, "--orb-dir": dir, "--orb-inv": dir === "normal" ? "reverse" : "normal" }) as CSSProperties;

export default function PlatformSection({ data }: { data: DeliveryEngineData }) {
  const [active, setActive] = useState(0);
  const holder = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = holder.current;
    if (!el) return;
    const fit = () => setScale(Math.min(1, el.clientWidth / 448));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const rows = data.capabilities.map((c, i, all) => ({
    n: String(i + 1).padStart(2, "0"),
    title: c.title,
    desc: c.description,
    icon: c.icon,
    pos: (all.length === SLOTS.length ? SLOTS[i] : ringPos(i, all.length)) as [number, number],
  }));
  if (!rows.length) return null;

  return (
    <section id="platform" className="flex flex-col gap-7 px-(--container-padding) py-10 sm:py-12 lg:flex-row lg:items-center lg:gap-20 lg:py-[120px]">
      <div className="flex w-full min-w-0 flex-col items-start gap-5 lg:w-[560px] lg:shrink-0 lg:gap-6">
        {data.badgeLabel && <HomeEyebrow>{data.badgeLabel}</HomeEyebrow>}
        <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2">
          {data.title}
        </h2>
        <p data-tg="rise" style={tgDelay(160)} className="tg-body-l text-secondary">
          {data.subtitle}
        </p>

        <div ref={holder} data-tg="settle" className="mt-2 flex w-full justify-center lg:justify-start" aria-hidden="true">
          <div style={{ width: 448 * scale, height: 448 * scale }} className="shrink-0">
            <div className="tg-orbit relative size-[448px] origin-top-left" style={{ transform: `scale(${scale})` }}>
              <div className="tg-orbit-glow absolute left-[104px] top-[104px] size-[240px] rounded-full" />
              {ORBITS.map((o, k) => (
                <div key={k} className="tg-orbit-layer absolute inset-0" style={orbitVars(o.dur, o.dir)}>
                  <div
                    className={`absolute rounded-full ${o.ringClass}`}
                    style={{ left: 224 - o.r, top: 224 - o.r, width: o.r * 2, height: o.r * 2 }}
                  />
                  {PARTICLES.filter(([x, y, s]) => ringOf(x + s / 2, y + s / 2) === k).map(([x, y, s], i) => (
                    <span key={i} className="absolute rounded-full bg-orange" style={{ left: x, top: y, width: s, height: s }} />
                  ))}
                </div>
              ))}
              <div className="tg-orbit-core absolute left-[176px] top-[176px] flex size-24 items-center justify-center rounded-full bg-brand-83 text-sm font-semibold text-on-brand">
                OrbitAI
              </div>
              {/* Nodes ride one shared layer so labels never collide; each counter-rotates to stay upright. */}
              <div className="tg-orbit-layer absolute inset-0" style={orbitVars("60s", "normal")}>
                {rows.map((f, i) => (
                  <div key={f.title + i} className="tg-orbit-anchor absolute" style={{ left: f.pos[0], top: f.pos[1] }}>
                    <div
                      data-active={active === i}
                      className={`tg-orbit-node flex items-center gap-2 rounded-full border bg-raised py-2 pl-[9.6px] pr-[12.8px] ${
                        i === rows.length - 1 ? "border-overlay-orange-40" : "border-overlay-orange-80"
                      }`}
                    >
                      <span className="flex size-[19.2px] items-center justify-center rounded-full bg-brand-83 text-[11.2px] leading-4 text-on-brand">
                        {i + 1}
                      </span>
                      <span className="hidden whitespace-nowrap text-[11.2px] font-medium leading-4 tracking-[0.4px] text-primary sm:inline">
                        {f.title}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="min-w-0 flex-1 border-t border-border-14">
        {rows.map((f, i) => (
          <div
            key={f.n}
            data-tg="rise"
            data-active={active === i}
            onMouseEnter={() => setActive(i)}
            style={tgDelay(i * 80)}
            className="tg-fw flex items-start gap-3 border-b border-border-14 py-5 sm:items-center sm:gap-6 sm:py-7"
          >
            <span className={`hidden text-xs font-medium leading-5 tracking-[0.5px] sm:inline ${active === i ? "tg-grad-text" : "text-muted"}`}>
              {f.n}
            </span>
            {f.icon && <Image className="tg-cms-icon mt-0.5 shrink-0 sm:mt-0" src={f.icon.url} alt={f.icon.alt} width={28} height={28} />}
            <span className="flex min-w-0 flex-1 flex-col gap-[6px]">
              <span className={`tg-h5 ${active === i ? "tg-grad-text" : ""}`}>{f.title}</span>
              <span className="tg-body-s text-secondary">{f.desc}</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
