import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";

export type InsightTile = { title: string; description?: string; icon: { url: string; alternativeText: string } | null };

/** Icon tiles (v2, shared by Insights and Industries; optional `id` is an in-page anchor): shared section header, then a grid of tiles with the CMS icon, title and optional description. */
export function TileGrid({ id, eyebrow, title, lede, tiles, alt }: { id?: string; eyebrow?: string; title: string; lede?: string; tiles: InsightTile[]; alt?: boolean }) {
  if (!tiles.length) return null;
  return (
    <section id={id} className={`${alt ? "tg-band " : ""}scroll-mt-24 px-(--container-padding) py-[32px] lg:py-[120px]`}>
      <SectionHeader eyebrow={eyebrow} title={title} lede={lede} wide />
      <div data-tg="fade" className="mt-8 grid gap-5 sm:grid-cols-2 md:mt-12 xl:grid-cols-4">
        {tiles.map((tile, i) => (
          <article key={`${tile.title}-${i}`} className="tg-tile tg-tile-lift tg-rv flex min-h-[200px] flex-col gap-3 p-7" style={{ ["--tg-d" as string]: `${i * 70}ms` }}>
            {tile.icon && (
              <div className="flex items-center justify-between">
                <span className="tg-chipico">
                  <Image className="tg-icon h-6 w-6" src={tile.icon.url} alt={tile.icon.alternativeText} width={24} height={24} />
                </span>
              </div>
            )}
            <h3 className="m-0 font-heading-calibri tracking-[-0.02em] text-[22px] font-semibold leading-[28px] text-primary">{tile.title}</h3>
            {tile.description && <p className="m-0 text-sm leading-6 text-secondary">{tile.description}</p>}
          </article>
        ))}
      </div>
    </section>
  );
}
