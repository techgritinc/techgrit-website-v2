import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import { BentoTile } from "@/components/ui/Bento";
import type { ServiceDetailSection } from "@/cms/types/orbit-ai-ecosystem-types";

const num = (i: number) => String(i + 1).padStart(2, "0");

/**
 * What OrbitAI helps you achieve (v2; design: orbit-ai-ecosystem/_light/Sections.tsx `Achieve`): the CMS outcomes as numbered tiles with their CMS icons,
 * 1 column, 2 from 560, 3 from 1140. Eyebrow (CMS `serviceLabel`), heading, lede and tiles are all CMS.
 */
export function OrbitAiAchieve({ section }: { section: ServiceDetailSection }) {
  return (
    <section className="px-(--container-padding) py-[32px] lg:py-[120px]">
      <SectionHeader eyebrow={section.serviceLabel} title={section.title} lede={section.subtitle} />
      <div data-tg="fade" className="mt-8 grid gap-5 sm:grid-cols-2 md:mt-12 lg:grid-cols-3">
        {section.steps.map((s, i) => (
          <BentoTile key={s.id} index={i} step={80} className="flex min-h-[204px] flex-col gap-3 p-7">
            <div className="flex items-center justify-between">
              {s.icon ? (
                <span className="tg-chipico">
                  <Image src={s.icon.url} alt={s.icon.alternativeText} width={22} height={22} className="tg-cms-icon tg-cms-icon-accent" unoptimized />
                </span>
              ) : (
                <span />
              )}
              <span className="tg-mono-label text-muted">{num(i)}</span>
            </div>
            <h3 className="m-0 font-heading-calibri text-[24px] leading-[30px] font-semibold tracking-[-0.02em] text-primary">{s.title}</h3>
            <p className="m-0 text-sm leading-6 text-secondary">{s.subtitle}</p>
          </BentoTile>
        ))}
      </div>
    </section>
  );
}
