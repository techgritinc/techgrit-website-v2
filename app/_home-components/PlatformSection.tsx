"use client";

import { useState } from "react";
import Image from "next/image";
import type { DeliveryEngineData } from "@/cms/api/home/delivery-engine";
import { ORBIT_FALLBACK } from "./cms-gaps";
import { HomeEyebrow, tgDelay } from "@/components/ui/home-ui";

// S3 · Meet OrbitAI (design: app/_home-light/OrbitAI.tsx). Left: copy + the OrbitAI animation, which ships as
// CMS assets (DeliveryEngine -> Orbit Video Light / Dark: GIF/image or video) in the design's 448px square slot.
// Right: the CMS framework rows; hovering a row tints it.

/** One theme's animation, shown only while that theme is active. */
function OrbitMedia({ src, isVideo, themeClass }: { src: string; isVideo: boolean; themeClass: string }) {
  return isVideo ? (
    <video src={src} autoPlay muted loop playsInline className={`${themeClass} absolute inset-0 size-full object-contain`} />
  ) : (
    <Image src={src} alt="" fill sizes="448px" className={`${themeClass} object-contain`} />
  );
}

export default function PlatformSection({ data }: { data: DeliveryEngineData }) {
  const [active, setActive] = useState(0);
  const { visual } = data;

  const rows = data.capabilities.map((c, i) => ({
    n: String(i + 1).padStart(2, "0"),
    title: c.title,
    desc: c.description,
    icon: c.icon,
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

        {/* Same slot as the design's orbit drawing: 448px square, scaled down to the column width on narrow screens. */}
        <div data-tg="settle" className="mt-2 flex w-full justify-center lg:justify-start" aria-hidden="true">
          <div className="relative aspect-square w-full max-w-[448px]">
            {visual ? (
              <>
                <OrbitMedia src={visual.light.url} isVideo={visual.light.isVideo} themeClass="tg-theme-light-only" />
                <OrbitMedia src={visual.dark.url} isVideo={visual.dark.isVideo} themeClass="tg-theme-dark-only" />
              </>
            ) : (
              <>
                {/* TODO(cms): remove once the OrbitAI animations are published in Strapi. */}
                <OrbitMedia src={ORBIT_FALLBACK.light} isVideo={false} themeClass="tg-theme-light-only" />
                <OrbitMedia src={ORBIT_FALLBACK.dark} isVideo={false} themeClass="tg-theme-dark-only" />
              </>
            )}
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
