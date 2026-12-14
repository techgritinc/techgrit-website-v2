import Link from "next/link";
import type { CaseStudyImage, NarrativeBlockEntry, NarrativeFeatureItem } from "@/cms/types/case-study-detail-types";
import { BlocksContent } from "@/components/ui/BlocksContent";
import { DataTable } from "@/components/ui/DataTable";
import { Figure } from "@/components/ui/ArticleFigure";
import { ArrowRightIcon } from "@/components/ui/icons";

/** Section heading shared by every article block (v2). */
export function NarrativeHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="m-0 font-heading-calibri text-[28px] font-semibold leading-[34px] tracking-[-0.5px] text-primary sm:text-[32px] sm:leading-[38px]">
      {children}
    </h2>
  );
}

export type NarrativeFeatureVariant = "plain" | "panel";

function isBareMetricFeature(feature: NarrativeFeatureItem): boolean {
  return Boolean(feature.title && feature.subtitle && !feature.description && !feature.table && !feature.images.length && !feature.icon && !feature.ctaLink);
}

function Feature({ feature, panel }: { feature: NarrativeFeatureItem; panel: boolean }) {
  return (
    <div className="flex flex-col gap-4">
      {feature.title &&
        (panel ? (
          <h3 className="m-0 rounded-[18px] border border-border border-l-[3px] border-l-orange bg-ink-card px-[26px] py-[22px] font-heading-calibri text-[22px] font-semibold leading-[30px] tracking-[-0.02em] text-primary">
            {feature.title}
          </h3>
        ) : (
          <h3 className="m-0 font-heading-calibri text-[20px] font-semibold leading-[28px] tracking-[-0.02em] text-primary">{feature.title}</h3>
        ))}
      {feature.subtitle && <p className="m-0 text-body-fluid leading-[1.55] text-secondary">{feature.subtitle}</p>}
      {feature.images.map((image, index) => (
        <Figure key={index} img={image} />
      ))}
      {feature.description && (
        <div className="flex flex-col gap-4">
          <BlocksContent content={feature.description} size="lg" articleLinks />
        </div>
      )}
      {feature.table && <DataTable headers={feature.table.headers} rows={feature.table.rows} columnTones={feature.table.tones} caption={feature.title} />}
      {feature.ctaLink && feature.ctaLabel && (
        <Link href={feature.ctaLink} className="tg-btn-text w-fit">
          <span>{feature.ctaLabel}</span>
          <ArrowRightIcon width={16} height={16} strokeWidth={1.8} />
        </Link>
      )}
    </div>
  );
}

/** Narrative block (v2): heading, prose, pull-quote, metric cards or feature rows, and pictures. */
export function ArticleNarrativeBlock({ entry, featureVariant = "plain" }: { entry: NarrativeBlockEntry; featureVariant?: NarrativeFeatureVariant }) {
  const metrics = entry.features.length >= 2 && entry.features.every(isBareMetricFeature);
  return (
    <section data-tg="rise" className="flex flex-col gap-6">
      {entry.title ? <NarrativeHeading id={`narrative-${entry.order}`}>{entry.title}</NarrativeHeading> : null}
      {entry.paragraphs.length > 0 && (
        <div className="flex flex-col gap-4">
          {entry.paragraphs.map((paragraph, index) => (
            <p key={index} className="m-0 text-body-fluid leading-[1.55] text-secondary">
              {paragraph}
            </p>
          ))}
        </div>
      )}
      {entry.extraTitle && (
        <blockquote className="m-0 rounded-[18px] border border-border border-l-[3px] border-l-orange bg-ink-card px-[26px] py-[22px] text-[19px] font-medium leading-[28px] text-primary">{entry.extraTitle}</blockquote>
      )}
      {metrics ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {entry.features.map((feature) => (
            <div key={feature.order} className="rounded-2xl border border-border bg-ink-card p-6">
              <p className="tg-metric tg-grad-text m-0">{feature.title}</p>
              <p className="m-0 mt-2 text-sm leading-6 text-secondary">{feature.subtitle}</p>
            </div>
          ))}
        </div>
      ) : (
        entry.features.length > 0 && (
          <div className="flex flex-col gap-7 md:gap-10">
            {entry.features.map((feature) => (
              <Feature key={feature.order} feature={feature} panel={featureVariant === "panel"} />
            ))}
          </div>
        )
      )}
      {entry.images.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {entry.images.map((image: CaseStudyImage, index: number) => (
            <Figure key={index} img={image} />
          ))}
        </div>
      )}
    </section>
  );
}
