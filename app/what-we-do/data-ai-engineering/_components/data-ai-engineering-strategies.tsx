import Image from "next/image";
import { tgDelay } from "@/components/ui/home-ui";
import { ArrowForwardIcon, ArrowUpRightIcon } from "@/components/ui/icons";
import type { StrategiesSection } from "../_data/types";
import { FRAMEWORKS_LINK, FRAMEWORKS_TITLE } from "../_data/fallbacks";

// Frameworks (design: data-ai-engineering/_light/Frameworks.tsx): a sticky heading + link (left) and a 2×2 hairline
// grid of clickable framework cells (right). Names/descriptions come from the CMS strategies block (first four steps);
// each cell links to its step `link` (the OrbitAI ecosystem page while empty) and shows its CMS icon. Header: once the
// block's serviceLabel is filled the eyebrow/H2 are serviceLabel/title; until then the eyebrow is the block title and
// the H2 is the design's. The header link is the block's ctaLabel/ctaLink (design link while empty).
export function DataAiEngineeringStrategies({ section }: { section: StrategiesSection }) {
  const items = section.strategies.slice(0, 4);
  const header = section.hasEyebrowField ? { eyebrow: section.eyebrow, title: section.title } : { eyebrow: section.title, title: FRAMEWORKS_TITLE };
  const link = section.ctaLabel && section.ctaLink ? { label: section.ctaLabel, href: section.ctaLink } : FRAMEWORKS_LINK;

  return (
    <section className="tg-alt-band px-(--container-padding) py-[32px] lg:py-[120px]">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-20">
        <div className="flex w-full shrink-0 flex-col gap-5 lg:sticky lg:top-[120px] lg:w-[400px]">
          <p data-tg="rise-sm" className="tg-eyebrow flex items-start gap-3">
            <span className="tg-grad-text">{header.eyebrow}</span>
          </p>
          <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2">
            {header.title}
          </h2>
          <a href={link.href} data-tg="rise" style={tgDelay(160)} className="tg-grad-link inline-flex w-fit items-center gap-2 text-[18px] font-semibold leading-6">
            <span className="tg-grad-text">{link.label}</span>
            <ArrowForwardIcon fill="url(#tg-grad-deep-fill)" />
          </a>
        </div>

        <div data-tg="fade" className="tg-dai-fgrid min-w-0 flex-1 grid-cols-1 sm:grid-cols-2">
          <span aria-hidden="true" className="tg-dai-hair-h hidden sm:block" />
          <span aria-hidden="true" className="tg-dai-hair-v hidden sm:block" />
          {items.map((f, i) => (
            <a key={f.order} href={f.href || FRAMEWORKS_LINK.href} className="tg-dai-fcell" style={{ "--i": i } as React.CSSProperties}>
              <span className="flex items-center justify-between">
                <span className="flex size-8 shrink-0">
                  {f.icon && <Image src={f.icon.url} alt="" width={32} height={32} unoptimized className="tg-cms-icon tg-cms-icon-accent" style={{ width: 32, height: 32 }} />}
                </span>
                <ArrowUpRightIcon className="tg-dai-farrow" width={20} height={20} fill="currentColor" />
              </span>
              <h3 className="tg-dai-ftitle">{f.name}</h3>
              <p className="tg-body-s text-secondary">{f.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
