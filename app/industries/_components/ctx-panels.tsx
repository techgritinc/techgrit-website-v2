import SectionHeader from "@/components/ui/SectionHeader";
import { sectionWrap, rv, H3 } from "./section-wrap";

/** Operating-context panels (v2): titled groups of pills. */
export function CtxPanels({ eyebrow, title, lede, groups, alt }: { eyebrow?: string; title: string; lede?: string; groups: { title: string; items: string[] }[]; alt?: boolean }) {
  return (
    <section className={sectionWrap(alt)}>
      <SectionHeader eyebrow={eyebrow} title={title} lede={lede} wide />
      <div data-tg="fade" className="mt-8 grid gap-5 md:mt-12 md:grid-cols-2 xl:grid-cols-3">
        {groups.map((g, i) => (
          <article key={`${g.title}-${i}`} className="tg-mcard tg-rv flex flex-col gap-4 p-6" style={rv(i, 80)}>
            <h3 className={`${H3} text-[20px] leading-[26px]`}>{g.title}</h3>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {g.items.map((it) => (
                <li key={it} className="tg-caption rounded-pill border border-border-14 bg-glass px-3 py-[6px] text-primary">
                  {it}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
