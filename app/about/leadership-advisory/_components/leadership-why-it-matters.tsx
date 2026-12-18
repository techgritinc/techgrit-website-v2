import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import type { WhyItMattersSection } from "@/cms/types/leadership-types";

/** "Why it matters" (v2): hairline columns on a tinted band. Icons are the CMS images. */
export function LeadershipWhyItMatters({ section }: { section: WhyItMattersSection }) {
  const grid = section.tiles.length === 4 ? "md:grid-cols-2" : "md:grid-cols-2 xl:grid-cols-3";
  return (
    <section className="tg-band px-(--container-padding) py-[32px] lg:py-[120px]">
      <SectionHeader eyebrow={section.eyebrow} title={section.title} lede={section.description} wide />
      <ul data-tg="fade" className={`m-0 mt-8 grid list-none gap-x-10 gap-y-7 p-0 md:mt-12 md:gap-y-10 ${grid}`}>
        {section.tiles.map((tile, i) => (
          <li key={tile.order} className="tg-req tg-rv flex flex-col gap-3 pt-6" style={{ ["--tg-d" as string]: `${i * 80}ms` }}>
            {tile.icon && <Image className="tg-cms-icon tg-cms-icon-accent" src={tile.icon.url} alt={tile.icon.alt} width={32} height={32} />}
            <p className="m-0 text-[22px] font-semibold leading-[28px] text-primary">{tile.title}</p>
            {tile.description && <p className="m-0 text-sm leading-6 text-secondary">{tile.description}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
