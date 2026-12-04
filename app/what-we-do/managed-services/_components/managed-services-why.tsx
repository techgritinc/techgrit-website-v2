import Image from "next/image";
import { tgDelay } from "@/components/ui/home-ui";
import { QuoteFillIcon } from "@/components/ui/icons";
import type { WhySection } from "../_data/types";

// The phrase swept in the gradient — a design rule with no CMS field on this branch (the copy in Strapi must keep it).
const WHY_HIGHLIGHT = "help it evolve";

// Why TechGrit: eyebrow = CMS `title`, statement = CMS `extraTitle` (leading "We believe" dropped, first letter capitalised,
// "help it evolve" swept in the gradient). The reasons are the CMS tiles (title, description, icon), exactly as entered.
export function ManagedServicesWhy({ section }: { section: WhySection }) {
  const text = (section.statement?.trim() ?? "").replace(/^we believe\s+/i, "").replace(/^./, (c) => c.toUpperCase());
  const i = text.toLowerCase().indexOf(WHY_HIGHLIGHT);

  const reasons = section.tiles.map((t) => ({ key: `${t.order}`, title: t.title, description: t.description, src: t.icon?.url }));

  return (
    <section className="px-(--container-padding) py-10 sm:py-12 lg:py-[120px]">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-6 text-center">
        <p data-tg="fade" className="tg-eyebrow tg-grad-text m-0">
          {section.eyebrow}
        </p>
        {text && (
          <div data-tg="rise" style={tgDelay(100)} className="flex flex-col items-center gap-6">
            <span className="flex" aria-hidden="true">
              <QuoteFillIcon width={48} height={48} fill="url(#tg-grad-deep-fill)" />
            </span>
            <h2 className="m-0 text-statement leading-[1.0625] font-bold tracking-[-0.02em] text-primary">
              {i === -1 ? (
                text
              ) : (
                <>
                  {text.slice(0, i)}
                  <span className="tg-sweep">{text.slice(i, i + WHY_HIGHLIGHT.length)}</span>
                  {text.slice(i + WHY_HIGHLIGHT.length)}
                </>
              )}
            </h2>
          </div>
        )}
      </div>

      <ul className="tg-ms-reasons">
        {reasons.map((r, idx) => (
          <li key={r.key} data-tg="rise" style={tgDelay(400 + idx * 80)} className="tg-ms-reason">
            {r.src && <Image src={r.src} alt="" width={32} height={32} unoptimized className="tg-cms-icon tg-cms-icon-accent" style={{ width: 32, height: 32 }} />}
            <p className="m-0 text-[22px] font-semibold leading-[28px] text-primary sm:text-[24px] sm:leading-[30px]">{r.title}</p>
            <p className="tg-body-s m-0 text-secondary">{r.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
