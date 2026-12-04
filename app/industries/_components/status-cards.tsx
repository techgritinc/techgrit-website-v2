import SectionHeader from "@/components/ui/SectionHeader";
import { sectionWrap, rv, H3 } from "./section-wrap";

// Same tone rules as the design: live/production → green, pilot/build/progress → accent, anything else neutral.
const toneOf = (s: string) => (/live|production|deployed|shipped|active/i.test(s) ? "ok" : /pilot|build|progress|beta|preview/i.test(s) ? "warn" : "mute");

/** Applied AI / How we work (v2): status pill + title + text cards. */
export function StatusCards({ eyebrow, title, lede, cards, alt }: { eyebrow?: string; title: string; lede?: string; cards: { status: string; title: string; description: string }[]; alt?: boolean }) {
  return (
    <section className={sectionWrap(alt)}>
      <SectionHeader eyebrow={eyebrow} title={title} lede={lede} wide />
      <div data-tg="fade" className="mt-8 grid gap-5 md:mt-12 md:grid-cols-2 xl:grid-cols-3">
        {cards.map((c, i) => (
          <article key={`${c.title}-${i}`} className="tg-tile tg-tile-lift tg-rv flex min-h-[220px] flex-col gap-4 p-7" style={rv(i, 70)}>
            {c.status && (
              <span className="tg-status w-fit" data-tone={toneOf(c.status)}>
                <i className="tg-dot" />
                {c.status}
              </span>
            )}
            <h3 className={`${H3} text-[22px] leading-[28px]`}>{c.title}</h3>
            <p className="m-0 text-sm leading-6 text-secondary">{c.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
