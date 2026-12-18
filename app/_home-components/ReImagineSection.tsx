import Image from "next/image";
import type { ValuePropositionData } from "@/cms/api/home/value-proposition";
import { tgDelay } from "@/components/ui/home-ui";

// S5 · Re-Imagine (design: app/_home-light/ReImagine.tsx). Centered heading, the CMS comparison card
// (bars grow from 0 on reveal), then the three CMS pillars (icon, title, text); pillars lift on hover.
export default function ReImagineSection({ data }: { data: ValuePropositionData }) {
  const { comparisonBanner: banner, differentiators } = data;
  const metrics = banner.metrics;

  // The CMS title may already end with the highlight ("Don't Migrate. Re-Imagine." + "Re-Imagine.").
  const hl = data.highlightTitle?.trim();
  const at = hl ? data.title.lastIndexOf(hl) : -1;

  return (
    <section className="flex flex-col gap-7 px-(--container-padding) py-10 sm:py-12 lg:gap-14 lg:py-[120px]">
      <div className="flex flex-col items-center gap-6 text-center">
        <h2 data-tg="rise" className="tg-h2">
          {hl && at >= 0 ? (
            <>
              {data.title.slice(0, at)}
              <span className="tg-grad-text">{hl}</span>
              {data.title.slice(at + hl.length)}
            </>
          ) : (
            <>
              {data.title} {hl && <span className="tg-grad-text">{hl}</span>}
            </>
          )}
        </h2>
        {data.subtitle && (
          <p data-tg="rise" style={tgDelay(100)} className="tg-body-l w-full max-w-[760px] text-secondary">
            {data.subtitle}
          </p>
        )}
      </div>

      {metrics.length > 0 && (
        <div data-tg="rise" className="flex flex-col gap-5 rounded-[24px] border border-border bg-raised px-5 py-6 sm:rounded-28 sm:px-10 sm:py-9">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
            <p className="tg-h5">{banner.title}</p>
            <p className="tg-caption text-muted">{banner.subtitle}</p>
          </div>
          {metrics.map((m, i) => {
            const highlighted = i > 0;
            return (
              <div key={m.label} className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:flex-nowrap sm:gap-6">
                <p className={`w-full text-sm leading-6 sm:w-[240px] sm:shrink-0 sm:text-base sm:leading-7 ${highlighted ? "text-primary" : "text-secondary"}`}>
                  {m.label}
                </p>
                <div className="h-8 min-w-0 flex-1 overflow-hidden rounded-xl bg-glass sm:h-10">
                  <div
                    className={`tg-track-bar h-full rounded-xl ${highlighted ? "bg-brand-58" : "bg-bar-muted"}`}
                    style={{ width: `${m.barPercent}%`, ...tgDelay(i * 200) }}
                  />
                </div>
                <p className={`tg-h5 w-[84px] shrink-0 text-right sm:w-[120px] ${highlighted ? "tg-grad-text" : "text-secondary"}`}>{m.displayValue}</p>
              </div>
            );
          })}
        </div>
      )}

      {differentiators.length > 0 && (
        <div className="flex flex-col gap-6 md:flex-row md:gap-10">
          {differentiators.map((p, i) => (
            <div
              key={p.id}
              data-tg="rise"
              style={tgDelay(i * 100)}
              className="tg-lift-card flex flex-1 flex-col items-start gap-[14px] border-t border-border-14 pt-7"
            >
              {p.icon && <Image className="tg-cms-icon tg-cms-icon-accent" src={p.icon.url} alt={p.icon.alt} width={32} height={32} />}
              <h3 className="tg-h4">{p.title}</h3>
              <p className="tg-body-s text-secondary">{p.description}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
