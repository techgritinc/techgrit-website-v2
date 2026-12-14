import Image from "next/image";
import Link from "next/link";
import { tgDelay } from "@/components/ui/home-ui";
import { ArrowRightIcon, ArrowUpRightIcon } from "@/components/ui/icons";
import type { StrategiesSection } from "../_data/types";

// Frameworks: header with a gradient link, then a 4-up hairline grid of linked cells on the alt background. Names,
// descriptions come from the CMS approach steps; the cell icon is the step `icon` and the cell link the step `link`, else
// the block's own `ctaLink` (a plain, non-clickable cell when neither is set). Header H2 = `extraTitle`, link =
// `ctaLabel/ctaLink`; each is omitted when empty.
export function PlatformEngineeringStrategies({ section }: { section: StrategiesSection }) {
  const items = section.strategies.slice(0, 4);
  const link = section.ctaLabel && section.ctaLink ? { label: section.ctaLabel, href: section.ctaLink } : null;

  return (
    <section className="tg-band px-(--container-padding) py-10 sm:py-12 lg:py-[120px]">
      <div className="flex flex-col gap-7 md:gap-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="flex max-w-[760px] flex-col gap-5">
            <p data-tg="rise-sm" className="tg-eyebrow tg-grad-text m-0">
              {section.title}
            </p>
            {section.headline && (
              <h2 data-tg="rise" style={tgDelay(80)} className="m-0 text-h2-fluid leading-[1.17] font-bold tracking-[-0.02em] text-primary">
                {section.headline}
              </h2>
            )}
          </div>
          {link && (
            <Link
              data-tg="rise"
              style={tgDelay(160)}
              href={link.href}
              className="tg-grad-link inline-flex w-fit items-center gap-2 text-[18px] leading-6 font-semibold no-underline"
            >
              <span className="tg-grad-text">{link.label}</span>
              <ArrowRightIcon width={16} height={16} strokeWidth={1.8} stroke="url(#tg-grad-deep)" />
            </Link>
          )}
        </div>

        <div data-tg="fade" className="tg-pe-fgrid">
          {items.map((f, i) => {
            const icon = f.icon?.url;
            const href = f.href ?? section.ctaLink;
            const cell = (
              <>
                <span className="flex items-center justify-between">
                  {icon ? (
                    <Image src={icon} alt="" width={32} height={32} unoptimized className="tg-cms-icon tg-cms-icon-accent" style={{ width: 32, height: 32 }} />
                  ) : (
                    <span aria-hidden="true" />
                  )}
                  <ArrowUpRightIcon width={20} height={20} className="tg-pe-farrow text-muted" />
                </span>
                <h3 className="tg-pe-fname">{f.name}</h3>
                <p className="tg-body-s m-0 text-secondary">{f.description}</p>
              </>
            );
            return href ? (
              <Link key={f.order} href={href} className="tg-pe-fcell" style={{ ["--i" as string]: i }}>
                {cell}
              </Link>
            ) : (
              <div key={f.order} className="tg-pe-fcell" style={{ ["--i" as string]: i }}>
                {cell}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
