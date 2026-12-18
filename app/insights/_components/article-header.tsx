import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeftIcon } from "@/components/ui/icons";
import Badge from "@/components/ui/Badge";

/** Article header (v2): back link, tag + meta line, headline, optional subtitle and a slot (case-study image). Shared by Blog and Case Studies. */
export function ArticleHeader({
  backHref,
  backLabel,
  tag,
  metaLine,
  metaIcon,
  title,
  subtitle,
  children,
}: {
  backHref: string;
  backLabel: string;
  tag?: string;
  metaLine?: string;
  /** CMS icon shown before the meta line (case-study date icon). */
  metaIcon?: { url: string; alt: string } | null;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <header className="px-(--container-padding) pb-8 pt-16 lg:pt-[104px]">
      <div className="mx-auto flex max-w-[860px] flex-col items-start gap-6">
        <Link href={backHref} data-tg="rise-sm" data-load className="tg-btn-text">
          <ArrowLeftIcon width={16} height={16} />
          <span>{backLabel}</span>
        </Link>
        {(tag || metaLine) && (
          <div data-tg="rise" data-load style={{ ["--tg-d" as string]: "100ms" }} className="flex flex-wrap items-center gap-3">
            {tag && <Badge tone="tag" size="tag">{tag}</Badge>}
            {metaLine && (
              <span className="inline-flex items-center gap-2 text-sm leading-6 text-muted">
                {metaIcon && <Image className="tg-icon" src={metaIcon.url} alt={metaIcon.alt} width={16} height={16} />}
                {metaLine}
              </span>
            )}
          </div>
        )}
        <h1 data-tg="rise" data-load style={{ ["--tg-d" as string]: "180ms" }} className="m-0 font-heading-calibri text-[clamp(34px,3vw+14px,52px)] font-semibold leading-[1.1] tracking-[-1px] text-primary">
          {title}
        </h1>
        {subtitle && (
          <p data-tg="rise" data-load style={{ ["--tg-d" as string]: "260ms" }} className="m-0 text-body-l-fluid leading-[1.5] text-secondary">
            {subtitle}
          </p>
        )}
        {children}
      </div>
    </header>
  );
}
