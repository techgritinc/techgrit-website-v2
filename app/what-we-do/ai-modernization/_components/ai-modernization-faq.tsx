"use client";

import { useId, useState } from "react";
import { HomeEyebrow, HomeGradLink, tgDelay } from "@/components/ui/home-ui";
import { MinusIcon, PlusIcon } from "@/components/ui/icons";
import type { FaqSection } from "../_data/types";

// FAQ: heading + "Talk to an architect" link (left), single-open accordion (right). The panel height animates
// 240ms ease-out; the first item starts open.
export function AiModernizationFaq({ section }: { section: FaqSection }) {
  const base = useId();
  // The link under the heading comes only from the CMS (PD-FAQ → ctaLabel / ctaLink); omitted when empty.
  const link = section.ctaLabel && section.ctaLink ? { label: section.ctaLabel, href: section.ctaLink } : null;
  const [open, setOpen] = useState<string | null>(section.items.find((i) => i.defaultOpen)?.id ?? null);

  return (
    <section className="px-(--container-padding) pb-9 pt-10 lg:pb-[120px]">
      <div className="flex flex-col gap-7 lg:flex-row lg:items-start lg:gap-24">
        <div className="flex w-full shrink-0 flex-col gap-6 lg:w-[496px]">
          <HomeEyebrow>{section.eyebrow}</HomeEyebrow>
          <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2">
            {section.title}
          </h2>
          {link && <HomeGradLink href={link.href} label={link.label} sizeClass="w-fit text-[18px]" style={tgDelay(160)} />}
        </div>

        <div data-tg="rise" style={tgDelay(120)} className="min-w-0 flex-1 border-t border-border-14">
          {section.items.map((item) => {
            const isOpen = open === item.id;
            const panelId = `${base}-p-${item.id}`;
            const headId = `${base}-h-${item.id}`;
            return (
              <div key={item.id} className="tg-am-acc" data-open={isOpen}>
                <h3 className="m-0">
                  <button
                    type="button"
                    id={headId}
                    className="tg-am-acc-head"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : item.id)}
                  >
                    <span className="tg-am-acc-q tg-h5 min-w-0 flex-1">{item.question}</span>
                    <span className="tg-am-acc-toggle" aria-hidden="true">
                      {isOpen ? <MinusIcon width={16} height={16} /> : <PlusIcon width={16} height={16} />}
                    </span>
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={headId} className="tg-am-acc-panel">
                  <div>
                    <p className="tg-am-acc-body tg-body-s whitespace-pre-line text-secondary">{item.answer}</p>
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
