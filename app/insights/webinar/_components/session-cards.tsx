import Button from "@/components/ui/Button";
import { ArrowUpRightIcon, PlayIcon } from "@/components/ui/icons";
import type { ReleasedSession } from "../_data/types";
import { SessionThumb } from "./session-thumb";

const isLink = (href: string) => /^https?:/i.test(href);

// Tag pill (design: .ins-tag).
const TAG =
  "inline-flex w-fit max-w-full items-center rounded-full border border-border-orange-40 bg-overlay-orange-08 px-3 py-1.5 text-[12px] font-semibold uppercase leading-4 tracking-[0.08em] text-primary";

function PlayBadge({ big }: { big?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`tg-play absolute left-1/2 top-1/2 z-[1] grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-brand-70 text-on-brand transition-transform duration-200 group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100 ${big ? "h-20 w-20" : "h-14 w-14"}`}
    >
      <PlayIcon width={big ? 32 : 22} height={big ? 32 : 22} />
    </span>
  );
}

/** A recording thumbnail with the play badge, or the dotted placeholder when there is no image. */
function Thumb({ s, big }: { s: ReleasedSession; big?: boolean }) {
  const live = isLink(s.ctaLink);
  return (
    <div className="relative aspect-video overflow-hidden border-b border-border bg-linear-135 from-overlay-orange-10 to-glass-4">
      <SessionThumb link={s.ctaLink} fallback={s.image} zoom={!big} />
      {!s.image && !live && (
        <div className="tg-ph" aria-hidden="true">
          <PlayIcon width={40} height={40} fill="url(#tg-grad-deep)" />
        </div>
      )}
      <div className="absolute inset-0 bg-linear-to-t from-pure-black/35 to-transparent" aria-hidden="true" />
      {live && <PlayBadge big={big} />}
    </div>
  );
}

/** Webinar recording card (v2): thumbnail with play badge; opens the recording in a new tab. */
export function SessionCard({ s, i }: { s: ReleasedSession; i: number }) {
  const live = isLink(s.ctaLink);
  const body = (
    <>
      <Thumb s={s} />
      <div className="flex flex-1 flex-col gap-3 p-6">
        <span className={TAG}>{s.statusLabel}</span>
        <h3 className="line-clamp-3 m-0 font-heading-calibri tracking-[-0.02em] text-[22px] font-semibold leading-[28px] text-primary">{s.title}</h3>
        <p className="line-clamp-3 m-0 flex-1 text-sm leading-6 text-secondary">{s.description}</p>
        {live && (
          <span className="tg-btn-text mt-auto w-fit">
            <span>{s.ctaLabel}</span>
            <ArrowUpRightIcon width={16} height={16} />
          </span>
        )}
      </div>
    </>
  );
  const style = { ["--tg-d" as string]: `${Math.min(i, 8) * 60}ms` };
  return live ? (
    <a href={s.ctaLink} target="_blank" rel="noopener noreferrer" className="tg-tile tg-tile-lift tg-rv group flex flex-col" style={style}>
      {body}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <article className="tg-tile tg-rv flex flex-col" style={style}>
      {body}
    </article>
  );
}

/** The latest recording, large: thumbnail left, copy right from xl. */
export function LatestSession({ s }: { s: ReleasedSession }) {
  const live = isLink(s.ctaLink);
  return (
    <section className="px-(--container-padding) pb-[48px] pt-2">
      <div data-tg="settle" className="tg-tile grid grid-cols-1 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        {live ? (
          <a href={s.ctaLink} target="_blank" rel="noopener noreferrer" className="group block min-w-0 self-center" aria-label={`${s.ctaLabel}: ${s.title} (opens in a new tab)`}>
            <Thumb s={s} big />
          </a>
        ) : (
          <div className="min-w-0 self-center">
            <Thumb s={s} big />
          </div>
        )}
        <div className="flex min-w-0 flex-col justify-center gap-5 p-7 sm:p-10 xl:p-12">
          <span className={TAG}>{s.statusLabel}</span>
          <h2 className="m-0 text-h2-fluid leading-[1.17] font-bold tracking-[-0.02em] text-primary">{s.title}</h2>
          <p className="m-0 text-body-fluid leading-[1.55] text-secondary">{s.description}</p>
          {live && (
            <Button href={s.ctaLink} target="_blank" rel="noopener noreferrer" size="lg" gradient="v2" className="w-fit !leading-6">
              <PlayIcon width={16} height={16} />
              {s.ctaLabel}
              <span className="sr-only"> (opens in a new tab)</span>
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
