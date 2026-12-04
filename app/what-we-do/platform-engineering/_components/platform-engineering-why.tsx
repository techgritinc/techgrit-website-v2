import Image from "next/image";
import { tgDelay } from "@/components/ui/home-ui";
import type { WhySection } from "../_data/types";

// Why platform engineering matters: sticky header (left) + five numbered rows (right). Row title / description / icon
// come from the CMS approach steps. H2 + lede are the CMS `extraTitle` / `subtitle`, each omitted when empty.
export function PlatformEngineeringWhy({ section }: { section: WhySection }) {
  const items = section.tiles.slice(0, 5);
  if (!items.length) return null;

  return (
    <section className="px-(--container-padding) py-10 sm:py-12 lg:py-[120px]">
      <div className="flex flex-col gap-7 lg:flex-row lg:items-start lg:gap-24">
        <div className="flex w-full shrink-0 flex-col gap-5 lg:sticky lg:top-[120px] lg:w-[420px]">
          <p data-tg="rise-sm" className="tg-eyebrow tg-grad-text m-0">
            {section.title}
          </p>
          {section.headline && (
            <h2 data-tg="rise" style={tgDelay(80)} className="m-0 text-h2-fluid leading-[1.17] font-bold tracking-[-0.02em] text-primary">
              {section.headline}
            </h2>
          )}
          {section.lede && (
            <p data-tg="rise" style={tgDelay(160)} className="tg-body m-0 whitespace-pre-line text-secondary">
              {section.lede}
            </p>
          )}
        </div>

        <ol className="tg-pe-why-list m-0 min-w-0 flex-1 list-none p-0">
          {items.map((t, i) => (
            <li key={t.order} data-tg="rise-sm" style={tgDelay(i * 80)} className="tg-pe-why-row">
              <span className="tg-pe-num" aria-hidden="true">
                0<span data-count={i + 1}>{i + 1}</span>
              </span>
              <div className="flex min-w-0 flex-1 flex-col gap-2">
                <h3 className="m-0 text-[20px] leading-[26px] font-semibold text-primary sm:text-[24px] sm:leading-[30px]">{t.title}</h3>
                {t.description && <p className="tg-body-s m-0 text-secondary">{t.description}</p>}
              </div>
              {t.icon && <Image src={t.icon.url} alt="" width={32} height={32} unoptimized className="tg-cms-icon tg-pe-why-ico" style={{ width: 32, height: 32 }} />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
