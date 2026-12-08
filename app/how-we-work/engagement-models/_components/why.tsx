import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import { Bento, BentoFeature, BentoTile } from "@/components/ui/Bento";
import type { WhySection } from "@/cms/types/engagement-models-types";

const num = (i: number) => String(i + 1).padStart(2, "0");

/** Framework names inside the CMS sentence ("…including PRISM™, 4D™, AI IMPACT™, and OrbitAI™"). */
const frameworkNames = (text: string) =>
  text
    .split(/,|\band\b/)
    .map((p) => p.trim().replace(/^including\s+/i, ""))
    .filter((p) => p.endsWith("™"));

/**
 * Why TechGrit (v2 bento; design: engagement-models/_light/Sections.tsx `Why`): the CMS point that names the frameworks becomes the large feature tile
 * (label = CMS `blockers.name`, pills parsed from its text), the other points become numbered tiles with their CMS icons.
 */
export function EngagementModelsWhy({ section }: { section: WhySection }) {
  const fw = section.chips.find((c) => /PRISM|OrbitAI/i.test(c.label));
  const tiles = section.chips.filter((c) => c !== fw);
  const names = fw ? frameworkNames(fw.label) : [];

  return (
    <section className="scroll-mt-24 px-(--container-padding) py-[32px] lg:py-[120px]">
      <SectionHeader eyebrow={section.eyebrow} title={section.title} lede={section.description} wide />
      <Bento>
        {fw && (
          <BentoFeature label={section.label} spread>
            <p className="relative z-[1] m-0 text-h3-fluid leading-[1.2] font-semibold tracking-[-0.5px] text-primary">{fw.label.split(/[,:]/)[0]}</p>
            {names.length > 0 && (
              <ul className="relative z-[1] m-0 flex list-none flex-wrap gap-[10px] p-0">
                {names.map((f) => (
                  <li key={f} className="tg-caption rounded-pill border border-border-orange-40 bg-overlay-orange-08 px-[14px] py-2 text-primary">
                    {f}
                  </li>
                ))}
              </ul>
            )}
          </BentoFeature>
        )}
        <div className={`grid gap-5 sm:grid-cols-2 ${fw ? "" : "lg:grid-cols-3 xl:col-span-2"}`}>
          {tiles.map((c, i) => (
            <BentoTile key={c.id} index={i} className="flex min-h-[148px] flex-col gap-3 p-6">
              <div className="flex items-center justify-between">
                {c.icon ? (
                  <span className="tg-chipico">
                    <Image src={c.icon.url} alt={c.icon.alternativeText} width={22} height={22} className="tg-cms-icon tg-cms-icon-accent" unoptimized />
                  </span>
                ) : (
                  <span />
                )}
                <span className="tg-mono-label text-muted">{num(i)}</span>
              </div>
              <p className="m-0 text-[20px] leading-[26px] font-semibold text-primary">{c.label}</p>
            </BentoTile>
          ))}
        </div>
      </Bento>
    </section>
  );
}
