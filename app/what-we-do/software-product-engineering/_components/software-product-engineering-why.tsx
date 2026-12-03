import Image from "next/image";
import { tgDelay } from "@/components/ui/home-ui";
import type { WhySection } from "../_data/types";
import { WHY_HIGHLIGHT, WHY_STATEMENT_FALLBACK } from "../_data/fallbacks";

// Why TechGrit (design: software-product-engineering/_light/WhyList.tsx). The CMS "Why Choose TechGrit?" block has 7
// steps: the first six are the numbered reasons (with their CMS icons), the last is the statement headline (title)
// and sub-line (subtitle). The gradient phrase is the block's highlightTitle (design phrase while empty); if the copy
// no longer contains it the statement renders without a highlight.

export function SoftwareProductEngineeringWhy({ section }: { section: WhySection }) {
  const statement = section.tiles.length > 6 ? section.tiles[section.tiles.length - 1] : undefined;
  const reasons = statement ? section.tiles.slice(0, section.tiles.length - 1) : section.tiles;
  const title = (statement?.title ?? "").trim().replace(/\.$/, "");
  const HIGHLIGHT = (section.highlight || WHY_HIGHLIGHT).trim().replace(/[.s]+$/, "").toLowerCase();
  const i = HIGHLIGHT ? title.toLowerCase().indexOf(HIGHLIGHT) : -1;

  return (
    <section className="px-(--container-padding) py-[32px] lg:py-[120px]">
      <div className="flex flex-col gap-8 lg:flex-row lg:gap-[96px]">
        <div className="flex w-full shrink-0 flex-col gap-6 lg:sticky lg:top-[120px] lg:h-fit lg:w-[520px]">
          <p data-tg="rise-sm" className="tg-eyebrow tg-grad-text">
            {section.title}
          </p>
          {statement && (
            <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2">
              {i === -1 ? (
                <>{title}.</>
              ) : (
                <>
                  {title.slice(0, i)}
                  <span className="tg-grad-text">{title.slice(i, i + HIGHLIGHT.length)}</span>
                  {title.slice(i + HIGHLIGHT.length)}.
                </>
              )}
            </h2>
          )}
          <p data-tg="rise" style={tgDelay(160)} className="tg-body-s max-w-[480px] text-secondary">
            {statement?.description?.trim() || WHY_STATEMENT_FALLBACK}
          </p>
        </div>

        <ol className="m-0 min-w-0 flex-1 list-none border-t border-border-12 p-0">
          {reasons.map((r, idx) => (
            <li key={r.order} data-tg="rise" style={tgDelay(120 + idx * 70)} className="tg-spe-reason">
              <span className="tg-mono-label w-5 shrink-0 text-muted">{String(idx + 1).padStart(2, "0")}</span>
              {r.icon && (
                <span className="tg-spe-reason-ico flex shrink-0">
                  <Image src={r.icon.url} alt="" width={24} height={24} unoptimized className="tg-cms-icon tg-cms-icon-accent" style={{ width: 24, height: 24 }} />
                </span>
              )}
              <span className="tg-spe-reason-title tg-h5 min-w-0">{r.title}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
