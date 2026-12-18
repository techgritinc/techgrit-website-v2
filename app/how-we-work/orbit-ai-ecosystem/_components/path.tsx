import Image from "next/image";
import { SparkleIcon } from "@/components/ui/icons";
import type { IntegratedPathSection } from "@/cms/types/orbit-ai-ecosystem-types";

const num = (i: number) => String(i + 1).padStart(2, "0");
const rv = (ms: number) => ({ ["--tg-d" as string]: `${ms}ms` });

/**
 * One integrated path (v2 hairline grid; design: orbit-ai-ecosystem/_light/Sections.tsx `Path`): sticky intro on the left from 1140, the CMS cells (number, optional
 * CMS icon, title, description) as a hairline grid, plus an optional closing cell in the brand gradient (CMS result label + text).
 */
export function OrbitAiPath({ section }: { section: IntegratedPathSection }) {
  return (
    <section className="px-(--container-padding) py-[32px] lg:py-[120px]">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:gap-20">
        <div className="flex w-full shrink-0 flex-col gap-5 lg:sticky lg:top-[120px] lg:w-[400px]">
          <p data-tg="rise-sm" className="tg-eyebrow m-0">
            <span className="tg-grad-text">{section.eyebrow}</span>
          </p>
          <h2 data-tg="rise" style={rv(80)} className="m-0 text-h2-fluid leading-[1.17] font-bold tracking-[-0.02em] text-primary">
            {section.title}
          </h2>
          <p data-tg="rise" style={rv(160)} className="m-0 text-body-fluid leading-[1.55] text-secondary">
            {section.subtitle}
          </p>
        </div>
        <div data-tg="fade" className="tg-hgrid min-w-0 flex-1 grid-cols-1 sm:grid-cols-2">
          {section.features.map((f, i) => (
            <div key={f.id} className="tg-hcell tg-rv" style={rv(300 + i * 80)}>
              <span className="flex items-center justify-between">
                {f.icon ? <Image src={f.icon.url} alt={f.icon.alternativeText} width={32} height={32} className="tg-cms-icon tg-cms-icon-accent h-8 w-8" unoptimized /> : <span />}
                <span className="tg-mono-label text-muted">{num(i)}</span>
              </span>
              <h3 className="tg-htitle m-0 w-fit text-h3-fluid leading-[1.2] font-semibold tracking-[-0.5px] text-primary">{f.title}</h3>
              <p className="m-0 text-sm leading-6 text-secondary">{f.subtitle}</p>
            </div>
          ))}
          {section.resultText && (
            <div className="tg-hcell tg-hcell-own tg-hcell-result tg-on-orange tg-rv" style={rv(300 + section.features.length * 80)}>
              <SparkleIcon width={32} height={32} fill="var(--color-badge-text)" />
              {section.resultLabel && <span className="tg-eyebrow block text-badge-text-75">{section.resultLabel}</span>}
              <p className="m-0 text-[22px] leading-[30px] font-semibold">{section.resultText}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
