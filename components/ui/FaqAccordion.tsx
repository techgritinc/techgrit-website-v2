"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowForwardIcon } from "@/components/ui/icons";

export type FaqAccordionItem = { id: string; question: string; answer: string; defaultOpen?: boolean };

/**
 * v2 FAQ (design: what-we-do/ai-modernization/_light/Faq.tsx): eyebrow + title + text link on the left, single-open
 * accordion on the right (button[aria-expanded] + region, height animates).
 * The older native-<details> `Faq.tsx` stays for pages not yet revamped.
 */
export default function FaqAccordion({
  eyebrow,
  title,
  items,
  linkLabel,
  linkHref,
}: {
  eyebrow?: string;
  title: string;
  items: FaqAccordionItem[];
  linkLabel?: string;
  linkHref?: string;
}) {
  const base = useId();
  const [open, setOpen] = useState<string | null>(items.find((i) => i.defaultOpen)?.id ?? null);
  if (!items.length) return null;

  return (
    <section className="tg-band px-(--container-padding) pb-[32px] pt-[32px] lg:pb-[120px] lg:pt-[120px]">
      <div className="flex flex-col gap-7 lg:flex-row lg:items-start lg:gap-24">
        <div className="flex w-full shrink-0 flex-col gap-6 lg:w-[496px]">
          {eyebrow && (
            <p data-tg="rise-sm" className="tg-eyebrow tg-grad-text m-0">
              {eyebrow}
            </p>
          )}
          <h2 data-tg="rise" style={{ ["--tg-d" as string]: "80ms" }} className="m-0 text-h2-fluid leading-[1.17] font-bold tracking-[-0.02em] text-primary">
            {title}
          </h2>
          {linkLabel && linkHref && (
            <Link data-tg="rise" style={{ ["--tg-d" as string]: "160ms" }} href={linkHref} className="inline-flex w-fit items-center gap-2 text-[18px] font-semibold leading-6 no-underline">
              <span className="tg-grad-text">{linkLabel}</span>
              <ArrowForwardIcon className="tg-link-arrow" width={16} height={16} fill="url(#tg-grad-deep)" />
            </Link>
          )}
        </div>

        <div data-tg="rise" style={{ ["--tg-d" as string]: "120ms" }} className="min-w-0 flex-1 border-t border-border-14">
          {items.map((item) => {
            const isOpen = open === item.id;
            const panelId = `${base}-p-${item.id}`;
            const headId = `${base}-h-${item.id}`;
            const answer = item.answer?.trim() ?? "";
            return (
              <div key={item.id} className="tg-acc" data-open={isOpen}>
                <h3 className="m-0">
                  <button type="button" id={headId} className="tg-acc-head" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpen(isOpen ? null : item.id)}>
                    <span className="tg-acc-q min-w-0 flex-1 text-[clamp(16px,0.4vw+14.2px,21px)] font-semibold leading-[1.3] tracking-[-0.6px] max-tg-md:tracking-[-0.48px] max-tg-sm:tracking-[-0.42px]">{item.question}</span>
                    <span className="tg-acc-toggle" aria-hidden="true">
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                        <path d="M3 8h10" />
                        {!isOpen && <path d="M8 3v10" />}
                      </svg>
                    </span>
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={headId} className="tg-acc-panel">
                  <div>
                    <p className="tg-acc-body m-0 whitespace-pre-line text-sm leading-6 text-secondary">{answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
