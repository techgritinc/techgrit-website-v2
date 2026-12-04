"use client";

import { useId, useState } from "react";
import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import { CircleCheckIcon, MinusIcon, PlusIcon } from "@/components/ui/icons";
import type { CapabilitiesSection } from "../_data/types";

// Services accordion cards: eyebrow, H2, lede, each card's heading / description / "included" list and its icon come from
// the CMS `capabilities` block (the trailing "Services include:" lead-in is stripped). Single-open accordion; the first
// card starts open. The CMS card image is the icon; the design icon (by position) is a placeholder until it is uploaded.
const clean = (s: string) => s.replace(/\s*(?:our\s+)?(?:services|capabilities)\s+include:?\s*$/i, "").trim();

export function ManagedServicesCapabilities({ section }: { section: CapabilitiesSection }) {
  const base = useId();
  const items = section.capabilities;
  const [open, setOpen] = useState<string | null>(items[0]?.id ?? null);
  if (!items.length) return null;

  return (
    <section id="services" className="px-(--container-padding) py-10 sm:py-12 lg:py-[120px]">
      <SectionHeader eyebrow={section.eyebrow} title={section.title} lede={section.description} wide />

      <div data-tg="fade" className="tg-ms-cards mt-7 flex flex-col gap-3 md:mt-10">
        {items.map((c, i) => {
          const isOpen = open === c.id;
          const heading = c.title ?? c.stepLabel ?? "";
          const lede = clean(c.lede);
          const icon = c.icon?.url;
          const panelId = `${base}-p-${c.id}`;
          const headId = `${base}-h-${c.id}`;
          return (
            <div key={c.id} className="tg-ms-acc" data-open={isOpen} style={{ ["--i" as string]: i }}>
              <h3 className="m-0">
                <button
                  type="button"
                  id={headId}
                  className="tg-ms-acc-head"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? null : c.id)}
                >
                  <span className="tg-ms-num hidden sm:block">{String(i + 1).padStart(2, "0")}</span>
                  {icon && (
                    <span className="tg-ms-chip">
                      <Image src={icon} alt="" width={24} height={24} unoptimized className="tg-cms-icon tg-cms-icon-accent" style={{ width: 24, height: 24 }} />
                    </span>
                  )}
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="text-[19px] font-semibold leading-[26px] text-primary sm:text-[24px] sm:leading-[30px]">{heading}</span>
                    {!isOpen && lede && <span className="tg-body-s line-clamp-2 font-normal text-muted">{lede}</span>}
                  </span>
                  <span className="tg-ms-toggle" aria-hidden="true">
                    {isOpen ? <MinusIcon width={16} height={16} /> : <PlusIcon width={16} height={16} />}
                  </span>
                </button>
              </h3>
              <div id={panelId} role="region" aria-labelledby={headId} className="tg-ms-panel">
                <div>
                  <div className="tg-ms-body">
                    <p className="tg-body m-0 text-secondary lg:w-[420px] lg:flex-none">{lede}</p>
                    <ul className="tg-ms-incl">
                      {c.bullets.map((b) => (
                        <li key={b.id}>
                          <CircleCheckIcon width={20} height={20} fill="url(#tg-grad-deep-fill)" className="flex-none" />
                          {b.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
