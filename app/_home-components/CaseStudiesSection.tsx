import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";
import type { CaseStudiesData } from "@/cms/api/home/case-studies";
import { HomeEyebrow, HomeGradLink, tgDelay } from "@/components/ui/home-ui";

// S8 · Case studies (design: app/_home-light/CaseStudies.tsx). Featured card (cover metric + copy) and
// up to three metric cards, one orange accent. Hover: card lifts 4px, border warms, arrow nudges.
export default function CaseStudiesSection({ data }: { data: CaseStudiesData }) {
  if (!data.caseStudies.length) return null;
  const featured = data.caseStudies.find((c) => c.featured) ?? data.caseStudies[0];
  const rest = data.caseStudies.filter((c) => c !== featured).slice(0, 3);

  return (
    <section
      id="insights"
      className="flex flex-col gap-6 border-y border-border-subtle bg-section-alt px-(--container-padding) py-10 sm:py-12 lg:gap-10 lg:py-[120px]"
    >
      <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-4">
          {data.badgeLabel && <HomeEyebrow>{data.badgeLabel}</HomeEyebrow>}
          <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2">
            {data.title}
          </h2>
        </div>
        {data.viewAllLabel && <HomeGradLink href={data.viewAllLink || "/insights/case-studies/"} label={data.viewAllLabel} sizeClass="text-base" />}
      </div>

      <Link
        href={featured.href}
        data-tg="rise"
        className="tg-case flex flex-col overflow-hidden rounded-[24px] border border-overlay-orange-40 bg-raised lg:flex-row lg:rounded-28"
      >
        <div className="tg-case-cover relative flex min-h-[200px] w-full flex-col justify-center gap-2 overflow-hidden p-6 sm:p-8 lg:block lg:h-[420px] lg:w-[620px] lg:shrink-0 lg:p-0">
          <p className="tg-grad-text whitespace-nowrap font-display text-[clamp(56px,16vw,96px)] font-bold leading-none tracking-[-1.5px] lg:absolute lg:left-12 lg:top-[150px] lg:text-[120px] lg:leading-[120px]">
            {featured.metric}
          </p>
          <p className="text-sm leading-6 text-primary lg:absolute lg:left-[52px] lg:top-[280px] lg:text-base lg:leading-7">{featured.metricLabel}</p>
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-center gap-4 p-6 sm:p-8 lg:p-12">
          <p className="tg-eyebrow tg-grad-text">{featured.industry} · Featured</p>
          <h3 className="tg-h3">{featured.title}</h3>
          {featured.description && <p className="tg-body text-secondary">{featured.description}</p>}
          <span className="inline-flex items-center gap-2 text-base font-semibold leading-6">
            <span className="tg-grad-text">Read case study</span>
            <ArrowRightIcon width={16} height={16} strokeWidth={1.8} stroke="url(#tg-grad-deep)" className="tg-arrow" />
          </span>
        </div>
      </Link>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
        {rest.map((c, i) => (
          <Link
            key={c.id}
            href={c.href}
            data-tg="rise"
            style={tgDelay(i * 100)}
            className="tg-case flex min-h-[220px] hover:border-overlay-orange-40 flex-col justify-between gap-6 rounded-3xl border border-border bg-raised p-6 sm:p-7 lg:min-h-[271px]"
          >
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-baseline gap-x-[10px]">
                <span className="tg-stat tg-grad-text">{c.metric}</span>
                <span className="tg-caption text-secondary">{c.metricLabel}</span>
              </div>
              <hr className="h-px border-0 bg-border" />
              <p className="tg-eyebrow tg-grad-text">{c.industry}</p>
              <h3 className="tg-h4">{c.title}</h3>
            </div>
            <span className="inline-flex items-center gap-2 text-sm leading-6 text-primary">
              Read case study
              <ArrowRightIcon width={16} height={16} strokeWidth={1.8} stroke="url(#tg-grad-deep)" className="tg-arrow" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
