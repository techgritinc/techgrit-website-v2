import type { WhoYouAreSection } from "@/cms/types/our-story-types";
import { QuestionIcon, WarningCircleIcon } from "@/components/ui/icons";
import { Statement } from "@/components/ui/Statement";

/** "Who you are" (v2): statement, then a bento — situations card, one tile per concern, and a gradient answer cell. */
export function AboutUsWhoYouAre({ section, alt }: { section: WhoYouAreSection; alt?: boolean }) {
  const card = section.concernsCard;
  const odd = card.concerns.length % 2 === 1;
  return (
    <Statement eyebrow={section.eyebrow} title={section.title} lede={section.paragraphs.map((p) => p.text).join("\n\n")} alt={alt}>
      <div data-tg="fade" className="mt-9 grid gap-5 md:mt-14 xl:grid-cols-[minmax(0,480px)_minmax(0,1fr)]">
        <article className="tg-feat flex flex-col gap-5 p-7 sm:p-9">
          <p className="tg-eyebrow tg-grad-text relative z-[1] m-0">{card.situationsLabel}</p>
          <ul className="relative z-[1] m-0 flex list-none flex-col gap-4 p-0">
            {card.situations.map((situation, i) => (
              <li key={i} className="tg-rv flex items-start gap-3" style={{ ["--tg-d" as string]: `${i * 60}ms` }}>
                <WarningCircleIcon width={24} height={24} fill="url(#tg-grad-deep)" className="mt-[2px] shrink-0" />
                <span className="text-[18px] font-medium leading-6 text-primary">{situation}</span>
              </li>
            ))}
          </ul>
        </article>
        <div className="grid gap-5 sm:grid-cols-2">
          <p className="tg-eyebrow m-0 text-muted sm:col-span-2">{card.label}</p>
          {card.concerns.map((concern, i) => (
            <article
              key={i}
              className={`tg-tile tg-tile-lift tg-rv flex min-h-[112px] gap-3 p-6 ${odd && i === card.concerns.length - 1 ? "sm:col-span-2" : ""}`}
              style={{ ["--tg-d" as string]: `${300 + i * 70}ms` }}
            >
              <QuestionIcon width={24} height={24} fill="url(#tg-grad-deep)" className="mt-[2px] shrink-0" />
              <p className="m-0 text-[18px] font-medium leading-[26px] text-primary">{concern}</p>
            </article>
          ))}
          <article className="flex flex-col justify-end gap-2 rounded-[24px] bg-brand-70 p-7 text-on-brand sm:col-span-2">
            <p className="m-0 text-[15px] leading-6 text-pure-white/72">{card.closingLead}</p>
            <p className="m-0 text-[22px] font-semibold leading-[30px] text-pure-white/72">{card.closingStatement}</p>
          </article>
        </div>
      </div>
    </Statement>
  );
}
