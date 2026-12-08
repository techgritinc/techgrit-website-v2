import Image from "next/image";
import SectionHeader from "@/components/ui/SectionHeader";

export type InsightTile = { title: string; description?: string; icon: { url: string; alternativeText: string } | null };

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Icon tiles (v2, shared by Insights and Industries; optional `id` is an in-page anchor): shared section header, then a grid of tiles with the CMS icon,
 * title and optional description. Optional `numbered` swaps the icon for a gradient 01/02… number; `cols` picks 3 or 4 columns (default 4); `result` appends
 * the orange closing cell (Construction advantage grid). All three are additive: omitting them renders the original grid.
 */
export function TileGrid({
  id,
  eyebrow,
  title,
  lede,
  tiles,
  alt,
  numbered,
  cols = 4,
  result,
}: {
  id?: string;
  eyebrow?: string;
  title: string;
  lede?: string;
  tiles: InsightTile[];
  alt?: boolean;
  numbered?: boolean;
  cols?: 3 | 4;
  result?: { title: string; description?: string };
}) {
  if (!tiles.length) return null;
  return (
    <section id={id} className={`${alt ? "tg-band " : ""}scroll-mt-24 px-(--container-padding) py-[32px] lg:py-[120px]`}>
      <SectionHeader eyebrow={eyebrow} title={title} lede={lede} wide />
      <div data-tg="fade" className={`mt-8 grid gap-5 sm:grid-cols-2 md:mt-12 ${cols === 3 ? "lg:grid-cols-3" : "xl:grid-cols-4"}`}>
        {tiles.map((tile, i) => (
          <article key={`${tile.title}-${i}`} className="tg-tile tg-tile-lift tg-rv flex min-h-[200px] flex-col gap-3 p-7" style={{ ["--tg-d" as string]: `${i * 70}ms` }}>
            {numbered ? (
              <div className="flex items-center justify-between">
                <span className="tg-num tg-grad-text">{pad(i + 1)}</span>
              </div>
            ) : tile.icon && (
              <div className="flex items-center justify-between">
                <span className="tg-chipico">
                  <Image className="tg-cms-icon tg-cms-icon-accent h-6 w-6" src={tile.icon.url} alt={tile.icon.alternativeText} width={24} height={24} />
                </span>
              </div>
            )}
            <h3 className="m-0 font-heading-calibri tracking-[-0.02em] text-[22px] font-semibold leading-[28px] text-primary">{tile.title}</h3>
            {tile.description && <p className="m-0 text-sm leading-6 text-secondary">{tile.description}</p>}
          </article>
        ))}
        {result && (
          <article className="tg-on-orange flex min-h-[200px] flex-col justify-end gap-3 rounded-[24px] bg-brand-70 p-7 text-on-brand sm:col-span-2 xl:col-span-1">
            <h3 className="m-0 font-heading-calibri tracking-[-0.02em] text-[24px] font-semibold leading-[30px]">{result.title}</h3>
            {result.description && <p className="m-0 text-sm leading-6">{result.description}</p>}
          </article>
        )}
      </div>
    </section>
  );
}
