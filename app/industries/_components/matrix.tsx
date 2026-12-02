import SectionHeader from "@/components/ui/SectionHeader";
import { sectionWrap, rv, H3 } from "./section-wrap";

/** Connected systems / ecosystem (v2): category cards with pill lists. */
export function Matrix({ eyebrow, title, lede, categories, alt }: { eyebrow?: string; title: string; lede?: string; categories: { name: string; items: string[] }[]; alt?: boolean }) {
  return (
    <section className={sectionWrap(alt)}>
      <SectionHeader eyebrow={eyebrow} title={title} lede={lede} wide />
      <div data-tg="fade" className="mt-8 grid gap-5 sm:grid-cols-2 md:mt-12 xl:grid-cols-4">
        {categories.map((c, i) => (
          <article key={`${c.name}-${i}`} className="tg-mcard tg-rv flex flex-col gap-4 p-6" style={rv(i, 60)}>
            <h3 className={`${H3} text-[20px] leading-[26px]`}>{c.name}</h3>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {c.items.map((it) => (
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
