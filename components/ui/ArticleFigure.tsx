import Image from "next/image";
import type { CaseStudyImage } from "@/cms/types/case-study-detail-types";

/** Image that tolerates CMS assets without width/height (falls back to a 16:9 fill box). */
export function Pic({ url, alt, width, height, priority, className = "" }: { url: string; alt: string; width?: number | null; height?: number | null; priority?: boolean; className?: string }) {
  if (width && height) return <Image src={url} alt={alt} width={width} height={height} priority={priority} className={`block h-auto w-full ${className}`} />;
  return (
    <span className={`relative block aspect-video w-full ${className}`}>
      <Image src={url} alt={alt} fill sizes="(min-width: 1140px) 860px, 100vw" priority={priority} className="object-contain" />
    </span>
  );
}

/** Article figure (v2): rounded bordered frame capped at the image's own width. */
export function Figure({ img }: { img: CaseStudyImage }) {
  return (
    <figure className="m-0 mx-auto w-full overflow-hidden rounded-2xl border border-border bg-ink-card" style={img.width ? { maxWidth: `min(100%, ${img.width}px)` } : undefined}>
      <Pic url={img.url} alt={img.alt} width={img.width} height={img.height} />
    </figure>
  );
}
