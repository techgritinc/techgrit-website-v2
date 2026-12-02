import Image from "next/image";
import { HomeEyebrow, tgDelay } from "@/components/ui/home-ui";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import type { IndustriesSection } from "../_data/types";
import { INDUSTRIES_LEDE } from "../_data/fallbacks";

// Industries: sticky header (left) + full-width hover rows (right) on the alt background. Rows come from the
// CMS; a row is a link when its step has `link` filled, otherwise it stays non-clickable but keeps the hover look.
export function AiModernizationIndustries({ section }: { section: IndustriesSection }) {
  return (
    <section className="border-y border-border-8 bg-section-alt px-(--container-padding) py-8 lg:py-[120px]">
      <div className="flex flex-col gap-7 lg:flex-row lg:items-start lg:gap-20">
        <div className="flex w-full shrink-0 flex-col gap-5 lg:sticky lg:top-[120px] lg:w-[420px]">
          <HomeEyebrow>{section.eyebrow}</HomeEyebrow>
          <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2">
            {section.title}
          </h2>
          <p data-tg="rise" style={tgDelay(160)} className="tg-body text-secondary">
            {section.description || INDUSTRIES_LEDE}
          </p>
        </div>

        <div className="min-w-0 flex-1 border-t border-border-14">
          {section.industries.map((ind, i) => {
            const inner = (
              <>
                {ind.icon && (
                  <Image
                    src={ind.icon.url}
                    alt=""
                    width={32}
                    height={32}
                    unoptimized
                    className="tg-cms-icon tg-am-ind-ico shrink-0"
                    style={{ width: 32, height: 32 }}
                  />
                )}
                <span className="flex min-w-0 flex-1 flex-col gap-2">
                  <span className="tg-am-ind-title tg-h3">{ind.name}</span>
                  <span className="tg-body-s max-w-[560px] text-secondary">{ind.description}</span>
                </span>
                <span className="tg-am-ind-arrow">
                  <ArrowUpRightIcon width={24} height={24} strokeWidth={1.8} />
                </span>
              </>
            );
            const style = tgDelay(i * 90);
            return ind.href ? (
              <a key={ind.order} href={ind.href} data-tg="rise" style={style} className="tg-am-ind">
                {inner}
              </a>
            ) : (
              <div key={ind.order} data-tg="rise" style={style} className="tg-am-ind" tabIndex={0}>
                {inner}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
