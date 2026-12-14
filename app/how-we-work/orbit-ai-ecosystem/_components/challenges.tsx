import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import { Bento, BentoFeature, BentoTile } from "@/components/ui/Bento";
import type { ChallengesSection } from "@/cms/types/orbit-ai-ecosystem-types";

const num = (i: number) => String(i + 1).padStart(2, "0");

/**
 * Built for real-world engineering (v2 bento; design: orbit-ai-ecosystem/_light/Sections.tsx `Challenges`): the CMS closing sentence (`extraTitle`) as the large
 * feature tile (label = CMS `blockers.name`) beside the CMS challenges as numbered tiles with their CMS icons. Without the sentence the tiles fill three columns.
 */
export function OrbitAiChallenges({ section }: { section: ChallengesSection }) {
  const feature = section.extraTitle;
  const odd = section.chips.length % 2 === 1;

  return (
    <section className="tg-band scroll-mt-24 px-(--container-padding) py-[32px] lg:py-[120px]">
      <SectionHeader eyebrow={section.eyebrow} title={section.title} lede={section.subtitle} wide />
      <Bento>
        {feature && (
          <BentoFeature label={section.label} spread>
            <p className="relative z-[1] m-0 text-h3-fluid leading-[1.2] font-semibold tracking-[-0.5px] text-primary">{feature}</p>
          </BentoFeature>
        )}
        <div className={`grid gap-5 sm:grid-cols-2 ${feature ? "" : "lg:grid-cols-3 xl:col-span-2"}`}>
          {section.chips.map((c, i) => (
            <BentoTile key={c.id} index={i} className={`flex min-h-[132px] flex-col gap-3 p-6 ${odd && i === section.chips.length - 1 ? "sm:col-span-2" : ""}`}>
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
