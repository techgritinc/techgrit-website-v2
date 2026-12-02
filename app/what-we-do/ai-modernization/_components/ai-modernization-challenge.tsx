import { ArrowRightIcon, CircleCheckIcon, XCircleIcon } from "@/components/ui/icons";
import { tgDelay } from "@/components/ui/home-ui";
import type { IntroSection } from "../_data/types";
import { CHALLENGE_COLUMN_TITLES } from "../_data/fallbacks";
import { SectionHeader } from "./ai-modernization-section-header";

// Left column = first "modernization-challenges" block (the blockers), right column = the second block
// (what the approach delivers). Column titles come from each block's `title` once the CMS eyebrow is filled; fixed copy before.
const stripColon = (s: string) => s.replace(/[:：]\s*$/, "");

export function AiModernizationChallenge({ challenge, approach }: { challenge: IntroSection; approach?: IntroSection }) {
  // Once block 1 has its `eyebrow` filled, the section header takes that eyebrow and each block's `title` becomes its
  // column title (the new content model). Until then the old model applies: `title` is the header eyebrow and the
  // column titles come from the fallback — so the two never change out of step.
  const cmsTitles = challenge.hasEyebrowField;
  const legacyTitle = (cmsTitles && challenge.title.trim()) || CHALLENGE_COLUMN_TITLES.legacy;
  const approachTitle = (cmsTitles && approach?.title.trim()) || CHALLENGE_COLUMN_TITLES.approach;
  return (
    <section className="px-(--container-padding) py-8 lg:py-[120px]">
      <SectionHeader wide eyebrow={challenge.eyebrow} title={challenge.title} lede={challenge.description} />

      <div
        data-tg="rise"
        style={tgDelay(120)}
        className="tg-am-compare relative mt-9 flex flex-col overflow-hidden rounded-[32px] border border-border-faint bg-ink-card md:mt-14 lg:flex-row"
      >
        <span aria-hidden="true" className="absolute inset-y-0 left-1/2 hidden w-px bg-border-faint lg:block" />

        <Column
          eyebrow={stripColon(challenge.blockersLabel)}
          title={legacyTitle}
          rows={challenge.blockers.map((b) => b.label)}
          tone="legacy"
        />
        {approach && (
          <Column
            eyebrow={stripColon(approach.blockersLabel)}
            title={approachTitle}
            rows={approach.blockers.map((b) => b.label)}
            tone="approach"
          />
        )}

        <span
          className="tg-am-node absolute left-1/2 top-1/2 hidden h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-70 text-on-brand lg:flex"
          aria-hidden="true"
        >
          <ArrowRightIcon width={24} height={24} strokeWidth={1.8} />
        </span>
      </div>
    </section>
  );
}

function Column({ eyebrow, title, rows, tone }: { eyebrow: string; title: string; rows: string[]; tone: "legacy" | "approach" }) {
  const approach = tone === "approach";
  return (
    <div className={`flex min-w-0 flex-1 flex-col px-6 pb-8 pt-10 sm:px-14 sm:pb-10 sm:pt-12 ${approach ? "tg-am-approach" : ""}`}>
      <div className="flex flex-col gap-2 pb-6">
        <p className={`tg-eyebrow ${approach ? "tg-grad-text" : "text-muted"}`}>{eyebrow}</p>
        <p className={`tg-h3 ${approach ? "text-primary" : "text-secondary"}`}>{title}</p>
      </div>
      {rows.map((label, i) => (
        <div
          key={label}
          className="tg-am-compare-row flex items-center gap-4 border-t border-border-faint py-[18px]"
          style={tgDelay(200 + i * 70)}
        >
          <span className="tg-am-row-ico shrink-0">
            {approach ? (
              <CircleCheckIcon width={24} height={24} fill="url(#tg-grad-deep-fill)" />
            ) : (
              <XCircleIcon width={24} height={24} className="text-muted" />
            )}
          </span>
          <p className={`tg-body min-w-0 flex-1 ${approach ? "text-primary" : "text-secondary"}`}>{label}</p>
        </div>
      ))}
    </div>
  );
}
