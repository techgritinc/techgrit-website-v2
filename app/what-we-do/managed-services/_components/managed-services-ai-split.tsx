import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import { tgDelay } from "@/components/ui/home-ui";
import { CircleCheckIcon } from "@/components/ui/icons";
import type { IntroSection } from "../_data/types";

// AI handles / engineers own (second challenge block). Eyebrow, the H2 (block `title`), the header lede (CMS headline
// sentence), the two lists (block → columns: heading, heading icon, lines), the "Together" label and its chips all come
// from the CMS, each omitted when empty. The heading icon is the column's CMS `icon`: the circle is always laid out at its
// design size and stays empty until an icon is uploaded. The first column gets the soft orange circle with an orange glyph,
// the second the solid orange circle with a dark glyph (design rule, by position).
export function ManagedServicesAiSplit({ section }: { section: IntroSection }) {
  const together = section.chipsLabel.trim();
  const columns = section.columns.slice(0, 2).map((c) => ({ id: c.id, name: c.name, icon: c.icon, items: c.items.map((i) => i.label) }));

  return (
    <section className="tg-band px-(--container-padding) py-10 sm:py-12 lg:py-[120px]">
      <SectionHeader eyebrow={section.eyebrow} title={section.heading} lede={section.extraTitle} />

      {columns.length > 0 && (
        <div data-tg="settle" className="tg-ms-split mt-7 lg:mt-12">
          {columns.map((col, c) => {
            const own = c === 1;
            return (
              <div key={col.id} className={`tg-ms-side${own ? " tg-ms-side-own" : ""}`}>
                <div className="flex items-center gap-[14px]">
                  <span className={`tg-ms-ico ${own ? "bg-brand-70" : "bg-overlay-orange-12"}`}>
                    {col.icon && (
                      <Image
                        src={col.icon.url}
                        alt=""
                        width={24}
                        height={24}
                        className={own ? "tg-ms-ico-ink" : "tg-cms-icon tg-cms-icon-accent"}
                        style={{ width: 24, height: 24 }}
                      />
                    )}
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
      )}

      {section.chips.length > 0 && (
        <div className="mt-8 flex flex-wrap items-center gap-[10px] pt-2">
          {together && (
            <p data-tg="fade" className="tg-eyebrow m-0 text-muted">
              {together}
            </p>
          )}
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
