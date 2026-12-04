import SectionHeader from "@/components/ui/SectionHeader";
import { sectionWrap, rv } from "./section-wrap";

const pad = (n: number) => String(n).padStart(2, "0");

/** Challenge list (v2): numbered bordered rows, two columns from tablet. Design: industries/_light Sections `Pains`. */
export function Pains({ id, eyebrow, title, lede, items, alt }: { id?: string; eyebrow?: string; title: string; lede?: string; items: string[]; alt?: boolean }) {
  return (
    <section id={id} className={sectionWrap(alt)}>
      <SectionHeader eyebrow={eyebrow} title={title} lede={lede} wide />
      <ul data-tg="fade" className="m-0 mt-8 grid list-none gap-3 p-0 md:mt-12 md:grid-cols-2">
        {items.map((p, i) => (
          <li key={`${p}-${i}`} className="tg-pain tg-rv" style={rv(i, 60)}>
            <span className="tg-mono-label tg-grad-text">{pad(i + 1)}</span>
            <span className="text-[17px] font-medium leading-6 text-primary">{p}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
