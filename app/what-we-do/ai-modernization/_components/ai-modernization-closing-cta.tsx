import { HomeButton, HomeEyebrow, tgDelay } from "@/components/ui/home-ui";
import { ArrowRightIcon, SparkleIcon } from "@/components/ui/icons";
import type { FinalCtaSection, OutcomeSection } from "../_data/types";

// Closing CTA: open centred block on a top glow. Headline / lede / primary + secondary CTA come from the CMS cta-banner. The
// expertise chips, label and "AI-first" note come from the CMS "Why TechGrit?" block (the standalone section is folded in
// here) authored with the `PD-whyTechGrit` variant. Everything is CMS-only: each part is omitted when its field is empty.
export function AiModernizationClosingCta({ cta, outcome }: { cta: FinalCtaSection; outcome?: OutcomeSection }) {
  const chips = outcome?.chips ?? [];
  const chipsLabel = outcome?.chipsLabel;
  const note = outcome?.note;
  // The CMS description repeats the headline as its first sentence — don't show it twice.
  const headline = cta.title.replace(/[.\s]+$/, "");
  const lede = cta.description.trim().toLowerCase().startsWith(headline.toLowerCase())
    ? cta.description.trim().slice(headline.length).replace(/^[.,\s]+/, "")
    : cta.description;
  const primary = cta.primaryCtaLabel && cta.primaryCtaLink ? { label: cta.primaryCtaLabel, href: cta.primaryCtaLink } : null;
  const secondary = cta.secondaryCtaLabel && cta.secondaryCtaLink ? { label: cta.secondaryCtaLabel, href: cta.secondaryCtaLink } : null;

  return (
    <section className="tg-am-cta-glow px-(--container-padding) pb-10 pt-9 lg:pb-[140px] lg:pt-[120px]">
      <div className="mx-auto flex max-w-[820px] flex-col items-center gap-7 text-center">
        <HomeEyebrow>{cta.eyebrow}</HomeEyebrow>
        <h2 data-tg="rise" style={tgDelay(80)} className="tg-h2">
          {cta.title}
        </h2>
        {lede && (
          <p data-tg="rise" style={tgDelay(160)} className="tg-body-l max-w-[720px] text-secondary">
            {lede}
          </p>
        )}

        {(chipsLabel || chips.length > 0 || note) && (
          <div data-tg="rise" style={tgDelay(240)} className="flex w-full flex-col items-center gap-4 py-2">
            {chipsLabel && <p className="tg-eyebrow text-muted">{chipsLabel}</p>}
            {chips.length > 0 && (
              <ul className="m-0 flex list-none flex-wrap justify-center gap-[10px] p-0">
                {chips.map((c) => (
                  <li key={c} className="tg-am-chip tg-caption rounded-full border border-border-14 bg-glass px-[14px] py-2 text-primary">
                    {c}
                  </li>
                ))}
              </ul>
            )}
            {note && (
              <p className="m-0 flex items-center gap-3">
                <SparkleIcon width={24} height={24} fill="url(#tg-grad-deep-fill)" />
                <span className="tg-body-s text-primary">{note}</span>
              </p>
            )}
          </div>
        )}

        {(primary || secondary) && (
          <div data-tg="rise-sm" style={tgDelay(320)} className="flex flex-wrap items-start justify-center gap-4 pt-3">
            {primary && <HomeButton href={primary.href} label={primary.label} />}
            {secondary && (
              <a
                href={secondary.href}
                className="tg-cta-link inline-flex items-center gap-2 whitespace-nowrap py-1 text-base font-semibold leading-6 text-primary max-sm:text-[16px] max-tg-lg:min-h-11"
              >
                <span>{secondary.label}</span>
                <ArrowRightIcon width={16} height={16} strokeWidth={1.8} />
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
