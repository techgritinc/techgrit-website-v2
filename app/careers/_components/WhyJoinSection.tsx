import Image from "next/image";
import type { Benefit } from "@/cms/types/careers-types";

/** Why join (v2): intro column left (sticky from xl), 2-column benefit tiles right. Icons are the CMS images. */
export function WhyJoinSection({ heading, subtitle, benefits }: { heading: string; subtitle: string; benefits: Benefit[] }) {
  return (
    <section id="why" className="px-(--container-padding) py-[32px] lg:py-[96px]">
      <div className="flex flex-col gap-6 xl:flex-row xl:gap-14">
        <div className="flex min-w-0 flex-col gap-5 xl:sticky xl:top-28 xl:w-[400px] xl:shrink-0 xl:self-start">
          <h2 data-tg="rise" className="m-0 text-h2-fluid leading-[1.17] font-bold tracking-[-0.02em] text-primary">
            {heading}
          </h2>
          {subtitle && (
            <p data-tg="rise" style={{ ["--tg-d" as string]: "100ms" }} className="m-0 text-body-fluid leading-[1.55] text-secondary">
              {subtitle}
            </p>
          )}
        </div>
        <ul data-tg="fade" className="m-0 grid min-w-0 flex-1 list-none gap-4 p-0 sm:grid-cols-2">
          {benefits.map((b, i) => (
            <li key={`${b.title}-${i}`} className="tg-rv flex" style={{ ["--tg-d" as string]: `${i * 60}ms` }}>
              <div className="tg-tile tg-tile-lift flex w-full gap-4 p-5 sm:p-6">
                <span className="tg-chipico self-start">
                  {b.icon && <Image className="tg-cms-icon tg-cms-icon-accent" src={b.icon.url} alt={b.icon.alt} width={24} height={24} />}
                </span>
                <span className="flex min-w-0 flex-col gap-1.5">
                  <span className="text-[19px] leading-6 font-semibold text-primary">{b.title}</span>
                  <span className="text-sm leading-6 text-secondary">{b.description}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
