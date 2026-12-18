import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { BlogsIcon } from "@/components/ui/icons";

/** Card shell (v2): whole-card link (lifts, image zooms) when `href` is set, plain article otherwise. */
export function CardShell({ href, i = 0, className = "", children }: { href?: string | null; i?: number; className?: string; children: ReactNode }) {
  const style = { ["--tg-d" as string]: `${Math.min(i, 8) * 60}ms` };
  return href ? (
    <Link href={href} className={`tg-tile tg-tile-lift tg-rv group flex flex-col ${className}`} style={style}>
      {children}
    </Link>
  ) : (
    <article className={`tg-tile tg-rv flex flex-col ${className}`} style={style}>
      {children}
    </article>
  );
}

/** Card media (v2): 16:9 frame with the CMS image, or a dotted placeholder. `featured` is the taller frame used in the large cards. */
export function Media({ image, sizes, priority, featured }: { image: { url: string; alt: string } | null; sizes: string; priority?: boolean; featured?: boolean }) {
  const frame = featured
    ? "relative h-[240px] overflow-hidden bg-linear-135 from-overlay-orange-10 to-glass-4 sm:h-[320px] xl:h-full xl:min-h-[360px]"
    : "relative aspect-video overflow-hidden border-b border-border bg-linear-135 from-overlay-orange-10 to-glass-4";
  return (
    <div className={frame}>
      {image ? (
        <Image src={image.url} alt={image.alt} fill sizes={sizes} priority={priority} className="object-cover transition-transform duration-[400ms] ease-enter group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100" />
      ) : (
        <div className="tg-ph" aria-hidden="true">
          <BlogsIcon width={40} height={40} className="text-orange" />
        </div>
      )}
    </div>
  );
}

export const meta = (...parts: (string | undefined | null)[]) => parts.filter(Boolean).join(" · ");
