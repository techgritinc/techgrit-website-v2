import SectionHeader from "@/components/ui/SectionHeader";
import { sectionWrap, rv, H3 } from "./section-wrap";

/** "Why lenders" (v2): numbered hairline columns. */
export function Numbered({ eyebrow, title, lede, items, alt }: { eyebrow?: string; title: string; lede?: string; items: { n: string; title?: string; text: string }[]; alt?: boolean }) {
  const cols = items.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2 xl:grid-cols-4";
  return (
    <section className={sectionWrap(alt)}>
      <SectionHeader eyebrow={eyebrow} title={title} lede={lede} wide />
      <div data-tg="fade" className={`mt-8 grid gap-x-10 gap-y-7 md:mt-12 md:gap-y-10 ${cols}`}>
        {items.map((it, i) => (
          <div key={`${it.n}-${i}`} className="tg-req tg-rv flex flex-col gap-4 pt-7" style={rv(i, 80)}>
            <span className="tg-num tg-grad-text">{it.n}</span>
            {it.title && <h3 className={`${H3} text-[20px] leading-[26px]`}>{it.title}</h3>}
            <p className="m-0 text-sm leading-6 text-secondary">{it.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
