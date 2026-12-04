import type { ReactNode } from "react";
import { SealCheckIcon } from "@/components/ui/icons";

/**
 * Bento (v2; design: what-we-do/data-ai-engineering "bento", reused by How We Work): one feature tile beside a grid of tiles.
 * `size` is the feature column width from xl (md 420px, lg 520px); stacked below xl. The caller supplies the feature
 * (`BentoFeature`) and the tiles (`BentoTile`s inside any grid it likes), so copy and icons stay with the page.
 */
export function Bento({ size = "md", children }: { size?: "md" | "lg"; children: ReactNode }) {
  return (
    <div data-tg="fade" className={`mt-8 grid gap-5 md:mt-12 ${size === "lg" ? "xl:grid-cols-[minmax(0,520px)_minmax(0,1fr)]" : "xl:grid-cols-[minmax(0,420px)_minmax(0,1fr)]"}`}>
      {children}
    </div>
  );
}

/** The large tile: gradient-label header with a seal glyph, then free content. `spread` pushes the content to the bottom (Engagement Models). */
export function BentoFeature({ label, spread, children }: { label?: string; spread?: boolean; children: ReactNode }) {
  return (
    <article className={`tg-feat tg-bento-feat flex flex-col p-7 sm:p-9 ${spread ? "justify-between gap-6" : "gap-5"}`}>
      <div className="relative z-[1] flex items-center justify-between">
        {label && <p className="tg-eyebrow tg-grad-text m-0">{label}</p>}
        <SealCheckIcon className="ml-auto" fill="url(#tg-grad-deep)" />
      </div>
      {children}
    </article>
  );
}

/** A tile in the bento grid; `index` staggers the entrance. Renders as `article` (default) or `li` inside a list. */
export function BentoTile({ index, step = 70, as: Tag = "article", className = "", children }: { index: number; step?: number; as?: "article" | "li"; className?: string; children: ReactNode }) {
  return (
    <Tag className={`tg-tile tg-rv ${className}`} style={{ ["--tg-d" as string]: `${300 + index * step}ms` }}>
      {children}
    </Tag>
  );
}
