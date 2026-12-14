import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";
import { ShieldCheckIcon } from "@/components/ui/icons";
import { sectionWrap, rv, H3 } from "./section-wrap";

export type AdapterTile = { title: string; description?: string; icon?: { url: string; alt: string } | null };

/** Institutional platforms (v2): one feature card + a tile grid + optional foot text. */
export function Adapter({ eyebrow, title, lede, feature, tiles, foot, alt }: { eyebrow?: string; title: string; lede?: string; feature: AdapterTile; tiles: AdapterTile[]; foot?: string; alt?: boolean }) {
  return (
    <section className={sectionWrap(alt)}>
      <SectionHeader eyebrow={eyebrow} title={title} lede={lede} wide />
      <div data-tg="fade" className="mt-8 grid gap-5 md:mt-12 xl:grid-cols-[minmax(0,520px)_minmax(0,1fr)]">
        <article className="tg-feat tg-rv flex flex-col justify-end gap-4 p-7 sm:p-9">
          <ShieldCheckIcon width={32} height={32} stroke="var(--color-orange)" className="relative z-[1]" />
          <h3 className={`${H3} relative z-[1] text-h3-fluid leading-[1.2] tracking-[-0.5px]`}>{feature.title}</h3>
          {feature.description && <p className="relative z-[1] m-0 text-body-fluid leading-[1.55] text-secondary">{feature.description}</p>}
        </article>
        <div className="grid gap-5 sm:grid-cols-2">
          {tiles.map((t, i) => (
            <article key={`${t.title}-${i}`} className="tg-tile tg-tile-lift tg-rv flex min-h-[180px] flex-col gap-3 p-6" style={rv(i + 5, 80)}>
              {t.icon && (
                <span className="tg-chipico">
                  <Image className="tg-cms-icon tg-cms-icon-accent h-6 w-6" src={t.icon.url} alt={t.icon.alt} width={24} height={24} />
                </span>
              )}
              <h3 className={`${H3} text-[20px] leading-[26px]`}>{t.title}</h3>
              {t.description && <p className="m-0 text-sm leading-6 text-secondary">{t.description}</p>}
            </article>
          ))}
        </div>
      </div>
      {foot && (
        <p data-tg="rise" className="m-0 mt-8 max-w-[820px] text-sm leading-6 text-secondary">
          {foot}
        </p>
      )}
    </section>
  );
}
