"use client";

import { useId, useState } from "react";
import { HomeEyebrow, HomeGradLink, tgDelay } from "@/components/ui/home-ui";
import { MinusIcon, PlusIcon } from "@/components/ui/icons";

// v2 What We Do FAQ (promoted from AI-Modernization, now shared by AI-Modernization, Software Product Engineering and
// Data & AI Engineering): heading + gradient link (left), single-open accordion (right). The panel height animates
// 240ms ease-out; the first item starts open. The link comes from the CMS FAQ block (ctaLabel/ctaLink) and is omitted
// when those fields are empty. `fallbackLink` is legacy: only the AI-Accelerated Modernization page still passes it (its
// removal lives on that page's own branch); every other page leaves it out. `variant="band"` is the AI Strategy / Startups FaqBlock treatment (alt band, 32px / 120px from lg padding). `variant="alt"` is the Data & AI treatment:
// section-alt background, hairlines top and bottom and a 72px (120px from lg) vertical padding.
export type ServiceFaqSection = {
  eyebrow: string;
  title: string;
  ctaLabel?: string;
  ctaLink?: string;
  items: { id: string; question: string; answer: string; defaultOpen?: boolean }[];
};

export default function ServiceFaq({
  section,
  fallbackLink,
  variant = "default",
}: {
  section: ServiceFaqSection;
  fallbackLink?: { label: string; href: string };
  variant?: "default" | "alt" | "band";
}) {
  const base = useId();
  const link = section.ctaLabel?.trim() && section.ctaLink?.trim() ? { label: section.ctaLabel, href: section.ctaLink } : (fallbackLink ?? null);
  const [open, setOpen] = useState<string | null>(section.items.find((i) => i.defaultOpen)?.id ?? null);

  return (
    <section
      className={
        variant === "alt"
          ? "tg-alt-band px-(--container-padding) py-[72px] lg:py-[120px]"
          : variant === "band"
            ? "tg-alt-band px-(--container-padding) py-8 lg:py-[120px]"
            : "px-(--container-padding) pb-9 pt-10 lg:pb-[120px]"
      }
    >
      <div className="flex flex-col gap-7 lg:flex-row lg:items-start lg:gap-24">
        <div className="flex w-full shrink-0 flex-col gap-6 lg:w-[496px]">
          <HomeEyebrow>{section.eyebrow}</HomeEyebrow>
          <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2">
            {section.title}
          </h2>
          {link && <HomeGradLink arrow="phosphor" href={link.href} label={link.label} sizeClass="w-fit text-[18px]" style={tgDelay(160)} />}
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
