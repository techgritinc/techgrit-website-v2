import SectionHeader from "@/components/ui/SectionHeader";
import { Bento, BentoFeature, BentoTile } from "@/components/ui/Bento";
import { SparkleIcon } from "@/components/ui/icons";
import type { PhaseZeroSection } from "@/cms/types/discovery-sprints-types";

const num = (i: number) => String(i + 1).padStart(2, "0");
const paras = (s: string) =>
  s
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

/**
 * What is Phase Zero (v2 bento; design: discovery-sprints/_light/Sections.tsx `PhaseZero`): header + statement paragraphs, then a feature card
 * (CMS card) beside the optional tiles (CMS: the block's further features). The eyebrow is shown only when it differs from the title (the CMS repeats it).
 */
export function DiscoverySprintsPhaseZero({ section }: { section: PhaseZeroSection }) {
  const eyebrow = section.eyebrow.trim().toLowerCase() === section.title.trim().toLowerCase() ? undefined : section.eyebrow;
  const body = paras(section.subtitle);

  return (
    <section className="scroll-mt-24 px-(--container-padding) py-[32px] lg:py-[120px]">
      {/* The first CMS paragraph is part of the same sub-title as the ones below it, so it stays under the title at every width
          (the mobile/tablet layout) instead of moving beside it from lg; the whole block is centred. */}
      <SectionHeader eyebrow={eyebrow} title={section.title} lede={body[0]} wide stacked centered />
      {body.length > 1 && (
        <div className="mx-auto mt-8 flex max-w-[880px] flex-col gap-4 text-center">
          {body.slice(1).map((p, i) => (
            <p key={i} data-tg="rise" style={{ ["--tg-d" as string]: `${i * 60}ms` }} className="m-0 text-body-fluid leading-[1.55] text-secondary">
              {p}
            </p>
          ))}
        </div>
      )}
      <Bento>
        <BentoFeature label={section.cardTitle} spread>
          <p className="relative z-[1] m-0 text-h3-fluid leading-[1.2] font-semibold tracking-[-0.5px] text-primary">{section.cardDescription}</p>
        </BentoFeature>
        {section.tiles.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2">
            {section.tiles.map((t, i) => (
              <BentoTile key={t.id} index={i} step={80} className="flex min-h-[148px] flex-col gap-3 p-6">
                <div className="flex items-center justify-between">
                  <span className="tg-chipico">
                    <SparkleIcon width={24} height={24} fill="url(#tg-grad-deep)" />
                  </span>
                  <span className="tg-mono-label text-muted">{num(i)}</span>
                </div>
                <h3 className="m-0 font-heading-calibri text-[24px] leading-[30px] font-semibold tracking-[-0.02em] text-primary">{t.title}</h3>
                {t.description && <p className="m-0 text-sm leading-6 text-secondary">{t.description}</p>}
              </BentoTile>
            ))}
          </div>
        )}
      </Bento>
    </section>
  );
}
