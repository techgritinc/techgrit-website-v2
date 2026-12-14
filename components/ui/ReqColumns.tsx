import Image from "next/image";

export type ReqItem = {
  id: string;
  title: string;
  description?: string;
  /** Mono "01" label above the title (numbered stages). */
  number?: string;
  /** CMS icon above the title. Nothing renders when absent. */
  icon?: { url: string; alt: string } | null;
};

/**
 * Hairline-topped columns (v2 "principle" list; design: what-we-do/data-ai-engineering/_light "dai-req" — Orbit AI stages and "Why OrbitAI"): one column per item with a
 * 1px rule on top, an optional number or CMS icon, a 24px title and an optional description. 1 column, 2 from 560, then `cols` (3 or 4) from 1140.
 * `start`/`step` set the staggered entrance (ms).
 */
export function ReqColumns({ items, cols = 3, ordered, start = 300, step = 70 }: { items: ReqItem[]; cols?: 3 | 4; ordered?: boolean; start?: number; step?: number }) {
  const Tag = ordered ? "ol" : "ul";
  return (
    <Tag className={`m-0 mt-8 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 md:mt-12 md:gap-8 ${cols === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {items.map((it, i) => (
        <li key={it.id} data-tg="rise" style={{ ["--tg-d" as string]: `${start + i * step}ms` }} className="tg-req flex flex-col gap-3 pt-6">
          {it.number && <span className="tg-mono-label text-muted">{it.number}</span>}
          {it.icon && <Image src={it.icon.url} alt={it.icon.alt} width={32} height={32} className="tg-cms-icon tg-cms-icon-accent h-8 w-8" unoptimized />}
          <p className="m-0 text-[24px] leading-[30px] font-semibold text-primary">{it.title}</p>
          {it.description && <p className="m-0 text-sm leading-6 text-secondary">{it.description}</p>}
        </li>
      ))}
    </Tag>
  );
}
