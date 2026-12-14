import Image from "next/image";
import HeroVisual from "@/components/ui/HeroVisual";
import { HomeEyebrow, tgDelay } from "@/components/ui/home-ui";
import type { SectionImage, WhySection } from "../_data/types";
import { SCAN_VISUAL_FALLBACK } from "../_data/fallbacks";

// Why AI-assisted (bento): a large discovery tile (CMS codebase-scan visual), a tall transformation tile and
// three benefit rows. Titles / descriptions / icons come from the CMS (tile order: discovery, transformation,
// then the benefits). The scan visual is a GIF from the CMS (light/dark × mobile/tablet/desktop group), so the
// design's grid cells are not ported.
function TileIcon({ icon, size }: { icon: SectionImage | null; size: number }) {
  if (!icon) return null;
  return (
    <Image src={icon.url} alt="" width={size} height={size} unoptimized className="tg-cms-icon tg-cms-icon-accent shrink-0" style={{ width: size, height: size }} />
  );
}

export function AiModernizationWhy({ section }: { section: WhySection }) {
  const [discovery, transform, ...benefits] = section.tiles;
  if (!discovery) return null;
  const scan = section.visual ?? (section.image ? null : SCAN_VISUAL_FALLBACK);

  return (
    <section className="px-(--container-padding) pb-9 pt-10 lg:pb-[120px]">
      <div className="flex flex-col gap-5">
        <HomeEyebrow>{section.eyebrow}</HomeEyebrow>
        <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2 max-w-[900px]">
          {section.title}
        </h2>
      </div>

      <div className="mt-9 flex flex-col gap-6 md:mt-14 lg:flex-row lg:items-stretch">
        <div
          data-tg="rise"
          style={tgDelay(120)}
          className="tg-am-tile relative flex min-w-0 flex-1 flex-col gap-5 overflow-hidden rounded-[32px] border border-border-faint bg-ink-card p-6 sm:p-10"
        >
          <span
            aria-hidden="true"
            className="tg-am-tile-glow pointer-events-none absolute left-1/2 top-1/2 h-[200px] w-[620px] -translate-x-1/2 -translate-y-1/2"
          />
          <div className="relative flex flex-col gap-3">
            <TileIcon icon={discovery.icon} size={32} />
            <h3 className="tg-h3">{discovery.title}</h3>
            <p className="tg-body text-secondary">{discovery.description}</p>
          </div>
          {/* CMS first: the light/dark × device visual group, then the single `image`, then the design screenshot
              placeholder (only while both CMS fields are empty). */}
          {scan ? (
            <div className="relative" aria-hidden="true">
              <HeroVisual sources={scan} fluid />
            </div>
          ) : (
            section.image && (
              <div className="relative" aria-hidden="true">
                <Image
                  src={section.image.url}
                  alt=""
                  width={section.image.width}
                  height={section.image.height}
                  unoptimized
                  className="h-auto w-full"
                />
              </div>
            )
          )}
          {section.legend && section.legend.length > 0 && (
            <div className="relative flex flex-wrap items-center gap-5">
              {section.legend.slice(0, 3).map((label, i) => (
                <span key={label} className="flex items-center gap-2">
                  <span aria-hidden="true" className={`tg-am-key tg-am-key-${i + 1} h-[10px] w-[10px] rounded-[2px]`} />
                  <span className="tg-caption text-muted">{label}</span>
                </span>
              ))}
            </div>
          )}
        </div>

        {transform && (
          <div
            data-tg="rise"
            style={tgDelay(220)}
            className="tg-am-tile flex w-full shrink-0 flex-col justify-between gap-8 rounded-[32px] border border-border-faint bg-ink-card p-6 sm:p-10 md:gap-12 lg:w-[440px]"
          >
            <TileIcon icon={transform.icon} size={32} />
            <div className="flex flex-col gap-3">
              <h3 className="tg-h3">{transform.title}</h3>
              <p className="tg-body text-secondary">{transform.description}</p>
            </div>
          </div>
        )}
      </div>

      {benefits.length > 0 && (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {benefits.map((b, i) => (
            <div key={b.order} data-tg="rise" style={tgDelay(i * 100)} className="tg-am-benefit flex flex-col gap-3 pr-6 pt-7">
              <div className="flex items-center gap-3">
                <TileIcon icon={b.icon} size={24} />
                <h3 className="tg-h4">{b.title}</h3>
              </div>
              <p className="tg-body-s text-secondary">{b.description}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
