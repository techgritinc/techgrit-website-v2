import SectionHeader from "@/components/ui/SectionHeader";
import { tgDelay } from "@/components/ui/home-ui";
import { CircleCheckIcon, RobotIcon, UsersThreeIcon } from "@/components/ui/icons";
import type { IntroSection } from "../_data/types";
import { SPLIT_COLUMNS, SPLIT_TITLE, SPLIT_TOGETHER } from "../_data/fallbacks";

// AI handles / engineers own (second challenge block). Eyebrow, the header lede (CMS headline sentence) and the
// "Together" chips come from the CMS. The H2 / chip label switch to the CMS values together once block `title` is filled;
// the two lists come from block → columns (schema change), falling back to the design's lists while it is empty.
// The two heading glyphs (robot / people) are fixed UI framing for "AI" vs "Engineers", not content icons.
export function ManagedServicesAiSplit({ section }: { section: IntroSection }) {
  const cmsHeading = section.heading.length > 0;
  const title = cmsHeading ? section.heading : SPLIT_TITLE;
  const together = (cmsHeading && section.chipsLabel.trim()) || SPLIT_TOGETHER;
  const columns = section.columns.length >= 2
    ? section.columns.slice(0, 2).map((c) => ({ id: c.id, name: c.name, items: c.items.map((i) => i.label) }))
    : SPLIT_COLUMNS;

  return (
    <section className="tg-band px-(--container-padding) py-10 sm:py-12 lg:py-[120px]">
      <SectionHeader eyebrow={section.eyebrow} title={title} lede={section.extraTitle} />

      <div data-tg="settle" className="tg-ms-split mt-7 lg:mt-12">
        {columns.map((col, c) => {
          const own = c === 1;
          return (
            <div key={col.id} className={`tg-ms-side${own ? " tg-ms-side-own" : ""}`}>
              <div className="flex items-center gap-[14px]">
                <span className={`tg-ms-ico ${own ? "bg-brand-70 text-badge-text" : "bg-overlay-orange-12"}`}>
                  {own ? <UsersThreeIcon width={24} height={24} fill="currentColor" /> : <RobotIcon width={24} height={24} fill="url(#tg-grad-deep-fill)" />}
                </span>
                <h3 className="m-0 text-[26px] font-semibold leading-[32px] tracking-[-0.5px] text-primary sm:text-[32px] sm:leading-[38px]">{col.name}</h3>
              </div>
              <ul className="m-0 list-none p-0">
                {col.items.map((t, i) => (
                  <li key={t} className={`tg-ms-row${own ? " tg-ms-row-own" : ""}`} style={{ ["--i" as string]: i }}>
                    <CircleCheckIcon width={20} height={20} fill="url(#tg-grad-deep-fill)" className="flex-none" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {section.chips.length > 0 && (
        <div className="mt-8 flex flex-wrap items-center gap-[10px] pt-2">
          <p data-tg="fade" className="tg-eyebrow m-0 text-muted">
            {together}
          </p>
          {section.chips.map((c, i) => (
            <span
              key={c.id}
              data-tg="fade"
              style={tgDelay(200 + i * 40)}
              className="tg-caption rounded-full border border-border-14 bg-glass px-[14px] py-2 text-primary"
            >
              {c.label}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}
