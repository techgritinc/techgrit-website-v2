import SectionHeader from "@/components/ui/SectionHeader";
import { sectionWrap, rv } from "./section-wrap";

/** Solutions we support (v2): pill cloud. */
export function ChipCloud({ eyebrow, title, lede, items, alt }: { eyebrow?: string; title: string; lede?: string; items: string[]; alt?: boolean }) {
  return (
    <section className={sectionWrap(alt)}>
      <SectionHeader eyebrow={eyebrow} title={title} lede={lede} wide />
      <ul data-tg="fade" className="m-0 mt-8 flex list-none flex-wrap gap-3 p-0 md:mt-12">
        {items.map((c, i) => (
          <li key={`${c}-${i}`} className="tg-pill tg-rv bg-(--tg-bg-surface) px-5 py-3 text-sm leading-6" style={rv(i, 30)}>
            {c}
          </li>
        ))}
      </ul>
    </section>
  );
}
