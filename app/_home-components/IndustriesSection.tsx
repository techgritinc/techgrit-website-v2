"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRightIcon, ArrowUpRightStrokeIcon } from "@/components/ui/icons";
import type { FutureIndustryData } from "@/cms/api/home/future-industry";
import { HomeEyebrow, HomeGradLink, tgDelay } from "@/components/ui/home-ui";

// S6 · Industries (design: app/_home-light/Industries.tsx). The header pins beside the rows on desktop;
// hovering a row adds the orange wash, turns the title gradient and fills the arrow circle.
export default function IndustriesSection({ data }: { data: FutureIndustryData }) {
  const [active, setActive] = useState(0);
  const rows = data.industries.map((i) => ({ id: i.id, title: i.title, description: i.description, href: i.href, icon: i.icon }));
  if (!rows.length) return null;

  return (
    <section
      id="industries"
      className="flex flex-col gap-7 border-y border-border-subtle bg-section-alt px-(--container-padding) py-10 sm:py-12 lg:flex-row lg:items-start lg:gap-20 lg:py-[120px]"
    >
      <div className="flex w-full flex-col items-start gap-4 lg:sticky lg:top-[120px] lg:w-[420px] lg:shrink-0 lg:gap-5">
        {data.tagline && <HomeEyebrow>{data.tagline}</HomeEyebrow>}
        <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2">
          {data.title}
        </h2>
        {data.subtitle && (
          <p data-tg="rise" style={tgDelay(160)} className="tg-body text-secondary">
            {data.subtitle}
          </p>
        )}
        {/* Label, link and arrow icon come only from the CMS; with no link published the control is omitted. */}
        {data.exploreLink && <HomeGradLink href={data.exploreLink} label={data.exploreLabel ?? ""} icon={data.exploreIcon} style={tgDelay(240)} />}
      </div>

      <div className="min-w-0 flex-1 border-t border-border-14" onMouseLeave={() => setActive(0)}>
        {rows.map((r, i) => {
          const on = active === i;
          return (
            <a
              key={r.id}
              href={r.href ?? undefined}
              data-tg="rise"
              data-active={on}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              style={tgDelay(i * 80)}
              className="tg-ind-row flex items-start gap-4 border-b border-border-14 py-6 sm:items-center sm:gap-8 sm:py-8"
            >
              {r.icon && <Image className="tg-cms-icon mt-1 shrink-0 sm:mt-0" src={r.icon.url} alt={r.icon.alt} width={28} height={28} />}
              <span className="flex min-w-0 flex-1 flex-col gap-2">
                <span className={`tg-h4 ${on ? "tg-grad-text" : ""}`}>{r.title}</span>
                <span className="tg-body-s max-w-[560px] text-secondary">{r.description}</span>
              </span>
              <span className="tg-ind-row-arrow hidden size-12 shrink-0 items-center justify-center rounded-full border border-border-ghost sm:flex">
                {on ? <ArrowRightIcon width={24} height={24} strokeWidth={1.6} /> : <ArrowUpRightStrokeIcon width={24} height={24} strokeWidth={1.6} />}
              </span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
