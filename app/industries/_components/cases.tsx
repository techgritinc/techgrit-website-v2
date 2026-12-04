import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import { ArrowRightIcon } from "@/components/ui/icons";
import { sectionWrap, rv, H3 } from "./section-wrap";

export type CaseCard = { metric?: string; label?: string; title: string; description?: string; href?: string; linkLabel?: string };

/** Featured case / capability cards (v2): gradient metric + label, title, text, optional whole-card link. */
export function Cases({ eyebrow, title, lede, cases, alt }: { eyebrow?: string; title: string; lede?: string; cases: CaseCard[]; alt?: boolean }) {
  return (
    <section className={sectionWrap(alt)}>
      <SectionHeader eyebrow={eyebrow} title={title} lede={lede} wide />
      <div data-tg="fade" className="mt-8 grid gap-5 md:mt-12 md:grid-cols-2 xl:grid-cols-3">
        {cases.map((c, i) => {
          const body = (
            <>
              {c.metric && <p className="tg-metric tg-grad-text m-0">{c.metric}</p>}
              {c.label && <p className="tg-eyebrow m-0 text-muted">{c.label}</p>}
              <h3 className={`${H3} mt-2 text-[22px] leading-[28px]`}>{c.title}</h3>
              {c.description && <p className="m-0 text-sm leading-6 text-secondary">{c.description}</p>}
              {c.href && c.linkLabel && (
                <span className="tg-btn-text mt-auto pb-0 pt-2">
                  <span>{c.linkLabel}</span>
                  <ArrowRightIcon className="tg-card-arrow" width={16} height={16} strokeWidth={1.8} />
                </span>
              )}
            </>
          );
          const cls = "tg-tile tg-tile-lift tg-rv flex min-h-[260px] flex-col gap-3 p-7";
          return c.href ? (
            <Link key={`${c.title}-${i}`} href={c.href} className={`${cls} tg-card-link`} style={rv(i, 80)}>
              {body}
            </Link>
          ) : (
            <article key={`${c.title}-${i}`} className={cls} style={rv(i, 80)}>
              {body}
            </article>
          );
        })}
      </div>
    </section>
  );
}
